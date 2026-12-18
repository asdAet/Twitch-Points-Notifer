"""HTTP adapter for the local, API-key protected miner API."""
import hmac
import json
import os
os.umask(0o077)
import sys
import threading
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, unquote, urlsplit

from app import config as cfg
from app.services import miner as service

Problem = service.Problem
KEY = os.environ['MINER_API_KEY']
if len(KEY) < 32: raise SystemExit(cfg.MINER_API_KEY_TOO_SHORT.format(min=32))
PROFILE_MISMATCH_MSG = cfg.PROFILE_MISMATCH_MSG
SERVER_BUSY_MSG = cfg.API_BUSY
MAX_CONCURRENT_REQUESTS = 16

# These routes never mutate profile/list/channel state, so they skip
# profiles.lock() + profiles.recover(). SQLite serializes DB access; listed
# routes may still use write_db() (BEGIN IMMEDIATE + commit) or create/alter
# non-profile tables, but they never touch profile tables.
NEEDS_LOCK_READS = {
    ('GET', '/v1/snapshots'),
    ('GET', '/v1/online'),
    ('GET', '/v1/diagnostics'),
    ('GET', '/v1/settings'),
    ('GET', '/v1/watches'),
    ('GET', '/v1/archives'),
    ('GET', '/v1/miner/logs'),
    ('POST', '/v1/miner/restart'),
}

def needs_profile_lock(method, parts):
    """True unless (method, '/' + '/'.join(parts)) is an explicit no-profile-mutation allowlist entry.

    Listed routes do not mutate profile/list/channel state and DB access is serialized."""
    return (method, '/' + '/'.join(parts)) not in NEEDS_LOCK_READS

def profile_matches(active, header):
    """Stale-tab check: bootstrap (no active profile) always matches; otherwise header must equal str(active)."""
    return active is None or header == str(active)

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass
    def setup(self):
        super().setup(); self.connection.settimeout(30)
    def respond(self,status,obj):
        body=json.dumps(obj,ensure_ascii=False).encode(); self.send_response(status)
        self.send_header('Content-Type','application/json; charset=utf-8'); self.send_header('Content-Length',str(len(body)))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Security-Policy',"default-src 'none'")
        self.end_headers(); self.wfile.write(body)
    def body(self, max_size=16384):
        try: size=int(self.headers.get('Content-Length','0'))
        except ValueError: raise Problem(400,cfg.ERR_INVALID_CONTENT_LENGTH)
        if size<1 or size>max_size: raise Problem(400,cfg.ERR_JSON_BODY)
        try: obj=json.loads(self.rfile.read(size))
        except (ValueError,UnicodeError): raise Problem(400,cfg.ERR_INVALID_JSON)
        if not isinstance(obj,dict): raise Problem(400,cfg.ERR_EXPECTED_OBJECT)
        return obj
    def handle_request(self):
        u=urlsplit(self.path); parts=[unquote(x) for x in u.path.strip('/').split('/')]; method=self.command
        from app.services import profiles
        if parts==['v1','profiles','status'] and method=='GET': return 200,{'active':profiles.active_id(),'date_migration_open':profiles.dates_migration_open()}
        if parts==['v1','profiles'] and method=='GET': return 200,profiles.list_profiles()
        if parts==['v1','profiles'] and method=='POST':
            body=self.body()
            if set(body)!={'name'}: raise Problem(400,cfg.ERR_PROFILE_NAME_REQUIRED)
            if not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
                raise Problem(409,PROFILE_MISMATCH_MSG)
            return 201,profiles.create(body['name'])
        if len(parts) in (3,4) and parts[:2]==['v1','profiles']:
            if not parts[2].isascii() or not parts[2].isdigit(): raise Problem(400,cfg.ERR_INVALID_PROFILE)
            pid=int(parts[2])
            if len(parts)==4 and parts[3]=='activate' and method=='POST':
                if not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
                    raise Problem(409,PROFILE_MISMATCH_MSG)
                return 200,profiles.switch(pid)
            if len(parts)==3 and method=='PATCH':
                body=self.body()
                if set(body)!={'name'}: raise Problem(400,cfg.ERR_PROFILE_NAME_REQUIRED)
                if not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
                    raise Problem(409,PROFILE_MISMATCH_MSG)
                return 200,profiles.rename(pid,body['name'])
            if len(parts)==3 and method=='DELETE':
                if not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
                    raise Problem(409,PROFILE_MISMATCH_MSG)
                return 200,profiles.delete(pid)
        # Old tabs or queued operations cannot change another active profile.
        channel_mutation = method in ('POST','PUT','PATCH','DELETE') and (
            parts[:2]==['v1','lists'] or parts[:2]==['v1','watches'] or
            (parts[:2]==['v1','channels'] and (len(parts)<=3 or (len(parts)==4 and parts[3]=='notifications'))))
        # Per-channel notification settings belong to the active profile, so a
        # stale tab must not read them either.
        notifications_read = method=='GET' and len(parts)==4 and parts[:2]==['v1','channels'] and parts[3]=='notifications'
        if (channel_mutation or notifications_read) and not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
            raise Problem(409,PROFILE_MISMATCH_MSG)
        if parts==['v1','lists'] and method=='GET': return 200,{**service.lists_get(),'active':profiles.active_id(),'white_meta':service.white_dates_get()}
        if parts==['v1','lists','white-dates'] and method=='POST': return 200,service.white_dates_import(self.body(1048576))
        if parts==['v1','lists','import'] and method=='POST': return 200,service.lists_import(self.body())
        if parts==['v1','online'] and method=='GET': return 200,service.online_status()
        if len(parts)==3 and parts[:2]==['v1','lists'] and method=='PUT': return 200,service.lists_put(parts[2],self.body())
        if parts==['v1','channels'] and method=='GET': return 200,{'channels':service.config()}
        if parts==['v1','channels'] and method=='POST': return 201,service.config('add',payload=self.body())
        if len(parts)==3 and parts[:2]==['v1','channels']:
            name=parts[2]
            if method=='PATCH': return 200,service.config('edit',name,self.body())
            if method=='DELETE': return 200,service.config('delete',name)
            if method=='GET':
                name=service.login_value(name); matches=[x for x in service.config() if x['login']==name]
                if not matches: raise Problem(404,cfg.ERR_CHANNEL_NOT_FOUND)
                data=service.snapshots(name)
                return 200,{'channel':matches[0],'snapshot':data[0] if data else None}
        if parts==['v1','snapshots'] and method=='GET': return 200,{'channels':service.snapshots()}
        if parts==['v1','archives'] and method=='GET': return 200,service.archives_list()
        if parts==['v1','archives','prepare'] and method=='POST': return 200,service.archives_prepare()
        if parts==['v1','archives','delete'] and method=='POST': return 202,service.archives_delete(self.body())
        if parts==['v1','settings'] and method=='GET': return 200,service.settings()
        if parts==['v1','settings'] and method=='PATCH': return 200,service.settings(self.body())
        if parts==['v1','refresh'] and method=='POST': return 202,service.refresh()
        if parts==['v1','diagnostics'] and method=='GET': return 200,service.diagnostics()
        if len(parts)==4 and parts[:2]==['v1','channels'] and parts[3]=='notifications':
            if method=='GET': return 200,service.channel_options(parts[2])
            if method=='PATCH': return 200,service.channel_options(parts[2],self.body())
        if len(parts)==4 and parts[:2]==['v1','watches']:
            if method=='PUT':
                body=self.body()
                if set(body)!={'enabled'}: raise Problem(400,cfg.ERR_EXPECTED_ENABLED)
                return 200,service.watches_update(parts[2],parts[3],body['enabled'])
            if method=='DELETE': return 200,service.watches_update(parts[2],parts[3],False)
        if len(parts)==3 and parts[:2]==['v1','watches'] and method=='DELETE': return 200,service.clear_watches(parts[2])
        if parts==['v1','watches'] and method=='GET':
            data=service.snapshots(); return 200,{'channels':[{'id':x['id'],'login':x['login'],'alerts':x['alerts'],'rewards':[r for r in x['rewards'] if r['tracked']]} for x in data if any(r['tracked'] for r in x['rewards'])]}
        if parts==['v1','miner','restart'] and method=='POST':
            service.docker('restart','--time','20',service.MINER); return 200,{'ok':True}
        if parts==['v1','miner','logs'] and method=='GET':
            q=parse_qs(u.query); v=q.get('lines',['100'])
            if len(v)!=1 or not v[0].isascii() or not v[0].isdigit() or not 1<=int(v[0])<=2000: raise Problem(400,cfg.ERR_LINES_RANGE.format(max=2000))
            sources=q.get('source',['docker'])
            if len(sources)!=1 or sources[0] not in ('docker','file'): raise Problem(400,cfg.ERR_LOG_SOURCE)
            # Logs may contain secrets. Access is only through the API key.
            if sources[0]=='file':
                try: result=json.loads(service.docker('exec',service.MINER,'python','-c',service.FILE_LOG,v[0]))
                except (ValueError,TypeError): raise Problem(503,cfg.ERR_INVALID_LOG_RESPONSE)
                return 200,{'source':'file','lines':int(v[0]),**result}
            return 200,{'source':'docker','lines':int(v[0]),'logs':service.docker('logs','--tail',v[0],service.MINER,logs=True)}
        raise Problem(404,cfg.ERR_ENDPOINT_NOT_FOUND)
    def dispatch(self):
        try:
            # Single auth gate: validate X-API-Key before importing profiles or
            # touching profile lock/recovery, so unauthenticated requests have no side effects.
            if not hmac.compare_digest(self.headers.get('X-API-Key','').encode(),KEY.encode()): raise Problem(401,cfg.ERR_INVALID_API_KEY)
            from app.services import profiles
            u=urlsplit(self.path); parts=[unquote(x) for x in u.path.strip('/').split('/')]
            if needs_profile_lock(self.command, parts):
                with profiles.lock():
                    profiles.recover()
                    status,data=self.handle_request()
            else:
                status,data=self.handle_request()
            self.respond(status,data)
        except Problem as e: self.respond(e.status,{'error':e.msg})
        except Exception as e:
            traceback.print_exc(file=sys.stderr)
            self.respond(500,{'error':cfg.ERR_INTERNAL.format(error_type=type(e).__name__)})
    do_GET=do_POST=do_PUT=do_PATCH=do_DELETE=dispatch

class BoundedHTTPServer(ThreadingHTTPServer):
    """Threading server with a hard cap on concurrently served requests.

    Requests beyond ``max_concurrent`` are answered with a minimal 503 and
    closed immediately instead of queueing an unbounded number of threads.
    """
    daemon_threads = True
    max_concurrent = MAX_CONCURRENT_REQUESTS

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._slots = threading.BoundedSemaphore(self.max_concurrent)

    def process_request(self, request, client_address):
        if not self._slots.acquire(blocking=False):
            self._reject(request)
            return
        try:
            super().process_request(request, client_address)
        except BaseException:
            # Thread creation failed: give the slot back before propagating.
            self._slots.release()
            raise

    def process_request_thread(self, request, client_address):
        try:
            super().process_request_thread(request, client_address)
        finally:
            self._slots.release()

    def _reject(self, request):
        body=json.dumps({'error':SERVER_BUSY_MSG},ensure_ascii=False).encode()
        head=(b'HTTP/1.1 503 Service Unavailable\r\n'
              b'Content-Type: application/json; charset=utf-8\r\n'
              b'Content-Length: '+str(len(body)).encode()+b'\r\n'
              b'Cache-Control: no-store\r\n'
              b'X-Content-Type-Options: nosniff\r\n'
              b'Referrer-Policy: no-referrer\r\n'
              b'X-Frame-Options: DENY\r\n'
              b"Content-Security-Policy: default-src 'none'\r\n"
              b'Connection: close\r\n\r\n')
        try: request.sendall(head+body)
        except OSError: pass
        finally: self.shutdown_request(request)


if __name__=='__main__':
    threading.Thread(target=service.reconciler_loop,name='miner-reconciler',daemon=True).start()
    BoundedHTTPServer((cfg.API_HOST,cfg.API_PORT),Handler).serve_forever()
