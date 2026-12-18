"""Stdlib-only tests for storage, UI helpers and archive confirmations.

The Telegram runtime is not installed, so the rules it uses live in
app.interfaces.telegram.ui/archives and are tested directly here. Storage is
exercised against a real temporary SQLite database.
"""
import json
import os
import sqlite3
import tempfile
import unittest
from unittest import mock

# Tests may exercise imports that expect the API key shape in the environment.
os.environ.setdefault('MINER_API_KEY', 'x' * 32)

from app import config as cfg
from app.interfaces.telegram import archives, ui
from app.infrastructure.storage import Storage


class ErrorReportTests(unittest.TestCase):
    def test_error_report_keeps_the_full_message(self):
        text = 'first line\nsecond line\n' + 'x' * 5000
        report = ui.error_report(ValueError(text))
        self.assertEqual(report, 'ValueError: ' + text)
        self.assertIn('second line', report)
        self.assertGreater(len(report), ui.MAX_MESSAGE_UNITS)

    def test_error_report_names_the_exception_class(self):
        self.assertEqual(ui.error_report(KeyError('x')), "KeyError: 'x'")
        self.assertEqual(ui.error_report(ValueError()), 'ValueError: ')

    def test_message_fits_counts_utf16_units(self):
        self.assertTrue(ui.message_fits('x' * ui.MAX_MESSAGE_UNITS))
        self.assertFalse(ui.message_fits('x' * (ui.MAX_MESSAGE_UNITS + 1)))
        # Telegram counts UTF-16 code units: an emoji takes two.
        self.assertTrue(ui.message_fits('😀' * (ui.MAX_MESSAGE_UNITS // 2)))
        self.assertFalse(ui.message_fits('😀' * (ui.MAX_MESSAGE_UNITS // 2) + 'x'))


class HeartbeatTests(unittest.TestCase):
    def test_stale_after_threshold_and_cap(self):
        self.assertEqual(Storage.stale_after(2), 90)
        self.assertEqual(Storage.stale_after(100), 230)
        # A huge interval must not disable hang detection forever.
        self.assertEqual(Storage.stale_after(999999999), 86400)
        self.assertEqual(Storage.stale_after(44000), 86400)

    def test_heartbeat_valid_and_interval(self):
        with tempfile.TemporaryDirectory() as d:
            storage = Storage(os.path.join(d, 'bot.sqlite3'))
            with storage.db() as c:
                Storage.put(c, 'heartbeat', '123.5')
                self.assertEqual(Storage.heartbeat(c), (123.5, cfg.DEFAULT_INTERVAL_SECONDS))
                Storage.put(c, 'interval', '5')
                self.assertEqual(Storage.heartbeat(c), (123.5, 5))

    def test_heartbeat_corrupt_interval_falls_back(self):
        with tempfile.TemporaryDirectory() as d:
            storage = Storage(os.path.join(d, 'bot.sqlite3'))
            with storage.db() as c:
                Storage.put(c, 'heartbeat', '10')
                for bad in ('x', '2.5', '', '0', '-1', '1000000000', 'nan'):
                    with self.subTest(interval=bad):
                        Storage.put(c, 'interval', bad)
                        self.assertEqual(
                            Storage.heartbeat(c),
                            (10.0, cfg.DEFAULT_INTERVAL_SECONDS),
                        )

    def test_heartbeat_invalid_numbers_raise(self):
        with tempfile.TemporaryDirectory() as d:
            storage = Storage(os.path.join(d, 'bot.sqlite3'))
            with storage.db() as c:
                for bad in ('', '0', '-5', 'nan', 'inf', '-inf', 'abc', '1e309'):
                    with self.subTest(heartbeat=bad):
                        Storage.put(c, 'heartbeat', bad)
                        with self.assertRaises(ValueError):
                            Storage.heartbeat(c)


class OnlineReadyTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.storage = Storage(os.path.join(self.tmp.name, 'bot.sqlite3'))
        self.now = 1000000.0

    def _seed(self, heartbeat, collected_at=None, interval='2'):
        with self.storage.db() as c:
            Storage.put(c, 'online_source_ok', 1)
            Storage.put(c, 'source_status', 'ok')
            Storage.put(c, 'caught_up', 1)
            Storage.put(c, 'interval', interval)
            Storage.put(c, 'heartbeat', heartbeat)
            c.execute(
                "INSERT OR REPLACE INTO channel_online(login,state,observed_at,collected_at) "
                "VALUES(?,?,?,?)",
                ('chan', 'online', 'now', self.now if collected_at is None else collected_at)
            )

    def _ready(self):
        with self.storage.db() as c:
            with mock.patch('app.infrastructure.storage.time.time', return_value=self.now):
                return Storage.online_ready(c, 'chan')

    def test_fresh_heartbeat_is_ready(self):
        self._seed(str(self.now - 10))
        self.assertTrue(self._ready())

    def test_stale_heartbeat_rejected(self):
        self._seed(str(self.now - 91))
        self.assertFalse(self._ready())

    def test_future_heartbeat_rejected(self):
        self._seed(str(self.now + 1))
        self.assertFalse(self._ready())

    def test_corrupt_heartbeat_rejected(self):
        for bad in ('', '0', '-5', 'nan', 'inf', 'broken'):
            with self.subTest(heartbeat=bad):
                self._seed(bad)
                self.assertFalse(self._ready())

    def test_huge_interval_is_capped(self):
        self._seed(str(self.now - 86401), interval='999999999')
        self.assertFalse(self._ready())

    def test_old_collected_at_rejected(self):
        self._seed(str(self.now - 10), collected_at=self.now - 3601)
        self.assertFalse(self._ready())

    def test_missing_channel_online_rejected(self):
        self._seed(str(self.now - 10))
        with self.storage.db() as c:
            with mock.patch('app.infrastructure.storage.time.time', return_value=self.now):
                self.assertFalse(Storage.online_ready(c, 'other'))


class OutboxMigrationTests(unittest.TestCase):
    def test_existing_outbox_gets_delivery_columns_pending(self):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, 'old.sqlite3')
            conn = sqlite3.connect(path)
            conn.executescript(
                "CREATE TABLE outbox (id INTEGER PRIMARY KEY, channel_id TEXT NOT NULL, "
                "reward_id TEXT NOT NULL, message TEXT NOT NULL, "
                "created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, "
                "kind TEXT NOT NULL DEFAULT 'ready');"
            )
            conn.execute(
                "INSERT INTO outbox(channel_id,reward_id,message) VALUES('1','r','m')"
            )
            conn.commit()
            conn.close()

            Storage(path)
            conn = sqlite3.connect(path)
            conn.row_factory = sqlite3.Row
            columns = {r['name'] for r in conn.execute('PRAGMA table_info(outbox)')}
            self.assertTrue(
                {'delivery_state', 'delivery_token', 'sending_since'} <= columns
            )
            row = conn.execute('SELECT * FROM outbox').fetchone()
            self.assertEqual(row['delivery_state'], 'pending')
            self.assertIsNone(row['delivery_token'])
            self.assertIsNone(row['sending_since'])
            conn.close()


class CallbackTagTests(unittest.TestCase):
    def test_base36_zero_is_not_empty(self):
        self.assertEqual(ui.base36(0), '0')
        self.assertEqual(ui.base36(35), 'z')
        self.assertEqual(ui.base36(36), '10')

    def test_scoped_callback_is_tagged_and_split(self):
        tagged = ui.tag_callback_data('pa:1', 'abc')
        self.assertEqual(tagged, 'pa:1|abc')
        self.assertEqual(ui.split_callback(tagged), ('pa:1', 'abc'))
        self.assertEqual(ui.split_callback('pa:1'), ('pa:1', ''))

    def test_unscoped_callback_is_untouched(self):
        for data in ('settings', 'home:0', None):
            with self.subTest(data=data):
                self.assertEqual(ui.tag_callback_data(data, 'abc'), data)

    def test_tag_counts_utf8_bytes(self):
        data = 'pa:' + 'x' * 60
        with self.assertRaises(ui.CallbackTooLong):
            ui.tag_callback_data(data, 'ж')
        # Exactly 64 bytes is still accepted.
        self.assertEqual(
            ui.tag_callback_data('pa:' + 'x' * 59, 'a'),
            'pa:' + 'x' * 59 + '|a',
        )


class ArchiveConfirmationTests(unittest.TestCase):
    ENTRIES = [{'name': 'miner.log.2020-01-01', 'dev': 1, 'ino': 2,
                'mtime': 3, 'size': 4}]

    def test_parse_entries_accepts_valid_and_rejects_corrupt(self):
        self.assertEqual(archives.parse_entries(json.dumps(self.ENTRIES)),
                         self.ENTRIES)
        for raw in ('', 'not json', '{}', '[{"name":"active.log"}]',
                    '[{"name":"miner.log.2020-01-01","dev":-1}]'):
            with self.subTest(raw=raw):
                self.assertEqual(archives.parse_entries(raw), [])

    def test_confirmation_requires_token_snapshot_and_ttl(self):
        now = 1000.0
        args = ('tok', 'tok', self.ENTRIES, self.ENTRIES, now, now, 60)
        self.assertTrue(archives.confirmation_valid(*args))
        cases = {
            'expired': ('tok', 'tok', self.ENTRIES, self.ENTRIES, now - 61, now, 60),
            'future': ('tok', 'tok', self.ENTRIES, self.ENTRIES, now + 1, now, 60),
            'bad token': ('bad', 'tok', self.ENTRIES, self.ENTRIES, now, now, 60),
            'no token': ('', 'tok', self.ENTRIES, self.ENTRIES, now, now, 60),
            'changed entries': ('tok', 'tok', self.ENTRIES,
                                [dict(self.ENTRIES[0], size=5)], now, now, 60),
            'no entries': ('tok', 'tok', [], [], now, now, 60),
            'bad timestamp': ('tok', 'tok', self.ENTRIES, self.ENTRIES,
                              'nope', now, 60),
        }
        for name, case in cases.items():
            with self.subTest(case=name):
                self.assertFalse(archives.confirmation_valid(*case))

    def test_clear_removes_confirmation_state(self):
        with tempfile.TemporaryDirectory() as d:
            storage = Storage(os.path.join(d, 'bot.sqlite3'))
            with storage.db() as c:
                for key in archives.CONFIRMATION_KEYS:
                    Storage.put(c, key, 'x')
                archives.clear(c, storage)
                for key in archives.CONFIRMATION_KEYS:
                    self.assertEqual(Storage.get(c, key), '')


class OutboxClaimTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.storage = Storage(os.path.join(self.tmp.name, 'bot.sqlite3'))
        with self.storage.db() as c:
            c.execute(
                "INSERT INTO outbox(channel_id,reward_id,message,event_token,kind) "
                "VALUES('1','r','hello','evt','ready')"
            )
        patcher = mock.patch.object(Storage, 'evaluate')
        self.evaluate = patcher.start()
        self.addCleanup(patcher.stop)

    def test_claim_then_confirm_removes_row(self):
        with self.storage.tx() as c:
            item = Storage.claim_next(c, 1000.0, 120)
        self.assertIsNotNone(item)
        self.assertEqual(item['delivery_state'], 'sending')
        self.assertTrue(item['delivery_token'])
        with self.storage.tx() as c:
            self.assertIsNone(Storage.claim_next(c, 1000.0, 120))
        with self.storage.tx() as c:
            self.assertTrue(Storage.confirm_delivery(c, item))
        with self.storage.db() as c:
            self.assertEqual(c.execute('SELECT COUNT(*) FROM outbox').fetchone()[0], 0)

    def test_release_returns_row_to_pending(self):
        with self.storage.tx() as c:
            item = Storage.claim_next(c, 1000.0, 120)
            self.assertEqual(Storage.release_claim(c, item), 1)
            self.assertEqual(Storage.release_claim(c, item), 0)
        with self.storage.db() as c:
            row = c.execute('SELECT * FROM outbox').fetchone()
        self.assertEqual(row['delivery_state'], 'pending')
        self.assertIsNone(row['delivery_token'])

    def test_stale_claim_is_reset_but_fresh_claim_is_not(self):
        with self.storage.tx() as c:
            Storage.claim_next(c, 1000.0, 120)
        with self.storage.tx() as c:
            self.assertIsNone(Storage.claim_next(c, 1100.0, 120))
        with self.storage.tx() as c:
            item = Storage.claim_next(c, 2000.0, 120)
        self.assertIsNotNone(item)

    def test_confirm_with_wrong_token_keeps_row(self):
        with self.storage.tx() as c:
            item = Storage.claim_next(c, 1000.0, 120)
        forged = dict(item, delivery_token='wrong')
        with self.storage.tx() as c:
            self.assertFalse(Storage.confirm_delivery(c, forged))
        with self.storage.db() as c:
            self.assertEqual(c.execute('SELECT COUNT(*) FROM outbox').fetchone()[0], 1)


class ProfileSnapshotValidationTests(unittest.TestCase):
    def _snapshot(self):
        return {
            'version': 1,
            'miner_list_b64': 'YWJj',
            'miner_logins': ['alpha'],
            'lists': [{'login': 'alpha', 'list': 'white',
                       'added_at': '2026-01-01T00:00:00+00:00', 'seq': 1}],
            'channels': [{
                'id': '1', 'login': 'alpha', 'alerts': True,
                'modes': {'retention': 'inherit', 'aggregate_shortage': 'no',
                          'online_only': 'yes'},
                'watches': ['reward-1'],
            }],
        }

    def test_valid_snapshot_is_normalized(self):
        from app.services import profiles
        result = profiles._validate_snapshot(self._snapshot())
        self.assertEqual(result['miner_logins'], ['alpha'])
        self.assertEqual(result['lists'][0]['login'], 'alpha')

    def test_corrupt_snapshot_raises_before_restore(self):
        from app.services import profiles
        bad = [
            None, {}, {'version': 2}, dict(self._snapshot(), miner_list_b64=None),
            dict(self._snapshot(), miner_logins=['bad login']),
            dict(self._snapshot(), miner_logins=['alpha', 'ALPHA']),
            dict(self._snapshot(), lists=[{'login': 'alpha', 'list': 'gray'}]),
            dict(self._snapshot(), channels=[{'id': '', 'login': 'alpha',
                                              'alerts': True, 'modes': {},
                                              'watches': []}]),
            dict(self._snapshot(), channels=[dict(
                self._snapshot()['channels'][0], modes={'retention': 'maybe'}
            )]),
        ]
        for snap in bad:
            with self.subTest(snap=snap):
                with self.assertRaises(ValueError):
                    profiles._validate_snapshot(snap)


if __name__ == '__main__':
    unittest.main()
