"""Python snippets executed inside the miner container.

The collector and the API must resolve the active log path the same way; one
shared snippet prevents the read, log and delete scripts from drifting apart.
"""

# Requires ``os`` and ``re`` to be imported by the surrounding script.
LOG_PATH = r'''logdir='/usr/src/app/logs'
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
'''

# Dated archives are the only deletion candidates; the active .log never matches.
ARCHIVE_NAME = r'[A-Za-z0-9_.-]+\.log\.\d{4}-\d{2}-\d{2}'
