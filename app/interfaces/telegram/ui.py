"""Pure Telegram UI helpers: callback scoping and deferred text flows.

Kept free of the ``telegram`` package so the rules can be tested without the
runtime dependency.
"""

SCOPED_OPS = {
    'mineradd', 'mset', 'mdel', 'mrename', 'listadd', 'move', 'listdel',
    'toggle', 'alerts', 'clear', 'chmode', 'pa', 'pc', 'pr', 'pdc',
}
DEFERRED_KEYS = (
    'await_miner_add', 'await_miner_rename', 'await_listadd',
    'await_profile_create', 'await_profile_rename',
)
MAX_CALLBACK_BYTES = 64


class CallbackTooLong(ValueError):
    """A scoped callback would exceed Telegram's 64-byte callback_data limit."""


def base36(n):
    result = ''
    chars = '0123456789abcdefghijklmnopqrstuvwxyz'
    while n:
        n, r = divmod(n, 36)
        result = chars[r] + result
    return result or '0'


def is_scoped(data):
    return isinstance(data, str) and data.split(':', 1)[0] in SCOPED_OPS


def tag_callback_data(data, tag):
    """Append the active-profile tag to a scoped callback, or return it as-is."""
    if not is_scoped(data):
        return data
    tagged = data + '|' + tag
    if len(tagged.encode('utf-8')) > MAX_CALLBACK_BYTES:
        raise CallbackTooLong('callback data too long')
    return tagged


def split_callback(data):
    """Return ``(value, tag)``; ``tag`` is empty when the callback is untagged."""
    value, sep, tag = (data or '').partition('|')
    return value, tag if sep else ''


def deferred_action_stale(user_data, active):
    """True when a deferred text flow was started under another active profile."""
    return (
        any(user_data.get(key) for key in DEFERRED_KEYS)
        and user_data.get('channel_action_profile') != active
    )
