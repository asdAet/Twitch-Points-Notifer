"""Starts the existing bot launcher and the API, with coordinated shutdown."""
import os
import signal
import subprocess
import sys
import time

import config as cfg

os.umask(0o077)
children=[]
stopping=False

def stop(signum, frame):
    global stopping
    stopping=True

signal.signal(signal.SIGTERM,stop)
signal.signal(signal.SIGINT,stop)
try:
    from bot import profiles
    with profiles.lock(): profiles.recover()
    children.append(subprocess.Popen([sys.executable,'-u','start.py']))
    children.append(subprocess.Popen([sys.executable,'-u','-m','miner_api']))
    while not stopping and all(child.poll() is None for child in children):
        time.sleep(0.25)
    result=0 if stopping else 1
    if not stopping: print(cfg.SUPERVISOR_STOPPED,flush=True)
finally:
    for child in children:
        if child.poll() is None: child.terminate()
    for child in children:
        try: child.wait(timeout=12)
        except subprocess.TimeoutExpired:
            child.kill(); child.wait()
sys.exit(result)
