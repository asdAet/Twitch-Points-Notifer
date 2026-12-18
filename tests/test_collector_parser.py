"""Focused tests for collector remote/delete scripts and parser ordering.

No Docker, no Telegram runtime: only stdlib and the modules under test.
"""
import base64
import json
import os
import re
import sqlite3
import subprocess
import sys
import tempfile
import time
import unittest
from unittest import mock

from app.domain import parser
from app.infrastructure.storage import Storage


def _storage(directory):
    return Storage(os.path.join(directory, 'bot.sqlite3'))


def _load_collector():
    """Import collector without leaking its process-wide umask change."""
    previous = os.umask(0o022)
    try:
        from app.services import collector
    finally:
        os.umask(previous)
    return collector


class ParserTimestampTests(unittest.TestCase):
    """Events without a timestamp must never clear timestamped state."""

    OLD = '2026-01-01 10:00:00'
    NEW = '2026-01-01 11:00:00'

    def _apply(self, st, event):
        with st.db() as c:
            c.execute('BEGIN IMMEDIATE')
            parser.apply(c, event)

    def _channel(self, st):
        with st.db() as c:
            return c.execute(
                'SELECT balance,balance_at,rewards_at FROM channels WHERE id=?',
                ('1',)
            ).fetchone()

    def _reward(self, st):
        with st.db() as c:
            return c.execute(
                'SELECT cost,present FROM rewards WHERE channel_id=? AND id=?',
                ('1', 'r')
            ).fetchone()

    def test_snapshot_without_stamp_keeps_timestamped_state(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            self._apply(st, ('snapshot', '1', 'alpha', 100, [('r', 'Reward', 10, 1)], self.OLD))
            self._apply(st, ('snapshot', '1', 'alpha', 50, [('r', 'Reward', 99, 1)], None))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at'], row['rewards_at']),
                             (100, self.OLD, self.OLD))
            reward = self._reward(st)
            self.assertEqual((reward['cost'], reward['present']), (10, 1))

    def test_snapshot_newer_stamp_wins_and_older_is_ignored(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            self._apply(st, ('snapshot', '1', 'alpha', 100, [('r', 'Reward', 10, 1)], self.OLD))
            self._apply(st, ('snapshot', '1', 'alpha', 200, [('r', 'Reward', 20, 1)], self.NEW))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at'], row['rewards_at']),
                             (200, self.NEW, self.NEW))
            self.assertEqual(self._reward(st)['cost'], 20)

            self._apply(st, ('snapshot', '1', 'alpha', 300, [('r', 'Reward', 30, 1)], self.OLD))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at'], row['rewards_at']),
                             (200, self.NEW, self.NEW))
            self.assertEqual(self._reward(st)['cost'], 20)

    def test_snapshot_old_row_without_stamp_accepts_any_incoming(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            with st.db() as c:
                c.execute("INSERT INTO channels(id,login,balance,alerts) VALUES('1','alpha',100,1)")
            self._apply(st, ('snapshot', '1', 'alpha', 500, [('r', 'Reward', 10, 1)], None))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at']), (500, None))
            self.assertEqual(self._reward(st)['cost'], 10)

    def test_snapshot_inserts_missing_row(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            self._apply(st, ('snapshot', '1', 'alpha', 100, [('r', 'Reward', 10, 1)], self.OLD))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at']), (100, self.OLD))

    def test_balance_event_ordering(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            with st.db() as c:
                c.execute(
                    "INSERT INTO channels(id,login,balance,balance_at,alerts) "
                    "VALUES('1','alpha',100,?,1)",
                    (self.OLD,)
                )
            self._apply(st, ('balance', '1', 250, None))
            self.assertEqual(self._channel(st)['balance'], 100)

            self._apply(st, ('balance', '1', 300, self.NEW))
            self.assertEqual(self._channel(st)['balance'], 300)

            self._apply(st, ('balance', '1', 400, self.OLD))
            self.assertEqual(self._channel(st)['balance'], 300)

    def test_balance_event_accepts_when_old_has_no_stamp(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            with st.db() as c:
                c.execute("INSERT INTO channels(id,login,balance,alerts) VALUES('1','alpha',100,1)")
            self._apply(st, ('balance', '1', 250, None))
            self.assertEqual(self._channel(st)['balance'], 250)
            self._apply(st, ('balance', '1', 350, self.OLD))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at']), (350, self.OLD))

    def test_balance_event_inserts_missing_row(self):
        with tempfile.TemporaryDirectory() as d:
            st = _storage(d)
            self._apply(st, ('balance', '1', 250, None))
            row = self._channel(st)
            self.assertEqual((row['balance'], row['balance_at']), (250, None))


class CollectorScriptStaticTests(unittest.TestCase):
    """Guards for the remote scan/delete scripts shipped into the miner."""

    @classmethod
    def setUpClass(cls):
        cls.collector = _load_collector()

    def test_remote_skips_overlong_lines_instead_of_failing(self):
        remote = self.collector.REMOTE
        self.assertNotIn("raise RuntimeError('line too large')", remote)
        self.assertIn('chunk_size=1024*1024', remote)
        self.assertIn('chunk=f.read(chunk_size)', remote)
        self.assertIn('cut=chunk.find(b', remote)

    def test_remote_tolerates_unreadable_archive_directory(self):
        self.assertRegex(
            self.collector.REMOTE,
            r'except OSError:\s*\n\s*archives=\[\]'
        )

    def test_delete_script_resolves_log_directory_like_remote(self):
        delete = self.collector.DELETE_SCRIPT
        self.assertIn("os.environ.get('MINER_LOG_PATH','')", delete)
        self.assertIn('root=os.path.dirname(path) or logdir', delete)
        self.assertNotIn("root='/usr/src/app/logs'", delete)
        # the miner service gates deletion on this protocol version.
        self.assertGreaterEqual(self.collector.DELETE_PROTOCOL, 2)
        for marker in ('st_ino', 'st_mtime_ns', 'items'):
            self.assertIn(marker, delete)

    def test_remote_exposes_archive_entries_for_miner_api(self):
        self.assertIn('archive_entries', self.collector.REMOTE)


class CollectorRemoteScriptTests(unittest.TestCase):
    """Run the real REMOTE code with a small maxline so it stays fast."""

    @classmethod
    def setUpClass(cls):
        cls.collector = _load_collector()

    def _source(self, maxline=32, chunk=8):
        source = self.collector.REMOTE
        self.assertIn('maxline=16*1024*1024', source)
        self.assertIn('chunk_size=1024*1024', source)
        return source.replace(
            'maxline=16*1024*1024', 'maxline=%d' % maxline
        ).replace('chunk_size=1024*1024', 'chunk_size=%d' % chunk)

    def _run(self, path, maxline=32, chunk=8):
        env = dict(os.environ, MINER_LOG_PATH=path)
        result = subprocess.run(
            [sys.executable, '-c', self._source(maxline, chunk), '', '0'],
            env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True
        )
        return json.loads(result.stdout)

    def test_overlong_line_is_skipped_and_scan_continues(self):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, 'miner.log')
            with open(path, 'wb') as f:
                f.write(b'first\n' + b'X' * 100 + b'\n' + b'last\n')
            batch = self._run(path)
            lines = [base64.b64decode(x).decode() for x in batch['lines']]
            self.assertEqual(lines, ['first\n', 'last\n'])
            self.assertEqual(batch['offset'], os.path.getsize(path))
            self.assertTrue(batch['eof'])

    def test_overlong_line_at_eof_reports_eof(self):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, 'miner.log')
            with open(path, 'wb') as f:
                f.write(b'Y' * 100)
            batch = self._run(path)
            self.assertEqual(batch['lines'], [])
            self.assertEqual(batch['offset'], os.path.getsize(path))
            self.assertTrue(batch['eof'])

    def test_archive_directory_errors_do_not_crash(self):
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, 'miner.log')
            with open(path, 'wb') as f:
                f.write(b'first\n')
            env = dict(os.environ, MINER_LOG_PATH=path)
            source = 'import os\n'
            source += "def _boom(*a, **k):\n raise OSError('denied')\n"
            source += 'os.scandir=_boom\n'
            source += self._source()
            result = subprocess.run(
                [sys.executable, '-c', source, '', '0'],
                env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True
            )
            batch = json.loads(result.stdout)
            self.assertEqual(batch['archive_entries'], [])
            self.assertFalse(batch['archive'])
            self.assertEqual(len(batch['lines']), 1)


class CollectorDeleteScriptTests(unittest.TestCase):
    """DELETE_SCRIPT must delete only archives relative to the active log dir."""

    @classmethod
    def setUpClass(cls):
        cls.collector = _load_collector()

    def _source(self, logdir):
        source = self.collector.DELETE_SCRIPT
        self.assertIn("logdir='/usr/src/app/logs'", source)
        return source.replace(
            "logdir='/usr/src/app/logs'", 'logdir=%r' % logdir, 1
        )

    def _run(self, source, items, env_path=None):
        env = dict(os.environ)
        env.pop('MINER_LOG_PATH', None)
        if env_path is not None:
            env['MINER_LOG_PATH'] = env_path
        result = subprocess.run(
            [sys.executable, '-c', source],
            input=json.dumps(items).encode(), env=env,
            stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True
        )
        return json.loads(result.stdout)

    def _entry(self, path):
        info = os.stat(path, follow_symlinks=False)
        return {
            'name': os.path.basename(path),
            'dev': info.st_dev,
            'ino': info.st_ino,
            'mtime': info.st_mtime_ns,
            'size': info.st_size,
        }

    def test_miner_log_path_directory_is_used_as_root(self):
        with tempfile.TemporaryDirectory() as d:
            active = os.path.join(d, 'miner.log')
            open(active, 'wb').close()
            archive = os.path.join(d, 'miner.log.2020-01-01')
            with open(archive, 'wb') as f:
                f.write(b'old')
            outcome = self._run(
                self._source('/nonexistent'), [self._entry(archive)], env_path=active
            )
            self.assertEqual(outcome, {'deleted': 1, 'skipped': 0})
            self.assertFalse(os.path.exists(archive))

    def test_root_falls_back_to_logdir_without_active_log(self):
        with tempfile.TemporaryDirectory() as d:
            archive = os.path.join(d, 'miner.log.2020-01-01')
            with open(archive, 'wb') as f:
                f.write(b'old')
            outcome = self._run(self._source(d), [self._entry(archive)])
            self.assertEqual(outcome, {'deleted': 1, 'skipped': 0})
            self.assertFalse(os.path.exists(archive))

    def test_identity_mismatch_and_active_log_are_skipped(self):
        with tempfile.TemporaryDirectory() as d:
            active = os.path.join(d, 'miner.log')
            open(active, 'wb').close()
            archive = os.path.join(d, 'miner.log.2020-01-01')
            with open(archive, 'wb') as f:
                f.write(b'old')
            stale = dict(self._entry(archive), ino=1, dev=0, mtime=0, size=0)
            outcome = self._run(self._source(d), [stale, self._entry(active)])
            self.assertEqual(outcome, {'deleted': 0, 'skipped': 2})
            self.assertTrue(os.path.exists(archive))
            self.assertTrue(os.path.exists(active))


class CollectorScanTests(unittest.TestCase):
    """scan() resilience: backlog evaluation, DB errors, caught_up state."""

    @classmethod
    def setUpClass(cls):
        cls.collector = _load_collector()

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.st = _storage(self.tmp.name)
        with self.st.db() as c:
            c.execute(
                "INSERT INTO channels(id,login,balance,alerts) VALUES('1','alpha',500,1)"
            )
            c.execute(
                "INSERT INTO watches(channel_id,reward_id,watch_token) "
                "VALUES('1','r','tok')"
            )

    def _batch(self, eof, offset=10):
        return json.dumps({
            'reset': False,
            'session': 'boot:1',
            'id': '1:1',
            'offset': offset,
            'eof': eof,
            'lines': [],
            'archive': False,
            'archive_entries': [],
        }).encode()

    def _scan(self, eof, offset=10):
        run = mock.Mock(return_value=self._batch(eof, offset))
        with mock.patch.object(self.collector, '_docker_run', run):
            return self.collector.scan(self.st)

    def _settings(self, *keys):
        with self.st.db() as c:
            return {k: self.st.get(c, k) for k in keys}

    def test_eof_clears_backlog_and_evaluates(self):
        with self.st.db() as c:
            self.st.put(c, 'backlog_since', '1.0')
        with mock.patch.object(Storage, 'evaluate') as evaluate, \
                mock.patch.object(Storage, 'process_reward_events') as events:
            self.assertTrue(self._scan(True))
        events.assert_called_once()
        evaluate.assert_called_once()
        values = self._settings('source_status', 'caught_up', 'backlog_since')
        self.assertEqual(values['source_status'], 'ok')
        self.assertEqual(values['caught_up'], '1')
        self.assertEqual(values['backlog_since'], '')

    def test_backlog_tracks_start_and_processes_events(self):
        with mock.patch.object(Storage, 'evaluate') as evaluate, \
                mock.patch.object(Storage, 'process_reward_events') as events:
            self.assertFalse(self._scan(False))
        events.assert_called_once()
        evaluate.assert_not_called()
        values = self._settings('caught_up', 'backlog_since')
        self.assertEqual(values['caught_up'], '0')
        self.assertTrue(values['backlog_since'])
        float(values['backlog_since'])

    def test_long_backlog_evaluates_without_eof(self):
        with self.st.db() as c:
            self.st.put(c, 'backlog_since', str(time.time() - 31))
        with mock.patch.object(Storage, 'evaluate') as evaluate, \
                mock.patch.object(Storage, 'process_reward_events'):
            self.assertFalse(self._scan(False))
        evaluate.assert_called_once()

    def test_malformed_backlog_since_does_not_crash(self):
        with self.st.db() as c:
            self.st.put(c, 'backlog_since', 'not-a-number')
        with mock.patch.object(Storage, 'evaluate') as evaluate, \
                mock.patch.object(Storage, 'process_reward_events'):
            self.assertFalse(self._scan(False))
        evaluate.assert_not_called()
        self.assertTrue(self._settings('backlog_since')['backlog_since'])

    def test_sqlite_error_marks_source_read_error(self):
        with mock.patch.object(self.collector, 'parse',
                               return_value=('balance', '1', 100, None)), \
                mock.patch.object(self.collector, 'apply',
                                  side_effect=sqlite3.OperationalError('db down')):
            run = mock.Mock(return_value=json.dumps({
                'reset': False, 'session': 'boot:1', 'id': '1:1', 'offset': 5,
                'eof': True,
                'lines': [base64.b64encode(b'x\n').decode()],
                'archive': False, 'archive_entries': [],
            }).encode())
            with mock.patch.object(self.collector, '_docker_run', run):
                self.assertTrue(self.collector.scan(self.st))
        values = self._settings('source_status', 'online_source_ok', 'heartbeat')
        self.assertEqual(values['source_status'], self.collector.cfg.SOURCE_READ_ERROR)
        self.assertEqual(values['online_source_ok'], '0')
        self.assertTrue(values['heartbeat'])

    def test_db_failure_inside_error_handler_propagates(self):
        with mock.patch.object(self.collector, 'parse',
                               return_value=('balance', '1', 100, None)), \
                mock.patch.object(self.collector, 'apply',
                                  side_effect=sqlite3.OperationalError('db down')), \
                mock.patch.object(Storage, 'put',
                                  side_effect=sqlite3.OperationalError('db gone')):
            run = mock.Mock(return_value=json.dumps({
                'reset': False, 'session': 'boot:1', 'id': '1:1', 'offset': 5,
                'eof': True,
                'lines': [base64.b64encode(b'x\n').decode()],
                'archive': False, 'archive_entries': [],
            }).encode())
            with mock.patch.object(self.collector, '_docker_run', run):
                with self.assertRaises(sqlite3.OperationalError):
                    self.collector.scan(self.st)


class CollectorAutoDeleteTests(unittest.TestCase):
    """maybe_queue_auto_delete runs its checks and write in one transaction."""

    @classmethod
    def setUpClass(cls):
        cls.collector = _load_collector()

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.st = _storage(self.tmp.name)

    def _seed(self, entries):
        with self.st.db() as c:
            self.st.put(c, 'source_status', 'ok')
            self.st.put(c, 'archive_entries', json.dumps(entries))

    def test_queues_old_archives_with_token(self):
        old = {'name': 'miner.log.2000-01-01', 'dev': 1, 'ino': 2, 'mtime': 3, 'size': 4}
        new = {'name': 'miner.log.2999-01-01', 'dev': 1, 'ino': 2, 'mtime': 3, 'size': 4}
        self._seed([old, new])
        self.collector.maybe_queue_auto_delete(self.st)
        with self.st.db() as c:
            values = {k: self.st.get(c, k) for k in (
                'delete_requested', 'archive_delete_payload',
                'delete_request_token', 'delete_result', 'auto_delete_next_at'
            )}
        self.assertEqual(values['delete_requested'], '1')
        self.assertEqual(json.loads(values['archive_delete_payload']), [old])
        self.assertRegex(values['delete_request_token'], r'^[0-9a-f]{32}$')
        self.assertTrue(values['delete_result'].startswith(
            self.collector.cfg.AUTO_CLEAN_PREFIX))
        self.assertGreater(float(values['auto_delete_next_at']), time.time())

    def test_existing_request_blocks_auto_delete(self):
        old = {'name': 'miner.log.2000-01-01', 'dev': 1, 'ino': 2, 'mtime': 3, 'size': 4}
        self._seed([old])
        with self.st.db() as c:
            self.st.put(c, 'delete_requested', '1')
            self.st.put(c, 'archive_delete_payload', '["api"]')
            self.st.put(c, 'delete_result', 'api request')
        self.collector.maybe_queue_auto_delete(self.st)
        with self.st.db() as c:
            values = {k: self.st.get(c, k) for k in (
                'archive_delete_payload', 'delete_result'
            )}
        self.assertEqual(values['archive_delete_payload'], '["api"]')
        self.assertEqual(values['delete_result'], 'api request')

    def test_recent_confirmation_blocks_auto_delete(self):
        old = {'name': 'miner.log.2000-01-01', 'dev': 1, 'ino': 2, 'mtime': 3, 'size': 4}
        self._seed([old])
        with self.st.db() as c:
            self.st.put(c, 'api_archive_confirm', json.dumps(
                {'token': 't', 'expires': time.time() + 300}
            ))
        self.collector.maybe_queue_auto_delete(self.st)
        self.assertEqual(
            self._settings('delete_requested')['delete_requested'], ''
        )

    def test_unreadable_archive_entries_do_not_queue(self):
        self._seed([])
        with self.st.db() as c:
            self.st.put(c, 'archive_entries', 'not-json')
        self.collector.maybe_queue_auto_delete(self.st)
        self.assertEqual(
            self._settings('delete_requested')['delete_requested'], ''
        )

    def _settings(self, *keys):
        with self.st.db() as c:
            return {k: self.st.get(c, k) for k in keys}


class CollectorDeleteArchiveTests(unittest.TestCase):
    """delete_archive must not clobber a newer request queued during exec."""

    @classmethod
    def setUpClass(cls):
        cls.collector = _load_collector()

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.st = _storage(self.tmp.name)

    def _request(self, payload, token, result='api request'):
        with self.st.db() as c:
            self.st.put(c, 'archive_delete_payload', payload)
            self.st.put(c, 'delete_request_token', token)
            self.st.put(c, 'delete_requested', '1')
            self.st.put(c, 'delete_result', result)

    def _state(self):
        with self.st.db() as c:
            return {k: self.st.get(c, k) for k in (
                'delete_requested', 'archive_delete_payload',
                'delete_request_token', 'delete_result'
            )}

    def test_success_clears_matching_request(self):
        payload = json.dumps([{'name': 'miner.log.2000-01-01', 'dev': 1,
                               'ino': 2, 'mtime': 3, 'size': 4}])
        self._request(payload, 'tok')
        run = mock.Mock(return_value=json.dumps({'deleted': 1, 'skipped': 0}).encode())
        with mock.patch.object(self.collector, '_docker_run', run):
            self.collector.delete_archive(self.st)
        state = self._state()
        self.assertEqual(state['delete_requested'], '0')
        self.assertEqual(state['archive_delete_payload'], '[]')
        self.assertEqual(state['delete_request_token'], '')
        self.assertEqual(state['delete_result'],
                         self.collector.cfg.archives_deleted(1, 0, False))
        run.assert_called_once()
        self.assertEqual(run.call_args.kwargs['input_bytes'], payload.encode())

    def test_failure_reports_auto_prefix(self):
        payload = json.dumps([{'name': 'miner.log.2000-01-01', 'dev': 1,
                               'ino': 2, 'mtime': 3, 'size': 4}])
        self._request(payload, 'tok', result='Автоочистка: queued')
        run = mock.Mock(side_effect=self.collector.subprocess.CalledProcessError(1, ['docker']))
        with mock.patch.object(self.collector, '_docker_run', run):
            self.collector.delete_archive(self.st)
        self.assertEqual(
            self._state()['delete_result'],
            self.collector.cfg.archives_delete_failed(True)
        )

    def test_newer_request_during_exec_is_preserved(self):
        payload = json.dumps([{'name': 'miner.log.2000-01-01', 'dev': 1,
                               'ino': 2, 'mtime': 3, 'size': 4}])
        newer = json.dumps([{'name': 'miner.log.2001-01-01', 'dev': 5,
                             'ino': 6, 'mtime': 7, 'size': 8}])
        self._request(payload, 'old-token')

        def replace_request(*args, **kwargs):
            # Another writer queues a new request while docker exec runs.
            with self.st.db() as c:
                self.st.put(c, 'archive_delete_payload', newer)
                self.st.put(c, 'delete_request_token', 'new-token')
                self.st.put(c, 'delete_result', 'new request')
            return json.dumps({'deleted': 1, 'skipped': 0}).encode()

        with mock.patch.object(self.collector, '_docker_run', side_effect=replace_request):
            self.collector.delete_archive(self.st)
        state = self._state()
        self.assertEqual(state['delete_requested'], '1')
        self.assertEqual(state['archive_delete_payload'], newer)
        self.assertEqual(state['delete_request_token'], 'new-token')
        self.assertEqual(state['delete_result'], 'new request')

    def test_empty_payload_does_not_call_docker(self):
        self._request('[]', 'tok')
        run = mock.Mock()
        with mock.patch.object(self.collector, '_docker_run', run):
            self.collector.delete_archive(self.st)
        run.assert_not_called()
        state = self._state()
        self.assertEqual(state['delete_requested'], '0')
        self.assertEqual(state['delete_result'],
                         self.collector.cfg.archives_delete_failed(False))


if __name__ == '__main__':
    unittest.main()
