"""Channel-profile persistence. Call operations under the shared profile lock."""
import base64
import fcntl
import hashlib
import json
import os
import sqlite3
import tempfile
from contextlib import contextmanager

import miner_api as miner
from bot import profile_model as model
from bot.storage import Storage

LOCKFILE = os.path.join(os.path.dirname(miner.DB), '.channel-profiles.lock')
JOURNAL = os.path.join(os.path.dirname(miner.DB), '.channel-profiles-recovery.json')

@contextmanager
def lock():
    os.makedirs(os.path.dirname(LOCKFILE), exist_ok=True)
    fd = os.open(LOCKFILE, os.O_CREAT | os.O_RDWR, 0o600)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        yield
    finally:
        fcntl.flock(fd, fcntl.LOCK_UN); os.close(fd)

def schema(c):
    c.execute('CREATE TABLE IF NOT EXISTS channel_profiles (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, name_key TEXT NOT NULL UNIQUE, snapshot TEXT NOT NULL)')

def _active(c):
    v = Storage.get(c, 'channel_profile_active', '')
    return int(v) if v.isdigit() else None

def _dirsync():
    d=os.open(os.path.dirname(JOURNAL), os.O_RDONLY | os.O_DIRECTORY)
    try: os.fsync(d)
    finally: os.close(d)

def _save_journal(old, new, old_id, new_id):
    # A private, transient full-file rollback is necessary because run.py is
    # bind-mounted by inode. It is never part of a profile and is removed after commit.
    payload = {'old':base64.b64encode(old).decode('ascii'), 'new':base64.b64encode(new).decode('ascii'), 'old_id':old_id, 'new_id':new_id}
    fd,tmp=tempfile.mkstemp(prefix='.channel-profile-journal-', dir=os.path.dirname(JOURNAL))
    try:
        with os.fdopen(fd, 'w', encoding='utf8') as f:
            json.dump(payload, f, separators=(',',':')); f.flush(); os.fsync(f.fileno())
        os.replace(tmp,JOURNAL); _dirsync()
    finally:
        if os.path.exists(tmp): os.unlink(tmp)

def _clear_journal():
    os.unlink(JOURNAL); _dirsync()

def recover():
    if not os.path.exists(JOURNAL): return
    try:
        with open(JOURNAL, encoding='utf8') as jf: payload=json.load(jf)
        old=base64.b64decode(payload['old'], validate=True)
        new=base64.b64decode(payload['new'], validate=True)
        with miner.write_db() as (c,_):
            schema(c); active=_active(c)
        target=old if active==payload['old_id'] else new if active==payload['new_id'] else None
        if target is None: raise ValueError('unknown active profile')
        with open(miner.CONFIG,'r+b') as f:
            fcntl.flock(f,fcntl.LOCK_EX); current=f.read()
            if current not in (old,new):
                raise ValueError('configuration changed or incomplete; manual recovery required')
            if current!=target: miner.write_inplace(f, current, target)
        _clear_journal()
    except Exception as e:
        raise miner.Problem(503,'Профиль требует восстановления: '+type(e).__name__+'. Обновление остановлено.') from e

def _config_file():
    return open(miner.CONFIG,'r+b')

def _reconcile(c, data):
    _,_,entries=miner.parse_config(data)
    current={x['login'] for x in entries}
    miner.list_table(c)
    c.execute('CREATE TABLE IF NOT EXISTS miner_config_state (login TEXT PRIMARY KEY COLLATE NOCASE)')
    prev={x[0] for x in c.execute('SELECT login FROM miner_config_state')}
    for name in sorted(current):
        c.execute("INSERT INTO watchlist_names(login,list) VALUES(?,'white') ON CONFLICT(login) DO UPDATE SET list='white'",(name,))
    for name in sorted(prev-current):
        c.execute("INSERT INTO watchlist_names(login,list) VALUES(?,'black') ON CONFLICT(login) DO UPDATE SET list='black'",(name,))
        Storage.purge_channel(c,name)
    c.execute('DELETE FROM miner_config_state')
    c.executemany('INSERT INTO miner_config_state(login) VALUES(?)',((x,) for x in sorted(current)))

def _init(c,data):
    schema(c)
    if _active(c) is None:
        _reconcile(c,data)
        data=json.dumps(model.capture(c,data),ensure_ascii=False,separators=(',',':'))
        cur=c.execute("INSERT INTO channel_profiles(name,name_key,snapshot) VALUES(?,?,?)",('Основной','основной',data))
        Storage.put(c,'channel_profile_active',cur.lastrowid)
        Storage.put(c,'channel_profile_date_migration_open','1')
    active=_active(c)
    if not c.execute('SELECT 1 FROM channel_profiles WHERE id=?',(active,)).fetchone():
        raise miner.Problem(503,'Активный профиль не найден; изменения остановлены.')
    return active

def active_id():
    if not os.path.isfile(miner.DB): return None
    c=sqlite3.connect('file:'+miner.DB+'?mode=ro',uri=True,timeout=10)
    try:
        try:
            row=c.execute("SELECT value FROM settings WHERE key='channel_profile_active'").fetchone()
        except sqlite3.OperationalError: return None
        return int(row[0]) if row and str(row[0]).isdigit() else None
    finally: c.close()

def dates_migration_open():
    if not os.path.isfile(miner.DB): return True
    c=sqlite3.connect('file:'+miner.DB+'?mode=ro',uri=True,timeout=10)
    try:
        try:
            rows=dict(c.execute("SELECT key,value FROM settings WHERE key IN ('channel_profile_active','channel_profile_date_migration_open')"))
        except sqlite3.OperationalError: return True
        return not rows.get('channel_profile_active') or rows.get('channel_profile_date_migration_open')=='1'
    finally: c.close()

def name_value(name):
    if not isinstance(name,str) or not name.strip() or len(name.strip())>80 or any(ord(ch)<32 for ch in name):
        raise miner.Problem(400,'Название должно содержать от 1 до 80 символов без переносов строк.')
    name=name.strip(); return name,name.casefold()

def _open():
    try: return _config_file()
    except OSError as e: raise miner.Problem(503,'Не удалось открыть run.py майнера.') from e

def list_profiles():
    recover()
    with _open() as f:
        fcntl.flock(f,fcntl.LOCK_SH); data=f.read()
        with miner.write_db() as (c,_):
            active=_init(c,data)
            return {'active':active,'profiles':[{'id':r['id'],'name':r['name']} for r in c.execute('SELECT id,name FROM channel_profiles ORDER BY id')]}

def create(name):
    name,key=name_value(name); list_profiles()
    with miner.write_db() as (c,_):
        if c.execute('SELECT 1 FROM channel_profiles WHERE name_key=?',(key,)).fetchone():
            raise miner.Problem(409,'Профиль с таким названием уже существует.')
        cur=c.execute('INSERT INTO channel_profiles(name,name_key,snapshot) VALUES(?,?,?)',(name,key,json.dumps(model.empty_snapshot(),ensure_ascii=False)))
        return {'id':cur.lastrowid,'name':name}

def rename(pid,name):
    name,key=name_value(name); list_profiles()
    with miner.write_db() as (c,_):
        if c.execute('SELECT 1 FROM channel_profiles WHERE name_key=? AND id<>?',(key,pid)).fetchone(): raise miner.Problem(409,'Профиль с таким названием уже существует.')
        if not c.execute('UPDATE channel_profiles SET name=?,name_key=? WHERE id=?',(name,key,pid)).rowcount: raise miner.Problem(404,'Профиль не найден.')
    return {'ok':True}

def delete(pid):
    list_profiles()
    with miner.write_db() as (c,_):
        if pid==_active(c): raise miner.Problem(409,'Нельзя удалить активный профиль.')
        if not c.execute('DELETE FROM channel_profiles WHERE id=?',(pid,)).rowcount: raise miner.Problem(404,'Профиль не найден.')
    return {'ok':True}

def _restore(c, snap):
    if not isinstance(snap,dict) or snap.get('version')!=1 or not isinstance(snap.get('lists'),list) or not isinstance(snap.get('channels'),list): raise ValueError('invalid snapshot')
    miner.list_table(c)
    c.execute('DELETE FROM watchlist_names')
    for item in snap['lists']:
        login=miner.login_value(item['login']); kind=item['list']
        if kind not in ('white','black','none'): raise ValueError('invalid list')
        c.execute('INSERT INTO watchlist_names(login,list) VALUES(?,?)',(login,kind))
        if kind == 'black':
            Storage.purge_channel(c, login)
    c.execute('DELETE FROM watchlist_white_order')
    for item in snap['lists']:
        if item['list']=='white':
            if item['added_at'] is None and item['seq'] is None: continue
            if not isinstance(item['added_at'],str) or type(item['seq']) is not int: raise ValueError('invalid white list date')
            c.execute('INSERT INTO watchlist_white_order(login,added_at,seq) VALUES(?,?,?)',(item['login'],item['added_at'],item['seq']))
    c.execute('UPDATE watchlist_white_sequence SET value=MAX(value,COALESCE((SELECT MAX(seq) FROM watchlist_white_order),0)) WHERE id=1')
    c.execute('DELETE FROM miner_config_state')
    logins=snap['miner_logins']
    if not isinstance(logins,list): raise ValueError('invalid channel list')
    for login in logins:
        c.execute('INSERT INTO miner_config_state(login) VALUES(?)',(miner.login_value(login),))
    c.execute('DELETE FROM outbox'); c.execute('DELETE FROM watches')
    for k in model.MODES: c.execute('DELETE FROM settings WHERE substr(key,1,?)=?', (len(k)+1,k+':'))
    c.execute('UPDATE channels SET alerts=1')
    for entry in snap['channels']:
        channel_id=entry['id']; login=miner.login_value(entry['login'])
        if not isinstance(channel_id,str) or not channel_id or type(entry['alerts']) is not bool: raise ValueError('invalid channel')
        row=c.execute('SELECT login FROM channels WHERE id=?',(channel_id,)).fetchone()
        if row is None: c.execute('INSERT INTO channels(id,login,alerts) VALUES(?,?,?)',(channel_id,login,int(entry['alerts'])))
        else: c.execute('UPDATE channels SET alerts=? WHERE id=?',(int(entry['alerts']),channel_id))
        for k in model.MODES:
            value=entry['modes'][k]
            if value not in ('yes','no','inherit'): raise ValueError('invalid mode')
            if value!='inherit': Storage.put(c,k+':'+channel_id,value)
        if not isinstance(entry['watches'],list): raise ValueError('invalid watches')
        for rid in entry['watches']:
            if not isinstance(rid,str) or not rid or len(rid)>200: raise ValueError('invalid reward id')
            c.execute('INSERT INTO watches(channel_id,reward_id,fired,watch_token) VALUES(?,?,0,lower(hex(randomblob(16))))',(channel_id,rid))
            Storage.init_watch_state(c,channel_id,rid)
    # Re-evaluate against live data; log-derived data was never copied into profiles.
    for entry in snap['channels']: Storage.evaluate(c,entry['id'])

def switch(pid):
    recover()
    with _open() as f:
        fcntl.flock(f,fcntl.LOCK_EX); old=f.read()
        with miner.write_db() as (c,_):
            active=_init(c,old)
            if active==pid: return {'ok':True,'active':pid,'restart_required':False}
            row=c.execute('SELECT snapshot FROM channel_profiles WHERE id=?',(pid,)).fetchone()
            if not row: raise miner.Problem(404,'Профиль не найден.')
            try:
                snap=json.loads(row['snapshot'])
                new=model.replace_miner_list(old,snap['miner_list_b64'],snap['miner_logins'])
                _reconcile(c,old)
                current=model.capture(c,old)
                c.execute('UPDATE channel_profiles SET snapshot=? WHERE id=?',(json.dumps(current,ensure_ascii=False,separators=(',',':')),active))
                _restore(c,snap)
                Storage.put(c,'channel_profile_active',pid)
                Storage.put(c,'channel_profile_date_migration_open','0')
                f.seek(0)
                if f.read()!=old: raise miner.Problem(409,'run.py изменился. Повторите переключение.')
                _save_journal(old,new,active,pid)
                try: miner.write_inplace(f, old, new)
                except BaseException:
                    miner.write_inplace(f, old, old)
                    _clear_journal()
                    raise
            except (ValueError,KeyError,TypeError) as e: raise miner.Problem(409,'Повреждён профиль. Переключение отменено.') from e
        # After transaction commit recovery knows to keep new contents.
        _clear_journal()
    return {'ok':True,'active':pid,'restart_required':True}
