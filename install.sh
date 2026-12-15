#!/bin/bash
set -euo pipefail
U=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)
FILES=(miner_api.py collector.py api_supervisor.py start.py Dockerfile compose.yaml requirements.txt .dockerignore bot/__init__.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py tampermonkey_script.js)
PY_FILES=(miner_api.py collector.py api_supervisor.py start.py bot/__init__.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py)
cd /root/twitch_notif
for f in "${FILES[@]}"; do
 [ -f "$U/$f" ] || { echo "СТОП: нет исходного файла $f"; exit 1; }
done
for f in miner_api.py collector.py Dockerfile compose.yaml api_supervisor.py bot/storage.py bot/parser.py bot/main.py .env; do
 [ -f "$f" ] || { echo "СТОП: нет файла $f"; exit 1; }
done
python3 - "$U" "${FILES[@]}" <<'PY'
import hashlib,json,pathlib,sys
src=pathlib.Path(sys.argv[1]); files=sys.argv[2:]
hashes=json.loads((src/'hashes.json').read_text())
if set(hashes)!=set(files):
 raise SystemExit('СТОП: hashes.json не покрывает список файлов установки. Файлы не изменены.')
for name in files:
 entry=hashes[name]
 new=hashlib.sha256((src/name).read_bytes()).hexdigest()
 if new!=entry['new']:
  raise SystemExit('СТОП: исходный файл '+name+' отличается от hashes.json. Файлы не изменены.')
 current=hashlib.sha256(pathlib.Path(name).read_bytes()).hexdigest() if name in ('miner_api.py', 'collector.py') else ''
 if name in ('miner_api.py', 'collector.py') and current not in entry['allowed']:
  raise SystemExit('СТОП: развёрнутый '+name+' имеет неизвестный хэш. Проверьте версию и добавьте её в allowed. Файлы не изменены.')
text=pathlib.Path('Dockerfile').read_text()
for line in ('COPY collector.py start.py ./','COPY miner_api.py api_supervisor.py ./'):
 if line not in text: raise SystemExit('СТОП: Dockerfile не соответствует ожидаемому. Файлы не изменены.')
compose=pathlib.Path('compose.yaml').read_text()
if 'api_supervisor.py' not in compose or '/var/run/docker.sock' not in compose or '/miner-config/run.py' not in compose or '127.0.0.1:8765:8765' not in compose:
 raise SystemExit('СТОП: конфигурация API не соответствует ожидаемой. Файлы не изменены.')
print('Версия и конфигурация проверены.')
PY
docker compose config -q
OLD=$(docker compose ps -q twitch-points-bot)
OLD_IMAGE=''
if [ -n "$OLD" ]; then OLD_IMAGE=$(docker inspect --format '{{.Image}}' "$OLD"); fi
# Temporary rollback copies are removed automatically; database and configuration are untouched.
TMP=$(mktemp -d)
BACKUP=()
ABSENT=()
for f in "${FILES[@]}"; do
 if [ -f "$f" ]; then
  mkdir -p "$TMP/$(dirname "$f")"
  cp -p "$f" "$TMP/$f"
  BACKUP+=("$f")
 else
  ABSENT+=("$f")
 fi
done
PHASE=prestart
cleanup() {
 code=$?
 if [ "$code" -ne 0 ] && [ "$PHASE" = prestart ]; then
  for f in "${BACKUP[@]}"; do cp -p "$TMP/$f" "$f"; done
  for f in "${ABSENT[@]}"; do rm -f "$f"; done
  echo 'Исходные файлы восстановлены; запущенный контейнер не изменён.' >&2
 elif [ "$code" -ne 0 ]; then
  echo 'Запуск контейнера уже начат. Проверьте docker compose ps и логи бота.' >&2
 fi
 rm -rf "$TMP"
}
trap cleanup EXIT
for f in "${FILES[@]}"; do
 mkdir -p "$(dirname "$f")"
 install -m 644 "$U/$f" "$f"
done
mkdir -p data
chmod 700 data
find data -maxdepth 1 -type f -exec chmod 600 {} +
chmod 600 .env
python3 -m py_compile "${PY_FILES[@]}"
printf '\nСборка...\n'
docker compose build twitch-points-bot
printf '\nТесты в образе...\n'
docker compose run --rm --no-deps -T --entrypoint python twitch-points-bot -m py_compile "${PY_FILES[@]}"
printf '\nОбновление только контейнера бота...\n'
PHASE=starting
docker compose up -d --no-deps --no-build --force-recreate twitch-points-bot
python3 - <<'PY'
import json,pathlib,time,urllib.request
lines=pathlib.Path('.env').read_text().splitlines()
keys=[s.split('=',1)[1] for s in lines if s.startswith('MINER_API_KEY=')]
if len(keys)!=1: raise SystemExit('Нет единственного MINER_API_KEY в .env; проверка не выполнена.')
req=urllib.request.Request('http://127.0.0.1:8765/v1/lists',headers={'X-API-Key':keys[0]})
for i in range(25):
 try:
  with urllib.request.urlopen(req,timeout=2) as r: data=json.load(r)
  if not isinstance(data.get('white'),list) or not isinstance(data.get('black'),list): raise ValueError('wrong result')
  print('API отвечает, списки доступны.'); break
 except Exception:
  if i==24: raise SystemExit('API не ответил. Проверьте: docker compose logs --tail=50 twitch-points-bot')
  time.sleep(1)
PY
# Only remove this project's previous image if it is dangling and unused by every container.
if [ -n "$OLD_IMAGE" ] && docker image inspect "$OLD_IMAGE" >/dev/null 2>&1; then
 if [ -z "$(docker ps -aq --filter ancestor="$OLD_IMAGE")" ] && [ "$(docker image inspect "$OLD_IMAGE" --format '{{len .RepoTags}}')" = 0 ]; then
  docker image rm "$OLD_IMAGE" >/dev/null 2>&1 && echo 'Удалён неиспользуемый старый образ бота.' || true
 fi
fi
echo 'Готово. База и .env не удалялись; miner не перезапускался.'
