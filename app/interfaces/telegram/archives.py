"""Archive confirmation rules shared by the Telegram UI and tests."""

import hmac
import json

from app.services import miner

CONFIRMATION_KEYS = (
    'archive_confirmation',
    'archive_confirmation_token',
    'archive_confirmation_at',
)


def clear(c, storage):
    for key in CONFIRMATION_KEYS:
        storage.put(c, key, '')


def confirmation_time(raw):
    try:
        return float(raw)
    except (TypeError, ValueError, OverflowError):
        return 0.0


def parse_entries(raw):
    """Return a validated archive list, or ``[]`` for absent/corrupt data."""
    try:
        return miner.validate_archive_entries(json.loads(raw))
    except (ValueError, TypeError, miner.Problem):
        return []


def confirmation_valid(token, expected, entries, current, confirmed_at, now, ttl):
    """True only for the token, snapshot and freshness that were confirmed together."""
    if not token or not expected or not entries:
        return False
    if not isinstance(confirmed_at, (int, float)):
        return False
    if not 0 <= now - confirmed_at <= ttl:
        return False
    if current != entries:
        return False
    return hmac.compare_digest(token.encode(), expected.encode())
