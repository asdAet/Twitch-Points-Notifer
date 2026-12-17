"""Local, API-key protected HTTP API for the miner configuration and bot snapshots."""
import os
os.umask(0o077)
import ast
from datetime import datetime, timezone
import fcntl
import hmac
import io
import json
import math
import re
import select
import sqlite3
import subprocess
import secrets
import time
import sys
import traceback
from contextlib import contextmanager
import threading
import tokenize
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, unquote, urlsplit

CONFIG = os.getenv('MINER_CONFIG', '/miner-config/run.py')
DB = os.getenv('BOT_DB', '/data/bot.sqlite3')
MINER = os.getenv('MINER_CONTAINER', 'miner')
KEY = os.environ['MINER_API_KEY']
if len(KEY) < 32: raise SystemExit('MINER_API_KEY must contain at least 32 characters')
OPTIONS = ('make_predictions', 'follow_raid', 'claim_drops', 'watch_streak')
LOCK = threading.Lock()
LOGIN = re.compile(r'[a-zA-Z0-9_]{1,25}\Z', re.ASCII)
PROFILE_MISMATCH_MSG = 'Профиль изменился. Обновите скрипт и проверьте несохранённые изменения.'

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
        raise Problem(503, 'Write verification failed; original contents restored')

def _restore_inplace(f, data):
    try: _rewrite(f, data)
    except OSError: pass

def login_value(value):
    if not isinstance(value, str) or not LOGIN.fullmatch(value):
        raise Problem(400, 'Invalid Twitch login; use 1–25 ASCII letters, digits or underscores')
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
            raise Problem(409, 'run.py source encoding is not supported for safe edits')
        tree = ast.parse(data)
    except (UnicodeDecodeError, SyntaxError, LookupError, ValueError):
        raise Problem(409, 'run.py is not valid Python')
    lines=data.splitlines(keepends=True)
    candidates=[]
    for n in ast.walk(tree):
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr=='mine' and ident(n.func.value,'twitch_miner'):
            v=n.args[0] if n.args else next((k.value for k in n.keywords if k.arg=='streamers'),None)
            if isinstance(v, ast.List): candidates.append(v)
    if len(candidates)!=1: raise Problem(409, 'Expected exactly one literal list in twitch_miner.mine(...)')
    lst=candidates[0]; items=[]; seen=set()
    for n in lst.elts:
        if not isinstance(n,ast.Call) or not ident(n.func,'Streamer') or not n.args or not isinstance(n.args[0],ast.Constant) or not isinstance(n.args[0].value,str):
            raise Problem(409,'Channel list contains an unsupported expression; no changes made')
        try: login=login_value(n.args[0].value)
        except Problem: raise Problem(409,'Invalid channel name in run.py')
        if login in seen: raise Problem(409,'Duplicate channel in run.py: '+login)
        seen.add(login)
        st=next((k.value for k in n.keywords if k.arg=='settings'),None)
        settings={key:None for key in OPTIONS}
        if isinstance(st,ast.Call) and ident(st.func,'StreamerSettings'):
            setting_names=[]
            for k in st.keywords:
                if k.arg in OPTIONS and isinstance(k.value,ast.Constant) and type(k.value.value) is bool: settings[k.arg]=k.value.value
                if k.arg in OPTIONS:
                    if k.arg in setting_names:
                        raise Problem(409, 'Duplicate StreamerSettings field: '+k.arg)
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
            raise Problem(409,'Unsupported formatting in channel list')
        i+=1
    return found

def modify(data, method, name=None, payload=None):
    lines,lst,items=parse_config(data); payload=payload or {}
    valid={'login',*OPTIONS}
    if set(payload)-valid: raise Problem(400,'Unknown fields: '+', '.join(sorted(set(payload)-valid)))
    for k in OPTIONS:
        if k in payload and type(payload[k]) is not bool: raise Problem(400,k+' must be boolean')
    entries={x['login']:x for x in items}; changes=[]
    if method=='add':
        new=login_value(payload.get('login'))
        if new in entries: raise Problem(409,'Channel already exists')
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
        if name not in entries: raise Problem(404,'Channel not found in run.py')
        item=entries[name]; node=item['node']; start,end=bounds(lines,node)
        if method=='delete':
            index=items.index(item); close=bounds(lines,lst)[1]-1
            after=bounds(lines,items[index+1]['node'])[0] if index+1<len(items) else close
            c=commas(data,end,after)
            if c: changes.extend([(start,end,b''),(c[0],c[0]+1,b'')])
            elif index>0:
                prev_end=bounds(lines,items[index-1]['node'])[1]; c=commas(data,prev_end,start)
                if not c: raise Problem(409,'Could not identify list separator')
                changes.extend([(start,end,b''),(c[-1],c[-1]+1,b'')])
            else: changes.append((start,end,b''))
        else:
            if not payload: raise Problem(400,'Provide at least one field')
            if 'login' in payload:
                new=login_value(payload['login'])
                if new!=name and new in entries: raise Problem(409,'Channel already exists')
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
                    raise Problem(409,'Unsupported StreamerSettings expression; no changes made')
                else:
                    kws={k.arg:k for k in st.keywords}; missing=[]
                    for k,v in wanted.items():
                        if k in kws:
                            old=kws[k].value
                            if not isinstance(old,ast.Constant) or type(old.value) is not bool: raise Problem(409,'Setting '+k+' is not a literal boolean')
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

def config(action='list', name=None, payload=None):
    # In-place write is required: miner bind-mounts this single file by inode.
    with LOCK:
        try:
            with open(CONFIG,'r+b' if action!='list' else 'rb') as f:
                fcntl.flock(f,fcntl.LOCK_EX if action!='list' else fcntl.LOCK_SH)
                old=f.read(); _,_,items=parse_config(old)
                if action=='list':
                    sync_miner_state([i['login'] for i in items])
                    return [{'login':i['login'],'settings':i['settings']} for i in items]
                new=modify(old,action,name,payload)
                f.seek(0)
                if f.read()!=old: raise Problem(409,'run.py changed concurrently; retry')
                write_inplace(f, old, new)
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
                    raise Problem(503, 'Cannot update whitelist/blacklist state')
                return {'ok':True,'restart_required':True}
        except FileNotFoundError: raise Problem(503,'Miner run.py is not mounted')
        except OSError: raise Problem(503,'Cannot access or write miner run.py; check permissions')

def snapshots(login=None):
    try:
        c=sqlite3.connect('file:'+DB+'?mode=ro',uri=True,timeout=10); c.row_factory=sqlite3.Row
        with c:
            sql="SELECT id,login,balance,balance_at,rewards_at,alerts FROM channels WHERE login<>''"
            args=()
            if login: sql+=' AND login=? COLLATE NOCASE'; args=(login_value(login),)
            ch=c.execute(sql+' ORDER BY login',args).fetchall(); result=[]
            from bot.storage import Storage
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
        c.close(); return result
    except sqlite3.Error: raise Problem(503,'Bot database unavailable')

@contextmanager
def write_db():
    # Same schema, locks, queue and evaluation used by the Telegram bot.
    from bot.storage import Storage
    if not os.path.isfile(DB): raise Problem(503, 'Bot database unavailable')
    c=sqlite3.connect('file:'+DB+'?mode=rw',uri=True,timeout=15); c.row_factory=sqlite3.Row
    try:
        c.execute('BEGIN IMMEDIATE')
        yield c,Storage
        c.commit()
    except sqlite3.Error:
        c.rollback(); raise Problem(503,'Bot database error')
    except BaseException:
        c.rollback(); raise
    finally: c.close()

def find_channel(c,name):
    name=login_value(name)
    rows=c.execute('SELECT * FROM channels WHERE login=? COLLATE NOCASE',(name,)).fetchall()
    if not rows: raise Problem(404,'Channel data not yet available')
    if len(rows)!=1: raise Problem(409,'Duplicate channel snapshots; cannot identify channel')
    return rows[0]

def watches_update(name,reward_id,enabled):
    if type(enabled) is not bool: raise Problem(400,'enabled must be boolean')
    if not isinstance(reward_id,str) or not reward_id or len(reward_id)>200: raise Problem(400,'Invalid reward ID')
    with write_db() as (c,storage):
        ch=find_channel(c,name); cid=ch['id']
        reward=c.execute('SELECT present FROM rewards WHERE channel_id=? AND id=?',(cid,reward_id)).fetchone()
        selected=c.execute('SELECT 1 FROM watches WHERE channel_id=? AND reward_id=?',(cid,reward_id)).fetchone()
        if enabled:
            if not reward or not reward['present']: raise Problem(404,'Reward missing from latest snapshot')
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
    with write_db() as (c,storage):
        ch=find_channel(c,name); cid=ch['id']
        if payload is not None:
            allowed={'alerts','retention','aggregate_shortage','online_only'}
            if not isinstance(payload,dict) or not payload or set(payload)-allowed:
                raise Problem(400,'Expected alerts, retention, aggregate_shortage and/or online_only')
            if 'alerts' in payload and type(payload['alerts']) is not bool:
                raise Problem(400,'alerts must be boolean')
            for key in ('retention','aggregate_shortage','online_only'):
                if key in payload and payload[key] not in ('no','yes','inherit'):
                    raise Problem(400,key+' must be no, yes or inherit')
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
    with write_db() as (c,storage):
        if payload is not None:
            allowed={'interval','retention_global','aggregate_shortage_global','hide_default_rewards','online_only_global','reward_availability_global','reward_price_global'}
            if not isinstance(payload,dict) or not payload or set(payload)-allowed:
                raise Problem(400,'Invalid settings')
            if 'interval' in payload and (type(payload['interval']) is not int or not 1<=payload['interval']<=999999999):
                raise Problem(400,'interval must be 1..999999999')
            for key in allowed-{'interval'}:
                if key in payload and payload[key] not in ('no','yes'):
                    raise Problem(400,key+' must be no or yes')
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
        return {'interval':safe_int(storage.get(c,'interval','2'),2),
                'retention_global':storage.get(c,'retention_global','no'),
                'aggregate_shortage_global':storage.get(c,'aggregate_shortage_global','no'),
                'hide_default_rewards':storage.get(c,'hide_default_rewards','no'),
                'online_only_global':storage.get(c,'online_only_global','no'),
                'reward_availability_global':flag('reward_availability_global','yes'),
                'reward_price_global':flag('reward_price_global','yes')}

def refresh():
    with write_db() as (c,storage):
        storage.put(c,'refresh_request',time.time_ns())
        return {'ok':True,'status':'requested','scan_seq':safe_int(storage.get(c,'scan_seq','0'),0)}

def diagnostics():
    with write_db() as (c,storage):
        status=storage.get(c,'source_status','waiting')
        heartbeat=storage.get(c,'heartbeat','')
        interval=safe_int(storage.get(c,'interval','2'),2)
        if heartbeat:
            try:
                if time.time()-float(heartbeat)>max(90,interval*2+30): status='collector_stale'
            except ValueError: status='collector_invalid_heartbeat'
        try: keep=max(0,int(os.environ.get('LOG_RETENTION_DAYS','7')))
        except ValueError: keep=7
        return {'source_status':status,'last_check':storage.get(c,'last_check'),
                'last_data':storage.get(c,'last_data'),'parse_errors':safe_int(storage.get(c,'parse_errors','0'),0),
                'caught_up':storage.get(c,'caught_up')=='1','scan_seq':safe_int(storage.get(c,'scan_seq','0'),0),
                'outbox_count':c.execute('SELECT count(*) FROM outbox').fetchone()[0],
                'delete_result':storage.get(c,'delete_result'),'log_retention_days':keep}

def archive_entries(c,storage):
    try: entries=json.loads(storage.get(c,'archive_entries','[]'))
    except ValueError: raise Problem(503,'Invalid archive metadata')
    if not isinstance(entries,list): raise Problem(503,'Invalid archive metadata')
    for e in entries:
        if not isinstance(e,dict) or not re.fullmatch(r'[A-Za-z0-9_.-]+\.log\.\d{4}-\d{2}-\d{2}',str(e.get('name',''))):
            raise Problem(503,'Invalid archive metadata')
        if any(type(e.get(k)) is not int or e[k]<0 for k in ('dev','ino','mtime','size')):
            raise Problem(503,'Invalid archive metadata')
    return entries

def archives_prepare():
    # Only request deletion from a compatible dynamic collector, never delete directly.
    try:
        import collector
        if not all(x in collector.DELETE_SCRIPT for x in ('st_ino','st_mtime_ns','items')) or 'archive_entries' not in collector.REMOTE:
            raise Problem(409,'Collector does not support safe dynamic archive deletion')
    except (ImportError,AttributeError): raise Problem(409,'Collector does not support safe dynamic archive deletion')
    with write_db() as (c,storage):
        if storage.get(c,'source_status')!='ok': raise Problem(409,'Refresh collector before preparing deletion')
        entries=archive_entries(c,storage)
        if not entries: raise Problem(404,'No archives found')
        token=secrets.token_urlsafe(24)
        storage.put(c,'api_archive_confirm',json.dumps({'token':token,'expires':time.time()+300,'entries':entries}))
        return {'token':token,'expires_in_seconds':300,'archives':[{'name':x['name'],'size':x['size']} for x in entries]}

def archives_delete(payload):
    if set(payload)!={'token'} or not isinstance(payload['token'],str): raise Problem(400,'Expected token')
    with write_db() as (c,storage):
        try: saved=json.loads(storage.get(c,'api_archive_confirm','{}'))
        except ValueError: saved={}
        expected=saved.get('token',''); expires=saved.get('expires',0)
        if not isinstance(expected,str) or not expected or not isinstance(expires,(int,float)) or expires<time.time() or not hmac.compare_digest(payload['token'].encode(),expected.encode()):
            raise Problem(409,'Confirmation invalid or expired')
        if storage.get(c,'delete_requested','0')=='1': raise Problem(409,'Previous deletion still pending')
        entries=saved.get('entries')
        if not isinstance(entries,list) or not entries: raise Problem(409,'No confirmed archives')
        storage.put(c,'archive_delete_payload',json.dumps(entries)); storage.put(c,'delete_requested','1')
        storage.put(c,'delete_result','Deletion requested via API'); storage.put(c,'api_archive_confirm','')
        return {'ok':True,'status':'queued','count':len(entries)}

def archives_list():
    with write_db() as (c,storage):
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
        if columns!=['login','list']: raise Problem(409,'Unsupported watchlist schema')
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

def miner_contains(name):
    name = login_value(name)
    return any(x['login'] == name for x in config())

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
    if set(payload)!={'dates'} or not isinstance(values,dict): raise Problem(400,'Invalid white dates')
    parsed=[]
    for name,ms in values.items():
        login=login_value(name)
        if type(ms) is not int or not 946684800000<=ms<=4102444800000: raise Problem(400,'Invalid whitelist date')
        date=datetime.fromtimestamp(ms/1000,timezone.utc).isoformat(timespec='milliseconds').replace('+00:00','Z')
        parsed.append((login,date))
    with write_db() as (c,storage):
        active=storage.get(c,'channel_profile_active','')
        if active and storage.get(c,'channel_profile_date_migration_open','0')!='1': raise Problem(409,'Перенос старых дат закрыт после переключения профиля.')
        list_table(c)
        for name,date in parsed:
            if not c.execute("SELECT 1 FROM watchlist_names WHERE login=? AND list='white'",(name,)).fetchone(): continue
            exists=c.execute('SELECT 1 FROM watchlist_white_order WHERE login=?',(name,)).fetchone()
            if exists: c.execute('UPDATE watchlist_white_order SET added_at=? WHERE login=?',(date,name))
            else:
                c.execute('UPDATE watchlist_white_sequence SET value=value+1 WHERE id=1')
                c.execute('INSERT INTO watchlist_white_order(login,added_at,seq) VALUES(?,?,(SELECT value FROM watchlist_white_sequence WHERE id=1))',(name,date))
    return {'ok':True}

def lists_put(name, payload):
    name = login_value(name)
    if set(payload) not in ({'list'}, {'list','operation_id'}) or payload['list'] not in ('white', 'black', None):
        raise Problem(400, 'Expected list: white, black or null')
    op = payload.get('operation_id')
    if op is not None and (not isinstance(op,str) or not re.fullmatch(r'[a-zA-Z0-9_-]{1,128}',op)):
        raise Problem(400,'Invalid operation_id')
    value=payload['list'] or 'none'
    # Moving a channel to the blacklist must also remove it from the miner.
    # The miner API performs the file edit and applies the same list invariant
    # used by POST/PATCH/DELETE, so there is still one source of truth.
    if value == 'black' and miner_contains(name):
        config('delete', name)
    with write_db() as (c, storage):
        list_table(c)
        c.execute('CREATE TABLE IF NOT EXISTS watchlist_operations (id TEXT PRIMARY KEY, login TEXT NOT NULL, list TEXT NOT NULL)')
        if op:
            prior=c.execute('SELECT login,list FROM watchlist_operations WHERE id=?',(op,)).fetchone()
            if prior:
                if prior['login']!=name or prior['list']!=value: raise Problem(409,'operation_id reused')
                return {'ok':True,'login':name,'list':payload['list'],'applied':False}
        c.execute("INSERT INTO watchlist_names(login,list) VALUES(?,?) ON CONFLICT(login) DO UPDATE SET list=excluded.list", (name,value))
        if value == 'black':
            storage.purge_channel(c, name)
        if op: c.execute('INSERT INTO watchlist_operations(id,login,list) VALUES(?,?,?)',(op,name,value))
    return {'ok': True, 'login': name, 'list': payload['list'], 'applied':True}

def lists_import(payload):
    if set(payload) != {'white','black'}: raise Problem(400,'Expected white and black arrays')
    white, black = payload['white'], payload['black']
    if not isinstance(white,list) or not isinstance(black,list) or len(white)+len(black)>1000:
        raise Problem(400,'Expected lists with at most 1000 entries')
    white = [login_value(x) for x in white]; black = [login_value(x) for x in black]
    if len(set(white))!=len(white) or len(set(black))!=len(black) or set(white)&set(black):
        raise Problem(400,'Duplicate or overlapping names')
    with write_db() as (c,storage):
        list_table(c)
        c.executemany('INSERT OR IGNORE INTO watchlist_names(login,list) VALUES(?,?)',
                      [(x,'white') for x in white]+[(x,'black') for x in black])
        for name in black:
            storage.purge_channel(c, name)
    return lists_get()

def online_status():
    with write_db() as (c,storage):
        c.execute('CREATE TABLE IF NOT EXISTS channel_online (login TEXT PRIMARY KEY COLLATE NOCASE, state TEXT NOT NULL, observed_at TEXT)')
        cols={row[1] for row in c.execute('PRAGMA table_info(channel_online)')}
        if 'collected_at' not in cols: c.execute('ALTER TABLE channel_online ADD COLUMN collected_at REAL')
        running=storage.get(c,'online_source_ok','0')=='1' and storage.get(c,'source_status')=='ok' and storage.get(c,'caught_up')=='1'
        if running:
            try:
                heartbeat=float(storage.get(c,'heartbeat','0'))
                interval=int(storage.get(c,'interval','2'))
                running=math.isfinite(heartbeat) and time.time()-heartbeat < max(60,2*interval+30)
            except (TypeError,ValueError,OverflowError):
                running=False
        data=[dict(r) for r in c.execute('SELECT login,state,observed_at FROM channel_online WHERE collected_at >= ? ORDER BY login',(time.time()-3600,))] if running else []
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
            raise Problem(503, 'Output exceeds %d byte limit' % limit)
    return b''.join(chunks)

def _kill_wait(p):
    try: p.kill()
    except OSError: pass
    try: p.wait()
    except OSError: pass

def docker(*args, logs=False, limit=2*1024*1024):
    try:
        p=subprocess.Popen(['docker',*args],stdout=subprocess.PIPE,stderr=subprocess.STDOUT if logs else subprocess.DEVNULL,bufsize=0)
    except OSError: raise Problem(503,'Docker unavailable or timed out')
    deadline=time.monotonic()+30
    try:
        try:
            out=read_bounded(p.stdout, limit, deadline)
            p.wait(timeout=max(0.0, deadline-time.monotonic()))
        except subprocess.TimeoutExpired as e:
            _kill_wait(p); raise Problem(503,'Docker unavailable or timed out') from e
        except Problem:
            _kill_wait(p); raise
        except OSError as e:
            _kill_wait(p); raise Problem(503,'Docker unavailable or timed out') from e
    finally:
        try: p.stdout.close()
        except OSError: pass
    if p.returncode: raise Problem(503,'Docker command failed; check miner and Docker access')
    return out.decode('utf-8','replace')

# Read only a bounded suffix of the miner's active DEBUG log.
FILE_LOG = r"""import os,sys,json,re
logdir='/usr/src/app/logs'
path=os.environ.get('MINER_LOG_PATH','')
if not path:
 try:
  candidates=[e.name for e in os.scandir(logdir)
   if e.is_file(follow_symlinks=False) and e.name.endswith('.log') and not re.search(r'\.log\.\d{4}-\d{2}-\d{2}$',e.name)]
  for name in ('miner.log','debug.log'):
   if name in candidates: path=os.path.join(logdir,name); break
  if not path and candidates: path=os.path.join(logdir,sorted(candidates)[0])
 except OSError:
  pass
if not path: path=os.path.join(logdir,'miner.log')
count=int(sys.argv[1]); limit=1024*1024
try:
 with open(path,'rb') as f:
  f.seek(0,2); size=f.tell(); start=max(0,size-limit); f.seek(start); data=f.read(limit)
except FileNotFoundError:
 print(json.dumps({'logs':'','truncated':False},ensure_ascii=False)); raise SystemExit(0)
if start:
 pos=data.find(b'\n'); data=data[pos+1:] if pos>=0 else b''
lines=data.decode('utf-8','replace').splitlines()
print(json.dumps({'logs':'\n'.join(lines[-count:]),'truncated':start>0 and len(lines)<count},ensure_ascii=False))
"""

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass
    def setup(self):
        super().setup(); self.connection.settimeout(30)
    def respond(self,status,obj):
        body=json.dumps(obj,ensure_ascii=False).encode(); self.send_response(status)
        self.send_header('Content-Type','application/json; charset=utf-8'); self.send_header('Content-Length',str(len(body)))
        self.send_header('Cache-Control','no-store'); self.end_headers(); self.wfile.write(body)
    def body(self, max_size=16384):
        try: size=int(self.headers.get('Content-Length','0'))
        except ValueError: raise Problem(400,'Invalid Content-Length')
        if size<1 or size>max_size: raise Problem(400,'JSON body is missing or too large')
        try: obj=json.loads(self.rfile.read(size))
        except (ValueError,UnicodeError): raise Problem(400,'Invalid JSON')
        if not isinstance(obj,dict): raise Problem(400,'Expected JSON object')
        return obj
    def handle_request(self):
        u=urlsplit(self.path); parts=[unquote(x) for x in u.path.strip('/').split('/')]; method=self.command
        from bot import profiles
        if parts==['v1','profiles','status'] and method=='GET': return 200,{'active':profiles.active_id(),'date_migration_open':profiles.dates_migration_open()}
        if parts==['v1','profiles'] and method=='GET': return 200,profiles.list_profiles()
        if parts==['v1','profiles'] and method=='POST':
            body=self.body()
            if set(body)!={'name'}: raise Problem(400,'Укажите название профиля.')
            if not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
                raise Problem(409,PROFILE_MISMATCH_MSG)
            return 201,profiles.create(body['name'])
        if len(parts) in (3,4) and parts[:2]==['v1','profiles']:
            if not parts[2].isascii() or not parts[2].isdigit(): raise Problem(400,'Некорректный профиль.')
            pid=int(parts[2])
            if len(parts)==4 and parts[3]=='activate' and method=='POST':
                if not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
                    raise Problem(409,PROFILE_MISMATCH_MSG)
                return 200,profiles.switch(pid)
            if len(parts)==3 and method=='PATCH':
                body=self.body()
                if set(body)!={'name'}: raise Problem(400,'Укажите название профиля.')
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
        if channel_mutation and not profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id')):
            raise Problem(409,PROFILE_MISMATCH_MSG)
        if parts==['v1','lists'] and method=='GET': return 200,{**lists_get(),'active':profiles.active_id(),'white_meta':white_dates_get()}
        if parts==['v1','lists','white-dates'] and method=='POST': return 200,white_dates_import(self.body(1048576))
        if parts==['v1','lists','import'] and method=='POST': return 200,lists_import(self.body())
        if parts==['v1','online'] and method=='GET': return 200,online_status()
        if len(parts)==3 and parts[:2]==['v1','lists'] and method=='PUT': return 200,lists_put(parts[2],self.body())
        if parts==['v1','channels'] and method=='GET': return 200,{'channels':config()}
        if parts==['v1','channels'] and method=='POST': return 201,config('add',payload=self.body())
        if len(parts)==3 and parts[:2]==['v1','channels']:
            name=parts[2]
            if method=='PATCH': return 200,config('edit',name,self.body())
            if method=='DELETE': return 200,config('delete',name)
            if method=='GET':
                name=login_value(name); matches=[x for x in config() if x['login']==name]
                if not matches: raise Problem(404,'Channel not found in run.py')
                data=snapshots(name)
                return 200,{'channel':matches[0],'snapshot':data[0] if data else None}
        if parts==['v1','snapshots'] and method=='GET': return 200,{'channels':snapshots()}
        if parts==['v1','archives'] and method=='GET': return 200,archives_list()
        if parts==['v1','archives','prepare'] and method=='POST': return 200,archives_prepare()
        if parts==['v1','archives','delete'] and method=='POST': return 202,archives_delete(self.body())
        if parts==['v1','settings'] and method=='GET': return 200,settings()
        if parts==['v1','settings'] and method=='PATCH': return 200,settings(self.body())
        if parts==['v1','refresh'] and method=='POST': return 202,refresh()
        if parts==['v1','diagnostics'] and method=='GET': return 200,diagnostics()
        if len(parts)==4 and parts[:2]==['v1','channels'] and parts[3]=='notifications':
            if method=='GET': return 200,channel_options(parts[2])
            if method=='PATCH': return 200,channel_options(parts[2],self.body())
        if len(parts)==4 and parts[:2]==['v1','watches']:
            if method=='PUT':
                body=self.body()
                if set(body)!={'enabled'}: raise Problem(400,'Expected only enabled')
                return 200,watches_update(parts[2],parts[3],body['enabled'])
            if method=='DELETE': return 200,watches_update(parts[2],parts[3],False)
        if len(parts)==3 and parts[:2]==['v1','watches'] and method=='DELETE': return 200,clear_watches(parts[2])
        if parts==['v1','watches'] and method=='GET':
            data=snapshots(); return 200,{'channels':[{'id':x['id'],'login':x['login'],'alerts':x['alerts'],'rewards':[r for r in x['rewards'] if r['tracked']]} for x in data if any(r['tracked'] for r in x['rewards'])]}
        if parts==['v1','miner','restart'] and method=='POST':
            docker('restart','--time','20',MINER); return 200,{'ok':True}
        if parts==['v1','miner','logs'] and method=='GET':
            q=parse_qs(u.query); v=q.get('lines',['100'])
            if len(v)!=1 or not v[0].isascii() or not v[0].isdigit() or not 1<=int(v[0])<=2000: raise Problem(400,'lines must be 1..2000')
            sources=q.get('source',['docker'])
            if len(sources)!=1 or sources[0] not in ('docker','file'): raise Problem(400,'source must be docker or file')
            # Logs may contain secrets. Access is only through the API key.
            if sources[0]=='file':
                try: result=json.loads(docker('exec',MINER,'python','-c',FILE_LOG,v[0]))
                except (ValueError,TypeError): raise Problem(503,'Invalid miner log response')
                return 200,{'source':'file','lines':int(v[0]),**result}
            return 200,{'source':'docker','lines':int(v[0]),'logs':docker('logs','--tail',v[0],MINER,logs=True)}
        raise Problem(404,'Endpoint not found')
    def dispatch(self):
        try:
            # Single auth gate: validate X-API-Key before importing profiles or
            # touching profile lock/recovery, so unauthenticated requests have no side effects.
            if not hmac.compare_digest(self.headers.get('X-API-Key','').encode(),KEY.encode()): raise Problem(401,'Invalid API key')
            from bot import profiles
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
            self.respond(500,{'error':'Internal error: '+type(e).__name__})
    do_GET=do_POST=do_PUT=do_PATCH=do_DELETE=dispatch

if __name__=='__main__':
    ThreadingHTTPServer(('0.0.0.0',8765),Handler).serve_forever()
