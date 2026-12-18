"""Starts the existing bot launcher and the API, with coordinated shutdown."""
import os
import signal
import subprocess
import sys
import time

from app import config as cfg

# Базовые переменные, без которых ломается интерпретатор, локаль, прокси и TLS.
BASE_ENV_PREFIXES = (
    'PATH', 'HOME', 'LANG', 'LC_', 'TZ', 'PYTHON', 'SSL_',
    'REQUESTS_', 'CURL_', 'NO_PROXY', 'no_proxy',
    'HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY',
    'http_proxy', 'https_proxy', 'all_proxy',
)
# HTTP API не нужны BOT_TOKEN/TELEGRAM_USER_ID: они остаются только у launcher.
MINER_API_ENV = (
    'MINER_API_KEY', 'BOT_DB', 'MINER_CONFIG', 'MINER_CONTAINER',
    'MINER_LOG_PATH', 'LOG_RETENTION_DAYS', 'MINER_SYNC_INTERVAL',
)


def _filtered_env(allowed):
    """Return os.environ restricted to base keys plus explicitly allowed names."""
    return {
        key: value
        for key, value in os.environ.items()
        if key in allowed or any(key.startswith(prefix) for prefix in BASE_ENV_PREFIXES)
    }


os.umask(0o077)
children=[]
stopping=False
result=1

def stop(signum, frame):
    global stopping
    stopping=True

signal.signal(signal.SIGTERM,stop)
signal.signal(signal.SIGINT,stop)
try:
    from app.services import profiles
    with profiles.lock(): profiles.recover()
    # launcher получает полное окружение: ему нужны BOT_TOKEN и TELEGRAM_USER_ID,
    # он сам фильтрует окружение для collector и Telegram-бота.
    children.append(subprocess.Popen([sys.executable,'-u','-m','app.bootstrap.launcher']))
    children.append(subprocess.Popen([sys.executable,'-u','-m','app.interfaces.http.server'],env=_filtered_env(MINER_API_ENV)))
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
