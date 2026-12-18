# Twitch Points — Telegram-бот по логам майнера

## Реальная топология развёртывания

Проект состоит из одного контейнера (`compose.yaml`, `Dockerfile`):

- **`twitch-points-bot`** — основной контейнер. Точка входа — `app.bootstrap.supervisor`
  (`compose.yaml` задаёт `command: ["python", "-u", "-m", "app.bootstrap.supervisor"]`, переопределяя `CMD` в `Dockerfile`):
  - `app/bootstrap/supervisor.py` сначала под общим локом `data/.channel-profiles.lock` вызывает `profiles.recover()`,
    затем запускает два дочерних процесса и следит за ними; если любой завершится — останавливает
    второй и завершается с ошибкой, чтобы `restart: unless-stopped` пересоздал контейнер;
    при `SIGTERM`/`SIGINT` процессы завершаются согласованно. Дочерним процессам передаётся
    минимально необходимый набор переменных окружения (секреты Telegram не попадают в HTTP API и сборщик);
  - `app/bootstrap/launcher.py` (запускается supervisor-ом) поднимает **сборщик `app.services.collector`** и
    **Telegram-бота `python -m app.interfaces.telegram.main`**; если один из двух завершится — launcher
    завершает второй и выходит с ошибкой для перезапуска контейнера;
  - **HTTP API** (`python -m app.interfaces.http.server`, `app/interfaces/http/server.py`) слушает `0.0.0.0:8765`
    внутри контейнера и опубликован на хосте **только как `127.0.0.1:8765`** (`127.0.0.1:8765:8765`);
  - контейнеру смонтирован `/var/run/docker.sock`: сборщик и API вызывают `docker` напрямую.
    Граница безопасности — права на сокет на хосте (docker group/ACL), отдельного sidecar нет.

### Микроархитектура

Весь Python-код приложения — пакет `app/`:

- `app/config.py` — несекретные настройки и все тексты;
- `app/domain/parser.py` — разбор строк лога в предметные события без I/O;
- `app/infrastructure/storage.py` — SQLite (WAL), очередь уведомлений и общие запросы;
- `app/infrastructure/miner_scripts.py` — общие сниппеты скриптов для `docker exec` в майнер;
- `app/services/miner.py` — сервис майнера: правка `run.py`, списки, снапшоты, архивы, Docker;
- `app/services/profiles.py`, `app/services/profile_model.py` — профили и снимки настроек;
- `app/services/collector.py` — цикл сбора лога и удаления архивов;
- `app/interfaces/http/server.py` — HTTP-адаптер поверх сервиса майнера;
- `app/interfaces/telegram/` — Telegram-бот (`main.py`), callback-правила (`ui.py`) и подтверждение архивов (`archives.py`);
- `app/bootstrap/supervisor.py`, `app/bootstrap/launcher.py` — запуск и супервизия процессов.

В корне репозитория остаются только файлы развёртывания/документации и каталоги `app/`, `tests/`, `userscript/`:
`compose.yaml`, `Dockerfile`, `i.sh`, `requirements.txt`, шаблоны `.env`, `README.md`, `AGENTS.md`, скрипты userscript.

Майнер (контейнер `miner`, `MINER_CONTAINER`, по умолчанию `miner`) **не входит** в этот проект
и не перезапускается при обновлении бота. Бот сам **не обращается к Twitch и ничего не покупает**.

### Что монтируется в контейнеры

- в **`twitch-points-bot`**:
  - `/root/twitch_farmer/run.py` → `/miner-config/run.py` (`MINER_CONFIG`, правка на месте, см. риски);
  - `./data` → `/data` (SQLite `BOT_DB`, база `/data/bot.sqlite3`, общий лок и журнал восстановления профилей);
  - Python-код с хоста read-only: `./app` → `/app/app` (весь пакет с `config.py`); `.env` через `env_file`;
  - `/var/run/docker.sock` → `/var/run/docker.sock` (доступ к Docker; права ограничиваются на хосте);
  - контейнер `read_only`, `cap_drop: ALL`, `no-new-privileges`, `tmpfs: /tmp`, `pids_limit`.

Общее состояние — **SQLite в режиме WAL**. `BOT_DB` задаётся явно (`compose.yaml`: `BOT_DB=/data/bot.sqlite3`).
Данные бота, `.env` и `data/` не попадают в Docker image (`.dockerignore`, `.gitignore`). Никому не передавайте
токены и не публикуйте «сырые» логи майнера — они могут содержать секреты.

### Сборщик (app/services/collector.py)

- через `docker exec` на контейнере `MINER_CONTAINER` читает **только** активный лог майнера из `/usr/src/app/logs/` (файл определяется автоматически; можно задать `MINER_LOG_PATH` внутри контейнера)
  (`docker exec … python …`, `python` должен быть в контейнере `miner`); архивы намеренно не читаются;
- не вызывает Twitch, не покупает награды, не читает `run.py`, файлы майнера и cookies; доступ к Docker идёт через смонтированный `docker.sock`, поэтому ограничивайте его права на хосте;
- сохраняет в SQLite только данные о каналах, балансе, наградах и настройках; при недоступном `miner`
  или логе повторяет попытки, данные остаются последними известными;
- если минер временно выключен, сбор продолжится после восстановления; строки, ушедшие в архив между
  проверками, могут быть пропущены; лог не является официальным API Twitch, его формат может меняться.

### Перезапуск и логи майнера — только через API

Прямой перезапуск и чтение логов майнера возможны **только через API** с ключом `X-API-Key`:

- `POST /v1/miner/restart` → `docker restart --time 20 <MINER_CONTAINER>`;
- `GET /v1/miner/logs?source=docker|file&lines=N` (`N` 1..2000) → логи контейнера или хвост активного файла лога майнера.

Сборщик никогда не перезапускает майнер и не пишет его логи. Логи могут содержать секреты: доступ к ним
только через ключ API, не пересылайте их без проверки.

## Установка на сервере (root)

Нужны Docker с Compose и Python 3. Рабочие каталоги по скриптам:

- `/root/twitch_notif` — рабочий каталог деплоя (здесь лежит `compose.yaml`, `.env`, `data/`);
- `/root/twitch_farmer/run.py` — файл майнера, смонтированный в контейнер; существующий майнер обязан
  смонтировать **этот же файл** в `/usr/src/app/run.py`; файл не заменяется
  на месте (inode bind mount), правки делаются in-place;
- `/root/twitch_notif/.env` — секреты (режим `600`, не коммитится, не копируется в образ, не заменяется при обновлении).
  Шаблон: `exemple.env`; скопируйте в `.env` и заполните.

### `.env`

```text
BOT_TOKEN=123456:токен_от_BotFather
TELEGRAM_USER_ID=123456789
MINER_API_KEY=<не менее 32 символов>
```

- `BOT_TOKEN` — токен бота от @BotFather; `TELEGRAM_USER_ID` — ваш числовой Telegram ID (не ник и не телефон);
  бот принимает команды только от этого пользователя в личном чате; напишите боту `/start` после запуска;
- `MINER_API_KEY` — ключ API, **не менее 32 символов** (иначе HTTP API не стартует), передаётся заголовком
  `X-API-Key`; никому не сообщайте; сгенерируйте, например: `python3 -c "import secrets; print(secrets.token_urlsafe(48))"`;
- `BOT_DB` — путь к SQLite внутри контейнера; `compose.yaml` ставит `/data/bot.sqlite3`; при запуске вручную задавайте явно;
- `MINER_CONTAINER` — имя контейнера майнера; `compose.yaml` ставит `miner`; при запуске вручную задавайте явно.
- `LOG_RETENTION_DAYS` — срок хранения датированных архивов лога майнера (`*.log.YYYY-MM-DD`) в днях; старые удаляются автоматически. `0` — отключить. По умолчанию `7`. Активный лог не удаляется.
- `MINER_SYNC_INTERVAL` — необязательный интервал фоновой сверки `run.py` со списками (секунды, по умолчанию `30`).

### Запуск / обновление

Deployment только через Docker: на целевой машине в каталоге деплоя (`compose.yaml`, `.env`, `data/`) выполните:

```bash
cd /root/twitch_notif
./i.sh
```

`i.sh` делает `git pull` и
`docker compose up -d --build --no-deps --force-recreate twitch-points-bot`.
Эквивалент вручную — те же две команды. Реестр образов не используется: образ собирается локально из `Dockerfile`.
Имя каталога может отличаться; важны только пути, указанные в `compose.yaml`.

Раньше `install.sh` копировал файлы в `/root/twitch_notif`: код лежал внутри образа, поэтому обновление означало
«получить файлы и пересобрать образ». Сейчас Python-код (`app/`) примонтирован с хоста read-only в `/app/app`, поэтому достаточно `git pull` и
пересоздания контейнеров; `--build` нужен, только если менялись `Dockerfile`, `requirements.txt` или базовый образ.
`i.sh` всё равно собирает образ, чтобы не пропустить такие изменения. Старые `install.sh`, `install_api.sh` и
`hashes.json` удалены: копирование и проверка хешей больше не являются частью деплоя. `.env`, `data/` и miner
не затрагиваются.

### Удаление старого контейнера

Удалить только контейнер этого проекта (данные в `./data` сохраняются):

```bash
cd /root/twitch_notif
docker compose rm -s -f twitch-points-bot
docker compose up -d twitch-points-bot
```

Полностью удалить контейнеры проекта, созданные compose (сеть тоже, тома и `./data` — нет):

```bash
docker compose down
```

Если нужно удалить всё, включая образ и данные, делайте это вручную и только после резервной копии `data/`.


## API

Всё под `/v1/*`, контракт не меняется. Слушает `0.0.0.0:8765` внутри контейнера, снаружи только `127.0.0.1:8765`;
для удалённого доступа — SSH-туннель. **`@connect *`** в userscript не меняется; API-ключ нельзя отправлять
на `twitch.tv` / `*.twitch.tv` (проверка `isForbiddenApiHost`).

- авторизация: заголовок **`X-API-Key`** (сверка `hmac.compare_digest`, `401` при несовпадении);
- изменяющие запросы к спискам/профилям и каналам, а также чтение настроек уведомлений канала
  (`GET /v1/channels/{login}/notifications`), требуют заголовок **`X-Profile-Id`**, равный текущему
  активному профилю (`profiles.active_id()`); при несовпадении `409` «профиль изменился, обновите страницу»;
- ответы содержат защитные заголовки (`X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`,
  `X-Frame-Options: DENY`, `Content-Security-Policy: default-src 'none'`, `Cache-Control: no-store`);
- одновременно обслуживается не более 16 запросов; лишние сразу получают `503` и закрываются;
  `GET`-маршруты читают SQLite в режиме `ro`, без блокировки на запись;
- `GET /v1/profiles`, `GET /v1/profiles/status`, `POST /v1/profiles`, `PATCH /v1/profiles/{id}`,
  `POST /v1/profiles/{id}/activate`, `DELETE /v1/profiles/{id}` — профили;
- `GET /v1/lists`, `PUT /v1/lists/{login}`, `POST /v1/lists/import`, whitelist/blacklist и `watches`;
- `GET /v1/channels`, `GET/PATCH /v1/channels/{login}/notifications`, `GET /v1/settings`, `PATCH /v1/settings`,
  `GET /v1/miner/logs`, `POST /v1/miner/restart`, `POST /v1/refresh`, диагностика и прочее `/v1/*`.

### Профили (profile workflows)

Профили — общие для API и Telegram-бота; имя `X-Profile-Id` должно совпадать с активным профилем.

- получить список и активный: `GET /v1/profiles`, `GET /v1/profiles/status` (`active`, `date_migration_open`);
- создать: `POST /v1/profiles` `{"name": …}` с корректным `X-Profile-Id` (активный на момент запроса);
- переименовать: `PATCH /v1/profiles/{id}` `{"name": …}`; переключить: `POST /v1/profiles/{id}/activate`;
  удалить: `DELETE /v1/profiles/{id}`; после смены профиля клиенты перечитывают `GET /v1/profiles` и обновляют `X-Profile-Id`;
- все операции над профилями и изменения списков сериализуются общим локом `data/.channel-profiles.lock`
  (`flock`) и начинаются с `profiles.recover()`; атомарность двух хранилищ согласуется журналом
  `data/.channel-profiles-recovery.json`; `app/bootstrap/supervisor.py` выполняет `recover()` при старте; повторные
  операции с тем же `operation_id` не дублируются;
- **run.py**: `MINER_CONFIG=/miner-config/run.py`; канал, добавленный в `run.py` через API или Telegram,
  попадает в whitelist, удалённый — в blacklist; перенос в blacklist удаляет канал из `run.py`; повторное
  добавление/правка не создаёт дубликат; правки in-place под `flock` с `fsync`, проверкой и откатом, **без
  rename/replace** (майнер смонтировал файл по inode); после изменения `run.py` перезапустите майнер
  (`POST /v1/miner/restart` или кнопкой в боте);
- список каналов формируется из ответов в активном логе и сохранённой базы, **не из `run.py`**; канал,
  удалённый из `run.py` вручную, автоматически не удаляется; данные не выдумываются при ошибках разбора.

### Telegram-бот

`/start` → «Майнер»: добавление, удаление, переименование каналов и четыре настройки канала; «Whitelist» /
«Blacklist» — перенос и удаление; «Награды и уведомления» — выбор отслеживаемых наград; общие настройки
(`PATCH /v1/settings`); перезапуск майнера и просмотр логов; диагностика (без строк лога и токенов).
Профили переключаются в боте; операции сериализуются тем же локом профилей.

### Smoke-проверки (smoke checks)

- после обновления: `docker compose logs --tail 50 twitch-points-bot` и/или
  `curl -sS -H "X-API-Key: $MINER_API_KEY" http://127.0.0.1:8765/v1/lists` (ключ из `.env`);
- каналы из run.py: `curl -sS -H "X-API-Key: $MINER_API_KEY" http://127.0.0.1:8765/v1/channels`;
- вручную: `docker compose ps`, `docker compose logs --tail 30 twitch-points-bot`,
  `curl -sS -H "X-API-Key: $MINER_API_KEY" http://127.0.0.1:8765/v1/lists` (ключ не печатать в логи);
- перед деплоем/после правок: `python3 -m py_compile $(find app -name '*.py')`, `docker compose config -q`.

## Userscript (Tampermonkey)

`userscript/tampermonkey_script.js` встраивает UI **в DOM Twitch** (см. остаточные риски). Хранит `API`-URL и ключ
в Tampermonkey, шлёт `X-API-Key` и `X-Profile-Id`, **`@connect *` не меняется**; удалённый сервер только
HTTPS, `http` допускается лишь для `localhost` / `127.0.0.1` / `[::1]`, SSH-туннель для `127.0.0.1:8765`;
**API-ключ нельзя отправлять на `twitch.tv` / `*.twitch.tv`** (`isForbiddenApiHost` проверяет `apiRequest()`
и `saveConfig()`, hostname нормализуется: скобки IPv6 снимаются, регистр понижается); произвольные
HTTPS-серверы API при этом поддерживаются. Ключ хранится в Tampermonkey и не передаётся другим.

Библиотеки (`React` 19.3.1, `react-dom`, Radix UI) вынесены в `userscript/twh_libs.js` и подключаются в шапке через
`@require https://cdn.jsdelivr.net/gh/asdAet/twitch-notifer-libs@main/twh_libs.js`. Файл `userscript/twh_libs.js` нужно
опубликовать в публичном репозитории `asdAet/twitch-notifer-libs` (ветка `main`, корень); этот репозиторий
приватный и через `@require` недоступен. Без загруженного `twh_libs.js` userscript не запускается и показывает
сообщение «не загружены библиотеки». Для версионирования можно заменить `@main` на тег/коммит.

## Остаточные риски

Явно принятые риски, которые код не устраняет:

1. **Docker socket (`docker.sock`) смонтирован в контейнер бота.** Контейнер вызывает `docker` напрямую,
   поэтому компрометация бота или его зависимостей даёт root-эквивалентный доступ к Docker-демону хоста
   (запуск привилегированных контейнеров, монтирование `/` и т.п.). Граница безопасности — права на
   `/var/run/docker.sock` на хосте: не монтируйте сокет в недоверенные контейнеры, ограничивайте доступ
   через docker group/ACL, не публикуйте API за пределы `127.0.0.1` и защищайте `MINER_API_KEY`,
   `BOT_TOKEN`, `.env`, `data/`, сам сервер и содержимое логов майнера.
2. **Неатомарная (non-atomic) запись `run.py`.** `/miner-config/run.py` (`/root/twitch_farmer/run.py`, `MINER_CONFIG`)
   смонтирован по inode и правится **на месте**: `flock`, `fsync`, проверка прочитанного и откат на исходное
   содержимое при ошибке, но **запись не атомарна** для параллельных читателей (майнер может прочитать
   промежуточное состояние), сбой процесса может оставить усечённый файл, если откат не удался (`_restore_inplace`
   глотает `OSError`), а `rename`/`replace` запрещён. После правки нужен перезапуск майнера; при подозрении на
   повреждение `run.py` восстановите его вручную и проверьте формат. Отдельно: согласование двух хранилищ
   профилей (SQLite + `run.py`) держится на журнале восстановления `data/.channel-profiles-recovery.json` +
   `profiles.recover()` + общем `data/.channel-profiles.lock`, а не на единой транзакции.
3. **Userscript UI в DOM Twitch (Twitch DOM).** `userscript/tampermonkey_script.js` внедряет интерфейс и слушает/меняет DOM страниц
   Twitch; изменения разметки Twitch, XSS на странице, чужие скрипты и поддельные элементы могут ломать UI,
   подменять поля адреса/ключа или пытаться вывести ключ. Смягчение: ключ только в Tampermonkey, `@connect *`,
   но `isForbiddenApiHost` запрещает отправку API-ключа на `twitch.tv`/`*.twitch.tv`, HTTPS для удалённых
   серверов, `redirect: 'error'`, `anonymous`, проверки userinfo/query; произвольные HTTPS-API-серверы всё ещё
   доверяются, а UI не защищён от всего, что выполняется в контексте страницы. Проверяйте изменения
   userscript перед установкой.
4. **Незафиксированная (unpinned) версия `docker-cli` в apt.** См. «Остаточный риск сборки» ниже.

### Остаточный риск сборки (docker-cli)

Базовый образ Python и все Python-зависимости зафиксированы по SHA-256. Пакет `docker-cli` устанавливается
из apt **без фиксации версии**: при сборке образа может попасть другая версия из репозитория Debian.
Это известный остаточный supply-chain риск.

## Диагностика

В боте: Настройки → Диагностика (состояние сбора, время, счётчик ошибок, размер очереди, копирование вручную,
без строк лога и токенов). Для состояния процессов:

```bash
docker compose ps
docker compose logs --tail 30 twitch-points-bot
```

Если чтение не работает: проверьте имя контейнера `MINER_CONTAINER` (`miner`), наличие активного
лога в `/usr/src/app/logs/`, `python` в `miner`, права на `docker.sock`
внутри контейнера и смонтированный `run.py`; не публикуйте необработанные логи. `DEBUG`-лог майнера может содержать секреты.

При ротации лога сборщик обнаруживает новый файл и читает его с начала; строки, перенесённые в архив между
проверками, могут быть пропущены; архивы не читаются. На недоступном Telegram доставка повторяется; при
обрыве связи или сбое записи в БД сразу после отправки возможен повтор (доставка at-least-once, окно
повтора до 120 секунд). Доступность к покупке и точные баллы могут устареть.

## Резервное копирование и восстановление

Остановите контейнер перед копированием согласованной базы (токен отдельно не копируется):

```bash
cd /root/twitch_notif
docker compose stop twitch-points-bot
python3 -c "import sqlite3; s=sqlite3.connect('data/bot.sqlite3'); d=sqlite3.connect('/root/twitch-points-backup.sqlite3'); s.backup(d); d.close(); s.close()"
chmod 600 /root/twitch-points-backup.sqlite3
docker compose start twitch-points-bot
```

Для восстановления остановите контейнер, замените `data/bot.sqlite3` копией и удалите `data/bot.sqlite3-wal`
и `data/bot.sqlite3-shm` **только после остановки**, затем запустите контейнер. Старая копия может содержать
устаревший курсор. `.env` и `data/` при обновлении не заменяются; `run.py` восстанавливается вручную.
Профили восстанавливаются `profiles.recover()` при старте; `data/.channel-profiles-recovery.json` не удалять вручную.

## Проверка

```bash
python3 -m unittest discover -s tests -v
```

Тесты — только стандартная библиотека Python; `tests/` не импортирует Telegram runtime (`python-telegram-bot`). Также:

```bash
python3 -m py_compile $(find app -name '*.py')
docker compose config -q
```
