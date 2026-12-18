"""Regression tests for miner fixes.

Covers H2 list-mutation idempotency, H3 pure reads + background reconciliation,
C2 notification reads scoped to the active profile, B4 read-only GET routes and
the HTTP perimeter hardening (security headers, bounded concurrency).

Stdlib only; sets a dummy MINER_API_KEY before importing miner.
"""
import contextlib
import http.client
import io
import json
import os
import sqlite3
import tempfile
import threading
import time
import unittest
from unittest import mock

# Must happen before importing miner (KEY is validated at import).
os.environ.setdefault('MINER_API_KEY', 'x' * 32)

from app.services import miner
from app.interfaces.http import server as http_server


CONFIG_ALPHA = (
    b"import twitch_miner\nfrom twitch_miner import Streamer\n"
    b"twitch_miner.mine([Streamer('alpha')])\n"
)
CONFIG_EMPTY = (
    b"import twitch_miner\nfrom twitch_miner import Streamer\n"
    b"twitch_miner.mine([])\n"
)


def seed_db(path, logins=('alpha',)):
    from app.infrastructure.storage import Storage
    st = Storage(path)
    with st.db() as c:
        for i, login in enumerate(logins):
            c.execute(
                "INSERT INTO channels(id,login,balance,alerts) VALUES(?,?,500,1)",
                (str(i + 1), login),
            )
    return st


class FakeRequest:
    """Minimal stand-in for a socket in BaseServer.process_request."""

    def __init__(self):
        self.data = b''
        self.closed = False
        self.shut = False

    def sendall(self, data):
        self.data += data

    def shutdown(self, how):
        self.shut = True

    def close(self):
        self.closed = True


class FakeHandler:
    def __init__(self, headers=None, command='GET', path='/v1/lists'):
        self.headers = headers or {}
        self.command = command
        self.path = path
        self.responded = []

    def respond(self, status, obj):
        self.responded.append((status, obj))


class NotificationsProfileTests(unittest.TestCase):
    """C2: GET channel notification settings requires the active profile id."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = os.path.join(self.tmp.name, 'bot.sqlite3')
        seed_db(self.db)
        self.patch = mock.patch.object(miner, 'DB', self.db)
        self.patch.start()
        self.addCleanup(self.patch.stop)

    def _request(self, headers, path='/v1/channels/alpha/notifications'):
        return http_server.Handler.handle_request(FakeHandler(headers=headers, path=path))

    def test_missing_profile_header_is_rejected(self):
        from app.services import profiles
        with mock.patch.object(profiles, 'active_id', return_value=1):
            with self.assertRaises(miner.Problem) as ctx:
                self._request({})
        self.assertEqual(ctx.exception.status, 409)

    def test_stale_profile_header_is_rejected(self):
        from app.services import profiles
        with mock.patch.object(profiles, 'active_id', return_value=2):
            with self.assertRaises(miner.Problem) as ctx:
                self._request({'X-Profile-Id': '1'})
        self.assertEqual(ctx.exception.status, 409)

    def test_matching_profile_header_reads_options(self):
        from app.services import profiles
        with mock.patch.object(profiles, 'active_id', return_value=1):
            status, data = self._request({'X-Profile-Id': '1'})
        self.assertEqual(status, 200)
        self.assertEqual(data['login'], 'alpha')

    def test_bootstrap_without_active_profile_allows_read(self):
        from app.services import profiles
        with mock.patch.object(profiles, 'active_id', return_value=None):
            status, data = self._request({})
        self.assertEqual(status, 200)
        self.assertEqual(data['login'], 'alpha')


class ReadOnlyGetTests(unittest.TestCase):
    """B4: GET settings/channel options never open a write transaction."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = os.path.join(self.tmp.name, 'bot.sqlite3')
        seed_db(self.db)
        self.patch = mock.patch.object(miner, 'DB', self.db)
        self.patch.start()
        self.addCleanup(self.patch.stop)

    def test_get_routes_do_not_use_write_db(self):
        boom = mock.Mock(side_effect=AssertionError('GET must not open write_db'))
        with mock.patch.object(miner, 'write_db', boom):
            settings = miner.settings()
            options = miner.channel_options('alpha')
        self.assertIn('interval', settings)
        self.assertEqual(options['login'], 'alpha')
        boom.assert_not_called()

    def test_patch_routes_still_write(self):
        result = miner.settings({'interval': 7})
        self.assertEqual(result['interval'], 7)
        options = miner.channel_options('alpha', {'alerts': False})
        self.assertFalse(options['alerts'])


class ListsPutIdempotencyTests(unittest.TestCase):
    """H2: replaying an operation id must not repeat side effects."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = os.path.join(self.tmp.name, 'bot.sqlite3')
        self.config_path = os.path.join(self.tmp.name, 'run.py')
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_ALPHA)
        seed_db(self.db)
        self.patch = mock.patch.multiple(
            miner, DB=self.db, CONFIG=self.config_path
        )
        self.patch.start()
        self.addCleanup(self.patch.stop)

    def _read_config(self):
        with open(self.config_path, 'rb') as f:
            return f.read()

    def test_blacklist_removes_channel_and_records_operation(self):
        result = miner.lists_put('alpha', {'list': 'black', 'operation_id': 'op-1'})
        self.assertTrue(result['applied'])
        self.assertNotIn(b"Streamer('alpha')", self._read_config())
        self.assertEqual(miner.lists_get()['black'], ['alpha'])

    def test_replay_after_manual_readd_does_not_delete_again(self):
        miner.lists_put('alpha', {'list': 'black', 'operation_id': 'op-1'})
        # Operator re-adds the channel to the miner by hand.
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_ALPHA)
        result = miner.lists_put('alpha', {'list': 'black', 'operation_id': 'op-1'})
        self.assertFalse(result['applied'])
        self.assertIn(b"Streamer('alpha')", self._read_config())
        self.assertEqual(miner.lists_get()['black'], ['alpha'])

    def test_reused_operation_for_other_target_is_rejected(self):
        miner.lists_put('alpha', {'list': 'black', 'operation_id': 'op-1'})
        with self.assertRaises(miner.Problem) as ctx:
            miner.lists_put('beta', {'list': 'white', 'operation_id': 'op-1'})
        self.assertEqual(ctx.exception.status, 409)

    def test_operation_record_is_unique(self):
        miner.lists_put('alpha', {'list': 'black', 'operation_id': 'op-1'})
        with contextlib.closing(sqlite3.connect(self.db)) as c:
            rows = c.execute(
                "SELECT id,login,list FROM watchlist_operations WHERE id='op-1'"
            ).fetchall()
        self.assertEqual(rows, [('op-1', 'alpha', 'black')])


class ListsImportTests(unittest.TestCase):
    """C1: import merges chunks, keeps absent names and respects the miner invariant."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = os.path.join(self.tmp.name, 'bot.sqlite3')
        self.config_path = os.path.join(self.tmp.name, 'run.py')
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_ALPHA)
        seed_db(self.db)
        self.patch = mock.patch.multiple(
            miner, DB=self.db, CONFIG=self.config_path
        )
        self.patch.start()
        self.addCleanup(self.patch.stop)

    def _read_config(self):
        with open(self.config_path, 'rb') as f:
            return f.read()

    def test_black_import_removes_from_miner_and_survives_reconcile(self):
        result = miner.lists_import({'white': [], 'black': ['alpha']})
        self.assertEqual(result['black'], ['alpha'])
        self.assertNotIn(b"Streamer('alpha')", self._read_config())
        miner.sync_miner()
        self.assertEqual(miner.lists_get()['black'], ['alpha'])

    def test_chunked_import_merges_without_dropping_absent_names(self):
        miner.lists_import({'white': ['alpha'], 'black': []})
        miner.lists_import({'white': ['beta'], 'black': []})
        self.assertEqual(set(miner.lists_get()['white']), {'alpha', 'beta'})

    def test_white_to_black_purges_channel_data(self):
        miner.lists_import({'white': ['alpha'], 'black': []})
        miner.lists_import({'white': [], 'black': ['alpha']})
        with contextlib.closing(sqlite3.connect(self.db)) as c:
            self.assertEqual(
                c.execute("SELECT count(*) FROM channels WHERE login='alpha'").fetchone()[0],
                0,
            )


class MinerReconcileTests(unittest.TestCase):
    """H3: reads are pure, reconciliation is explicit."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = os.path.join(self.tmp.name, 'bot.sqlite3')
        self.config_path = os.path.join(self.tmp.name, 'run.py')
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_ALPHA)
        seed_db(self.db)
        self.patch = mock.patch.multiple(
            miner, DB=self.db, CONFIG=self.config_path
        )
        self.patch.start()
        self.addCleanup(self.patch.stop)

    def _table_exists(self, name):
        with contextlib.closing(sqlite3.connect(self.db)) as c:
            return c.execute(
                "SELECT count(*) FROM sqlite_master WHERE type='table' AND name=?",
                (name,),
            ).fetchone()[0] == 1

    def test_config_list_is_pure(self):
        self.assertFalse(self._table_exists('watchlist_names'))
        self.assertEqual([x['login'] for x in miner.config()], ['alpha'])
        self.assertFalse(self._table_exists('watchlist_names'))
        self.assertFalse(self._table_exists('miner_config_state'))

    def test_sync_miner_applies_miner_list_invariant(self):
        miner.sync_miner()
        self.assertEqual(miner.lists_get()['white'], ['alpha'])
        # A direct edit is invisible to config('list') until reconciliation runs.
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_EMPTY)
        self.assertEqual(miner.config(), [])
        self.assertEqual(miner.lists_get()['white'], ['alpha'])
        miner.sync_miner()
        lists = miner.lists_get()
        self.assertEqual(lists['black'], ['alpha'])
        with contextlib.closing(sqlite3.connect(self.db)) as c:
            self.assertEqual(
                c.execute("SELECT count(*) FROM channels WHERE login='alpha'").fetchone()[0],
                0,
            )

    def test_reconcile_once_runs_under_profile_lock(self):
        from app.services import profiles
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_EMPTY)
        miner.sync_miner()  # record alpha as previously in the miner
        with open(self.config_path, 'wb') as f:
            f.write(CONFIG_ALPHA)
        lock = mock.Mock(return_value=contextlib.nullcontext())
        recover = mock.Mock()
        with mock.patch.object(profiles, 'lock', lock), \
                mock.patch.object(profiles, 'recover', recover), \
                mock.patch.object(miner, 'sync_miner') as sync:
            miner.reconcile_once()
        lock.assert_called_once()
        recover.assert_called_once()
        sync.assert_called_once()

    def test_sync_interval_env(self):
        with mock.patch.dict(os.environ, {'MINER_SYNC_INTERVAL': '60'}):
            self.assertEqual(miner.sync_interval(), 60)
        for bad in ('0', '-5', 'abc', ''):
            with mock.patch.dict(os.environ, {'MINER_SYNC_INTERVAL': bad}):
                self.assertEqual(miner.sync_interval(), 30)


class DockerAccessTests(unittest.TestCase):
    """Docker is called directly; access is limited by socket permissions on the host."""

    def test_miner_api_merges_stderr_for_logs(self):
        result = mock.Mock(stdout=b'ok')
        with mock.patch.object(miner.subprocess, 'run', return_value=result) as run:
            self.assertEqual(
                miner.docker('logs', '--tail', '1', 'miner', logs=True), 'ok'
            )
        run.assert_called_once_with(
            ['docker', 'logs', '--tail', '1', 'miner'],
            stdout=miner.subprocess.PIPE,
            stderr=miner.subprocess.STDOUT,
            timeout=30,
            check=True,
        )

    def test_miner_api_keeps_stderr_separate_by_default(self):
        result = mock.Mock(stdout=b'ok')
        with mock.patch.object(miner.subprocess, 'run', return_value=result) as run:
            miner.docker('restart', '--time', '20', 'miner')
        self.assertEqual(run.call_args.kwargs['stderr'], miner.subprocess.PIPE)

    def test_miner_api_maps_docker_failures_to_503(self):
        cases = [
            miner.subprocess.CalledProcessError(1, ['docker']),
            miner.subprocess.TimeoutExpired('docker', 30),
            OSError('missing docker'),
        ]
        for value in cases:
            with self.subTest(value=type(value).__name__):
                with mock.patch.object(miner.subprocess, 'run', side_effect=value):
                    with self.assertRaises(miner.Problem) as ctx:
                        miner.docker('logs', '--tail', '1', 'miner')
                self.assertEqual(ctx.exception.status, 503)

    def test_miner_api_rejects_oversized_output(self):
        result = mock.Mock(stdout=b'x' * 10)
        with mock.patch.object(miner.subprocess, 'run', return_value=result):
            with self.assertRaises(miner.Problem) as ctx:
                miner.docker('logs', '--tail', '1', 'miner', limit=5)
        self.assertEqual(ctx.exception.status, 503)

    def test_collector_returns_docker_stdout(self):
        from app.services import collector

        result = mock.Mock(stdout=b'ok')
        with mock.patch.object(collector.subprocess, 'run', return_value=result) as run:
            value = collector._docker_run(
                ['exec', 'miner', 'python', '-c', 'print(1)']
            )
        self.assertEqual(value, b'ok')
        run.assert_called_once_with(
            ['docker', 'exec', 'miner', 'python', '-c', 'print(1)'],
            input=None,
            stdout=collector.subprocess.PIPE,
            stderr=collector.subprocess.PIPE,
            timeout=60,
            check=True,
        )


class SecurityHeaderTests(unittest.TestCase):
    """HTTP perimeter: every response carries the hardening headers."""

    def test_respond_sets_security_headers(self):
        class Fake:
            def __init__(self):
                self.status = None
                self.headers = []
                self.wfile = io.BytesIO()
                self.ended = False

            def send_response(self, status):
                self.status = status

            def send_header(self, name, value):
                self.headers.append((name, value))

            def end_headers(self):
                self.ended = True

        fake = Fake()
        http_server.Handler.respond(fake, 200, {'ok': True})
        headers = dict(fake.headers)
        self.assertEqual(fake.status, 200)
        self.assertTrue(fake.ended)
        self.assertEqual(headers['X-Content-Type-Options'], 'nosniff')
        self.assertEqual(headers['Referrer-Policy'], 'no-referrer')
        self.assertEqual(headers['X-Frame-Options'], 'DENY')
        self.assertEqual(headers['Content-Security-Policy'], "default-src 'none'")
        self.assertEqual(headers['Cache-Control'], 'no-store')
        self.assertTrue(headers['Content-Type'].startswith('application/json'))
        self.assertEqual(json.loads(fake.wfile.getvalue()), {'ok': True})


class BoundedServerTests(unittest.TestCase):
    """HTTP perimeter: request concurrency is capped and slots are released."""

    def _server(self):
        server = http_server.BoundedHTTPServer(('127.0.0.1', 0), http_server.Handler)
        self.addCleanup(server.server_close)
        return server

    def _drain(self, server):
        drained = 0
        while server._slots.acquire(blocking=False):
            drained += 1
        return drained

    def test_overflow_is_rejected_without_thread(self):
        server = self._server()
        drained = self._drain(server)
        self.assertEqual(drained, server.max_concurrent)
        try:
            fake = FakeRequest()
            server.process_request(fake, ('127.0.0.1', 1))
            self.assertTrue(fake.data.startswith(b'HTTP/1.1 503'))
            self.assertTrue(fake.closed)
            body = fake.data.split(b'\r\n\r\n', 1)[1]
            self.assertEqual(json.loads(body), {'error': http_server.SERVER_BUSY_MSG})
        finally:
            for _ in range(drained):
                server._slots.release()

    def test_slot_released_after_request(self):
        server = self._server()
        thread = threading.Thread(target=server.serve_forever, kwargs={'poll_interval': 0.05}, daemon=True)
        thread.start()
        self.addCleanup(server.shutdown)
        conn = http.client.HTTPConnection('127.0.0.1', server.server_address[1], timeout=5)
        try:
            conn.request('GET', '/v1/online', headers={'X-API-Key': http_server.KEY})
            response = conn.getresponse()
            response.read()
            self.assertIn(response.status, (200, 503))
        finally:
            conn.close()
        deadline = time.monotonic() + 5
        while time.monotonic() < deadline:
            drained = self._drain(server)
            if drained == server.max_concurrent:
                for _ in range(drained):
                    server._slots.release()
                break
            for _ in range(drained):
                server._slots.release()
            time.sleep(0.01)
        else:
            self.fail('request slot was not released')


class HeartbeatDiagnosticsTests(unittest.TestCase):
    """L4: diagnostics and online_status share Storage.heartbeat/stale_after."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = os.path.join(self.tmp.name, 'bot.sqlite3')
        self.st = seed_db(self.db)
        self.patch = mock.patch.object(miner, 'DB', self.db)
        self.patch.start()
        self.addCleanup(self.patch.stop)

    def _put(self, **settings):
        with self.st.db() as c:
            for key, value in settings.items():
                self.st.put(c, key, value)

    def test_invalid_heartbeat_reported_invalid(self):
        for bad in ('nan', 'inf', '-5', 'abc', '0'):
            with self.subTest(bad=bad):
                self._put(source_status='ok', heartbeat=bad)
                diag = miner.diagnostics()
                self.assertEqual(diag['source_status'], 'collector_invalid_heartbeat')

    def test_fresh_heartbeat_stays_ok_and_stale_becomes_stale(self):
        now = time.time()
        self._put(source_status='ok', heartbeat=now, interval='2')
        self.assertEqual(miner.diagnostics()['source_status'], 'ok')
        self._put(heartbeat=now - 3600)
        self.assertEqual(miner.diagnostics()['source_status'], 'collector_stale')

    def test_online_status_invalid_heartbeat_is_not_ready(self):
        self._put(online_source_ok='1', source_status='ok', caught_up='1', heartbeat='nan')
        self.assertEqual(
            miner.online_status(), {'channels': [], 'source_ready': False}
        )


if __name__ == '__main__':
    unittest.main()
