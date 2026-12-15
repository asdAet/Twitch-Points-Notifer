#!/bin/sh
# Обновление из Git и пересоздание контейнера бота.
# Запускать из каталога деплоя, где лежат compose.yaml и .env.
set -eu

git pull
docker compose up -d --build --no-deps --force-recreate twitch-points-bot
