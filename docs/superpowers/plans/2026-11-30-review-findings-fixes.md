# Review findings fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix every correctness, deployment, documentation and security finding from the 2026-11-30 read-only review while keeping the deployed topology and `/v1/*` contract intact.

**Architecture:** Targeted patches inside the existing modules. `miner_api.py` gains small pure helpers for lock policy, bounded reads, in-place write verification and profile-header matching; `bot/main.py` and process supervisors get tighter profile/permission handling; install/deploy files and docs are brought back in sync; userscript gets a host allowlist guard. No new runtime dependency.

**Tech Stack:** Python 3.12 stdlib, `python-telegram-bot==22.8`, SQLite WAL, Docker Compose, Tampermonkey userscript, stdlib `unittest`.

**Spec:** `docs/superpowers/specs/2026-11-30-review-findings-fixes-design.md`

## Global Constraints

- Never read, print or commit `.env`; never modify `data/`.
- `run.py` is bind-mounted by inode: edits stay in-place, no rename/replace.
- Profile/list/channel mutations hold `data/.channel-profiles.lock` and call `profiles.recover()` first.
- Keep literal Dockerfile/compose strings checked by `install.sh` and `install_api.sh` unchanged.
- New tests use only the Python standard library; `tests/` does not import `bot.main` (Telegram package is not installed locally).
- Do not commit anything unless explicitly asked; leave changes for user review.

## Review Focus

- Unsupported or partially edited `run.py` must be rejected with `Problem(409)` and no write — pinned by `test_modify_rejects_unsupported_expression_without_change`.
- Unknown deployed hash must fail closed instead of silently allowing an unverified binary — pinned by `test_hash_manifest_matches_repo_sources` plus the strict `allowed` branch in `install.sh`.
- A stale tab may try to mutate another active profile — pinned by `test_profile_matches` and `test_needs_profile_lock_matrix`.
- Corrupted numeric settings must yield `source_ready: false`, not HTTP 500 — pinned by `test_online_status_rejects_corrupt_numbers`.
- Oversized Docker output or slow client must not stall or flood the API — pinned by `test_read_bounded_cap` and the `needs_profile_lock` allowlist plus `Handler.setup()` timeout.

---

### Task 1: Core config helpers and in-place write verification

**Files:**
- Create: `tests/test_core.py`, `tests/__init__.py`
- Modify: `miner_api.py`, `bot/profiles.py`

**Interfaces:**
- Consumes: existing `parse_config(data) -> (lines, lst, items)`, `modify(data, method, name=None, payload=None) -> bytes`, `Problem`.
- Produces: `write_inplace(f, old: bytes, new: bytes) -> None` (in-place write, fsync, re-read, rollback on mismatch/OSError); `KEY` validated at import; `config()` and `profiles.switch()`/`recover()` use `write_inplace`.

- [ ] **Step 1: Create test harness and failing tests**

`tests/__init__.py` is empty. `tests/test_core.py` sets `MINER_API_KEY` to a 32+ char dummy before importing `miner_api`, and defines these tests:
- `test_login_value` — valid `Foo_Bar` becomes `foo_bar`; empty, `a-b`, 26 chars and non-string raise `Problem`.
- `test_parse_config_and_modify_roundtrip` — a minimal `twitch_miner.mine([Streamer('alpha'), Streamer('beta', settings=StreamerSettings(...))])` sample: `modify(...,'add',payload={'login':'gamma'})` adds one; `modify(...,'delete','alpha')` removes it; `modify(...,'edit','beta',{'make_predictions':True})` flips the setting; each result re-parses cleanly.
- `test_modify_rejects_unsupported_expression_without_change` — a `Streamer(make_name())` entry raises `Problem(409)` and the input bytes are unchanged.
- `test_write_inplace_normal_and_rollback` — on a `NamedTemporaryFile`, `write_inplace(f, old, new)` leaves `new`; with `miner_api.os.fsync` patched to raise `OSError` on the first call, the file still contains `old` and `OSError` propagates.

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest discover -s tests -v`
Expected: FAIL on import/attribute errors for the not-yet-added helper and on missing validation.

- [ ] **Step 3: Implement helpers**

In `miner_api.py`: move the `len(KEY) < 32` check from `__main__` to module import; add `write_inplace(f, old, new)` using `f.seek(0)`, `f.write(new)`, `f.truncate()`, `f.flush()`, `os.fsync(f.fileno())`, then a re-read comparison; on mismatch or `OSError` restore `old` with the same sequence and raise `Problem(503, ...)` or the original `OSError`. Replace the raw write blocks in `config()` (including both sync-failure rollback paths) with `write_inplace`.

In `bot/profiles.py`: replace the raw `_write()` calls in `recover()` and `switch()` with `miner.write_inplace`, keeping the existing journal and rollback semantics.

- [ ] **Step 4: Run tests and compile check**

Run: `python3 -m unittest discover -s tests -v && python3 -m py_compile miner_api.py bot/profiles.py`
Expected: all tests PASS, compile silent.

---

### Task 2: Route policy, bounded I/O and profile header check

**Files:**
- Modify: `miner_api.py`
- Test: `tests/test_core.py`

**Interfaces:**
- Consumes: `Problem`, `KEY`, `profiles.active_id()`.
- Produces: `NEEDS_LOCK_READS` set; `needs_profile_lock(method: str, parts: list[str]) -> bool`; `profile_matches(active: int | None, header: str | None) -> bool`; `read_bounded(stream, limit: int, deadline: float) -> bytes`; `docker(*args, logs=False, limit=2*1024*1024) -> str`.

- [ ] **Step 1: Add failing tests**

Add to `tests/test_core.py`:
- `test_needs_profile_lock_matrix` — `needs_profile_lock('GET', ['v1','snapshots'])`, `('GET',['v1','online'])`, `('GET',['v1','settings'])`, `('GET',['v1','miner','logs'])`, `('POST',['v1','miner','restart'])` are False; `('GET',['v1','channels','alpha'])`, `('PATCH',['v1','settings'])`, `('POST',['v1','archives','prepare'])`, `('POST',['v1','profiles'])`, `('DELETE',['v1','profiles','1'])` are True.
- `test_profile_matches` — `(None, None)` and `(None, '1')` are True; `(1, '1')` True; `(1, None)`, `(1, '2')`, `(1, '01')` False.
- `test_read_bounded_cap` — with `os.pipe()`, write `b'x'*100`; `read_bounded(read_fd, 50, time.monotonic()+5)` raises `Problem(503)`; reading the same data with limit 1000 returns all bytes; with an already-expired deadline raises `subprocess.TimeoutExpired`.
- `test_online_status_rejects_corrupt_numbers` — create a temp DB with `bot.storage.Storage`, patch `miner_api.DB` to it, store `online_source_ok=1`, `source_status=ok`, `caught_up=1`, `heartbeat='broken'`; `online_status()` returns `{'channels': [], 'source_ready': False}`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest discover -s tests -v`
Expected: FAIL with missing helpers.

- [ ] **Step 3: Implement**

In `miner_api.py`:
- Define `NEEDS_LOCK_READS` as the explicit allowlist from the spec and `needs_profile_lock()` via exact `(method, '/' + '/'.join(parts))` match. Default True.
- Define `profile_matches()` as described.
- In `Handler.setup()`, call `super().setup()` then `self.connection.settimeout(30)`.
- In `Handler.dispatch()`, compute `needs_profile_lock(self.command, parts)` from the parsed path **before** `handle_request()`; only when True hold `profiles.lock()` and call `profiles.recover()`. Keep `Problem`/generic error responses unchanged.
- In `Handler.handle_request()`, replace the channel-only header check with `profile_matches(profiles.active_id(), self.headers.get('X-Profile-Id'))` applied to channel/list/watches mutations **and** profile POST/PATCH/DELETE routes; raise the existing 409 message on mismatch.
- Replace `docker()` with `Popen` + `read_bounded()` incremental stdout reading, `stderr=STDOUT` when `logs=True`, otherwise `DEVNULL`; 30 s absolute deadline and 2 MiB cap; kill/wait on timeout or cap; explicit `Problem(503)` messages. Keep argument arrays and `FILE_LOG` untouched.
- Guard `online_status()` numeric conversions with `try/except (TypeError, ValueError, OverflowError)` returning `source_ready=False`.

- [ ] **Step 4: Run tests**

Run: `python3 -m unittest discover -s tests -v && python3 -m py_compile miner_api.py`
Expected: all PASS.

---

### Task 3: Process permissions and Telegram stale-tab coverage

**Files:**
- Modify: `api_supervisor.py`, `miner_api.py`, `collector.py`, `bot/main.py`

**Interfaces:**
- Consumes: `profiles.active_id()`, `_tag_markup`, `callback`, `text_handler`.
- Produces: umask set before any DB creation in all four process entry points; `SCOPED_OPS` includes `pa`, `pc`, `pr`, `pdc`; deferred profile text flows carry `channel_action_profile`.

- [ ] **Step 1: Add a source-level regression test**

Add `test_profile_ui_scopes` to `tests/test_core.py`: read `bot/main.py` as text and assert that the literal `SCOPED_OPS` assignment contains `'pa'`, `'pc'`, `'pr'`, `'pdc'`, and that `text_handler` contains a stale-profile check covering `await_profile_create` and `await_profile_rename`. This is a static guard because `bot.main` cannot be imported without the Telegram package.

- [ ] **Step 2: Run test to verify it fails**

Run: `python3 -m unittest discover -s tests -v`
Expected: FAIL on the new assertion.

- [ ] **Step 3: Implement**

Set `os.umask(0o077)` as early as possible in `api_supervisor.py` (before `profiles.lock()`/child spawn), `miner_api.py` (before DB access), `collector.py` (before `Storage(DB)`) and `bot/main.py` (before `Storage(...)`). Add the four profile ops to `SCOPED_OPS`. In `callback()`, set `ctx.user_data['channel_action_profile'] = current` in the `pc` and `pr` branches. In `text_handler()`, extend the stale-profile check to include `await_profile_create` and `await_profile_rename` and clear those keys on mismatch.

- [ ] **Step 4: Run tests and compile**

Run: `python3 -m unittest discover -s tests -v && python3 -m py_compile api_supervisor.py miner_api.py collector.py bot/main.py`
Expected: all PASS.

---

### Task 4: Deployment scripts and hash manifest

**Files:**
- Modify: `install.sh`, `install_api.sh`, `hashes.json`, `requirements.txt`, `Dockerfile`
- Test: `tests/test_core.py`

**Interfaces:**
- Consumes: current repository file bytes.
- Produces: `hashes.json` entries for every file in `install.sh`'s `FILES` array; `new` equals repository SHA-256; strict deployed-hash check for `miner_api.py` and `collector.py`.

- [ ] **Step 1: Add manifest tests**

Add to `tests/test_core.py`:
- `test_hash_manifest_matches_repo_sources` — parse `hashes.json`, parse the `FILES=(...)` array from `install.sh`, assert the sets are equal and every `entry['new']` equals `hashlib.sha256(path.read_bytes()).hexdigest()`.
- `test_hash_gate_keeps_deployed_check` — assert `install.sh` still contains the literal `current not in entry['allowed']` branch guarded by the two critical file names.
- `test_dependencies_pinned` — assert `requirements.txt` contains `python-telegram-bot==22.8` with a `--hash=sha256:` entry, and `Dockerfile` pins `FROM python:3.12-slim@sha256:`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest discover -s tests -v`
Expected: FAIL because `install.sh` has no `FILES` array, hashes are stale and dependencies are unpinned.

- [ ] **Step 3: Implement installer changes**

In `install.sh`: define a `FILES` array containing `miner_api.py collector.py api_supervisor.py start.py Dockerfile compose.yaml requirements.txt .dockerignore bot/__init__.py bot/main.py bot/parser.py bot/profile_model.py bot/profiles.py bot/storage.py tampermonkey_script.js`. Verify required files exist, then in the Python check verify every `new` matches the repository source; enforce `current in allowed` only for `miner_api.py` and `collector.py`, with a clear fail-closed message for unknown deployed hashes. Keep the existing literal Dockerfile/compose checks unchanged. Back up and restore every file in `FILES` (tracking absent files for rollback), install all files, `chmod 700 data`, `chmod 600` on files directly inside `data/`, `chmod 600 .env`, and compile every bot module in the image smoke check.

In `install_api.sh`: extend both `py_compile` lists with `api_supervisor.py start.py bot/profiles.py bot/profile_model.py bot/__init__.py`.

Pin dependencies: `requirements.txt` becomes `python-telegram-bot==22.8 --hash=sha256:42373918097f1b837cc4e717d588c19ea79651497ec712bb5b0c76e5e63c50e1` (PyPI wheel digest for 22.8) and `Dockerfile` uses `python:3.12-slim@sha256:5b5fe805d367f8f5a359ded6ab2652b7f9a206453ee6ee789c0045ba6ec15016` (registry digest verified 2026-11-28). Keep the `docker-cli` apt line and the literal COPY checks unchanged; document the remaining apt-version risk in README.

Regenerate `hashes.json` after all code edits: keep existing `allowed` values for `miner_api.py` and `collector.py`, set every `new` to the actual repository SHA-256, and add entries for every file in `FILES`.

- [ ] **Step 4: Run tests and shell syntax check**

Run: `python3 -m unittest discover -s tests -v && bash -n install.sh install_api.sh`
Expected: all PASS, no shell syntax errors.

---

### Task 5: Documentation and userscript API-host guard

**Files:**
- Modify: `README.md`, `tampermonkey_script.js`
- Test: `tests/test_core.py`

**Interfaces:**
- Consumes: `apiRequest()` and `saveConfig()` in the userscript.
- Produces: `isForbiddenApiHost(url)` helper in the userscript used by both validation sites; README describing the actually deployed topology.

- [ ] **Step 1: Add static regression tests**

Add `test_userscript_rejects_twitch_api_host` to `tests/test_core.py`: read `tampermonkey_script.js` and assert that `isForbiddenApiHost` is defined and called at least twice, and that the host check includes `twitch.tv` and `.twitch.tv`. Add `test_readme_matches_topology` asserting README contains `docker.sock`, `127.0.0.1:8765`, `install.sh`, `X-Profile-Id` and the exact command `python3 -m unittest discover -s tests -v`, and does not contain `.env.example`, `/opt/twitch-log-bot`, `systemd` or `python -m unittest tests/`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `python3 -m unittest discover -s tests -v`
Expected: FAIL on both new assertions.

- [ ] **Step 3: Implement**

Add `isForbiddenApiHost(url)` to the userscript near `getApiConfig()`: normalize `url.hostname` (strip brackets for IPv6), lowercase it, return true for `twitch.tv` or any `*.twitch.tv`. Call it in both `apiRequest()` and `saveConfig()` after protocol/userinfo/query checks and throw a Russian error mentioning that the API key cannot be sent to Twitch. Keep `@connect *` and the HTTPS/localhost rules unchanged; add a short source comment explaining that arbitrary HTTPS servers are supported but Twitch origins are not. Because `tampermonkey_script.js` is in the `install.sh` hash manifest, recompute its SHA-256 and update only its `new` value in `hashes.json` after the edit; leave all other entries untouched.

Rewrite `README.md` to describe: one container supervised by `api_supervisor.py` → `start.py` (collector + Telegram bot) plus `miner_api`; `docker.sock` mounted and the residual host risk; collector only reads the active miner log file under `/usr/src/app/logs/` and API-only restart/logs; `BOT_DB`, `MINER_CONTAINER`, `MINER_API_KEY`, `BOT_TOKEN`, `TELEGRAM_USER_ID`; `install.sh` and `install_api.sh`; API on `127.0.0.1:8765` with `X-API-Key` and `X-Profile-Id`; profile workflows; smoke checks; the real test command `python3 -m unittest discover -s tests -v`. Document all residual risks explicitly: Docker socket, non-atomic `run.py` writes, userscript UI living in the Twitch DOM, and unpinned `docker-cli` apt version. Remove stale systemd/`.env.example`/`/opt` instructions.

- [ ] **Step 4: Run tests**

Run: `python3 -m unittest discover -s tests -v`
Expected: all PASS.

---

### Task 6: Full verification and security pass

**Files:** none (verification only)

- [ ] **Step 1: Compile every Python file**

Run: `python3 - <<'PY'` with `pathlib`/`compile` over all `*.py` excluding `__pycache__`.
Expected: `OK` for every file.

- [ ] **Step 2: Run full test suite**

Run: `python3 -m unittest discover -s tests -v`
Expected: all tests PASS.

- [ ] **Step 3: Validate deployment config when Docker is available**

Run: `docker compose config -q`
Expected: silent success. If Docker is unavailable, state that explicitly and do not claim it was checked.

- [ ] **Step 4: Review the diff for secrets and scope**

Run: `git diff --check && git status --short && git diff --stat`
Expected: no whitespace errors, no `.env`/`data/` changes, no unrelated files.

- [ ] **Step 5: Security review**

Invoke the `security-review` skill and re-check every touched boundary: API key handling, profile header, Docker invocation, file writes, permissions and userscript origin checks. Report any remaining residual risk explicitly; do not edit files during this pass.
