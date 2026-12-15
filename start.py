"""Запускает бота и сборщик в одном контейнере."""

import signal
import subprocess
import sys
import time

children = []


def stop(signum, frame):
    raise SystemExit(0)


signal.signal(signal.SIGTERM, stop)
signal.signal(signal.SIGINT, stop)

try:
    children.append(
        subprocess.Popen([sys.executable, "-u", "collector.py"])
    )
    children.append(
        subprocess.Popen([sys.executable, "-u", "-m", "bot.main"])
    )

    while all(process.poll() is None for process in children):
        time.sleep(1)

    print(
        "Один из процессов завершился. Перезапуск контейнера.",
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
