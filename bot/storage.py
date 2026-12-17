"""Текущее состояние, настройки и очередь уведомлений; SQLite WAL."""
import sqlite3
import time
from contextlib import contextmanager
from pathlib import Path

SCHEMA = '''
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS channels (id TEXT PRIMARY KEY, login TEXT NOT NULL COLLATE NOCASE, balance INTEGER, balance_at TEXT, rewards_at TEXT, alerts INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS rewards (channel_id TEXT NOT NULL, id TEXT NOT NULL, title TEXT NOT NULL, cost INTEGER NOT NULL, enabled INTEGER NOT NULL, present INTEGER NOT NULL DEFAULT 1, paused INTEGER NOT NULL DEFAULT 0, in_stock INTEGER NOT NULL DEFAULT 1, PRIMARY KEY(channel_id,id));
CREATE TABLE IF NOT EXISTS watches (channel_id TEXT NOT NULL, reward_id TEXT NOT NULL, fired INTEGER NOT NULL DEFAULT 0, watch_token TEXT, state_initialized INTEGER NOT NULL DEFAULT 0, state_present INTEGER NOT NULL DEFAULT 0, state_enabled INTEGER NOT NULL DEFAULT 0, state_paused INTEGER NOT NULL DEFAULT 0, state_in_stock INTEGER NOT NULL DEFAULT 1, state_cost INTEGER, state_title TEXT, PRIMARY KEY(channel_id,reward_id));
CREATE TABLE IF NOT EXISTS outbox (id INTEGER PRIMARY KEY, channel_id TEXT NOT NULL, reward_id TEXT NOT NULL, message TEXT NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, kind TEXT NOT NULL DEFAULT 'ready');
CREATE INDEX IF NOT EXISTS rewards_channel ON rewards(channel_id,present);
CREATE TABLE IF NOT EXISTS channel_online (login TEXT PRIMARY KEY COLLATE NOCASE, state TEXT NOT NULL, observed_at TEXT, collected_at REAL);
'''
AGGREGATE_REWARD_ID = '__aggregate__'
REWARD_NOTIFY_KEYS = {
    'reward_availability_global': 'availability',
    'reward_price_global': 'price',
}

class Storage:
    def __init__(self, path):
        self.path = str(path)
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        with self.db() as c:
            c.execute('PRAGMA journal_mode=WAL')
            c.executescript(SCHEMA)
            c.execute('BEGIN IMMEDIATE')
            for table, column, ddl in [
                ('watches', 'watch_token', 'TEXT'),
                ('watches', 'state_initialized', 'INTEGER NOT NULL DEFAULT 0'),
                ('watches', 'state_present', 'INTEGER NOT NULL DEFAULT 0'),
                ('watches', 'state_enabled', 'INTEGER NOT NULL DEFAULT 0'),
                ('watches', 'state_paused', 'INTEGER NOT NULL DEFAULT 0'),
                ('watches', 'state_in_stock', 'INTEGER NOT NULL DEFAULT 1'),
                ('watches', 'state_cost', 'INTEGER'),
                ('watches', 'state_title', 'TEXT'),
                ('rewards', 'paused', 'INTEGER NOT NULL DEFAULT 0'),
                ('rewards', 'in_stock', 'INTEGER NOT NULL DEFAULT 1'),
                ('outbox', 'watch_token', 'TEXT'),
                ('outbox', 'event_token', 'TEXT'),
                ('outbox', 'kind', "TEXT NOT NULL DEFAULT 'ready'"),
                ('channel_online', 'collected_at', 'REAL'),
            ]:
                columns = {
                    r['name'] for r in c.execute(
                        'PRAGMA table_info(' + table + ')'
                    )
                }
                if column not in columns:
                    c.execute(
                        'ALTER TABLE ' + table +
                        ' ADD COLUMN ' + column + ' ' + ddl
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
    def reward_availability(present, enabled, paused, in_stock):
        if not present:
            return 'missing'
        if not enabled:
            return 'disabled'
        if paused:
            return 'paused'
        if not in_stock:
            return 'out_of_stock'
        return 'available'

    @staticmethod
    def _reward_phrase(state):
        return {
            'available': 'доступна для покупки',
            'disabled': 'выключена стримером',
            'paused': 'на паузе',
            'out_of_stock': 'нет в наличии',
            'missing': 'пропала',
        }[state]

    @staticmethod
    def _reward_state(row):
        present = bool(row['present']) if row is not None else False
        enabled = bool(row['enabled']) if present else False
        paused = bool(row['paused']) if present else False
        in_stock = bool(row['in_stock']) if present else True
        cost = row['cost'] if row is not None else None
        title = row['title'] if row is not None else ''
        return (int(present), int(enabled), int(paused), int(in_stock), cost, title or '')

    @staticmethod
    def init_watch_state(c, channel_id, reward_id):
        row = c.execute(
            'SELECT present,enabled,paused,in_stock,cost,title '
            'FROM rewards WHERE channel_id=? AND id=?',
            (channel_id, reward_id)
        ).fetchone()
        state = Storage._reward_state(row)
        c.execute(
            'UPDATE watches SET state_initialized=1,state_present=?,state_enabled=?,'
            'state_paused=?,state_in_stock=?,state_cost=?,state_title=? '
            'WHERE channel_id=? AND reward_id=?',
            (*state, channel_id, reward_id)
        )

    @staticmethod
    def set_reward_notify_global(c, key, value):
        kind = REWARD_NOTIFY_KEYS.get(key)
        if kind is None or value not in ('yes', 'no'):
            raise ValueError('Invalid reward notification setting')
        Storage.put(c, key, value)
        if value == 'no':
            c.execute('DELETE FROM outbox WHERE kind=?', (kind,))

    @staticmethod
    def process_reward_events(c):
        """Detect net availability/price changes for tracked rewards once caught up."""
        availability_on = Storage.get(c, 'reward_availability_global', 'yes') == 'yes'
        price_on = Storage.get(c, 'reward_price_global', 'yes') == 'yes'
        rows = c.execute('''
            SELECT w.channel_id,w.reward_id,w.watch_token,
                   w.state_initialized,w.state_present,w.state_enabled,
                   w.state_paused,w.state_in_stock,w.state_cost,w.state_title,
                   ch.login,ch.alerts,
                   r.present AS reward_present,r.enabled AS reward_enabled,
                   r.paused AS reward_paused,r.in_stock AS reward_in_stock,
                   r.cost AS reward_cost,r.title AS reward_title
            FROM watches w
            JOIN channels ch ON ch.id=w.channel_id
            LEFT JOIN rewards r ON r.channel_id=w.channel_id AND r.id=w.reward_id
            WHERE w.state_initialized=0
               OR COALESCE(r.present,0)<>w.state_present
               OR CASE WHEN r.present=1 THEN r.enabled ELSE 0 END<>w.state_enabled
               OR CASE WHEN r.present=1 THEN r.paused ELSE 0 END<>w.state_paused
               OR CASE WHEN r.present=1 THEN r.in_stock ELSE 1 END<>w.state_in_stock
               OR (r.id IS NOT NULL AND COALESCE(r.cost,-1)<>COALESCE(w.state_cost,-1))
               OR (r.id IS NOT NULL AND COALESCE(r.title,'')<>COALESCE(w.state_title,''))
        ''').fetchall()
        if not rows:
            return

        def enqueue(w, kind, message):
            c.execute(
                'INSERT INTO outbox(channel_id,reward_id,message,watch_token,event_token,kind) '
                "VALUES(?,?,?,?,lower(hex(randomblob(16))),?)",
                (w['channel_id'], w['reward_id'], message, w['watch_token'] or '', kind)
            )

        for w in rows:
            has_reward = w['reward_present'] is not None
            cur_present = bool(w['reward_present']) if has_reward else False
            cur_enabled = bool(w['reward_enabled']) if cur_present else False
            cur_paused = bool(w['reward_paused']) if cur_present else False
            cur_in_stock = bool(w['reward_in_stock']) if cur_present else True
            if has_reward:
                cur_cost = w['reward_cost']
                cur_title = w['reward_title'] or ''
            else:
                cur_present = False
                cur_cost = w['state_cost'] if not cur_present else None
                cur_title = w['state_title'] or ''
            cur_avail = Storage.reward_availability(
                cur_present, cur_enabled, cur_paused, cur_in_stock
            )

            old_present = bool(w['state_present'])
            old_enabled = bool(w['state_enabled'])
            old_paused = bool(w['state_paused'])
            old_in_stock = bool(w['state_in_stock']) if w['state_in_stock'] is not None else True
            old_cost = w['state_cost']
            old_title = w['state_title'] or ''
            old_avail = Storage.reward_availability(
                old_present, old_enabled, old_paused, old_in_stock
            )

            new_state = (
                int(cur_present), int(cur_enabled), int(cur_paused),
                int(cur_in_stock), cur_cost, cur_title
            )
            old_state = (
                int(old_present), int(old_enabled), int(old_paused),
                int(old_in_stock), old_cost, old_title
            )
            changed = new_state != old_state
            if not w['state_initialized']:
                changed = True
            if changed:
                if w['watch_token'] is not None:
                    c.execute(
                        'UPDATE watches SET state_initialized=1,state_present=?,'
                        'state_enabled=?,state_paused=?,state_in_stock=?,'
                        'state_cost=?,state_title=? '
                        'WHERE channel_id=? AND reward_id=? AND watch_token=?',
                        (*new_state, w['channel_id'], w['reward_id'], w['watch_token'])
                    )
                else:
                    c.execute(
                        'UPDATE watches SET state_initialized=1,state_present=?,'
                        'state_enabled=?,state_paused=?,state_in_stock=?,'
                        'state_cost=?,state_title=? '
                        'WHERE channel_id=? AND reward_id=?',
                        (*new_state, w['channel_id'], w['reward_id'])
                    )
            if not w['state_initialized'] or not changed:
                continue
            login = w['login'] or ''
            if not login or not w['alerts']:
                continue

            title = cur_title if cur_present else (old_title or cur_title or 'награда')
            cost = cur_cost if cur_present else old_cost
            cost_text = f" — {cost:,} баллов" if isinstance(cost, int) else ''

            if old_present != cur_present:
                if not cur_present:
                    if availability_on:
                        enqueue(
                            w, 'availability',
                            f"❌ {login}\nНаграда пропала: {title}{cost_text}"
                        )
                elif availability_on:
                    if cur_avail == 'available':
                        enqueue(
                            w, 'availability',
                            f"🎁 {login}\nНаграда снова появилась: {title}{cost_text}\n"
                            "Доступна для покупки."
                        )
                    else:
                        enqueue(
                            w, 'availability',
                            f"🎁 {login}\nНаграда снова появилась: {title}{cost_text}\n"
                            f"Сейчас {Storage._reward_phrase(cur_avail)}."
                        )
            elif cur_present and old_avail != cur_avail and availability_on:
                if cur_avail == 'available':
                    enqueue(
                        w, 'availability',
                        f"✅ {login}\nНаграда снова доступна для покупки: {title}{cost_text}"
                    )
                elif old_avail == 'available':
                    icon = '⏸' if cur_avail == 'paused' else '⛔'
                    enqueue(
                        w, 'availability',
                        f"{icon} {login}\nНаграда перестала быть доступной для покупки: "
                        f"{title}{cost_text}\nПричина: {Storage._reward_phrase(cur_avail)}."
                    )
                else:
                    enqueue(
                        w, 'availability',
                        f"ℹ️ {login}\nСтатус награды изменился: {title}{cost_text}\n"
                        f"{Storage._reward_phrase(old_avail)} → "
                        f"{Storage._reward_phrase(cur_avail)}"
                    )

            if (
                price_on and old_present and cur_present and
                old_cost is not None and cur_cost is not None and
                old_cost != cur_cost
            ):
                diff = cur_cost - old_cost
                arrow = f"{old_cost:,} → {cur_cost:,} баллов"
                if diff > 0:
                    message = (
                        f"📈 {login}\nЦена награды выросла: {title}\n"
                        f"{arrow} (+{diff:,})"
                    )
                else:
                    message = (
                        f"📉 {login}\nЦена награды снизилась: {title}\n"
                        f"{arrow} (−{abs(diff):,})"
                    )
                enqueue(w, 'price', message)

    @staticmethod
    def evaluate(c, channel_id):
        rows=c.execute('''SELECT w.reward_id,w.fired,w.watch_token,r.title,r.cost,r.enabled,r.present,
              r.paused,r.in_stock,ch.balance,ch.login,ch.alerts
          FROM watches w JOIN channels ch ON ch.id=w.channel_id
          LEFT JOIN rewards r ON r.channel_id=w.channel_id AND r.id=w.reward_id
          WHERE w.channel_id=?''',(channel_id,)).fetchall()
        mode, aggregate = Storage.aggregate(c, channel_id)
        _, online_only = Storage.online_only(c, channel_id)
        online_ok = (not online_only or bool(rows and Storage.online_ready(c, rows[0]['login'])))
        if aggregate and rows:
            eligible = [
                r for r in rows
                if r['present'] and r['enabled'] and not r['paused'] and r['in_stock'] and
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
                    "INSERT INTO outbox(channel_id,reward_id,message,watch_token,event_token,kind) "
                    "VALUES(?,?,?,?,lower(hex(randomblob(16))),'ready')",
                    (channel_id, AGGREGATE_REWARD_ID, message, '')
                )
                c.execute(
                    'UPDATE watches SET fired=1 WHERE channel_id=?',
                    (channel_id,)
                )
            elif not ready and any(r['fired'] for r in rows):
                c.execute(
                    "DELETE FROM outbox WHERE channel_id=? AND reward_id=? AND kind='ready'",
                    (channel_id, AGGREGATE_REWARD_ID)
                )
                c.execute(
                    'UPDATE watches SET fired=0 WHERE channel_id=?',
                    (channel_id,)
                )
            return
        for r in rows:
            ready=(online_ok and r['alerts'] and r['present'] and r['enabled'] and
                   not r['paused'] and r['in_stock'] and r['balance'] is not None and
                   r['cost'] is not None and r['balance']>=r['cost'])
            if ready and not r['fired']:
                message=f"🔔 {r['login']}\n{r['title']} — {r['cost']:,} баллов\nБаланс: {r['balance']:,} баллов"
                c.execute(
                    "INSERT INTO outbox(channel_id,reward_id,message,watch_token,event_token,kind) "
                    "VALUES(?,?,?,?,lower(hex(randomblob(16))),'ready')",
                    (channel_id, r['reward_id'], message, r['watch_token'])
                )
                c.execute('UPDATE watches SET fired=1 WHERE channel_id=? AND reward_id=?',(channel_id,r['reward_id']))
            elif not ready and r['fired']:
                c.execute("DELETE FROM outbox WHERE channel_id=? AND reward_id=? AND kind='ready'",(channel_id,r['reward_id']))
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
        rows = c.execute("""SELECT r.cost,r.present,r.enabled,r.paused,r.in_stock FROM watches w
            LEFT JOIN rewards r ON r.channel_id=w.channel_id AND r.id=w.reward_id
            WHERE w.channel_id=?""", (channel_id,)).fetchall()
        eligible = [
            r for r in rows
            if r['present'] and r['enabled'] and not r['paused'] and
            r['in_stock'] and r['cost'] is not None
        ]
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
            c.execute("DELETE FROM outbox WHERE channel_id=? AND kind='ready'", (channel_id,))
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
    def purge_channel(c, login):
        """Remove all stored log-derived data and per-channel settings for a login."""
        if not isinstance(login, str) or not login:
            return 0
        rows = c.execute(
            'SELECT id FROM channels WHERE login=? COLLATE NOCASE',
            (login,)
        ).fetchall()
        for row in rows:
            cid = row['id']
            c.execute('DELETE FROM watches WHERE channel_id=?', (cid,))
            c.execute('DELETE FROM outbox WHERE channel_id=?', (cid,))
            c.execute('DELETE FROM rewards WHERE channel_id=?', (cid,))
            c.execute('DELETE FROM channels WHERE id=?', (cid,))
            for key in ('retention', 'aggregate_shortage', 'online_only'):
                c.execute('DELETE FROM settings WHERE key=?', (key + ':' + cid,))
        c.execute(
            'DELETE FROM channel_online WHERE login=? COLLATE NOCASE',
            (login,)
        )
        return len(rows)

    @staticmethod
    def delivered(c, item):
        current = c.execute(
            'SELECT * FROM outbox WHERE id=? AND event_token=?',
            (item['id'], item['event_token'])
        ).fetchone()
        if not current:
            return

        if current['kind'] != 'ready':
            # Availability/price notifications are one-shot events; they must
            # never untrack the reward, even when retention is disabled.
            c.execute(
                'DELETE FROM outbox WHERE id=? AND event_token=?',
                (current['id'], current['event_token'])
            )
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
