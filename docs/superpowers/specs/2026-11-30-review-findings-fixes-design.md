# Design: fix review findings (2026-11-30)

## Intent
Fix every finding from the read-only review of this repository, without breaking the
deployed topology: one container runs the Telegram bot, the log collector and the
local HTTP API; the miner is never modified except by in-place edits to its bind-mounted
`run.py`.

## Goals
- Close the release blockers (`hashes.json` mismatch, incomplete `install.sh`, stale `README.md`).
- Harden the API perimeter without changing `/v1/*` contracts used by the userscript.
- Remove the concrete correctness/robustness bugs found in review.
- Add stdlib-only automated tests for the pure/core logic.

## Non-goals
- Replacing `docker.sock` with an external sidecar proxy (needs host-side work and cannot be verified here). It stays as a documented residual risk, mitigated by bounded output, timeouts and permissions.
- Refactoring API routing into a new module (approved approach is targeted patches).
- Upgrading `python-telegram-bot` beyond the pinned 22.8 (would need a separate compatibility pass).

## Constraints / invariants (from AGENTS.md)
- `run.py` is bind-mounted by inode: edits must stay in-place; no rename/replace.
- Profile/list/channel mutations must hold `data/.channel-profiles.lock` and call `profiles.recover()` first.
- `install*.sh` literally check specific Dockerfile/compose strings; keep those lines intact.
- `.env` and `data/` must never be committed or printed.
- Only stdlib for new tests; no new third-party runtime dependency.

## Approaches considered
- **A (chosen): targeted patches + thin helpers.** Lowest regression risk; preserves the working deployment model.
- **B: extract a route table / policy module.** Cleaner separation, but a much larger diff in `miner_api.py` and higher regression risk in the userscript contract.
- **C: remove `docker.sock` via sidecar proxy.** Best security boundary, but unverifiable in this environment and out of scope.

## Decisions (what will be built)

### `miner_api.py`
1. Validate `MINER_API_KEY` length at import time, not only under `__main__`, so every import path fails closed.
2. Replace the single global `profiles.lock()` wrapper with a route-aware policy. Default is to keep the lock + `recover()`; skip it only for an explicit allowlist of pure reads that never touch profile state: `GET /v1/snapshots`, `GET /v1/online`, `GET /v1/diagnostics`, `GET /v1/settings`, `GET /v1/watches`, `GET /v1/archives`, `GET /v1/miner/logs`, `POST /v1/miner/restart`. Everything else — including `GET /v1/channels/<name>`, notifications GET/PATCH, watches mutations, settings PATCH, refresh and archives mutations — stays serialized. Add a 30 s socket read timeout in `Handler.setup()` for slow clients; no new JSON error contract is introduced, existing 30 s Docker / 15 s DB timeouts stay as-is.
3. Bound `docker()` stdout at 2 MiB using incremental reads with the existing 30 s deadline; merged stderr for `logs=True` shares that cap, otherwise stderr goes to `DEVNULL`. Exceeding the cap is an explicit 503, never a silent truncation. `FILE_LOG` keeps its existing 1 MiB active-log cap and `truncated` flag — that is a separate, stricter source with its own contract.
4. Guard `online_status()` numeric conversions so a corrupted setting yields `source_ready: false` instead of a 500.
5. Apply the `X-Profile-Id` stale-tab check to profile management mutations as well as channel/list mutations. The check is skipped only when `active is None` (bootstrap); once a profile is active, `activate`, create, rename and delete all require the current id, including from older tabs.
6. Re-read `run.py` after an in-place write and roll back if bytes do not equal the intended result. The same verification is applied to writes in `profiles.switch()` and `profiles.recover()`.

### `bot/main.py`, process startup
7. Set `os.umask(0o077)` before any SQLite file is created (in `api_supervisor.py` before spawning children, and defensively in `miner_api.py` / `collector.py` / `bot/main.py`), so new DB/journal files are owner-only.
8. Add profile UI actions (`pa`, `pc`, `pr`, `pdc`) to the stale-tab callback tag checks, and cover the deferred `await_profile_create` / `await_profile_rename` text flows with the same profile snapshot check.

### Deployment
9. Regenerate `hashes.json`: every file copied by `install.sh` gets an entry with `new` equal to the repository SHA-256. The deployed-hash `allowed` check remains mandatory for `miner_api.py` and `collector.py`; if the deployed hash is unknown, installation fails closed and the operator must verify and explicitly extend `allowed`. `hashes.json` and `install.sh` themselves are not copied, so they cannot self-reference.
10. Expand `install.sh` to copy every image-relevant source (`miner_api.py`, `collector.py`, `api_supervisor.py`, `start.py`, `Dockerfile`, `compose.yaml`, `requirements.txt`, `.dockerignore`, `bot/*.py`, `tampermonkey_script.js`), verify all source hashes against `hashes.json`, compile all bot modules in the image, and set `chmod 600 .env` / owner-only permissions on `data/`.
11. Keep the literal Dockerfile/compose string checks unchanged.

### Documentation
12. Rewrite `README.md` to describe the real topology: collector inside the container, `docker.sock` mounted, API on `127.0.0.1:8765`, key in `.env`, profiles, `install_api.sh`, smoke checks, and the residual `docker.sock` risk. Remove references to systemd, `.env.example`, `/opt/twitch-log-bot` and the stale `unittest` command; add the new real test command.

### Userscript
13. Reject API URLs whose hostname is `twitch.tv` or a subdomain, in both `apiRequest()` and the settings save handler, so the API key can never be sent to the page origin. Keep `@connect *` (arbitrary HTTPS server is a supported use case) and document why.

### Tests
14. Add `tests/test_core.py` (stdlib `unittest`) covering: login validation, `parse_config`/`modify` add-edit-delete with rollback-invalid inputs, `bot.parser.parse` snapshot and balance events, `Storage` evaluate/shortage/mode helpers on a temporary DB, `profile_model.replace_miner_list` roundtrip, `profiles.name_value`, and the new route-lock policy helper. Tests set a dummy `MINER_API_KEY` before importing `miner_api`.

## Residual risks (explicitly accepted)
- `docker.sock` still gives host-level power to anything that can execute code in the bot container.
- `run.py` in-place writes are not atomic; the miner can theoretically read a partial file. Post-write verification and rollback reduce but do not remove this.
- Userscript UI lives in the Twitch DOM; a hostile page script can synthesize clicks. The API key itself remains in Tampermonkey storage and is not sent to Twitch origins.

## Left to the implementer
- Exact helper names and small refactor shapes inside the listed files.
- Verify the current Python base image tag from a live source before pinning; if it cannot be verified, leave the tag as-is and say so explicitly rather than guessing.
