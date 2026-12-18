<h1 align="center">Twitch Points</h1>

<p align="center">
  Telegram-бот и userscript для Twitch Channel Points Miner v2
</p>

<p align="center">
  <img alt="License: GPL-3.0" src="https://img.shields.io/badge/license-GPL--3.0-blue">
  <img alt="Docker Compose" src="https://img.shields.io/badge/Docker%20Compose-ready-2496ED?logo=docker&logoColor=white">
  <img alt="Python 3.12" src="https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white">
</p>

<p align="center">
  <a href="#что-можно-делать">Что можно делать</a>
  &middot;
  <a href="#быстрый-старт">Быстрый старт</a>
  &middot;
  <a href="#переменные-env">Переменные .env</a>
  &middot;
  <a href="#api">API</a>
  &middot;
  <a href="#ограничения-и-безопасность">Безопасность</a>
  &middot;
  <a href="#диагностика">Диагностика</a>
</p>

Twitch Points дополняет [rdavydov/Twitch-Channel-Points-Miner-v2](https://github.com/rdavydov/Twitch-Channel-Points-Miner-v2). Майнер фармит баллы Twitch, а этот проект читает лог его контейнера, хранит каналы, баланс, награды и настройки в SQLite, присылает уведомления в Telegram и даёт управлять списками, наградами и профилями через Telegram, HTTP API и userscript прямо на странице Twitch.

Майнер обязателен: без его запущенного контейнера бот не работает. Бот не обращается к Twitch, не покупает награды и не заменяет майнер. В этом репозитории только бот, userscript и файлы развёртывания; обновление бота контейнер майнера не трогает.

## Что можно делать

- Следить за каналами и наградами: баланс, награды и стоимость выбранных наград по данным из лога майнера в Telegram.
- Получать уведомления: когда баллов хватает, награда появилась или пропала, изменились её доступность или цена. Для канала можно ждать нужную сумму на одну или все выбранные награды, учитывать только подтверждённый онлайн и оставлять награду в отслеживании после уведомления.
- Управлять списками и каналами: whitelist и blacklist, добавление, удаление и переименование каналов в `run.py` майнера, выбор наград и настройки канала (предсказания, рейды, Drops, серия просмотров).
- Хранить профили: разные наборы каналов и настроек. После переключения профиля майнер перезапускают вручную.
- Использовать API и userscript: HTTP API на `127.0.0.1:8765` для userscript и автоматизации; userscript для Tampermonkey управляет списками, наградами и настройками каналов прямо на Twitch.
- Чистить старые архивы логов: удаляет `*.log.YYYY-MM-DD`, не трогая активный `.log`.

## Как это работает

1. Майнер пишет активный лог в `/usr/src/app/logs/<логин>.log`.
2. Сборщик бота читает этот лог через `docker exec` и сохраняет каналы, баланс, награды и настройки в SQLite.
3. Telegram-бот, HTTP API и userscript работают с этой базой. Добавление, удаление и переименование каналов, а также перенос в blacklist бот вносит прямо в `run.py` майнера; после правки майнер нужно перезапустить кнопкой в Telegram или через `POST /v1/miner/restart`.
4. Раз в `MINER_SYNC_INTERVAL` секунд (по умолчанию 30) бот сверяет `run.py` со списками, поэтому ручные правки каналов в `run.py` тоже учитываются.

## Требования

- Linux, Docker и Docker Compose v2 (`docker compose`).
- Запущенный майнер [rdavydov/Twitch-Channel-Points-Miner-v2](https://github.com/rdavydov/Twitch-Channel-Points-Miner-v2) на том же Docker-хосте. По умолчанию бот ищет контейнер `miner`; другое имя задаётся в `MINER_CONTAINER`.
- `python` внутри контейнера майнера (в официальном образе есть).
- Доступ к `/var/run/docker.sock` у контейнера бота; права на сокет ограничиваются на хосте.
- Python 3 на хосте, только для тестов.

## Быстрый старт

### 1. Настройте майнер

1. Запустите майнер по его [README](https://github.com/rdavydov/Twitch-Channel-Points-Miner-v2#readme). Официальный образ: `rdavidoff/twitch-channel-points-miner-v2`.
2. В `run.py` включите запись лога:

   ```python
   logger_settings=LoggerSettings(
       save=True,
       auto_clear=True,
       file_level=logging.DEBUG,  # бот разбирает строки с данными наград
       ...
   )
   ```

   `save=True` включает файл лога. `auto_clear=True` ведёт `<логин>.log`; без него майнер создаёт файлы с датой в имени, и бот не может надёжно выбрать активный. `file_level=logging.DEBUG` нужен, иначе строк с наградами в логе не будет.

3. Смонтируйте в майнер тот же `run.py`, который будет править бот:

   ```yaml
   services:
     miner:
       image: rdavidoff/twitch-channel-points-miner-v2
       container_name: miner
       stdin_open: true
       tty: true
       environment:
         - TERM=xterm-256color
       volumes:
         - /root/twitch_farmer/run.py:/usr/src/app/run.py
         - /root/twitch_farmer/logs:/usr/src/app/logs
         - /root/twitch_farmer/cookies:/usr/src/app/cookies
         - /root/twitch_farmer/analytics:/usr/src/app/analytics
   ```

   `/root/twitch_farmer/run.py` взят для примера. Если файл лежит в другом месте, укажите тот же путь в монтировании майнера и в `MINER_RUN_PY` у бота. Монтировать нужно файл с хоста: бот правит его на месте, а внутри образа остаётся своя копия.

   Лог майнер пишет в `/usr/src/app/logs/`. Если он лежит в другом каталоге, задайте `MINER_LOG_PATH` в окружении контейнера майнера, не бота.

### 2. Запустите бота

```bash
git clone <URL-репозитория> /root/twitch_notif
cd /root/twitch_notif
cp .env.example .env
chmod 600 .env
nano .env
./i.sh
```

В `.env` заполните `BOT_TOKEN` (токен от @BotFather), `TELEGRAM_USER_ID` (числовой ID) и `MINER_API_KEY` (не короче 32 символов). Сгенерировать ключ:

```bash
python3 -c "import secrets; print(secrets.token_urlsafe(48))"
```

`./i.sh` обновляет репозиторий и пересобирает только контейнер бота. Первый запуск собирает образ из `Dockerfile`. Каталог деплоя может быть любым: важны относительные пути в `compose.yaml` и значения `.env`.

### 3. Проверьте работу

```bash
docker compose ps
docker compose logs --tail 50 twitch-points-bot
```

Напишите боту `/start` в Telegram с аккаунта `TELEGRAM_USER_ID`. Если бот не отвечает или не видит лог, смотрите раздел «Диагностика».

### 4. Установите userscript (по желанию)

1. Установите Tampermonkey и добавьте `userscript/tampermonkey_script.js` из репозитория (raw).
2. В настройках скрипта укажите API `http://127.0.0.1:8765` (или SSH-туннель) и `MINER_API_KEY`.
3. Удалённый адрес API допускается только по HTTPS. `http://` работает для `localhost`, `127.0.0.1` и `[::1]`. Отправка ключа на `twitch.tv` и `*.twitch.tv` заблокирована в коде.

## Переменные `.env`

Шаблон лежит в `.env.example`. Файл `.env` в git не попадает; не пересылайте его. Обязательные переменные:

| Переменная | Описание |
|---|---|
| `BOT_TOKEN` | Токен Telegram-бота от @BotFather |
| `TELEGRAM_USER_ID` | Ваш числовой Telegram ID; бот работает только в личном чате с этим пользователем |
| `MINER_API_KEY` | Ключ для HTTP API и userscript, минимум 32 символа; передаётся в `X-API-Key` |

Остальные значения совпадают с дефолтами:

| Переменная | По умолчанию | Описание |
|---|---|---|
| `MINER_RUN_PY` | `/root/twitch_farmer/run.py` | Путь к `run.py` майнера на хосте; бот монтирует его как `/miner-config/run.py` |
| `MINER_CONTAINER` | `miner` | Имя Docker-контейнера майнера |
| `LOG_RETENTION_DAYS` | `1` | Сколько дней хранить архивы `*.log.YYYY-MM-DD`; `0` отключает очистку |
| `MINER_SYNC_INTERVAL` | `30` | Интервал сверки `run.py` со списками, секунды |
| `BOT_DB` | `/data/bot.sqlite3` | SQLite внутри контейнера; задан в `compose.yaml` |

`MINER_LOG_PATH` в `.env` бота не пишется: путь к активному логу ищется внутри контейнера майнера, и при другом каталоге переменную задают майнеру.

## API

API слушает `0.0.0.0:8765` внутри контейнера и доступен на хосте только как `127.0.0.1:8765`. Для доступа с другого компьютера используйте SSH-туннель. Запросы требуют `X-API-Key`; изменение списков, каналов, уведомлений и профилей, а также `GET /v1/channels/{login}/notifications`, требуют `X-Profile-Id` с id активного профиля. Неверный ключ возвращает 401, несовпадение профиля 409, занятость сервера 503. После смены профиля заново прочитайте `GET /v1/profiles` и обновите `X-Profile-Id`.

- Профили: `GET /v1/profiles`, `GET /v1/profiles/status`, `POST /v1/profiles`, `PATCH /v1/profiles/{id}`, `POST /v1/profiles/{id}/activate`, `DELETE /v1/profiles/{id}`.
- Списки и watches: `GET /v1/lists`, `PUT /v1/lists/{login}`, `POST /v1/lists/import`, `POST /v1/lists/white-dates`, `GET /v1/watches`, `PUT/DELETE /v1/watches/{login}/{reward}`, `DELETE /v1/watches/{login}`.
- Каналы и настройки: `GET /v1/channels`, `POST /v1/channels`, `GET/PATCH/DELETE /v1/channels/{login}`, `GET/PATCH /v1/channels/{login}/notifications`, `GET/PATCH /v1/settings`.
- Майнер, архивы и диагностика: `GET /v1/miner/logs`, `POST /v1/miner/restart`, `POST /v1/refresh`, `GET /v1/archives`, `POST /v1/archives/prepare`, `POST /v1/archives/delete`, `GET /v1/diagnostics`, `GET /v1/snapshots`, `GET /v1/online`.

`GET /v1/miner/logs?source=docker|file&lines=N` отдаёт от 1 до 2000 строк лога контейнера или активного файла. Логи могут содержать секреты, не пересылайте их без проверки.

## Обновление и резервные копии

### Обновление

```bash
cd /root/twitch_notif
./i.sh
```

Вручную: `git pull`, затем `docker compose up -d --build --no-deps --force-recreate twitch-points-bot`. `--build` нужен, если менялись `Dockerfile`, `requirements.txt` или базовый образ. `.env`, `data/` и майнер не затрагиваются.

Удалить контейнер бота, сохранив `./data`:

```bash
docker compose rm -s -f twitch-points-bot
docker compose up -d twitch-points-bot
```

Остановить и удалить контейнеры проекта (сеть удаляется, тома и `./data` остаются):

```bash
docker compose down
```

### Резервная копия

Перед копированием остановите контейнер, чтобы база была согласованной:

```bash
cd /root/twitch_notif
docker compose stop twitch-points-bot
python3 -c "import sqlite3; s=sqlite3.connect('data/bot.sqlite3'); d=sqlite3.connect('/root/twitch-points-backup.sqlite3'); s.backup(d); d.close(); s.close()"
chmod 600 /root/twitch-points-backup.sqlite3
docker compose start twitch-points-bot
```

Для восстановления остановите контейнер, замените `data/bot.sqlite3` копией и удалите `data/bot.sqlite3-wal` и `data/bot.sqlite3-shm` только после остановки. Затем запустите контейнер. Старая копия может содержать устаревший курсор. `.env` и `data/` при обновлении не заменяются; `run.py` правьте или восстанавливайте вручную. Профили восстанавливаются при старте автоматически; `data/.channel-profiles-recovery.json` вручную не удаляйте.

## Ограничения и безопасность

- Docker socket. Контейнеру бота нужен `/var/run/docker.sock`, чтобы читать логи и перезапускать майнер. Доступ к сокету равен доступу к Docker-демону хоста: ограничивайте права на сокет (docker group или ACL), не давайте его недоверенным контейнерам, держите API только на `127.0.0.1` и храните `.env`, `BOT_TOKEN`, `MINER_API_KEY`, `data/` и логи майнера в тайне.
- Правка `run.py`. Бот меняет `/miner-config/run.py` на месте, потому что майнер монтирует файл по inode. Запись защищена блокировкой и откатом, но не атомарна: при сбое возможен повреждённый файл, поэтому держите резервную копию `run.py`. После правок перезапускайте майнер.
- Userscript. Скрипт меняет DOM Twitch и хранит ключ в Tampermonkey; чужие скрипты или изменения страницы могут влиять на интерфейс. Удалённый API допускается только по HTTPS, отправка ключа на `twitch.tv` и `*.twitch.tv` запрещена, но произвольный HTTPS-сервер считается доверенным. Ставьте только проверенные версии userscript.
- Формат лога. Майнер не использует официальное API Twitch, поэтому формат лога может измениться. При ротации часть строк между проверками теряется, архивы не читаются. При ошибке доставки в Telegram уведомление может прийти повторно (окно до 120 секунд); данные о покупке наград и точные баллы могут отставать.

## Диагностика

В боте откройте «Настройки → Диагностика»: там состояние сбора, время, счётчик ошибок, размер очереди и копируемый отчёт без строк лога и токенов. Состояние процессов:

```bash
docker compose ps
docker compose logs --tail 30 twitch-points-bot
```

Если лог не читается, проверьте `MINER_CONTAINER`, наличие активного `.log` в `/usr/src/app/logs/`, `python` внутри контейнера майнера, права на `docker.sock` у контейнера бота и смонтированный `run.py`. Не публикуйте сырые логи майнера: в `DEBUG`-логе могут быть секреты.

После обновления проверьте ответ API. Ключ берётся из `.env`:

```bash
curl -sS -H "X-API-Key: $MINER_API_KEY" http://127.0.0.1:8765/v1/lists
curl -sS -H "X-API-Key: $MINER_API_KEY" http://127.0.0.1:8765/v1/channels
```

Если `MINER_API_KEY` не экспортирован в shell, подставьте значение из `.env`. Ключ не печатайте в общие логи.

## Проверка

```bash
python3 -m unittest discover -s tests -v
python3 -m py_compile $(find app -name '*.py')
docker compose config -q
```

Тесты используют только стандартную библиотеку Python; `tests/` не импортирует Telegram runtime (`python-telegram-bot`).

## Лицензия

GNU GPL v3.0, полный текст в `LICENSE`. Майнер [rdavydov/Twitch-Channel-Points-Miner-v2](https://github.com/rdavydov/Twitch-Channel-Points-Miner-v2) также распространяется по GPL-3.0. В `userscript/twh_libs.js` лежат сторонние библиотеки (React и другие) со своими MIT-лицензиями; уведомления сохранены в файле.
