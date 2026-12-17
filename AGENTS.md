# AGENTS.md

## Source of truth
- `compose.yaml`, `Dockerfile`, `i.sh`, `config.py`, `.env.example`, `exemple.env` describe the deployed system; `README.md` is partly stale.
- `compose.yaml` overrides `Dockerfile CMD`: entrypoint is `api_supervisor.py` → `start.py` (`collector.py` + `bot.main`) plus `miner_api` in one container. Don't "fix" the CMD mismatch without changing compose.
- Deployment is Docker-only and self-hosted: on the target machine run `git pull` in the checkout, then `docker compose up -d --build --no-deps --force-recreate twitch-points-bot`. `i.sh` does both. No registry, no installer scripts, no file copying. The checkout directory name can differ; compose-relative paths matter.

## Repo-specific invariants
- Shared state is SQLite WAL. Compose sets `BOT_DB=/data/bot.sqlite3`; `collector.py` defaults to `/opt/twitch-log-bot/data/bot.sqlite3`, API/bot to `/data/bot.sqlite3`. Set `BOT_DB` explicitly when running locally.
- `collector.py` reads the miner's active log from `/usr/src/app/logs/` via `docker exec` on `MINER_CONTAINER=miner` (compose mounts `docker.sock`); it never calls Twitch or buys rewards.
- `miner_api.py` edits `MINER_CONFIG=/miner-config/run.py` (host `/root/twitch_farmer/run.py`) in place under `flock`: the miner bind-mounts by inode, so rename/replace edits break it. Keep in-place writes and re-parse after modification.
- `bot/main.py` + `bot/profiles.py` import `miner_api`; `miner_api.py` imports `bot.profiles` lazily. All profile/list/channel mutations must hold `data/.channel-profiles.lock` and call `profiles.recover()` first (`api_supervisor.py` does this at startup); the API wraps every request, Telegram uses `serialized_*` wrappers. Preserve this in new mutation paths.
- Old miner logs are cleaned automatically only if `LOG_RETENTION_DAYS>=1` (default `7`). Only dated archives matching `[A-Za-z0-9_.-]+.log.YYYY-MM-DD` older than the cutoff are queued, and only after identity confirmation (`dev`/`ino`/`mtime`/`size`); the active `.log` is never a deletion candidate. `collector.py` performs deletion via `docker exec`; `miner_api.py` exposes the same confirmed list to the API/Telegram.
- API listens on `0.0.0.0:8765`; compose publishes only `127.0.0.1`. `MINER_API_KEY` >=32 chars via `X-API-Key`; channel/list mutations also need the current `X-Profile-Id`. `tampermonkey_script.js` is the browser client and rejects non-HTTPS remote URLs (localhost/127.0.0.1/[::1] allowed) — keep `/v1/*` compatible. In the userscript the current-tab channel is marked with `data-pinned` for sorting only; do not add visual highlighting or an "Эта вкладка" label.
- `.env` is the only place for secrets (`BOT_TOKEN`, `TELEGRAM_USER_ID`, `MINER_API_KEY`); `config.py` holds non-secret settings and all texts and is mounted read-only in the container. `.env` and `data/` are gitignored/Docker-ignored. `exemple.env` is a local untracked copy of `.env.example` and is gitignored. Never commit or print secrets; miner logs may contain secrets.

## Checks
- Python sources: `python3 -m py_compile miner_api.py collector.py api_supervisor.py start.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py`; userscript: `node --check tampermonkey_script.js twh_libs.js`.
- `tampermonkey_script.js` — только код приложения; библиотеки (React/Radix) лежат в `twh_libs.js` и грузятся через `@require` с jsDelivr (публичный репозиторий `asdAet/twitch-notifer-libs`). При изменении состава библиотек обновляйте оба файла и публичный репозиторий.
- Image checks: `docker compose config -q`, then `docker compose run --rm --no-deps -T --entrypoint python twitch-points-bot -m py_compile miner_api.py collector.py api_supervisor.py start.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py`.
- Post-deploy smoke checks (`/v1/lists`, `/v1/channels` with key from `.env`) are in README; reuse them instead of inventing a new probe.
