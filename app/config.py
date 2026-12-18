"""Конфигурация всего проекта: данные, настройки и все тексты.

Меняйте значения и формулировки в этом файле: остальные модули берут
настройки и пользовательские строки отсюда.
"""

# ===========================================================================
# ДАННЫЕ И НАСТРОЙКИ
# ===========================================================================

# --- Самые важные: без них контейнер не свяжется с майнером/БД ---
BOT_DB = '/data/bot.sqlite3'
MINER_CONTAINER = 'miner'
MINER_CONFIG = '/miner-config/run.py'

# Срок хранения старых архивов лога майнера (0 отключает очистку).
LOG_RETENTION_DAYS = 1

# HTTP API (слушает внутри контейнера; снаружи публикуется только localhost).
API_HOST = '0.0.0.0'
API_PORT = 8765

# Частота обновления по умолчанию (секунды).
DEFAULT_INTERVAL_SECONDS = 2

# Значения по умолчанию для новых каналов и глобальных уведомлений.
DEFAULT_CHANNEL_MODE = 'inherit'
DEFAULT_RETENTION_GLOBAL = 'no'
DEFAULT_AGGREGATE_SHORTAGE_GLOBAL = 'no'
DEFAULT_ONLINE_ONLY_GLOBAL = 'no'
DEFAULT_HIDE_DEFAULT_REWARDS = 'no'
DEFAULT_REWARD_AVAILABILITY_GLOBAL = 'yes'
DEFAULT_REWARD_PRICE_GLOBAL = 'yes'

# --- Наименее важные: косметика интерфейса ---
TELEGRAM_PAGE_SIZE = 8

# ===========================================================================
# ТЕКСТЫ
# ===========================================================================

# ---------------------------------------------------------------------------
# Общие значения и статусы
# ---------------------------------------------------------------------------

NO_DATA = 'нет данных'
NO_VALUE = 'нет'
DEFAULT_SOURCE_STATUS = 'ожидание сборщика'
COLLECTOR_STALE = 'Сборщик давно не отвечает'
COLLECTOR_STATUS_ERROR = 'Ошибка состояния сборщика'
SOURCE_READ_ERROR = 'Ошибка чтения лога или Docker; проверьте miner и журнал службы'
CHECK_MARK = '✓ '
ICON_ENABLED = '✅'
ICON_DISABLED = '🔴'
ICON_HOME_READY = '✅'
ICON_HOME_SHORTAGE = '🟡'
ICON_HOME_EMPTY = '⬜'
ACCESS_DENIED = 'Нет доступа'

# ---------------------------------------------------------------------------
# Кнопки Telegram
# ---------------------------------------------------------------------------

BTN_BACK_PROFILES = '⬅️ Профили'
BTN_DELETE = 'Удалить'
BTN_CANCEL = 'Отмена'
BTN_EDIT = '✏️'
BTN_DELETE_ICON = '🗑'
BTN_BACK_MENU = '⬅️ Меню'
BTN_BACK_SETTINGS = '⬅️ Настройки'
BTN_PREV = '◀️'
BTN_NEXT = '▶️'
BTN_CHANNELS = 'Каналы'
BTN_NOTIFICATIONS = 'Уведомления'
BTN_MINER = '⛏ Майнер'
BTN_WHITELIST = '✅ Whitelist'
BTN_BLACKLIST = '🚫 Blacklist'
BTN_PROFILES = '👤 Профили'
BTN_REFRESH_NOW = '🔄 Обновить сейчас'
BTN_SETTINGS = '⚙️ Настройки'
BTN_ADD_CHANNEL = '➕ Добавить канал'
BTN_EDIT_NICK = '✏️ Изменить ник'
BTN_DELETE_FROM_MINER = '🗑 Удалить из майнера'
BTN_RESTART_MINER = '🔄 Перезапустить майнер'
BTN_BACK_MINER = '⬅️ Майнер'
BTN_ADD = '➕ Добавить'
BTN_DELETE_FROM_LIST = 'Удалить из списка'
BTN_BACK_LIST = '⬅️ Список'
BTN_REWARDS_AND_NOTIFICATIONS = 'Награды и уведомления'
BTN_CHANNEL_SETTINGS = 'Настройки канала'
BTN_BACK_CHANNELS = '⬅️ Каналы'
BTN_SAVE = '💾 Сохранять'
BTN_AGGREGATE = '🧮 Суммировать'
BTN_ONLINE_ONLY = '🟢 Только онлайн'
BTN_ALERTS_PREFIX = '🔔 Уведомления: '
BTN_ENABLED_SHORT = 'вкл.'
BTN_DISABLED_SHORT = 'выкл.'
BTN_CLEAR_ALL_REWARDS = 'Снять выбор со всех наград'
BTN_BACK_CHANNEL = '⬅️ Канал'
BTN_YES_CLEAR = 'Да, снять'
BTN_INTERVAL = '⏱ Частота обновления'
BTN_SAVE_NOTIFICATIONS = '💾 Сохранять уведомления'
BTN_AGGREGATE_SHORTAGE = '🧮 Суммировать нехватку'
BTN_ONLY_ONLINE = '🟢 Уведомлять только онлайн'
BTN_HIDE_DEFAULT = '🙈 Скрыть стандартные награды'
BTN_AVAILABILITY = '📦 Доступность наград'
BTN_PRICE = '💰 Изменение цены'
BTN_DIAGNOSTICS = 'Диагностика'
BTN_DELETE_ARCHIVES = 'Удалить архивы логов'
BTN_YES_DELETE = 'Да, удалить'
BTN_CHECK = '🔄 Проверить'
BTN_PROFILE_CREATE = '➕ Создать пустой профиль'

# ---------------------------------------------------------------------------
# Экраны Telegram
# ---------------------------------------------------------------------------

PROFILES_TITLE = (
    '👤 Профили каналов\n'
    'Выберите профиль для переключения. После этого перезапустите майнер вручную.'
)
PROFILE_NOT_FOUND = 'Профиль не найден.'
PROFILE_DELETE_CONFIRM = 'Удалить профиль «{name}»?'
PROFILES_UNAVAILABLE_PREFIX = 'Профили недоступны: '

HOME_TITLE = (
    '📊 Статистика\n'
    'Каналов в майнере: {channel_count}\n'
    'С уведомлениями: {notify_count}\n'
    'Последние данные: {last_data} (время лога)\n'
)
HOME_CHANNEL_LINE = '\n{icon} {login} — {balance}{suffix}'
HOME_READY_SUFFIX = ' · готово'
HOME_SHORTAGE_SUFFIX = ' · −{missing:,}'
HOME_MINER_ERROR = '\n\n⚠️ Майнер недоступен: {error}'
HOME_STATUS_WARNING = '\n\n⚠️ {status}'

MINER_SCREEN_TITLE = '⛏ Каналы майнера: {count}'
MINER_UNAVAILABLE_PREFIX = '⛏ Майнер недоступен: '
MINER_CHANNEL_NOT_FOUND = 'Канал майнера не найден.'
MINER_CHANNEL_TITLE = '⛏ {login}\nНастройки (изменения применятся после перезапуска майнера):'
MINER_CHANNEL_SETTINGS = (
    ('make_predictions', 'Участвовать в предсказаниях'),
    ('follow_raid', 'Следовать за рейдами'),
    ('claim_drops', 'Получать Drops'),
    ('watch_streak', 'Серия просмотров'),
)

INVALID_LIST = 'Некорректный список.'
LISTS_UNAVAILABLE_PREFIX = 'Списки недоступны: '
LIST_TITLES = {'white': 'Whitelist', 'black': 'Blacklist'}
LIST_ITEM_TITLE = '{title}: {login}'
MOVE_TO_LIST_BUTTON = 'Перенести в {target}'

CHANNELS_TITLE = 'Каналы'
WATCHED_CHANNELS_TITLE = 'Каналы с уведомлениями'
CHANNELS_TITLE_LINE = '{title}: {count}'

CHANNEL_NOT_FOUND = 'Канал не найден.'
CHANNEL_SCREEN = (
    '📺 {login}\n'
    'Баланс: {balance}\n'
    'Обновлён: {updated}\n'
    'Награды обновлены: {rewards_at}\n'
    'Выбрано наград: {reward_count}\n'
    'Уведомления: {alerts}'
)

REWARDS_TITLE = '🎁 {login} — награды за баллы\nНажми, чтобы выбрать или снять выбор.'
REWARDS_EMPTY = '\nНаград в логе пока нет.'
REWARD_MISSING_LABEL = ' · отсутствует'
REWARD_LABEL = '{title} · {cost:,}{suffix}'

CHANNEL_SETTINGS_TITLE = (
    '⚙️ {login}\n'
    'Уведомления: {alerts}\n\n'
    'Для каждого параметра выберите: общую настройку или значение канала.\n'
    'Текущее значение:'
)
CHANNEL_SETTINGS_LINE = '\n{label}: {state} ({mode})'
CHANNEL_SETTINGS_ON = 'включены'
CHANNEL_SETTINGS_OFF = 'выключены'
CHANNEL_SETTINGS_EFFECTIVE_ON = 'вкл.'
CHANNEL_SETTINGS_EFFECTIVE_OFF = 'выкл.'
CHANNEL_SETTINGS_INHERIT = 'общее'
CHANNEL_SETTINGS_OWN = 'канала'
CHANNEL_SETTINGS_OPTIONS = (
    ('retention', BTN_SAVE),
    ('aggregate_shortage', BTN_AGGREGATE),
    ('online_only', BTN_ONLINE_ONLY),
)
CHANNEL_SETTINGS_MODES = (
    ('inherit', 'Общее'),
    ('yes', 'Вкл.'),
    ('no', 'Выкл.'),
)
CLEAR_CONFIRM = 'Снять выбор со всех наград этого канала?'

SETTINGS_SCREEN = (
    '⚙️ Общие настройки\n'
    'Частота чтения лога: {interval} сек.\n'
    '💾 Сохранять: {retention}\n'
    '🧮 Суммировать: {aggregate}\n'
    '🟢 Только онлайн: {online_only}\n'
    '🙈 Стандартные награды: {hide_default}\n'
    '📦 Доступность наград: {availability}\n'
    '💰 Изменение цены: {price}\n\n'
    '💾 После уведомления оставлять награду в отслеживании.\n'
    '🧮 Вкл.: ждать баллы на все выбранные награды; выкл.: достаточно самой дешёвой.\n'
    '🟢 Только онлайн: дополнительно ждать подтверждённого онлайна канала.\n'
    '🙈 Скрыть встроенные награды в списке.\n'
    '📦 Уведомлять, если выбранная награда появилась или пропала, а также стала доступна или недоступна для покупки.\n'
    '💰 Уведомлять, если цена выбранной награды выросла или снизилась.\n'
    'Для каждого канала можно выбрать общие настройки или свои.'
)
SETTINGS_ON = 'вкл.'
SETTINGS_OFF = 'выкл.'
SETTINGS_HIDDEN = 'скрыты'
SETTINGS_SHOWN = 'показаны'

ARCHIVES_NOT_FOUND = 'Архивы не найдены. Обновите данные и попробуйте снова.'
ARCHIVES_CONFIRM = (
    'Удалить архивы: {count} шт., {size_mib:.2f} МиБ?\n'
    '{names}\n\n'
    'Активный лог не удаляется. '
    'Восстановление может быть невозможно.'
)
ARCHIVES_MORE = '\n... и ещё {count}'
# Confirmation token lifetime; an older token is treated as expired.
ARCHIVE_CONFIRM_TTL_SECONDS = 600

DIAGNOSTICS_SCREEN = (
    '🔧 Диагностика\n'
    'Источник: {source}\n'
    'Последняя проверка: {last_check}\n'
    'Последние данные: {last_data}\n'
    'Ошибок разбора: {parse_errors}\n'
    'В очереди уведомлений: {outbox_count}\n'
    'Архив: {archive}\n'
    'Отчёт содержит состояние, время и счётчики; токены и содержимое лога не включаются. Его можно скопировать из сообщения.'
)
DIAGNOSTICS_ARCHIVE_FOUND = 'найден'
DIAGNOSTICS_ARCHIVE_NOT_FOUND = 'не обнаружен / не проверен'

# ---------------------------------------------------------------------------
# Подсказки, ответы и уведомления Telegram
# ---------------------------------------------------------------------------

PROFILE_CHANGED_REOPEN = 'Профиль изменился. Откройте нужный канал заново.'
PROFILE_CHANGED_RESTART = 'Профиль изменился. Начните действие заново.'
PROFILE_SWITCHED_RESTART = 'Профиль включён. Перезапустите майнер вручную.'
PROFILE_ALREADY_ACTIVE = 'Этот профиль уже активен.'
PROFILE_SWITCH_FAILED_PREFIX = 'Не удалось переключить профиль: '
PROFILE_CREATE_PROMPT = 'Отправьте название нового пустого профиля. Для отмены — /start.'
PROFILE_RENAME_PROMPT = 'Отправьте новое название профиля. Для отмены — /start.'
PROFILE_DELETED = 'Профиль удалён.'
PROFILE_DELETE_FAILED_PREFIX = 'Не удалось удалить профиль: '
PROFILE_CREATED = 'Пустой профиль создан.'
PROFILE_RENAMED = 'Название изменено.'
PROFILE_TRY_AGAIN_SUFFIX = ' Попробуйте ещё раз или /start.'

MINER_ADD_PROMPT = (
    'Отправь ник Twitch. Канал добавится один раз с настройками: '
    'предсказания — нет, рейды/Drops/серия просмотров — да. Для отмены — /start.'
)
MINER_RENAME_PROMPT = 'Отправь новый ник Twitch. Для отмены — /start.'
LIST_ADD_PROMPT = 'Отправь один или несколько ников, по одному в строке. Для отмены — /start.'
INTERVAL_PROMPT = 'Отправь целое число секунд (не меньше 1). Для отмены — /start.'
INTERVAL_INVALID = 'Введите целое число секунд от 1. Для отмены — /start.'
MINER_RESTARTED = 'Майнер перезапущен.'
MINER_RESTART_FAILED_PREFIX = 'Не удалось перезапустить майнер: '
INVALID_SETTING = 'Некорректная настройка.'
MINER_SETTING_SAVED = 'Сохранено. Перезапустите майнер для применения.'
MINER_SETTING_FAILED_PREFIX = 'Не удалось изменить настройку: '
MINER_CHANNEL_DELETED = '{login} удалён из майнера и добавлен в blacklist.'
MINER_CHANNEL_DELETE_FAILED_PREFIX = 'Не удалось удалить канал: '
MOVE_DONE = '{login} перенесён в {target}.'
MOVE_FAILED_PREFIX = 'Не удалось перенести: '
LIST_ITEM_DELETED = '{login} удалён из списка.'
LIST_ITEM_DELETE_FAILED_PREFIX = 'Не удалось удалить из списка: '
MINER_ADDED = '{login} добавлен в майнер и whitelist. Перезапустите майнер для применения.'
MINER_ADD_FAILED_PREFIX = 'Не удалось добавить канал: '
MINER_RENAMED = (
    'Канал переименован в {login}. Старый ник добавлен в blacklist. '
    'Перезапустите майнер для применения.'
)
MINER_RENAME_FAILED_PREFIX = 'Не удалось переименовать канал: '
LIST_EMPTY = 'Список пуст.'
LIST_ADDED = 'Добавлено в {kind}: {count}.'
LIST_ERRORS_HEADER = '\nОшибки:\n'
LIST_ERRORS_MORE = '\n... и ещё {count}'
MAX_LIST_ERRORS = 10

REFRESH_STARTED = 'Проверяю лог…'
REFRESH_NO_RESPONSE = 'Сборщик не ответил. Проверь службу в диагностике.'
REFRESH_READ_ERROR = 'Ошибка чтения лога.'
REFRESH_DONE_NEW = 'Проверка завершена. Новых записей: {count}'
REFRESH_DONE_NONE = 'Проверка завершена. Новых данных нет.'
OLD_ALL_BUTTONS_NOTICE = 'Кнопки «Всем» заменены общими настройками.'
SETTING_SAVED = 'Настройка сохранена.'
CHOOSE_CHANNEL_OR_GENERAL = 'Выберите общее значение или настройку канала.'
CONFIRMATION_EXPIRED = 'Подтверждение устарело. Откройте список архивов снова.'
DELETE_ALREADY_PENDING = 'Предыдущий запрос ещё выполняется.'
DELETE_REQUEST_SENT = 'Запрос удаления передан сборщику.'
REWARD_NOT_FOUND = 'Награда не найдена.'
REWARD_MISSING = 'Награда отсутствует.'
INVALID_ACTION = 'Некорректное действие.'
CALLBACK_TOO_LONG = 'Слишком длинное действие для кнопки. Откройте канал или список заново.'
API_BUSY = 'Сервер занят, повторите позже'
INTERVAL_SAVED = 'Частота сохранена.'
GENERIC_ERROR = 'Не удалось выполнить действие. Причина неизвестна.'
GENERIC_ERROR_REASON = 'Не удалось выполнить действие.\nПричина: {reason}'
GENERIC_ERROR_ATTACHED = 'Не удалось выполнить действие. Причина не помещается в сообщение — полный отчёт в файле.'
LEGACY_NOTIFICATION_SUFFIX = '\nБаллов хватает. Дополнительные ограничения проверяй на Twitch.'

# ---------------------------------------------------------------------------
# Уведомления о наградах, готовности и цене
# ---------------------------------------------------------------------------

REWARD_PHRASES = {
    'available': 'доступна для покупки',
    'disabled': 'выключена стримером',
    'paused': 'на паузе',
    'out_of_stock': 'нет в наличии',
    'missing': 'пропала',
}
REWARD_TITLE_FALLBACK = 'награда'

REWARD_DISAPPEARED = '❌ {login}\nНаграда пропала: {title}{cost}'
REWARD_REAPPEARED_AVAILABLE = '🎁 {login}\nНаграда снова появилась: {title}{cost}\nДоступна для покупки.'
REWARD_REAPPEARED_UNAVAILABLE = '🎁 {login}\nНаграда снова появилась: {title}{cost}\nСейчас {phrase}.'
REWARD_AVAILABLE_AGAIN = '✅ {login}\nНаграда снова доступна для покупки: {title}{cost}'
REWARD_UNAVAILABLE_AGAIN = '{icon} {login}\nНаграда перестала быть доступной для покупки: {title}{cost}\nПричина: {phrase}.'
REWARD_STATUS_CHANGED = 'ℹ️ {login}\nСтатус награды изменился: {title}{cost}\n{old_phrase} → {new_phrase}'
REWARD_PRICE_INCREASED = '📈 {login}\nЦена награды выросла: {title}\n{old_cost:,} → {new_cost:,} баллов (+{diff:,})'
REWARD_PRICE_DECREASED = '📉 {login}\nЦена награды снизилась: {title}\n{old_cost:,} → {new_cost:,} баллов (−{diff:,})'
REWARD_READY_AGGREGATE_TITLE = '🔔 {login}\nВсе выбранные награды доступны:\n'
REWARD_READY_ITEM = '• {title} — {cost:,} баллов'
REWARD_READY_BALANCE = '\nБаланс: {balance:,} баллов'
REWARD_READY_SINGLE = '🔔 {login}\n{title} — {cost:,} баллов\nБаланс: {balance:,} баллов'


def reward_cost_suffix(cost):
    return f' — {cost:,} баллов' if isinstance(cost, int) else ''


def reward_phrase(state):
    return REWARD_PHRASES[state]


def reward_disappeared(login, title, cost):
    return REWARD_DISAPPEARED.format(login=login, title=title, cost=reward_cost_suffix(cost))


def reward_reappeared(login, title, cost, state):
    cost = reward_cost_suffix(cost)
    if state == 'available':
        return REWARD_REAPPEARED_AVAILABLE.format(login=login, title=title, cost=cost)
    return REWARD_REAPPEARED_UNAVAILABLE.format(
        login=login, title=title, cost=cost, phrase=reward_phrase(state)
    )


def reward_available_again(login, title, cost):
    return REWARD_AVAILABLE_AGAIN.format(
        login=login, title=title, cost=reward_cost_suffix(cost)
    )


def reward_unavailable_again(availability, login, title, cost, state):
    icon = '⏸' if state == 'paused' else '⛔'
    return REWARD_UNAVAILABLE_AGAIN.format(
        icon=icon, login=login, title=title, cost=reward_cost_suffix(cost),
        phrase=reward_phrase(state)
    )


def reward_status_changed(login, title, cost, old_state, new_state):
    return REWARD_STATUS_CHANGED.format(
        login=login, title=title, cost=reward_cost_suffix(cost),
        old_phrase=reward_phrase(old_state), new_phrase=reward_phrase(new_state)
    )


def reward_price_changed(login, title, old_cost, new_cost):
    diff = new_cost - old_cost
    if diff > 0:
        return REWARD_PRICE_INCREASED.format(
            login=login, title=title, old_cost=old_cost, new_cost=new_cost, diff=diff
        )
    return REWARD_PRICE_DECREASED.format(
        login=login, title=title, old_cost=old_cost, new_cost=new_cost, diff=abs(diff)
    )


def reward_ready_aggregate(login, rows, balance):
    return (
        REWARD_READY_AGGREGATE_TITLE.format(login=login) +
        '\n'.join(
            REWARD_READY_ITEM.format(title=r['title'], cost=r['cost'])
            for r in rows
        ) +
        REWARD_READY_BALANCE.format(balance=balance)
    )


def reward_ready_single(login, title, cost, balance):
    return REWARD_READY_SINGLE.format(
        login=login, title=title, cost=cost, balance=balance
    )


# ---------------------------------------------------------------------------
# Сборщик и удаление архивов
# ---------------------------------------------------------------------------

AUTO_CLEAN_PREFIX = 'Автоочистка:'
AUTO_DELETE_REQUESTED = 'Автоочистка: запрошено удаление старых архивов ({count})'
ARCHIVES_DELETED = 'Удалено архивов: {deleted}; пропущено: {skipped}.'
ARCHIVES_DELETE_FAILED = 'Не удалось удалить архивы. Проверьте доступ к miner.'
COLLECTOR_ERROR_LOG = 'Ошибка сборщика; повтор через 5 секунд'


def auto_clean(message):
    return AUTO_CLEAN_PREFIX + ' ' + message


def archives_deleted(deleted, skipped, auto=False):
    message = ARCHIVES_DELETED.format(deleted=int(deleted), skipped=int(skipped))
    return auto_clean(message) if auto else message


def archives_delete_failed(auto=False):
    return auto_clean(ARCHIVES_DELETE_FAILED) if auto else ARCHIVES_DELETE_FAILED


# ---------------------------------------------------------------------------
# Профили
# ---------------------------------------------------------------------------

PROFILE_RECOVERY_REQUIRED = 'Профиль требует восстановления: {error}. Обновление остановлено.'
ACTIVE_PROFILE_NOT_FOUND = 'Активный профиль не найден; изменения остановлены.'
PROFILE_NAME_INVALID = 'Название должно содержать от 1 до {max} символов без переносов строк.'
PROFILE_OPEN_MINER_FAILED = 'Не удалось открыть run.py майнера.'
PROFILE_NAME_TAKEN = 'Профиль с таким названием уже существует.'
PROFILE_NOT_FOUND_ERROR = 'Профиль не найден.'
ACTIVE_PROFILE_DELETE_FORBIDDEN = 'Нельзя удалить активный профиль.'
PROFILE_CONFIG_CHANGED_RETRY = 'run.py изменился. Повторите переключение.'
PROFILE_CORRUPTED = 'Повреждён профиль. Переключение отменено.'

# ---------------------------------------------------------------------------
# Ошибки сервиса майнера (видны в Telegram и ответах API)
# ---------------------------------------------------------------------------

MINER_API_KEY_TOO_SHORT = 'MINER_API_KEY должен содержать не менее {min} символов'
PROFILE_MISMATCH_MSG = 'Профиль изменился. Обновите скрипт и проверьте несохранённые изменения.'
ERR_WRITE_VERIFICATION = 'Не удалось проверить запись; исходное содержимое восстановлено'
ERR_INVALID_LOGIN = 'Некорректный логин Twitch: используйте 1–25 ASCII-букв, цифр или подчёркиваний'
ERR_ENCODING = 'Кодировка исходника run.py не поддерживается для безопасного редактирования'
ERR_INVALID_PYTHON = 'run.py не является корректным Python-кодом'
ERR_EXPECTED_LIST = 'Ожидался ровно один литеральный список в twitch_miner.mine(...)'
ERR_UNSUPPORTED_LIST_ITEM = 'Список каналов содержит неподдерживаемое выражение; изменения не внесены'
ERR_INVALID_CHANNEL_NAME = 'Некорректное имя канала в run.py'
ERR_DUPLICATE_CHANNEL = 'Повторяющийся канал в run.py: {login}'
ERR_DUPLICATE_SETTING = 'Повторяющееся поле StreamerSettings: {field}'
ERR_UNSUPPORTED_LIST_FORMAT = 'Неподдерживаемое форматирование списка каналов'
ERR_UNKNOWN_FIELDS = 'Неизвестные поля: {fields}'
ERR_FIELD_BOOL = 'Поле {field} должно быть boolean'
ERR_CHANNEL_EXISTS = 'Канал уже существует'
ERR_CHANNEL_NOT_FOUND = 'Канал не найден в run.py'
ERR_LIST_SEPARATOR = 'Не удалось определить разделитель списка'
ERR_NO_FIELDS = 'Укажите хотя бы одно поле'
ERR_UNSUPPORTED_SETTINGS = 'Неподдерживаемое выражение StreamerSettings; изменения не внесены'
ERR_SETTING_NOT_BOOL = 'Настройка {field} не является литеральным boolean'
ERR_CHANGED_CONCURRENTLY = 'run.py изменился во время операции; повторите попытку'
ERR_UPDATE_WATCHLIST = 'Не удалось обновить состояние whitelist/blacklist'
ERR_MINER_NOT_MOUNTED = 'run.py майнера не смонтирован'
ERR_MINER_ACCESS = 'Нет доступа к run.py майнера или невозможно записать; проверьте права'
ERR_DB_UNAVAILABLE = 'База данных бота недоступна'
ERR_DB_ERROR = 'Ошибка базы данных бота'
ERR_CHANNEL_DATA_MISSING = 'Данные канала ещё недоступны'
ERR_DUPLICATE_SNAPSHOTS = 'Дублирующиеся снимки каналов; не удалось определить канал'
ERR_ENABLED_BOOL = 'enabled должен быть boolean'
ERR_INVALID_REWARD_ID = 'Некорректный ID награды'
ERR_REWARD_MISSING = 'Награда отсутствует в последнем снимке'
ERR_EXPECTED_OPTIONS = 'Ожидались alerts, retention, aggregate_shortage и/или online_only'
ERR_ALERTS_BOOL = 'alerts должен быть boolean'
ERR_OPTION_MODE = '{key} должен быть no, yes или inherit'
ERR_INVALID_SETTINGS = 'Некорректные настройки'
ERR_INTERVAL_RANGE = 'interval должен быть в диапазоне {min}..{max}'
ERR_FLAG_MODE = '{key} должен быть no или yes'
ERR_INVALID_ARCHIVE_METADATA = 'Некорректные метаданные архива'
ERR_DYNAMIC_DELETE_UNSUPPORTED = 'Сборщик не поддерживает безопасное динамическое удаление архивов'
ERR_REFRESH_BEFORE_DELETE = 'Обновите данные сборщика перед подготовкой удаления'
ERR_NO_ARCHIVES = 'Архивы не найдены'
ERR_EXPECTED_TOKEN = 'Ожидался токен'
ERR_CONFIRMATION_INVALID = 'Подтверждение недействительно или истекло'
ERR_DELETE_PENDING = 'Предыдущее удаление ещё не завершено'
ERR_NO_CONFIRMED_ARCHIVES = 'Нет подтверждённых архивов'
ERR_UNSUPPORTED_WATCHLIST = 'Неподдерживаемая схема watchlist'
ERR_INVALID_WHITE_DATES = 'Некорректные даты whitelist'
ERR_INVALID_WHITELIST_DATE = 'Некорректная дата whitelist'
ERR_DATE_MIGRATION_CLOSED = 'Перенос старых дат закрыт после переключения профиля.'
ERR_EXPECTED_LIST_VALUE = 'Ожидался список: white, black или null'
ERR_INVALID_OPERATION_ID = 'Некорректный operation_id'
ERR_OPERATION_REUSED = 'operation_id уже использован'
ERR_EXPECTED_LISTS = 'Ожидались массивы white и black'
ERR_LIST_LIMIT = 'Ожидались списки не длиннее 1000 элементов'
ERR_DUPLICATE_NAMES = 'Повторяющиеся или пересекающиеся имена'
ERR_OUTPUT_LIMIT = 'Вывод превышает лимит {limit} байт'
ERR_DOCKER_UNAVAILABLE = 'Docker недоступен или превышен таймаут'
ERR_DOCKER_FAILED = 'Команда Docker завершилась ошибкой; проверьте майнер и доступ к Docker'
ERR_INVALID_CONTENT_LENGTH = 'Некорректный Content-Length'
ERR_JSON_BODY = 'JSON-тело отсутствует или слишком велико'
ERR_INVALID_JSON = 'Некорректный JSON'
ERR_EXPECTED_OBJECT = 'Ожидался JSON-объект'
ERR_PROFILE_NAME_REQUIRED = 'Укажите название профиля.'
ERR_INVALID_PROFILE = 'Некорректный профиль.'
ERR_EXPECTED_ENABLED = 'Ожидалось только поле enabled'
ERR_LINES_RANGE = 'lines должно быть в диапазоне 1..{max}'
ERR_LOG_SOURCE = 'source должен быть docker или file'
ERR_INVALID_LOG_RESPONSE = 'Некорректный ответ с логом майнера'
ERR_ENDPOINT_NOT_FOUND = 'Эндпоинт не найден'
ERR_INVALID_API_KEY = 'Неверный API-ключ'
ERR_INTERNAL = 'Внутренняя ошибка: {error_type}'
DELETE_REQUESTED_VIA_API = 'Удаление запрошено через API'

# ---------------------------------------------------------------------------
# Служебные сообщения процессов (stdout)
# ---------------------------------------------------------------------------

SUPERVISOR_STOPPED = 'Bot or API stopped; restarting container.'
STARTER_PROCESS_EXITED = 'Один из процессов завершился. Перезапуск контейнера.'
LOG_NOTIFY_SEND_FAILED = 'Не удалось отправить уведомление; повтор через 30 секунд'
LOG_NOTIFY_QUEUE_ERROR = 'Ошибка очереди уведомлений; повтор через 30 секунд'
LOG_NOTIFY_DB_FAILED = 'Уведомление отправлено, но отметка о доставке не сохранена; возможна повторная отправка'
LOG_TELEGRAM_HANDLER_ERROR = 'Ошибка обработки Telegram-запроса'
LOG_TELEGRAM_REPLY_FAILED = 'Не удалось отправить сообщение об ошибке'
