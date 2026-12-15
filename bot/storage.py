"""Текущее состояние, настройки и очередь уведомлений; SQLite WAL."""
import sqlite3
import time
from contextlib import contextmanager
from pathlib import Path

SCHEMA = '''
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS channels (id TEXT PRIMARY KEY, login TEXT NOT NULL COLLATE NOCASE, balance INTEGER, balance_at TEXT, rewards_at TEXT, alerts INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS rewards (channel_id TEXT NOT NULL, id TEXT NOT NULL, title TEXT NOT NULL, cost INTEGER NOT NULL, enabled INTEGER NOT NULL, present INTEGER NOT NULL DEFAULT 1, PRIMARY KEY(channel_id,id));
CREATE TABLE IF NOT EXISTS watches (channel_id TEXT NOT NULL, reward_id TEXT NOT NULL, fired INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(channel_id,reward_id));
CREATE TABLE IF NOT EXISTS outbox (id INTEGER PRIMARY KEY, channel_id TEXT NOT NULL, reward_id TEXT NOT NULL, message TEXT NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS rewards_channel ON rewards(channel_id,present);
CREATE TABLE IF NOT EXISTS channel_online (login TEXT PRIMARY KEY COLLATE NOCASE, state TEXT NOT NULL, observed_at TEXT, collected_at REAL);
'''
AGGREGATE_REWARD_ID = '__aggregate__'

class Storage:
    def __init__(self, path):
        self.path = str(path)
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        with self.db() as c:
            c.execute('PRAGMA journal_mode=WAL')
            c.executescript(SCHEMA)
            c.execute('BEGIN IMMEDIATE')
            for table, column in [
                ('watches', 'watch_token'),
                ('outbox', 'watch_token'),
                ('outbox', 'event_token'),
                ('channel_online', 'collected_at'),
            ]:
                columns = {
                    r['name'] for r in c.execute(
                        'PRAGMA table_info(' + table + ')'
                    )
                }
                if column not in columns:
                    c.execute(
                        'ALTER TABLE ' + table +
                        ' ADD COLUMN ' + column + (' REAL' if column == 'collected_at' else ' TEXT')
                    )

            c.execute(
                "UPDATE watches SET watch_token="
                "lower(hex(randomblob(16))) WHERE watch_token IS NULL"
            )
            c.execute(
                "UPDATE outbox SET event_token="
                "lower(hex(randomblob(16))) WHERE event_token IS NULL"
            )
            c.execute("""UPDATE outbox SET watch_token=(
                SELECT watch_token FROM watches w
                WHERE w.channel_id=outbox.channel_id
                  AND w.reward_id=outbox.reward_id
            ) WHERE watch_token IS NULL""")
    @contextmanager
    def db(self):
        c = sqlite3.connect(self.path, timeout=15)
        c.row_factory = sqlite3.Row
        try:
            yield c
            c.commit()
        except BaseException:
            c.rollback()
            raise
        finally:
            c.close()
    @staticmethod
    def get(c, key, default=''):
        r=c.execute('SELECT value FROM settings WHERE key=?',(key,)).fetchone()
        return r[0] if r else default
    @staticmethod
    def put(c,key,val):
        c.execute('INSERT INTO settings VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',(key,str(val)))
    @staticmethod
    def online_ready(c, login):
        """Only accept a recent status while the log collector is current."""
        if not login or Storage.get(c, 'online_source_ok', '0') != '1':
            return False
        if Storage.get(c, 'source_status') != 'ok' or Storage.get(c, 'caught_up') != '1':
            return False
        try:
            now = time.time()
            heartbeat = float(Storage.get(c, 'heartbeat', '0'))
            interval = int(Storage.get(c, 'interval', '2'))
            if not 0 <= now - heartbeat < max(60, 2 * interval + 30):
                return False
        except (ValueError, OverflowError):
            return False
        row = c.execute(
            "SELECT state,collected_at FROM channel_online WHERE login=? COLLATE NOCASE",
            (login,)
        ).fetchone()
        return bool(row and row['state'] == 'online' and row['collected_at'] is not None
                    and 0 <= now - row['collected_at'] <= 3600)

    @staticmethod
    def evaluate(c, channel_id):
        rows=c.execute('''SELECT w.reward_id,w.fired,w.watch_token,r.title,r.cost,r.enabled,r.present,ch.balance,ch.login,ch.alerts
          FROM watches w JOIN channels ch ON ch.id=w.channel_id
          LEFT JOIN rewards r ON r.channel_id=w.channel_id AND r.id=w.reward_id
          WHERE w.channel_id=?''',(channel_id,)).fetchall()
        mode, aggregate = Storage.aggregate(c, channel_id)
        _, online_only = Storage.online_only(c, channel_id)
        online_ok = (not online_only or bool(rows and Storage.online_ready(c, rows[0]['login'])))
        if aggregate and rows:
            eligible = [
                r for r in rows
                if r['present'] and r['enabled'] and
                r['balance'] is not None and r['cost'] is not None
            ]
            balance = rows[0]['balance']
            ready = (
                online_ok and all(r['alerts'] for r in rows) and
                len(eligible) == len(rows) and
                balance is not None and
                balance >= sum(r['cost'] for r in eligible)
            )
            if ready and not all(r['fired'] for r in rows):
                message = (
                    f"🔔 {rows[0]['login']}\n"
                    "Все выбранные награды доступны:\n" +
                    "\n".join(
                        f"• {r['title']} — {r['cost']:,} баллов"
                        for r in rows
                    ) +
                    f"\nБаланс: {balance:,} баллов"
                )
                c.execute(
                    "INSERT INTO outbox(channel_id,reward_id,message,watch_token,event_token) "
                    "VALUES(?,?,?,?,lower(hex(randomblob(16))))",
                    (channel_id, AGGREGATE_REWARD_ID, message, '')
                )
                c.execute(
                    'UPDATE watches SET fired=1 WHERE channel_id=?',
                    (channel_id,)
                )
            elif not ready and any(r['fired'] for r in rows):
                c.execute(
                    'DELETE FROM outbox WHERE channel_id=? AND reward_id=?',
                    (channel_id, AGGREGATE_REWARD_ID)
                )
                c.execute(
                    'UPDATE watches SET fired=0 WHERE channel_id=?',
                    (channel_id,)
                )
            return
        for r in rows:
            ready=(online_ok and r['alerts'] and r['present'] and r['enabled'] and r['balance'] is not None and r['cost'] is not None and r['balance']>=r['cost'])
            if ready and not r['fired']:
                message=f"🔔 {r['login']}\n{r['title']} — {r['cost']:,} баллов\nБаланс: {r['balance']:,} баллов"
                c.execute("INSERT INTO outbox(channel_id,reward_id,message,watch_token,event_token) VALUES(?,?,?,?,lower(hex(randomblob(16))))",(channel_id,r['reward_id'],message,r['watch_token']))
                c.execute('UPDATE watches SET fired=1 WHERE channel_id=? AND reward_id=?',(channel_id,r['reward_id']))
            elif not ready and r['fired']:
                c.execute('DELETE FROM outbox WHERE channel_id=? AND reward_id=?',(channel_id,r['reward_id']))
                c.execute('UPDATE watches SET fired=0 WHERE channel_id=? AND reward_id=?',(channel_id,r['reward_id']))

    @staticmethod
    def retention(c, channel_id):
        mode = Storage.get(c, 'retention:' + channel_id, 'inherit')
        if mode not in ('no', 'yes', 'inherit'):
            mode = 'inherit'
        effective = (
            Storage.get(c, 'retention_global', 'no')
            if mode == 'inherit' else mode
        )
        return mode, effective == 'yes'

    @staticmethod
    def aggregate(c, channel_id):
        mode = Storage.get(c, 'aggregate_shortage:' + channel_id, 'inherit')
        if mode not in ('no', 'yes', 'inherit'):
            mode = 'inherit'
        effective = (
            Storage.get(c, 'aggregate_shortage_global', 'no')
            if mode == 'inherit' else mode
        )
        return mode, effective == 'yes'

    @staticmethod
    def online_only(c, channel_id):
        mode = Storage.get(c, 'online_only:' + channel_id, 'inherit')
        if mode not in ('no', 'yes', 'inherit'):
            mode = 'inherit'
        effective = Storage.get(c, 'online_only_global', 'no') if mode == 'inherit' else mode
        return mode, effective == 'yes'

    @staticmethod
    def shortage(c, channel_id, balance, alerts=True):
        if not alerts or balance is None:
            return None
        rows = c.execute("""SELECT r.cost,r.present,r.enabled FROM watches w
            LEFT JOIN rewards r ON r.channel_id=w.channel_id AND r.id=w.reward_id
            WHERE w.channel_id=?""", (channel_id,)).fetchall()
        eligible = [r for r in rows if r['present'] and r['enabled'] and r['cost'] is not None]
        if not eligible:
            return None
        _, aggregate = Storage.aggregate(c, channel_id)
        if aggregate and len(eligible) != len(rows):
            return None
        target = sum(r['cost'] for r in eligible) if aggregate else min(r['cost'] for r in eligible)
        return max(0, target - balance)

    @staticmethod
    def reevaluate_channel(c, channel_id, reset=False):
        if reset:
            c.execute('DELETE FROM outbox WHERE channel_id=?', (channel_id,))
            c.execute('UPDATE watches SET fired=0 WHERE channel_id=?', (channel_id,))
        Storage.evaluate(c, channel_id)

    @staticmethod
    def set_channel_mode(c, channel_id, key, mode):
        methods = {'retention': Storage.retention, 'aggregate_shortage': Storage.aggregate,
                   'online_only': Storage.online_only}
        if key not in methods or mode not in ('inherit', 'yes', 'no'):
            raise ValueError('Invalid channel setting')
        getter = methods[key]
        _, old = getter(c, channel_id)
        Storage.put(c, key + ':' + channel_id, mode)
        _, new = getter(c, channel_id)
        if key != 'retention' and old != new:
            Storage.reevaluate_channel(c, channel_id, reset=key == 'aggregate_shortage')

    @staticmethod
    def set_global_mode(c, key, value):
        methods = {'retention_global': Storage.retention,
                   'aggregate_shortage_global': Storage.aggregate,
                   'online_only_global': Storage.online_only}
        if key not in methods or value not in ('yes', 'no'):
            raise ValueError('Invalid global setting')
        getter = methods[key]
        channels = c.execute('SELECT DISTINCT channel_id FROM watches').fetchall()
        old = {r['channel_id']: getter(c, r['channel_id'])[1] for r in channels}
        Storage.put(c, key, value)
        if key != 'retention_global':
            for cid in old:
                if old[cid] != getter(c, cid)[1]:
                    Storage.reevaluate_channel(c, cid, reset=key == 'aggregate_shortage_global')

    @staticmethod
    def delivered(c, item):
        current = c.execute(
            'SELECT * FROM outbox WHERE id=? AND event_token=?',
            (item['id'], item['event_token'])
        ).fetchone()
        if not current:
            return

        _, retain = Storage.retention(c, current['channel_id'])
        if not retain:
            if current['reward_id'] == AGGREGATE_REWARD_ID:
                c.execute(
                    'DELETE FROM watches WHERE channel_id=?',
                    (current['channel_id'],)
                )
            elif current['watch_token']:
                c.execute(
                    'DELETE FROM watches WHERE channel_id=? '
                    'AND reward_id=? AND watch_token=?',
                    (
                        current['channel_id'],
                        current['reward_id'],
                        current['watch_token'],
                    )
                )

        c.execute(
            'DELETE FROM outbox WHERE id=? AND event_token=?',
            (current['id'], current['event_token'])
        )
