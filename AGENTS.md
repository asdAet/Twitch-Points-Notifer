# AGENTS.md

## Source of truth
- `compose.yaml`, `install.sh`, `install_api.sh`, `hashes.json` describe the deployed system; `README.md` is partly stale.
- `compose.yaml` overrides `Dockerfile CMD`: entrypoint is `api_supervisor.py` → `start.py` (`collector.py` + `bot.main`) plus `miner_api` in one container. Don't "fix" the CMD mismatch without changing compose.
- Deployment scripts hardcode `/root/twitch_notif` and `/root/twitch_farmer/run.py`; README's `/opt/twitch-log-bot`, `.env.example`, systemd collector, "no docker.sock", and `tests/` do not exist in tracked code.

## Repo-specific invariants
- Shared state is SQLite WAL. Compose sets `BOT_DB=/data/bot.sqlite3`; `collector.py` defaults to `/opt/twitch-log-bot/data/bot.sqlite3`, API/bot to `/data/bot.sqlite3`. Set `BOT_DB` explicitly when running locally.
- `collector.py` reads the active miner log file under `/usr/src/app/logs/` only via `docker exec` on `MINER_CONTAINER=miner` (compose mounts `docker.sock`); it never calls Twitch or buys rewards.
- `miner_api.py` edits `MINER_CONFIG=/miner-config/run.py` (host `/root/twitch_farmer/run.py`) in place under `flock`: the miner bind-mounts by inode, so rename/replace edits break it. Keep in-place writes and re-parse after modification.
- `bot/main.py` + `bot/profiles.py` import `miner_api`; `miner_api.py` imports `bot.profiles` lazily. All profile/list/channel mutations must hold `data/.channel-profiles.lock` and call `profiles.recover()` first (`api_supervisor.py` does this at startup); the API wraps every request, Telegram uses `serialized_*` wrappers. Preserve this in new mutation paths.
- `hashes.json` gates `miner_api.py`/`collector.py` updates: `new` must equal source SHA-256 and the deployed hash must be in `allowed`, or `install.sh` aborts before touching files. Currently `sha256sum miner_api.py collector.py` differs from `new` here, so regenerate hashes before shipping an update.
- `install.sh` copies only `miner_api.py`/`collector.py` into `/root/twitch_notif`; the image is built from the other files already there. `install*.sh` literally check Dockerfile/compose strings (COPY lines, command, `docker.sock`, `/miner-config/run.py`, `127.0.0.1:8765:8765`); `install_api.sh` also checks the miner's `run.py` mount source. Update installers when changing those lines.
- API listens on `0.0.0.0:8765`; compose publishes only `127.0.0.1`. `MINER_API_KEY` >=32 chars via `X-API-Key`; channel/list mutations also need the current `X-Profile-Id`. `tampermonkey_script.js` is the browser client and rejects non-HTTPS remote URLs (localhost/127.0.0.1/[::1] allowed) — keep `/v1/*` compatible.
- `.env` (`BOT_TOKEN`, `TELEGRAM_USER_ID`, `MINER_API_KEY`) and `data/` are gitignored/Docker-ignored. Never commit or print them; miner logs may contain secrets.

## Checks
- No `tests/`, CI, or lint/typecheck config; README's `unittest` command is stale.
- Fast sanity: `python3 -m py_compile miner_api.py collector.py api_supervisor.py start.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py`
- Image checks: `docker compose config -q`, then `docker compose run --rm --no-deps -T --entrypoint python twitch-points-bot -m py_compile miner_api.py collector.py api_supervisor.py start.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py`
- Post-deploy smoke checks (`/v1/lists`, `/v1/channels` with key from `.env`) are in `install.sh` / `install_api.sh`; reuse them instead of inventing a new probe.
