"""Запускает бота и сборщик в одном контейнере."""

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
# Сборщику не нужны токены Telegram и ключ API.
COLLECTOR_ENV = (
    'BOT_DB', 'MINER_CONTAINER', 'MINER_LOG_PATH', 'LOG_RETENTION_DAYS',
)
# Telegram-боту нужны только его токен, БД и настройки майнера; API-ключ остаётся у HTTP API.
BOT_ENV = (
    'BOT_TOKEN', 'TELEGRAM_USER_ID', 'BOT_DB', 'MINER_CONFIG',
    'MINER_CONTAINER', 'MINER_LOG_PATH', 'LOG_RETENTION_DAYS', 'MINER_SYNC_INTERVAL',
)

children = []


def _filtered_env(allowed):
    """Return os.environ restricted to base keys plus explicitly allowed names."""
    return {
        key: value
        for key, value in os.environ.items()
        if key in allowed or any(key.startswith(prefix) for prefix in BASE_ENV_PREFIXES)
    }


def stop(signum, frame):
    raise SystemExit(0)


signal.signal(signal.SIGTERM, stop)
signal.signal(signal.SIGINT, stop)

try:
    children.append(
        subprocess.Popen(
            [sys.executable, "-u", "-m", "app.services.collector"],
            env=_filtered_env(COLLECTOR_ENV),
        )
    )
    children.append(
        subprocess.Popen(
            [sys.executable, "-u", "-m", "app.interfaces.telegram.main"],
            env=_filtered_env(BOT_ENV),
        )
    )

    while all(process.poll() is None for process in children):
        time.sleep(1)

    print(
        cfg.STARTER_PROCESS_EXITED,
        flush=True,
    )
    sys.exit(1)

finally:
    for process in children:
        if process.poll() is None:
            process.terminate()

    for process in children:
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()
