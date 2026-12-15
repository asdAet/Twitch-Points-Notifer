#!/bin/bash
set -euo pipefail
cd /root/twitch_notif
if [ ! -f miner_api.py ] || [ ! -f api_supervisor.py ]; then
  echo 'Помести miner_api.py и api_supervisor.py в /root/twitch_notif.'; exit 1
fi
if [ ! -f /root/twitch_farmer/run.py ]; then
  echo 'Не найден /root/twitch_farmer/run.py. Установка остановлена.'; exit 1
fi
ACTUAL=$(docker inspect miner --format '{{range .Mounts}}{{if eq .Destination "/usr/src/app/run.py"}}{{.Source}}{{end}}{{end}}')
if [ -z "$ACTUAL" ] || [ "$(readlink -f "$ACTUAL")" != "$(readlink -f /root/twitch_farmer/run.py)" ]; then
  echo 'У miner другой источник run.py. Установка остановлена.'; exit 1
fi
MINER_API_KEY=local_test_key_123456789012345678901234 python3 - <<'PYCONFIG'
import miner_api
try:
    _,_,items=miner_api.parse_config(open('/root/twitch_farmer/run.py','rb').read())
    print('Формат run.py поддерживается; каналов:',len(items))
except miner_api.Problem as e:
    raise SystemExit('Формат run.py не поддерживается: '+e.msg)
PYCONFIG
python3 - <<'PY'
import os, pathlib, re, secrets
root=pathlib.Path('.')
files={name:(root/name).read_text() for name in ('Dockerfile','start.py','compose.yaml','.env')}
docker, start, compose, env=(files[n] for n in ('Dockerfile','start.py','compose.yaml','.env'))
if not re.search(r'^\s+docker-cli(?:\s|\\|$)', docker, re.M) and 'docker-cli' not in docker:
    raise SystemExit('В Dockerfile не найден docker-cli; изменения не внесены.')
if 'COPY miner_api.py api_supervisor.py ./' not in docker:
    anchor='COPY collector.py start.py ./'
    if docker.count(anchor)!=1: raise SystemExit('Не найден ожидаемый COPY в Dockerfile; изменения не внесены.')
    docker=docker.replace(anchor,anchor+'\nCOPY miner_api.py api_supervisor.py ./',1)
command='    command: [\"python\", \"-u\", \"api_supervisor.py\"]'
if command not in compose:
    service='  twitch-points-bot:\n'
    if compose.count(service)!=1 or re.search(r'^    (command|entrypoint):',compose,re.M):
        raise SystemExit('Неоднозначная конфигурация запуска compose; изменения не внесены.')
    compose=compose.replace(service,service+command+'\n',1)
mount='      - /root/twitch_farmer/run.py:/miner-config/run.py'
port='      - "127.0.0.1:8765:8765"'
if mount not in compose or port not in compose:
    if mount in compose or port in compose: raise SystemExit('Частичная конфигурация API; проверь compose.yaml вручную.')
    anchor='    volumes:\n'
    if compose.count(anchor)!=1 or '    ports:\n' in compose: raise SystemExit('Неоднозначная структура compose.yaml; изменения не внесены.')
    compose=compose.replace(anchor,'    ports:\n'+port+'\n'+anchor+mount+'\n',1)
keys=re.findall(r'^MINER_API_KEY=(.*)$',env,re.M)
if len(keys)>1: raise SystemExit('В .env несколько MINER_API_KEY; изменения не внесены.')
if keys and (len(keys[0])<32 or not re.fullmatch(r'[A-Za-z0-9_-]+',keys[0])):
    raise SystemExit('MINER_API_KEY в .env пустой или некорректный; изменения не внесены.')
if not keys: env=env.rstrip()+'\nMINER_API_KEY='+secrets.token_urlsafe(48)+'\n'
for name,value in [('Dockerfile',docker),('compose.yaml',compose),('.env',env)]:
    if value!=files[name]: (root/name).write_text(value)
os.chmod('.env',0o600)
PY
python3 -m py_compile miner_api.py collector.py api_supervisor.py start.py bot/__init__.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py
docker compose config -q
printf '\n=== Сборка ===\n'
docker compose build twitch-points-bot
printf '\n=== Тесты API внутри образа ===\n'
docker compose run --rm --no-deps -T twitch-points-bot python -m py_compile miner_api.py collector.py api_supervisor.py start.py bot/__init__.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py
printf '\n=== Запуск ===\n'
docker compose up -d --no-deps --no-build --force-recreate twitch-points-bot
printf '\n=== Проверка API ===\n'
python3 - <<'PY'
import pathlib,urllib.request,json,time
key=next(x.split('=',1)[1] for x in pathlib.Path('.env').read_text().splitlines() if x.startswith('MINER_API_KEY='))
req=urllib.request.Request('http://127.0.0.1:8765/v1/channels',headers={'X-API-Key':key})
for i in range(20):
    try:
        with urllib.request.urlopen(req,timeout=3) as r: data=json.load(r)
        print('API работает. Каналов в run.py:',len(data['channels'])); break
    except Exception as e:
        if i==19: raise SystemExit('API не ответил. Проверь: docker compose logs --tail=50 twitch-points-bot') from e
        time.sleep(1)
PY
