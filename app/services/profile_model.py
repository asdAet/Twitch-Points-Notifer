"""Capture channel settings without storing log data or global configuration."""
import base64
import binascii
from app.services import miner
from app import config as cfg

MODES = ('retention', 'aggregate_shortage', 'online_only')


def _list_parts(data):
    lines, node, items = miner.parse_config(data)
    start, end = miner.bounds(lines, node)
    return start, end, [item['login'] for item in items]


def replace_miner_list(data, encoded_list, expected_logins):
    if not isinstance(encoded_list,str) or not isinstance(expected_logins,list):
        raise ValueError('Invalid miner list')
    try: list_bytes=base64.b64decode(encoded_list,validate=True)
    except (ValueError,binascii.Error) as e: raise ValueError('Invalid miner list') from e
    start,end,_=_list_parts(data)
    result=data[:start]+list_bytes+data[end:]
    new_start,new_end,logins=_list_parts(result)
    if (new_start,new_end)!=(start,start+len(list_bytes)) or logins!=expected_logins:
        raise ValueError('Miner list does not match channel entries')
    return result


def capture(c, data):
    """Capture only per-channel configuration; caller supplies an SQLite transaction."""
    miner.list_table(c)
    settings = []
    for ch in c.execute('SELECT id, login, alerts FROM channels WHERE login<>\'\'').fetchall():
        channel_id = ch['id']
        modes = {k: miner_storage_get(c, k + ':' + channel_id, 'inherit') for k in MODES}
        if any(v not in ('inherit', 'yes', 'no') for v in modes.values()):
            raise ValueError('Invalid channel setting')
        watches = [x[0] for x in c.execute('SELECT reward_id FROM watches WHERE channel_id=? ORDER BY reward_id', (channel_id,))]
        if ch['alerts'] != 1 or watches or any(v != 'inherit' for v in modes.values()):
            settings.append({'id': channel_id, 'login': ch['login'], 'alerts': bool(ch['alerts']), 'modes': modes, 'watches': watches})
    lists = [dict(row) for row in c.execute('SELECT w.login,w.list,o.added_at,o.seq FROM watchlist_names w LEFT JOIN watchlist_white_order o ON o.login=w.login ORDER BY w.login COLLATE NOCASE')]
    start,end,logins=_list_parts(data)
    return {'version': 1, 'miner_list_b64': base64.b64encode(data[start:end]).decode('ascii'), 'miner_logins':logins, 'lists': lists, 'channels': settings}


def miner_storage_get(c, key, default):
    r = c.execute('SELECT value FROM settings WHERE key=?', (key,)).fetchone()
    return r[0] if r else default


def empty_snapshot():
    return {'version': 1, 'miner_list_b64': base64.b64encode(b'[]').decode('ascii'), 'miner_logins': [], 'lists': [], 'channels': []}
