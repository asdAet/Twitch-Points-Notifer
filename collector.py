"""Служба на хосте: только чтение файла в miner через docker exec."""
import json, os, re, subprocess, sys, time
from datetime import date, timedelta
os.umask(0o077)
from bot.storage import Storage
from bot.parser import parse, apply

DB=os.environ.get('BOT_DB','/opt/twitch-log-bot/data/bot.sqlite3')
MINER=os.environ.get('MINER_CONTAINER','miner')
try:
    LOG_RETENTION_DAYS=max(0,int(os.environ.get('LOG_RETENTION_DAYS','7')))
except ValueError:
    LOG_RETENTION_DAYS=7
# Читаем целые строки, без записи лога на диск хоста. Смена inode/усечение сбрасывают offset.
REMOTE=r'''import sys,json,os,base64,re,stat,datetime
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
old=sys.argv[1]; offset=int(sys.argv[2]); limit=4*1024*1024; maxline=16*1024*1024
with open(path,'rb') as f:
 st=os.fstat(f.fileno()); ident=str(st.st_dev)+':'+str(st.st_ino)
 reset=(old!=ident or offset>st.st_size)
 if reset: offset=0
 f.seek(offset); lines=[]; total=0; incomplete=False
 while total<limit:
  start=f.tell(); line=f.readline(maxline+1)
  if len(line)>maxline: raise RuntimeError('line too large')
  if not line: break
  if not line.endswith(b'\n'): f.seek(start); incomplete=True; break
  lines.append(base64.b64encode(line).decode('ascii'));total+=len(line)
 archives=[]
 for entry in os.scandir(os.path.dirname(path)):
  if not re.fullmatch(r'[A-Za-z0-9_.-]+\.log\.\d{4}-\d{2}-\d{2}',entry.name): continue
  try:
   datetime.date.fromisoformat(entry.name[-10:])
   info=entry.stat(follow_symlinks=False)
   if stat.S_ISREG(info.st_mode):
    archives.append({
     'name':entry.name,
     'dev':info.st_dev,
     'ino':info.st_ino,
     'mtime':info.st_mtime_ns,
     'size':info.st_size
    })
  except (OSError,ValueError): continue
 archives.sort(key=lambda x:x['name'])
 print(json.dumps({
  'reset':reset,
  'session':open('/proc/sys/kernel/random/boot_id').read().strip()+':'+open('/proc/1/stat').read().rsplit(')',1)[1].split()[19],
  'id':ident,
  'offset':f.tell(),
  'eof':incomplete or f.tell()>=st.st_size,
  'lines':lines,
  'archive':bool(archives),
  'archive_entries':archives
 }))'''

def stream_event(line):
    # Passive extraction from an existing successful miner query, never a Twitch request.
    if 'VideoPlayerStreamInfoOverlayChannel' not in line or 'Data: ' not in line or ', Status code: 200, Content: ' not in line:
        return None
    import ast, re
    try:
        request=ast.literal_eval(line.split('Data: ',1)[1].split(', Status code:',1)[0])
        if request.get('operationName')!='VideoPlayerStreamInfoOverlayChannel': return None
        login=request['variables']['channel']
        response=json.loads(line.split(', Status code: 200, Content: ',1)[1])
        if response.get('errors') or not isinstance(login,str) or not re.fullmatch(r'[A-Za-z0-9_]{1,25}',login): return None
        user=response['data']['user']
        if not isinstance(user,dict) or str(user.get('login','')).lower()!=login.lower() or 'stream' not in user: return None
        stream=user['stream']
        if stream is not None and not isinstance(stream,dict): return None
        return (login.lower(),'offline' if stream is None else 'online',line[:17])
    except (ValueError,TypeError,KeyError,AttributeError,SyntaxError,RecursionError):
        return None

def scan(db):
    with db.db() as c:
        ident=db.get(c,'source_id'); offset=db.get(c,'source_offset','0')
    try:
        p=subprocess.run(['docker','exec',MINER,'python','-c',REMOTE,ident,offset],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=60,check=True)
        batch=json.loads(p.stdout)
        session=batch.get('session')
        import base64, re
        events=[]; online=[]; bad=0
        for item in batch['lines']:
            line=base64.b64decode(item,validate=True).decode('utf-8','replace')
            event=parse(line)
            # Новый сеанс майнера делает предыдущие статусы недействительными.
            if '[run]:' in line and 'Start session:' in line:
                online.append((None,'session',None))
            # События берём только из строки, не из JSON ответов Twitch.
            found=re.search(r'\[set_(online|offline)\]:.*?Streamer\(username=([A-Za-z0-9_]{1,25}),[^\n]*?\) is (Online|Offline)!',line)
            if found and found.group(1).lower()==found.group(3).lower():
                stamp=line[:17] if re.match(r'^\d{2}/\d{2}/\d{2} \d{2}:\d{2}:\d{2}',line) else None
                online.append((found.group(2).lower(),found.group(1).lower(),stamp))
            stream=stream_event(line)
            if stream: online.append(stream)
            if event: events.append(event)
            elif ('ChannelPointsContext' in line and 'Content: ' in line) or ('Received: ' in line and 'community-points-user-v1.' in line and ('points-earned' in line or 'points-spent' in line)): bad+=1
        with db.db() as c:
            c.execute('BEGIN IMMEDIATE')
            c.execute('CREATE TABLE IF NOT EXISTS channel_online (login TEXT PRIMARY KEY COLLATE NOCASE, state TEXT NOT NULL, observed_at TEXT)')
            cols={row[1] for row in c.execute('PRAGMA table_info(channel_online)')}
            if 'collected_at' not in cols: c.execute('ALTER TABLE channel_online ADD COLUMN collected_at REAL')
            # При смене процесса или ротации старые состояния более не подтверждены.
            previous_session=db.get(c,'online_session')
            same_file=db.get(c,'source_id')==batch['id'] and not batch.get('reset',False)
            reset=not session or not same_file or previous_session!=session
            # На первом подключении нельзя отличить старый маркер от текущего.
            trust_marker=bool(previous_session) and same_file and db.get(c,'caught_up')=='1'
            if reset:
                c.execute('DELETE FROM channel_online')
                db.put(c,'online_primed','0')
            # В backlog пригодны только события после маркера последнего сеанса.
            primed=not reset and db.get(c,'online_primed')=='1'
            for login,state,stamp in online:
                if state=='session':
                    if trust_marker: c.execute('DELETE FROM channel_online'); primed=True
                    continue
                if primed and session:
                    c.execute('INSERT INTO channel_online(login,state,observed_at,collected_at) VALUES(?,?,?,?) ON CONFLICT(login) DO UPDATE SET state=excluded.state,observed_at=excluded.observed_at,collected_at=excluded.collected_at',(login,state,stamp,time.time()))
            if session and (batch['eof'] or primed): db.put(c,'online_primed','1')
            db.put(c,'online_session',session or ''); db.put(c,'online_source_ok',int(bool(session)))
            affected=set()
            for event in events:
                apply(c,event); affected.add(event[1])
            # Publish the current source state before evaluating online eligibility.
            db.put(c,'caught_up',int(batch['eof']))
            db.put(c,'source_status','ok'); db.put(c,'heartbeat',time.time())
            # Evaluate only once the current backlog is caught up: never alert for stale history.
            if batch['eof']:
                db.process_reward_events(c)
                for row in c.execute('SELECT DISTINCT channel_id FROM watches').fetchall(): db.evaluate(c,row[0])
            db.put(c,'source_id',batch['id']); db.put(c,'source_offset',batch['offset']); db.put(c,'caught_up',int(batch['eof'])); db.put(c,'total_events',int(db.get(c,'total_events','0'))+len(events))
            db.put(c,'archive_present',int(batch['archive'])); db.put(c,'archive_entries',json.dumps(batch.get('archive_entries',[]))); db.put(c,'source_status','ok'); db.put(c,'heartbeat',time.time()); db.put(c,'last_check',time.strftime('%Y-%m-%d %H:%M:%S'))
            if events:
                newest=max((e[-1] for e in events if e[-1]), default='')
                if newest and newest>db.get(c,'last_data',''): db.put(c,'last_data',newest)
            if bad: db.put(c,'parse_errors',int(db.get(c,'parse_errors','0'))+bad)
            db.put(c,'last_scan_count',len(events)); db.put(c,'scan_seq',int(db.get(c,'scan_seq','0'))+1)
        return batch['eof']
    except (subprocess.SubprocessError,OSError,ValueError,KeyError,TypeError) as exc:
        with db.db() as c:
            db.put(c,'online_source_ok','0'); db.put(c,'source_status','Ошибка чтения лога или Docker; проверьте miner и журнал службы'); db.put(c,'heartbeat',time.time())
            db.put(c,'last_check',time.strftime('%Y-%m-%d %H:%M:%S'))
            db.put(c,'scan_seq',int(db.get(c,'scan_seq','0'))+1)
        return True

DELETE_SCRIPT = r"""import sys,json,os,re,stat,datetime
root='/usr/src/app/logs'
items=json.load(sys.stdin)
deleted=0
skipped=0

for item in items:
 try:
  name=item['name']
  if not isinstance(name,str) or not re.fullmatch(
   r'[A-Za-z0-9_.-]+\.log\.\d{4}-\d{2}-\d{2}',name
  ):
   skipped+=1
   continue

  datetime.date.fromisoformat(name[-10:])
  path=os.path.join(root,name)
  s=os.stat(path,follow_symlinks=False)

  if not stat.S_ISREG(s.st_mode) or (
   s.st_dev,s.st_ino,s.st_mtime_ns,s.st_size
  ) != (
   item['dev'],item['ino'],item['mtime'],item['size']
  ):
   skipped+=1
   continue

  os.unlink(path)
  deleted+=1

 except (OSError,ValueError,KeyError,TypeError):
  skipped+=1

print(json.dumps({'deleted':deleted,'skipped':skipped}))
"""

def delete_archive(db):
    # Удаляем только файлы из подтверждённого списка.
    with db.db() as c:
        payload=db.get(c,'archive_delete_payload','[]')
        requested_by=db.get(c,'delete_result','')

    try:
        items=json.loads(payload)
        if not isinstance(items,list) or not items:
            raise ValueError('empty')

        result=subprocess.run(
            ['docker','exec','-i',MINER,'python','-c',DELETE_SCRIPT],
            input=payload.encode('utf-8'),
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            timeout=60,
            check=True,
        )
        outcome=json.loads(result.stdout)
        message=(
            f"Удалено архивов: {int(outcome['deleted'])}; "
            f"пропущено: {int(outcome['skipped'])}."
        )
        if str(requested_by).startswith('Автоочистка:'):
            message='Автоочистка: '+message
    except (
        subprocess.SubprocessError,
        OSError,ValueError,TypeError,KeyError
    ):
        message='Не удалось удалить архивы. Проверьте доступ к miner.'
        if str(requested_by).startswith('Автоочистка:'):
            message='Автоочистка: '+message

    with db.db() as c:
        db.put(c,'delete_requested','0')
        db.put(c,'archive_delete_payload','[]')
        db.put(c,'delete_result',message)
        db.put(c,'refresh_request',time.time_ns())

def _archive_date(name):
    m=re.fullmatch(r'[A-Za-z0-9_.-]+\.log\.(\d{4}-\d{2}-\d{2})', str(name or ''))
    if not m: return None
    try: return date.fromisoformat(m.group(1))
    except ValueError: return None

def maybe_queue_auto_delete(db):
    # Удаляем только старые датированные архивы; активный .log не трогаем.
    if LOG_RETENTION_DAYS < 1: return
    with db.db() as c:
        if db.get(c,'delete_requested','0') == '1': return
        try: next_at=float(db.get(c,'auto_delete_next_at','0') or 0)
        except ValueError: next_at=0
        if next_at > time.time(): return
        try: confirm=json.loads(db.get(c,'api_archive_confirm','{}'))
        except ValueError: confirm={}
        if isinstance(confirm,dict):
            exp=confirm.get('expires',0)
            if isinstance(exp,(int,float)) and exp>time.time() and confirm.get('token'):
                return
        if db.get(c,'source_status') != 'ok': return
        try: entries=json.loads(db.get(c,'archive_entries','[]'))
        except ValueError: return
    if not isinstance(entries,list) or not entries: return
    cutoff=date.today()-timedelta(days=LOG_RETENTION_DAYS)
    old=[]
    for e in entries:
        if not isinstance(e,dict): continue
        d=_archive_date(e.get('name'))
        if d is None or d >= cutoff: continue
        if any(type(e.get(k)) is not int or e[k]<0 for k in ('dev','ino','mtime','size')): continue
        old.append(e)
    if not old: return
    with db.db() as c:
        if db.get(c,'delete_requested','0') == '1': return
        try: next_at=float(db.get(c,'auto_delete_next_at','0') or 0)
        except ValueError: next_at=0
        if next_at > time.time(): return
        try: confirm=json.loads(db.get(c,'api_archive_confirm','{}'))
        except ValueError: confirm={}
        if isinstance(confirm,dict):
            exp=confirm.get('expires',0)
            if isinstance(exp,(int,float)) and exp>time.time() and confirm.get('token'):
                return
        db.put(c,'archive_delete_payload',json.dumps(old))
        db.put(c,'delete_requested','1')
        db.put(c,'delete_result','Автоочистка: запрошено удаление старых архивов ('+str(len(old))+')')
        db.put(c,'auto_delete_next_at',str(time.time()+1800))

def main():
    db=Storage(DB); last=0; last_request=''
    while True:
        try:
            with db.db() as c:
                interval=max(1,int(db.get(c,'interval','2'))); req=db.get(c,'refresh_request'); delete=db.get(c,'delete_requested','0')
            if delete == '1': delete_archive(db)
            now=time.monotonic()
            if now-last>=interval or req!=last_request:
                last_request=req; caught_up=scan(db); last=time.monotonic()
                if not caught_up: last=0
                else: maybe_queue_auto_delete(db)
            time.sleep(.5)
        except Exception:
            print('Ошибка сборщика; повтор через 5 секунд',file=sys.stderr,flush=True)
            time.sleep(5)
if __name__=='__main__': main()
