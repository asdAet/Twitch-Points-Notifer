"""Application service for the miner configuration, lists, snapshots and archives."""
import os
os.umask(0o077)
import ast
from datetime import datetime, timezone
import fcntl
import hmac
import io
import json
import re
import select
import sqlite3
import subprocess
import secrets
import time
import sys
from contextlib import contextmanager
import threading
import tokenize

from app import config as cfg
from app.infrastructure.miner_scripts import LOG_PATH

CONFIG = os.getenv('MINER_CONFIG', cfg.MINER_CONFIG)
DB = os.getenv('BOT_DB', cfg.BOT_DB)
MINER = os.getenv('MINER_CONTAINER', cfg.MINER_CONTAINER)
OPTIONS = ('make_predictions', 'follow_raid', 'claim_drops', 'watch_streak')
LOCK = threading.Lock()
LOGIN = re.compile(r'[a-zA-Z0-9_]{1,25}\Z', re.ASCII)

class Problem(Exception):
    def __init__(self, status, msg): self.status, self.msg = status, msg

def _rewrite(f, data):
    # In-place rewrite; never rename/replace (run.py is bind-mounted by inode).
    f.seek(0); f.write(data); f.truncate(); f.flush(); os.fsync(f.fileno())

def write_inplace(f, old, new):
    """Rewrite an already-open file in place, fsync, verify, roll back on failure.

    On re-read mismatch or OSError, restore ``old`` with the same sequence and
    raise ``Problem(503, ...)`` or re-raise the original ``OSError``.
    """
    try:
        _rewrite(f, new)
        f.seek(0); actual = f.read()
    except OSError:
        _restore_inplace(f, old); raise
    if actual != new:
        _restore_inplace(f, old)
        raise Problem(503, cfg.ERR_WRITE_VERIFICATION)

def _restore_inplace(f, data):
    try: _rewrite(f, data)
    except OSError: pass

def login_value(value):
    if not isinstance(value, str) or not LOGIN.fullmatch(value):
        raise Problem(400, cfg.ERR_INVALID_LOGIN)
    return value.lower()

def safe_int(value, default):
    """int(value); return default for non-numeric or overflow values instead of raising."""
    try:
        return int(value)
    except (TypeError, ValueError, OverflowError):
        return default

def offset(lines, line, col):
    bom = 3 if line == 1 and lines and lines[0].startswith(b'\xef\xbb\xbf') else 0
    return sum(len(x) for x in lines[:line-1]) + col + bom

def bounds(lines, node):
    return offset(lines,node.lineno,node.col_offset),offset(lines,node.end_lineno,node.end_col_offset)

def ident(node, name): return isinstance(node, ast.Name) and node.id == name

def parse_config(data):
    try:
        encoding, _ = tokenize.detect_encoding(io.BytesIO(data).readline)
        if encoding not in ('utf-8', 'utf-8-sig'):
            raise Problem(409, cfg.ERR_ENCODING)
        tree = ast.parse(data)
    except (UnicodeDecodeError, SyntaxError, LookupError, ValueError):
        raise Problem(409, cfg.ERR_INVALID_PYTHON)
    lines=data.splitlines(keepends=True)
    candidates=[]
    for n in ast.walk(tree):
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr=='mine' and ident(n.func.value,'twitch_miner'):
            v=n.args[0] if n.args else next((k.value for k in n.keywords if k.arg=='streamers'),None)
            if isinstance(v, ast.List): candidates.append(v)
    if len(candidates)!=1: raise Problem(409, cfg.ERR_EXPECTED_LIST)
    lst=candidates[0]; items=[]; seen=set()
    for n in lst.elts:
        if not isinstance(n,ast.Call) or not ident(n.func,'Streamer') or not n.args or not isinstance(n.args[0],ast.Constant) or not isinstance(n.args[0].value,str):
            raise Problem(409,cfg.ERR_UNSUPPORTED_LIST_ITEM)
        try: login=login_value(n.args[0].value)
        except Problem: raise Problem(409,cfg.ERR_INVALID_CHANNEL_NAME)
        if login in seen: raise Problem(409,cfg.ERR_DUPLICATE_CHANNEL.format(login=login))
        seen.add(login)
        st=next((k.value for k in n.keywords if k.arg=='settings'),None)
        settings={key:None for key in OPTIONS}
        if isinstance(st,ast.Call) and ident(st.func,'StreamerSettings'):
            setting_names=[]
            for k in st.keywords:
                if k.arg in OPTIONS and isinstance(k.value,ast.Constant) and type(k.value.value) is bool: settings[k.arg]=k.value.value
                if k.arg in OPTIONS:
                    if k.arg in setting_names:
                        raise Problem(409, cfg.ERR_DUPLICATE_SETTING.format(field=k.arg))
                    setting_names.append(k.arg)
        items.append({'login':login,'settings':settings,'node':n,'settings_node':st})
    return lines,lst,items

def commas(data, start, end):
    # The gap between two complete list elements (or an element and "]") can only
    # contain whitespace, comments, line continuations and top-level commas.
    # Scan bytes directly: tokenize behaves differently across Python versions.
    found=[]; i=start
    while i<end:
        ch=data[i:i+1]
        if ch==b'#':
            nl=data.find(b'\n',i,end)
            i=end if nl<0 else nl+1
            continue
        if ch==b',': found.append(i)
        elif ch not in b' \t\r\n\x0c\\':
            raise Problem(409,cfg.ERR_UNSUPPORTED_LIST_FORMAT)
        i+=1
    return found

def modify(data, method, name=None, payload=None):
    lines,lst,items=parse_config(data); payload=payload or {}
    valid={'login',*OPTIONS}
    if set(payload)-valid: raise Problem(400,cfg.ERR_UNKNOWN_FIELDS.format(fields=', '.join(sorted(set(payload)-valid))))
    for k in OPTIONS:
        if k in payload and type(payload[k]) is not bool: raise Problem(400,cfg.ERR_FIELD_BOOL.format(field=k))
    entries={x['login']:x for x in items}; changes=[]
    if method=='add':
        new=login_value(payload.get('login'))
        if new in entries: raise Problem(409,cfg.ERR_CHANNEL_EXISTS)
        settings={k:payload.get(k, k!='make_predictions') for k in OPTIONS}
        init='Streamer('+json.dumps(new)+', settings=StreamerSettings('+', '.join(f'{k}={settings[k]}' for k in OPTIONS)+'))'
        _,end=bounds(lines,lst); close=end-1
        if items:
            last_end=bounds(lines,items[-1]['node'])[1]
            if not commas(data,last_end,close): changes.append((last_end,last_end,b','))
            start=bounds(lines,items[-1]['node'])[0]
            before=data[data.rfind(b'\n',0,start)+1:start]
            indent=before if not before.strip() else b'    '
        else: indent=b'    '
        changes.append((close,close,b'\n'+indent+init.encode()+b',\n'))
    else:
        name=login_value(name)
        if name not in entries: raise Problem(404,cfg.ERR_CHANNEL_NOT_FOUND)
        item=entries[name]; node=item['node']; start,end=bounds(lines,node)
        if method=='delete':
            index=items.index(item); close=bounds(lines,lst)[1]-1
            after=bounds(lines,items[index+1]['node'])[0] if index+1<len(items) else close
            c=commas(data,end,after)
            if c: changes.extend([(start,end,b''),(c[0],c[0]+1,b'')])
            elif index>0:
                prev_end=bounds(lines,items[index-1]['node'])[1]; c=commas(data,prev_end,start)
                if not c: raise Problem(409,cfg.ERR_LIST_SEPARATOR)
                changes.extend([(start,end,b''),(c[-1],c[-1]+1,b'')])
            else: changes.append((start,end,b''))
        else:
            if not payload: raise Problem(400,cfg.ERR_NO_FIELDS)
            if 'login' in payload:
                new=login_value(payload['login'])
                if new!=name and new in entries: raise Problem(409,cfg.ERR_CHANNEL_EXISTS)
                a,b=bounds(lines,node.args[0]); changes.append((a,b,json.dumps(new).encode()))
            wanted={k:v for k,v in payload.items() if k in OPTIONS}
            if wanted:
                st=item['settings_node']
                if st is None:
                    # Older run.py files may omit settings entirely.  Add one
                    # keyword to the existing Streamer call instead of
                    # creating a second Streamer line or a duplicate channel.
                    call_end=bounds(lines,node)[1]-1
                    args = [x for x in node.args]
                    keywords = [x for x in node.keywords]
                    if keywords:
                        last = bounds(lines, keywords[-1].value)[1]
                        if not commas(data,last,call_end):
                            changes.append((last,last,b','))
                    elif args:
                        last = bounds(lines,args[-1])[1]
                        if not commas(data,last,call_end):
                            changes.append((last,last,b','))
                    fields=', '.join(f'{k}={v}' for k,v in wanted.items())
                    changes.append((call_end,call_end,(' settings=StreamerSettings('+fields+')').encode()))
                    st = None
                if st is None:
                    # The insertion above is intentionally the only edit for
                    # a missing settings object.
                    pass
                elif not isinstance(st,ast.Call) or not ident(st.func,'StreamerSettings') or any(k.arg is None for k in st.keywords):
                    raise Problem(409,cfg.ERR_UNSUPPORTED_SETTINGS)
                else:
                    kws={k.arg:k for k in st.keywords}; missing=[]
                    for k,v in wanted.items():
                        if k in kws:
                            old=kws[k].value
                            if not isinstance(old,ast.Constant) or type(old.value) is not bool: raise Problem(409,cfg.ERR_SETTING_NOT_BOOL.format(field=k))
                            a,b=bounds(lines,old); changes.append((a,b,str(v).encode()))
                        else: missing.append(f'{k}={v}')
                    if missing:
                        _,endst=bounds(lines,st); pos=endst-1
                        existing=st.keywords[-1].value if st.keywords else (st.args[-1] if st.args else None)
                        if existing is not None:
                            last=bounds(lines,existing)[1]
                            if not commas(data,last,pos): changes.append((last,last,b','))
                        # Keep the edit compact and avoid adding a stray
                        # standalone line inside StreamerSettings.
                        changes.append((pos,pos,(', '.join(missing)).encode()))
    for a,b,value in sorted(changes,key=lambda x:(x[0],len(x[2])),reverse=True): data=data[:a]+value+data[b:]
    parse_config(data)
    return data

def config(action='list', name=None, payload=None, sync=True):
    # In-place write is required: miner bind-mounts this single file by inode.
    with LOCK:
        try:
            with open(CONFIG,'r+b' if action!='list' else 'rb') as f:
                fcntl.flock(f,fcntl.LOCK_EX if action!='list' else fcntl.LOCK_SH)
                old=f.read(); _,_,items=parse_config(old)
                if action=='list':
                    return [{'login':i['login'],'settings':i['settings']} for i in items]
                new=modify(old,action,name,payload)
                f.seek(0)
                if f.read()!=old: raise Problem(409,cfg.ERR_CHANGED_CONCURRENTLY)
                write_inplace(f, old, new)
                if not sync:
                    return {'ok':True,'restart_required':True}
                try:
                    if action == 'add':
                        sync_miner_watchlist(payload['login'], True)
                    elif action == 'delete':
                        sync_miner_watchlist(name, False)
                    elif action == 'edit':
                        old_login = login_value(name)
                        new_login = login_value((payload or {}).get('login', old_login))
                        sync_miner_watchlist(old_login, True, new_login)
                except Problem:
                    # Keep the file and the canonical list in sync.  If the
                    # database side cannot be updated, restore the original
                    # inode contents before reporting the failure.
                    try: write_inplace(f, old, old)
                    except (OSError, Problem): pass
                    raise
                except Exception:
                    try: write_inplace(f, old, old)
                    except (OSError, Problem): pass
                    raise Problem(503, cfg.ERR_UPDATE_WATCHLIST)
                return {'ok':True,'restart_required':True}
        except FileNotFoundError: raise Problem(503,cfg.ERR_MINER_NOT_MOUNTED)
        except OSError: raise Problem(503,cfg.ERR_MINER_ACCESS)

def snapshots(login=None):
    c=None
    try:
        c=sqlite3.connect('file:'+DB+'?mode=ro',uri=True,timeout=10); c.row_factory=sqlite3.Row
        with c:
            sql="SELECT id,login,balance,balance_at,rewards_at,alerts FROM channels WHERE login<>''"
            args=()
            if login: sql+=' AND login=? COLLATE NOCASE'; args=(login_value(login),)
            ch=c.execute(sql+' ORDER BY login',args).fetchall(); result=[]
            from app.infrastructure.storage import Storage
            for row in ch:
                v=dict(row); v['alerts']=bool(v['alerts'])
                v['rewards']=[dict(r) for r in c.execute('''SELECT r.id,r.title,r.cost,r.enabled,r.present,
                    r.paused,r.in_stock,(w.reward_id IS NOT NULL) AS tracked,w.fired FROM rewards r
                    LEFT JOIN watches w ON w.channel_id=r.channel_id AND w.reward_id=r.id
                    WHERE r.channel_id=? AND (r.present=1 OR w.reward_id IS NOT NULL)
                    ORDER BY r.title COLLATE NOCASE''',(row['id'],))]
                for r in v['rewards']:
                    for k in ('enabled','present','paused','in_stock','tracked'): r[k]=bool(r[k])
                    r['fired']=bool(r['fired']) if r['fired'] is not None else None
                v['shortage']=Storage.shortage(c,row['id'],row['balance'],row['alerts'])
                result.append(v)
        return result
    except sqlite3.Error: raise Problem(503,cfg.ERR_DB_UNAVAILABLE)
    finally:
        if c is not None: c.close()

@contextmanager
def write_db():
    # Same schema, locks, queue and evaluation used by the Telegram bot.
    from app.infrastructure.storage import Storage
    if not os.path.isfile(DB): raise Problem(503, cfg.ERR_DB_UNAVAILABLE)
    c=sqlite3.connect('file:'+DB+'?mode=rw',uri=True,timeout=15); c.row_factory=sqlite3.Row
    try:
        c.execute('BEGIN IMMEDIATE')
        yield c,Storage
        c.commit()
    except sqlite3.Error:
        c.rollback(); raise Problem(503,cfg.ERR_DB_ERROR)
    except BaseException:
        c.rollback(); raise
    finally: c.close()

@contextmanager
def read_db():
    # Read-only connection for GET routes: no write lock, no schema changes.
    from app.infrastructure.storage import Storage
    if not os.path.isfile(DB): raise Problem(503, cfg.ERR_DB_UNAVAILABLE)
    try:
        c=sqlite3.connect('file:'+DB+'?mode=ro',uri=True,timeout=10); c.row_factory=sqlite3.Row
    except sqlite3.Error: raise Problem(503,cfg.ERR_DB_UNAVAILABLE)
    try:
        yield c,Storage
    except sqlite3.Error: raise Problem(503,cfg.ERR_DB_UNAVAILABLE)
    finally: c.close()

def find_channel(c,name):
    name=login_value(name)
    rows=c.execute('SELECT * FROM channels WHERE login=? COLLATE NOCASE',(name,)).fetchall()
    if not rows: raise Problem(404,cfg.ERR_CHANNEL_DATA_MISSING)
    if len(rows)!=1: raise Problem(409,cfg.ERR_DUPLICATE_SNAPSHOTS)
    return rows[0]

def watches_update(name,reward_id,enabled):
    if type(enabled) is not bool: raise Problem(400,cfg.ERR_ENABLED_BOOL)
    if not isinstance(reward_id,str) or not reward_id or len(reward_id)>200: raise Problem(400,cfg.ERR_INVALID_REWARD_ID)
    with write_db() as (c,storage):
        ch=find_channel(c,name); cid=ch['id']
        reward=c.execute('SELECT present FROM rewards WHERE channel_id=? AND id=?',(cid,reward_id)).fetchone()
        selected=c.execute('SELECT 1 FROM watches WHERE channel_id=? AND reward_id=?',(cid,reward_id)).fetchone()
        if enabled:
            if not reward or not reward['present']: raise Problem(404,cfg.ERR_REWARD_MISSING)
            if not selected:
                c.execute("INSERT INTO watches(channel_id,reward_id,watch_token) VALUES(?,?,lower(hex(randomblob(16))))",(cid,reward_id))
                storage.init_watch_state(c,cid,reward_id)
                storage.reevaluate_channel(c,cid,reset=storage.aggregate(c,cid)[1])
        else:
            c.execute('DELETE FROM watches WHERE channel_id=? AND reward_id=?',(cid,reward_id))
            c.execute('DELETE FROM outbox WHERE channel_id=? AND reward_id=?',(cid,reward_id))
            if selected and storage.aggregate(c,cid)[1]: storage.reevaluate_channel(c,cid,reset=True)
        return {'ok':True,'enabled':enabled}

def clear_watches(name):
    with write_db() as (c,storage):
        ch=find_channel(c,name); cid=ch['id']
        num=c.execute('DELETE FROM watches WHERE channel_id=?',(cid,)).rowcount
        c.execute('DELETE FROM outbox WHERE channel_id=?',(cid,))
        return {'ok':True,'removed':num}

def channel_options(name,payload=None):
    # GET (payload is None) only reads; PATCH needs BEGIN IMMEDIATE.
    db = write_db() if payload is not None else read_db()
    with db as (c,storage):
        ch=find_channel(c,name); cid=ch['id']
        if payload is not None:
            allowed={'alerts','retention','aggregate_shortage','online_only'}
            if not isinstance(payload,dict) or not payload or set(payload)-allowed:
                raise Problem(400,cfg.ERR_EXPECTED_OPTIONS)
            if 'alerts' in payload and type(payload['alerts']) is not bool:
                raise Problem(400,cfg.ERR_ALERTS_BOOL)
            for key in ('retention','aggregate_shortage','online_only'):
                if key in payload and payload[key] not in ('no','yes','inherit'):
                    raise Problem(400,cfg.ERR_OPTION_MODE.format(key=key))
            if 'alerts' in payload:
                c.execute('UPDATE channels SET alerts=? WHERE id=?',(int(payload['alerts']),cid))
                if not payload['alerts']: c.execute('DELETE FROM outbox WHERE channel_id=?',(cid,))
                storage.evaluate(c,cid)
            for key in ('retention','aggregate_shortage','online_only'):
                if key in payload: storage.set_channel_mode(c,cid,key,payload[key])
            ch=find_channel(c,name)
        mode,effective=storage.retention(c,cid)
        aggregate_mode,aggregate_effective=storage.aggregate(c,cid)
        online_mode,online_effective=storage.online_only(c,cid)
        return {'login':ch['login'],'alerts':bool(ch['alerts']),
                'retention':mode,'retain_effective':effective,
                'aggregate_shortage':aggregate_mode,'aggregate_effective':aggregate_effective,
                'online_only':online_mode,'online_only_effective':online_effective}

def settings(payload=None):
    # GET (payload is None) only reads; PATCH needs BEGIN IMMEDIATE.
    db = write_db() if payload is not None else read_db()
    with db as (c,storage):
        if payload is not None:
            allowed={'interval','retention_global','aggregate_shortage_global','hide_default_rewards','online_only_global','reward_availability_global','reward_price_global'}
            if not isinstance(payload,dict) or not payload or set(payload)-allowed:
                raise Problem(400,cfg.ERR_INVALID_SETTINGS)
            if 'interval' in payload and (type(payload['interval']) is not int or not 1<=payload['interval']<=999999999):
                raise Problem(400,cfg.ERR_INTERVAL_RANGE.format(min=1,max=999999999))
            for key in allowed-{'interval'}:
                if key in payload and payload[key] not in ('no','yes'):
                    raise Problem(400,cfg.ERR_FLAG_MODE.format(key=key))
            if 'interval' in payload:
                storage.put(c,'interval',payload['interval']); storage.put(c,'refresh_request',time.time_ns())
            for key in ('retention_global','aggregate_shortage_global','online_only_global'):
                if key in payload: storage.set_global_mode(c,key,payload[key])
            for key in ('reward_availability_global','reward_price_global'):
                if key in payload: storage.set_reward_notify_global(c,key,payload[key])
            if 'hide_default_rewards' in payload: storage.put(c,'hide_default_rewards',payload['hide_default_rewards'])
        def flag(key, default):
            value=storage.get(c,key,default)
            return value if value in ('yes','no') else default
        return {'interval':safe_int(storage.get(c,'interval',str(cfg.DEFAULT_INTERVAL_SECONDS)),cfg.DEFAULT_INTERVAL_SECONDS),
                'retention_global':storage.get(c,'retention_global',cfg.DEFAULT_RETENTION_GLOBAL),
                'aggregate_shortage_global':storage.get(c,'aggregate_shortage_global',cfg.DEFAULT_AGGREGATE_SHORTAGE_GLOBAL),
                'hide_default_rewards':storage.get(c,'hide_default_rewards',cfg.DEFAULT_HIDE_DEFAULT_REWARDS),
                'online_only_global':storage.get(c,'online_only_global',cfg.DEFAULT_ONLINE_ONLY_GLOBAL),
                'reward_availability_global':flag('reward_availability_global',cfg.DEFAULT_REWARD_AVAILABILITY_GLOBAL),
                'reward_price_global':flag('reward_price_global',cfg.DEFAULT_REWARD_PRICE_GLOBAL)}

def refresh():
    with write_db() as (c,storage):
        storage.put(c,'refresh_request',time.time_ns())
        return {'ok':True,'status':'requested','scan_seq':safe_int(storage.get(c,'scan_seq','0'),0)}

def diagnostics():
    with read_db() as (c,storage):
        status=storage.get(c,'source_status','waiting')
        heartbeat=storage.get(c,'heartbeat','')
        if heartbeat:
            try:
                hb, interval = storage.heartbeat(c)
                if time.time()-hb > storage.stale_after(interval): status='collector_stale'
            except (TypeError, ValueError, OverflowError): status='collector_invalid_heartbeat'
        try: keep=max(0,int(os.environ.get('LOG_RETENTION_DAYS',str(cfg.LOG_RETENTION_DAYS))))
        except ValueError: keep=cfg.LOG_RETENTION_DAYS
        return {'source_status':status,'last_check':storage.get(c,'last_check'),
                'last_data':storage.get(c,'last_data'),'parse_errors':safe_int(storage.get(c,'parse_errors','0'),0),
                'caught_up':storage.get(c,'caught_up')=='1','scan_seq':safe_int(storage.get(c,'scan_seq','0'),0),
                'outbox_count':c.execute('SELECT count(*) FROM outbox').fetchone()[0],
                'delete_result':storage.get(c,'delete_result'),'log_retention_days':keep}

def validate_archive_entries(entries):
    if not isinstance(entries,list): raise Problem(503,cfg.ERR_INVALID_ARCHIVE_METADATA)
    for e in entries:
        if not isinstance(e,dict) or not re.fullmatch(r'[A-Za-z0-9_.-]+\.log\.\d{4}-\d{2}-\d{2}',str(e.get('name',''))):
            raise Problem(503,cfg.ERR_INVALID_ARCHIVE_METADATA)
        if any(type(e.get(k)) is not int or e[k]<0 for k in ('dev','ino','mtime','size')):
            raise Problem(503,cfg.ERR_INVALID_ARCHIVE_METADATA)
    return entries

def archive_entries(c,storage):
    try: entries=json.loads(storage.get(c,'archive_entries','[]'))
    except ValueError: raise Problem(503,cfg.ERR_INVALID_ARCHIVE_METADATA)
    return validate_archive_entries(entries)

def archives_prepare():
    # Only request deletion from a collector that supports the confirmed protocol.
    try:
        import collector
        if getattr(collector,'DELETE_PROTOCOL',0) < 2:
            raise Problem(409,cfg.ERR_DYNAMIC_DELETE_UNSUPPORTED)
    except ImportError: raise Problem(409,cfg.ERR_DYNAMIC_DELETE_UNSUPPORTED)
    with write_db() as (c,storage):
        if storage.get(c,'source_status')!='ok': raise Problem(409,cfg.ERR_REFRESH_BEFORE_DELETE)
        entries=archive_entries(c,storage)
        if not entries: raise Problem(404,cfg.ERR_NO_ARCHIVES)
        token=secrets.token_urlsafe(24)
        storage.put(c,'api_archive_confirm',json.dumps({'token':token,'expires':time.time()+300,'entries':entries}))
        return {'token':token,'expires_in_seconds':300,'archives':[{'name':x['name'],'size':x['size']} for x in entries]}

def archives_delete(payload):
    if set(payload)!={'token'} or not isinstance(payload['token'],str): raise Problem(400,cfg.ERR_EXPECTED_TOKEN)
    with write_db() as (c,storage):
        try: saved=json.loads(storage.get(c,'api_archive_confirm','{}'))
        except ValueError: saved={}
        expected=saved.get('token',''); expires=saved.get('expires',0)
        if not isinstance(expected,str) or not expected or not isinstance(expires,(int,float)) or expires<time.time() or not hmac.compare_digest(payload['token'].encode(),expected.encode()):
            raise Problem(409,cfg.ERR_CONFIRMATION_INVALID)
        if storage.get(c,'delete_requested','0')=='1': raise Problem(409,cfg.ERR_DELETE_PENDING)
        entries=saved.get('entries')
        if not isinstance(entries,list) or not entries: raise Problem(409,cfg.ERR_NO_CONFIRMED_ARCHIVES)
        storage.put(c,'archive_delete_payload',json.dumps(entries)); storage.put(c,'delete_requested','1')
        storage.put(c,'delete_request_token',secrets.token_hex(16))
        storage.put(c,'delete_result',cfg.DELETE_REQUESTED_VIA_API); storage.put(c,'api_archive_confirm','')
        return {'ok':True,'status':'queued','count':len(entries)}

def archives_list():
    with read_db() as (c,storage):
        entries=archive_entries(c,storage)
        return {'archives':[{'name':x['name'],'size':x['size']} for x in entries],
                'delete_requested':storage.get(c,'delete_requested','0')=='1','delete_result':storage.get(c,'delete_result')}


def list_table(c):
    # One row per canonical login: moving lists is a single atomic update.
    c.execute("""CREATE TABLE IF NOT EXISTS watchlist_names (
        login TEXT PRIMARY KEY COLLATE NOCASE,
        list TEXT NOT NULL CHECK(list IN ('white','black','none'))
    )""")
    schema=c.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name='watchlist_names'").fetchone()[0]
    if "'none'" not in schema:
        # Upgrade the previously published two-list draft, preserving every row.
        columns=[row[1] for row in c.execute('PRAGMA table_info(watchlist_names)')]
        if columns!=['login','list']: raise Problem(409,cfg.ERR_UNSUPPORTED_WATCHLIST)
        c.execute('ALTER TABLE watchlist_names RENAME TO watchlist_names_old')
        c.execute("CREATE TABLE watchlist_names (login TEXT PRIMARY KEY COLLATE NOCASE, list TEXT NOT NULL CHECK(list IN ('white','black','none')))")
        c.execute('INSERT INTO watchlist_names SELECT login,list FROM watchlist_names_old')
        c.execute('DROP TABLE watchlist_names_old')

    _twh_white_order_schema(c)

def sync_miner_watchlist(old_login, in_miner, new_login=None):
    """Apply the miner/list invariant in one SQLite transaction.

    A miner channel is always white-listed.  A channel removed from run.py is
    always black-listed.  A rename is treated as remove-old + add-new.
    """
    old_login = login_value(old_login)
    new_login = login_value(new_login) if new_login is not None else old_login
    with write_db() as (c, storage):
        list_table(c)
        c.execute("CREATE TABLE IF NOT EXISTS miner_config_state (login TEXT PRIMARY KEY COLLATE NOCASE)")
        if in_miner:
            if new_login != old_login:
                c.execute(
                    "INSERT INTO watchlist_names(login,list) VALUES(?, 'black') "
                    "ON CONFLICT(login) DO UPDATE SET list='black'", (old_login,)
                )
                c.execute("DELETE FROM miner_config_state WHERE login=?", (old_login,))
                storage.purge_channel(c, old_login)
            c.execute(
                "INSERT INTO watchlist_names(login,list) VALUES(?, 'white') "
                "ON CONFLICT(login) DO UPDATE SET list='white'", (new_login,)
            )
            c.execute("INSERT OR IGNORE INTO miner_config_state(login) VALUES(?)", (new_login,))
        else:
            c.execute(
                "INSERT INTO watchlist_names(login,list) VALUES(?, 'black') "
                "ON CONFLICT(login) DO UPDATE SET list='black'", (old_login,)
            )
            c.execute("DELETE FROM miner_config_state WHERE login=?", (old_login,))
            storage.purge_channel(c, old_login)

def sync_miner_state(logins):
    """Reconcile direct edits to run.py with the canonical list table."""
    current={login_value(x) for x in logins}
    with write_db() as (c, storage):
        list_table(c)
        c.execute("CREATE TABLE IF NOT EXISTS miner_config_state (login TEXT PRIMARY KEY COLLATE NOCASE)")
        previous={r['login'] for r in c.execute("SELECT login FROM miner_config_state")}
        for login in sorted(current):
            c.execute(
                "INSERT INTO watchlist_names(login,list) VALUES(?, 'white') "
                "ON CONFLICT(login) DO UPDATE SET list='white'", (login,)
            )
        for login in sorted(previous-current):
            c.execute(
                "INSERT INTO watchlist_names(login,list) VALUES(?, 'black') "
                "ON CONFLICT(login) DO UPDATE SET list='black'", (login,)
            )
            storage.purge_channel(c, login)
        c.execute("DELETE FROM miner_config_state")
        c.executemany("INSERT INTO miner_config_state(login) VALUES(?)", ((x,) for x in sorted(current)))

def sync_miner():
    """Explicitly reconcile run.py with the canonical list table.

    Reading run.py alone (``config('list')``) never mutates the database; only
    this function and the background reconciler apply the miner/list invariant.
    """
    with LOCK:
        try:
            with open(CONFIG,'rb') as f:
                fcntl.flock(f,fcntl.LOCK_SH); _,_,items=parse_config(f.read())
        except FileNotFoundError: raise Problem(503,cfg.ERR_MINER_NOT_MOUNTED)
        except OSError: raise Problem(503,cfg.ERR_MINER_ACCESS)
    sync_miner_state([i['login'] for i in items])
    return [{'login':i['login'],'settings':i['settings']} for i in items]

def miner_contains(name):
    name = login_value(name)
    return any(x['login'] == name for x in config())

def sync_interval(default=30):
    """MINER_SYNC_INTERVAL in seconds; invalid or non-positive values fall back to ``default``."""
    value = safe_int(os.environ.get('MINER_SYNC_INTERVAL'), default)
    return value if value > 0 else default

def reconcile_once():
    """One reconciler pass: apply the miner/list invariant for direct run.py edits.

    Runs under the same profile lock as API mutations so a concurrent profile
    switch or recovery cannot interleave with the reconciliation transaction.
    """
    from app.services import profiles
    with profiles.lock():
        profiles.recover()
        sync_miner()

def reconciler_loop(interval=None):
    """Background reconciler: never dies on a transient error, never logs secrets."""
    delay = sync_interval() if interval is None else interval
    while True:
        try:
            reconcile_once()
        except Exception as e:
            print(f'miner reconcile failed: {type(e).__name__}: {e}', file=sys.stderr, flush=True)
        time.sleep(delay)

# TWH_WHITE_ORDER_V1
def _twh_white_order_schema(c):
    c.execute("CREATE TABLE IF NOT EXISTS watchlist_white_sequence (id INTEGER PRIMARY KEY CHECK(id=1), value INTEGER NOT NULL)")
    c.execute("INSERT OR IGNORE INTO watchlist_white_sequence(id,value) VALUES(1,0)")
    c.execute("CREATE TABLE IF NOT EXISTS watchlist_white_order (login TEXT PRIMARY KEY COLLATE NOCASE, added_at TEXT NOT NULL, seq INTEGER NOT NULL UNIQUE)")
    c.execute("""CREATE TRIGGER IF NOT EXISTS twh_white_order_insert AFTER INSERT ON watchlist_names
    WHEN NEW.list='white' BEGIN
      UPDATE watchlist_white_sequence SET value=value+1 WHERE id=1;
      INSERT INTO watchlist_white_order(login,added_at,seq)
      VALUES(NEW.login,strftime('%Y-%m-%dT%H:%M:%fZ','now'),(SELECT value FROM watchlist_white_sequence WHERE id=1))
      ON CONFLICT(login) DO UPDATE SET added_at=excluded.added_at,seq=excluded.seq;
    END""")
    c.execute("""CREATE TRIGGER IF NOT EXISTS twh_white_order_to_white AFTER UPDATE OF list ON watchlist_names
    WHEN NEW.list='white' AND OLD.list<>'white' BEGIN
      UPDATE watchlist_white_sequence SET value=value+1 WHERE id=1;
      INSERT INTO watchlist_white_order(login,added_at,seq)
      VALUES(NEW.login,strftime('%Y-%m-%dT%H:%M:%fZ','now'),(SELECT value FROM watchlist_white_sequence WHERE id=1))
      ON CONFLICT(login) DO UPDATE SET added_at=excluded.added_at,seq=excluded.seq;
    END""")
    c.execute("""CREATE TRIGGER IF NOT EXISTS twh_white_order_from_white AFTER UPDATE OF list ON watchlist_names
    WHEN NEW.list<>'white' AND OLD.list='white' BEGIN
      DELETE FROM watchlist_white_order WHERE login=NEW.login;
    END""")
    c.execute("""CREATE TRIGGER IF NOT EXISTS twh_white_order_delete AFTER DELETE ON watchlist_names BEGIN
      DELETE FROM watchlist_white_order WHERE login=OLD.login;
    END""")


def lists_get():
    with write_db() as (c, _storage):
        list_table(c)
        result = {'white': [], 'black': []}
        for row in c.execute("SELECT w.login,w.list FROM watchlist_names AS w LEFT JOIN watchlist_white_order AS o ON o.login=w.login ORDER BY CASE WHEN w.list='white' THEN o.seq END DESC, w.login COLLATE NOCASE"):
            if row['list'] != 'none': result[row['list']].append(row['login'])
        return result

def white_dates_get():
    with write_db() as (c,_):
        list_table(c)
        return {r['login']:{'added_at':r['added_at'],'seq':r['seq']} for r in c.execute("SELECT o.login,o.added_at,o.seq FROM watchlist_white_order o JOIN watchlist_names w ON w.login=o.login WHERE w.list='white'")}

def white_dates_import(payload):
    # One-time migration of legacy userscript timestamps, only before first switch.
    values=payload.get('dates')
    if set(payload)!={'dates'} or not isinstance(values,dict): raise Problem(400,cfg.ERR_INVALID_WHITE_DATES)
    parsed=[]
    for name,ms in values.items():
        login=login_value(name)
        if type(ms) is not int or not 946684800000<=ms<=4102444800000: raise Problem(400,cfg.ERR_INVALID_WHITELIST_DATE)
        date=datetime.fromtimestamp(ms/1000,timezone.utc).isoformat(timespec='milliseconds').replace('+00:00','Z')
        parsed.append((login,date))
    with write_db() as (c,storage):
        active=storage.get(c,'channel_profile_active','')
        if active and storage.get(c,'channel_profile_date_migration_open','0')!='1': raise Problem(409,cfg.ERR_DATE_MIGRATION_CLOSED)
        list_table(c)
        for name,date in parsed:
            if not c.execute("SELECT 1 FROM watchlist_names WHERE login=? AND list='white'",(name,)).fetchone(): continue
            exists=c.execute('SELECT 1 FROM watchlist_white_order WHERE login=?',(name,)).fetchone()
            if exists: c.execute('UPDATE watchlist_white_order SET added_at=? WHERE login=?',(date,name))
            else:
                c.execute('UPDATE watchlist_white_sequence SET value=value+1 WHERE id=1')
                c.execute('INSERT INTO watchlist_white_order(login,added_at,seq) VALUES(?,?,(SELECT value FROM watchlist_white_sequence WHERE id=1))',(name,date))
    return {'ok':True}

def operations_table(c):
    c.execute('CREATE TABLE IF NOT EXISTS watchlist_operations (id TEXT PRIMARY KEY, login TEXT NOT NULL, list TEXT NOT NULL)')

def lists_put(name, payload):
    name = login_value(name)
    if set(payload) not in ({'list'}, {'list','operation_id'}) or payload['list'] not in ('white', 'black', None):
        raise Problem(400, cfg.ERR_EXPECTED_LIST_VALUE)
    op = payload.get('operation_id')
    if op is not None and (not isinstance(op,str) or not re.fullmatch(r'[a-zA-Z0-9_-]{1,128}',op)):
        raise Problem(400,cfg.ERR_INVALID_OPERATION_ID)
    value=payload['list'] or 'none'
    with write_db() as (c, storage):
        list_table(c)
        operations_table(c)
        # Idempotency is checked before any side effect: a replayed operation
        # must not delete the channel from run.py again after a manual re-add.
        if op:
            prior=c.execute('SELECT login,list FROM watchlist_operations WHERE id=?',(op,)).fetchone()
            if prior:
                if prior['login']!=name or prior['list']!=value: raise Problem(409,cfg.ERR_OPERATION_REUSED)
                return {'ok':True,'login':name,'list':payload['list'],'applied':False}
        # Moving a channel to the blacklist also removes it from the miner.
        # The file edit and the DB list/purge/operation update share one
        # transaction so a concurrent reader never observes a half-applied state.
        if value == 'black' and miner_contains(name):
            config('delete', name, sync=False)
        c.execute("INSERT INTO watchlist_names(login,list) VALUES(?,?) ON CONFLICT(login) DO UPDATE SET list=excluded.list", (name,value))
        if value == 'black':
            storage.purge_channel(c, name)
            c.execute("CREATE TABLE IF NOT EXISTS miner_config_state (login TEXT PRIMARY KEY COLLATE NOCASE)")
            c.execute("DELETE FROM miner_config_state WHERE login=?",(name,))
        applied = True
        if op:
            cur=c.execute('INSERT INTO watchlist_operations(id,login,list) VALUES(?,?,?) ON CONFLICT(id) DO NOTHING',(op,name,value))
            applied = cur.rowcount == 1
    return {'ok': True, 'login': name, 'list': payload['list'], 'applied':applied}

def lists_import(payload):
    """Merge imported names into the canonical lists (upsert, never a full replace).

    The userscript uploads large lists in chunks, so absent names must survive.
    """
    if set(payload) != {'white','black'}: raise Problem(400,cfg.ERR_EXPECTED_LISTS)
    white, black = payload['white'], payload['black']
    if not isinstance(white,list) or not isinstance(black,list) or len(white)+len(black)>1000:
        raise Problem(400,cfg.ERR_LIST_LIMIT)
    white = [login_value(x) for x in white]; black = [login_value(x) for x in black]
    if len(set(white))!=len(white) or len(set(black))!=len(black) or set(white)&set(black):
        raise Problem(400,cfg.ERR_DUPLICATE_NAMES)
    # Imported blacklist entries must also leave run.py, otherwise the
    # background reconciler would immediately whitelist them again.
    miner_logins={x['login'] for x in config()} if black else set()
    with write_db() as (c,storage):
        list_table(c)
        c.execute("CREATE TABLE IF NOT EXISTS miner_config_state (login TEXT PRIMARY KEY COLLATE NOCASE)")
        previous={r['login']:r['list'] for r in c.execute(
            'SELECT login,list FROM watchlist_names WHERE login IN (%s)' %
            ','.join('?'*len(black)), black)} if black else {}
        for name in black:
            if name in miner_logins:
                config('delete', name, sync=False)
        c.executemany('INSERT INTO watchlist_names(login,list) VALUES(?,?) '
                      'ON CONFLICT(login) DO UPDATE SET list=excluded.list',
                      [(x,'white') for x in white]+[(x,'black') for x in black])
        # Purge data only for channels that actually became blacklist members.
        for name in black:
            if previous.get(name) != 'black':
                storage.purge_channel(c, name)
            if name in miner_logins:
                c.execute("DELETE FROM miner_config_state WHERE login=?",(name,))
    return lists_get()

def online_status():
    try:
        with read_db() as (c,storage):
            running=storage.get(c,'online_source_ok','0')=='1' and storage.get(c,'source_status')=='ok' and storage.get(c,'caught_up')=='1'
            if running:
                try:
                    heartbeat,interval=storage.heartbeat(c)
                    running=time.time()-heartbeat < storage.stale_after(interval)
                except (TypeError,ValueError,OverflowError):
                    running=False
            data=[dict(r) for r in c.execute('SELECT login,state,observed_at FROM channel_online WHERE collected_at >= ? ORDER BY login',(time.time()-3600,))] if running else []
    except sqlite3.OperationalError:
        # Schema is created by Storage; a request may arrive before the first migration.
        return {'channels':[],'source_ready':False}
    return {'channels':data,'source_ready':running}

def read_bounded(stream, limit, deadline):
    """Read raw fd/file ``stream`` incrementally until EOF; cap output and honor absolute ``deadline``.

    Raises ``Problem(503, ...)`` if output exceeds ``limit`` bytes;
    raises ``subprocess.TimeoutExpired`` if ``deadline`` (time.monotonic() seconds) is reached.
    """
    fd = stream if isinstance(stream, int) else stream.fileno()
    chunks=[]; total=0
    while True:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise subprocess.TimeoutExpired(cmd='read_bounded', timeout=max(0.0, remaining))
        ready,_,_ = select.select([fd], [], [], remaining)
        if not ready:
            raise subprocess.TimeoutExpired(cmd='read_bounded', timeout=remaining)
        data = os.read(fd, max(1, min(65536, limit - total + 1)))
        if not data: break
        chunks.append(data); total += len(data)
        if total > limit:
            raise Problem(503, cfg.ERR_OUTPUT_LIMIT.format(limit=limit))
    return b''.join(chunks)

def docker(*args, logs=False, limit=2*1024*1024):
    # Docker-доступ ограничивается правами на docker.sock на хосте.
    try:
        result=subprocess.run(
            ['docker',*args],
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT if logs else subprocess.PIPE,
            timeout=30,
            check=True,
        )
    except subprocess.CalledProcessError as e:
        raise Problem(503, cfg.ERR_DOCKER_FAILED) from e
    except subprocess.TimeoutExpired as e:
        raise Problem(503, cfg.ERR_DOCKER_UNAVAILABLE) from e
    except OSError as e:
        raise Problem(503, cfg.ERR_DOCKER_UNAVAILABLE) from e
    out=result.stdout or b''
    if len(out) > limit:
        raise Problem(503, cfg.ERR_OUTPUT_LIMIT.format(limit=limit))
    return out.decode('utf-8','replace')

# Read only a bounded suffix of the miner's active DEBUG log.
FILE_LOG = (
 r'''import os,sys,json,re
''' + LOG_PATH + r'''count=int(sys.argv[1]); limit=1024*1024
try:
 with open(path,'rb') as f:
  f.seek(0,2); size=f.tell(); start=max(0,size-limit); f.seek(start); data=f.read(limit)
except FileNotFoundError:
 print(json.dumps({'logs':'','truncated':False},ensure_ascii=False)); raise SystemExit(0)
if start:
 pos=data.find(b'\n'); data=data[pos+1:] if pos>=0 else b''
lines=data.decode('utf-8','replace').splitlines()
print(json.dumps({'logs':'\n'.join(lines[-count:]),'truncated':start>0 and len(lines)<count},ensure_ascii=False))
'''
)
