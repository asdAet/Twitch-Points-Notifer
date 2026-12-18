"""Stdlib-only tests for core miner helpers.

Sets a 32+ char dummy MINER_API_KEY before importing miner.
Does not import the Telegram runtime.
"""
import base64
import json
import os
import re

# Must happen before importing miner (KEY is validated at import).
os.environ['MINER_API_KEY'] = 'x' * 32

import subprocess
import tempfile
import time
import unittest
from unittest import mock

from app.services import miner
from app.interfaces.http import server as http_server


class LoginValueTests(unittest.TestCase):
    def test_login_value(self):
        # valid name is lowercased
        self.assertEqual(miner.login_value('Foo_Bar'), 'foo_bar')
        # empty, bad char, 26 chars, non-string -> Problem
        for bad in ('', 'a-b', 'x' * 26, None, 123, 'a b', 'a.b'):
            with self.subTest(bad=bad):
                with self.assertRaises(miner.Problem):
                    miner.login_value(bad)


class ParseModifyTests(unittest.TestCase):
    SAMPLE = (
        b"import twitch_miner\n"
        b"from twitch_miner import Streamer, StreamerSettings\n"
        b"\n"
        b"twitch_miner.mine([Streamer('alpha'), "
        b"Streamer('beta', settings=StreamerSettings(make_predictions=False))])\n"
    )

    def test_parse_config_and_modify_roundtrip(self):
        data = self.SAMPLE

        # baseline parses
        _, _, items = miner.parse_config(data)
        self.assertEqual([i['login'] for i in items], ['alpha', 'beta'])

        # add one
        added = miner.modify(data, 'add', payload={'login': 'gamma'})
        _, _, items = miner.parse_config(added)
        self.assertEqual(sorted(i['login'] for i in items), ['alpha', 'beta', 'gamma'])
        self.assertEqual(len(items), 3)

        # delete one
        deleted = miner.modify(data, 'delete', 'alpha')
        _, _, items = miner.parse_config(deleted)
        self.assertEqual([i['login'] for i in items], ['beta'])

        # edit flips setting
        edited = miner.modify(data, 'edit', 'beta', {'make_predictions': True})
        _, _, items = miner.parse_config(edited)
        beta = next(i for i in items if i['login'] == 'beta')
        self.assertTrue(beta['settings']['make_predictions'])

        # original input unchanged
        self.assertEqual(data, self.SAMPLE)

    def test_modify_rejects_unsupported_expression_without_change(self):
        data = (
            b"import twitch_miner\n"
            b"from twitch_miner import Streamer\n"
            b"twitch_miner.mine([Streamer(make_name())])\n"
        )
        original = bytes(data)
        with self.assertRaises(miner.Problem) as ctx:
            miner.modify(data, 'add', payload={'login': 'gamma'})
        self.assertEqual(ctx.exception.status, 409)
        self.assertEqual(data, original)


class WriteInplaceTests(unittest.TestCase):
    def test_write_inplace_normal_and_rollback(self):
        old = b'original bytes\n'
        new = b'replacement bytes, longer\n'

        # normal in-place write
        with tempfile.NamedTemporaryFile() as f:
            f.write(old)
            f.flush()
            miner.write_inplace(f, old, new)
            f.seek(0)
            self.assertEqual(f.read(), new)

        # rollback on OSError (fsync raises on first call)
        with tempfile.NamedTemporaryFile() as f:
            f.write(old)
            f.flush()
            real_fsync = os.fsync
            calls = {'n': 0}

            def flaky_fsync(fd):
                calls['n'] += 1
                if calls['n'] == 1:
                    raise OSError('simulated fsync failure')
                return real_fsync(fd)

            with mock.patch.object(miner.os, 'fsync', flaky_fsync):
                with self.assertRaises(OSError):
                    miner.write_inplace(f, old, new)

            f.seek(0)
            self.assertEqual(f.read(), old)


class RoutePolicyTests(unittest.TestCase):
    def test_needs_profile_lock_matrix(self):
        unlocked = [
            ('GET', ['v1', 'snapshots']),
            ('GET', ['v1', 'online']),
            ('GET', ['v1', 'settings']),
            ('GET', ['v1', 'miner', 'logs']),
            ('POST', ['v1', 'miner', 'restart']),
        ]
        for method, parts in unlocked:
            with self.subTest(method=method, parts=parts):
                self.assertFalse(http_server.needs_profile_lock(method, parts))
        locked = [
            ('GET', ['v1', 'channels', 'alpha']),
            ('PATCH', ['v1', 'settings']),
            ('POST', ['v1', 'archives', 'prepare']),
            ('POST', ['v1', 'profiles']),
            ('DELETE', ['v1', 'profiles', '1']),
        ]
        for method, parts in locked:
            with self.subTest(method=method, parts=parts):
                self.assertTrue(http_server.needs_profile_lock(method, parts))

    def test_profile_matches(self):
        self.assertTrue(http_server.profile_matches(None, None))
        self.assertTrue(http_server.profile_matches(None, '1'))
        self.assertTrue(http_server.profile_matches(1, '1'))
        self.assertFalse(http_server.profile_matches(1, None))
        self.assertFalse(http_server.profile_matches(1, '2'))
        self.assertFalse(http_server.profile_matches(1, '01'))


class ReadBoundedTests(unittest.TestCase):
    def test_read_bounded_cap(self):
        # over the limit -> Problem(503)
        r, w = os.pipe()
        os.write(w, b'x' * 100)
        os.close(w)
        with self.assertRaises(miner.Problem) as ctx:
            miner.read_bounded(r, 50, time.monotonic() + 5)
        self.assertEqual(ctx.exception.status, 503)
        os.close(r)

        # same data, higher limit -> all bytes
        r, w = os.pipe()
        os.write(w, b'x' * 100)
        os.close(w)
        self.assertEqual(miner.read_bounded(r, 1000, time.monotonic() + 5), b'x' * 100)
        os.close(r)

        # already-expired deadline -> subprocess.TimeoutExpired
        r, w = os.pipe()
        os.write(w, b'x' * 100)
        os.close(w)
        with self.assertRaises(subprocess.TimeoutExpired):
            miner.read_bounded(r, 1000, time.monotonic() - 1)
        os.close(r)


class OnlineStatusTests(unittest.TestCase):
    def test_online_status_rejects_corrupt_numbers(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            db = os.path.join(d, 'bot.sqlite3')
            storage = Storage(db)
            with storage.db() as c:
                Storage.put(c, 'online_source_ok', 1)
                Storage.put(c, 'source_status', 'ok')
                Storage.put(c, 'caught_up', 1)
                Storage.put(c, 'heartbeat', 'broken')
            with mock.patch.object(miner, 'DB', db):
                self.assertEqual(miner.online_status(), {'channels': [], 'source_ready': False})


class ProfileUiScopesTests(unittest.TestCase):
    def test_profile_ops_are_scoped(self):
        from app.interfaces.telegram import ui
        for op in ('pa', 'pc', 'pr', 'pdc'):
            self.assertIn(op, ui.SCOPED_OPS)

    def test_deferred_profile_flows_check_stale_profile(self):
        from app.interfaces.telegram import ui
        for key in ('await_profile_create', 'await_profile_rename'):
            self.assertIn(key, ui.DEFERRED_KEYS)
        self.assertTrue(ui.deferred_action_stale(
            {'await_profile_create': True, 'channel_action_profile': 1}, 2
        ))
        self.assertFalse(ui.deferred_action_stale(
            {'await_profile_create': True, 'channel_action_profile': 2}, 2
        ))
        self.assertFalse(ui.deferred_action_stale({}, 2))


class DeploymentManifestTests(unittest.TestCase):
    ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def test_docker_only_topology_manifest(self):
        """Deployment is Docker Compose only; there is no installer/hash manifest."""
        with open(self.ROOT + '/compose.yaml', encoding='utf-8') as f:
            compose = f.read()
        self.assertIn('command: ["python", "-u", "-m", "app.bootstrap.supervisor"]', compose)
        self.assertIn('env_file: .env', compose)
        self.assertIn('127.0.0.1:8765:8765', compose)
        self.assertIn('BOT_DB: /data/bot.sqlite3', compose)
        self.assertIn('MINER_CONTAINER: ${MINER_CONTAINER:-miner}', compose)
        self.assertIn('${MINER_RUN_PY:-/root/twitch_farmer/run.py}:/miner-config/run.py', compose)
        self.assertIn('/var/run/docker.sock:/var/run/docker.sock', compose)
        self.assertNotIn('docker-proxy', compose)
        self.assertNotIn('install.sh', compose)
        with open(self.ROOT + '/Dockerfile', encoding='utf-8') as f:
            dockerfile = f.read()
        self.assertIn('CMD ["python", "-u", "-m", "app.bootstrap.launcher"]', dockerfile)
        self.assertIn('COPY app ./app', dockerfile)
        with open(self.ROOT + '/i.sh', encoding='utf-8') as f:
            script = f.read()
        self.assertIn('git pull', script)
        self.assertIn('docker compose up -d', script)
        self.assertNotIn('install.sh', script)
        self.assertFalse(os.path.exists(self.ROOT + '/install.sh'))
        self.assertFalse(os.path.exists(self.ROOT + '/hashes.json'))

    def test_dependencies_pinned(self):
        """Runtime dependencies and base image must use verified digests."""
        with open(self.ROOT + '/requirements.txt', encoding='utf-8') as f:
            requirements = f.read()
        self.assertIn('python-telegram-bot==22.8', requirements)
        self.assertIn('--hash=sha256:42373918097f1b837cc4e717d588c19ea79651497ec712bb5b0c76e5e63c50e1', requirements)
        with open(self.ROOT + '/Dockerfile', encoding='utf-8') as f:
            dockerfile = f.read()
        self.assertIn('FROM python:3.12-slim@sha256:5b5fe805d367f8f5a359ded6ab2652b7f9a206453ee6ee789c0045ba6ec15016', dockerfile)


class UserscriptApiHostTests(unittest.TestCase):
    ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def test_userscript_rejects_twitch_api_host(self):
        with open(self.ROOT + '/userscript/tampermonkey_script.js', encoding='utf-8') as f:
            source = f.read()
        self.assertIn('function isForbiddenApiHost', source)
        calls = len(re.findall(r'(?<!function )isForbiddenApiHost\(', source))
        self.assertGreaterEqual(calls, 2, 'isForbiddenApiHost must be called at least twice')
        self.assertIn('twitch.tv', source)
        self.assertIn('.twitch.tv', source)
        # trailing-dot FQDN normalization must strip one trailing '.' before the Twitch comparison
        helper = re.search(r'function isForbiddenApiHost\(url\)\{(.*?)\}', source, re.S)
        self.assertIsNotNone(helper, 'isForbiddenApiHost helper body not found')
        body = helper.group(1)
        strip = ".replace(/\\.$/,'')"
        self.assertIn(strip, body,
                      "trailing-dot strip missing: hostname must remove one trailing '.' before Twitch checks")
        self.assertLess(body.index(strip), body.index("'twitch.tv'"),
                        "trailing dot must be stripped before === 'twitch.tv' / endsWith('.twitch.tv')")

    def test_userscript_debug_log_is_safe_and_versioned(self):
        with open(self.ROOT + '/userscript/tampermonkey_script.js', encoding='utf-8') as f:
            source = f.read()
        version_meta = re.search(r'^// @version\s+(\S+)', source, re.M)
        version_const = re.search(r'const TWH_VERSION = "([^"]+)";', source)
        self.assertIsNotNone(version_meta, '@version metadata missing')
        self.assertIsNotNone(version_const, 'TWH_VERSION constant missing')
        self.assertEqual(version_meta.group(1), version_const.group(1))
        logged = re.search(r'recordApiRequest\(\{(.*?)\}\);', source, re.S)
        self.assertIsNotNone(logged, 'recordApiRequest call not found')
        body = logged.group(1)
        for field in ('source:requestSource', 'status:numericStatus', 'durationMs:', 'profile:requestProfile'):
            self.assertIn(field, body)
        for forbidden in ('cfg.key', 'X-API-Key', 'headers:', 'body:'):
            self.assertNotIn(forbidden, body)


class TelegramErrorHandlerTests(unittest.TestCase):
    ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def test_error_handler_logs_traceback_and_reports_reason(self):
        with open(self.ROOT + '/app/interfaces/telegram/main.py', encoding='utf-8') as f:
            source = f.read()
        handler = re.search(r'async def error_handler\(update, context\):(.*?)\n\n', source, re.S)
        self.assertIsNotNone(handler, 'error_handler not found')
        body = handler.group(1)
        self.assertIn('logging.error(cfg.LOG_TELEGRAM_HANDLER_ERROR,exc_info=error)', body,
                      'unhandled Telegram errors must log the traceback')
        self.assertIn('ui.error_report(error)', body,
                      'reply must name the failure reason')
        self.assertIn('ui.message_fits(text)', body,
                      'the reply must respect the Bot API text limit')
        self.assertIn('reply_document', body,
                      'a reason longer than the limit must be delivered in full as a file')
        self.assertNotIn('GENERIC_ERROR_REASON_MAX', body,
                         'the reason must never be truncated')


class ReadmeTopologyTests(unittest.TestCase):
    ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def test_readme_matches_topology(self):
        with open(self.ROOT + '/README.md', encoding='utf-8') as f:
            readme = f.read()
        for needle in ('docker.sock', '127.0.0.1:8765',
                       'X-Profile-Id', '.env.example',
                       'python3 -m unittest discover -s tests -v'):
            with self.subTest(needle=needle):
                self.assertIn(needle, readme)
        for stale in ('exemple.env', '/opt/twitch-log-bot', 'systemd',
                      'python -m unittest tests/'):
            with self.subTest(stale=stale):
                self.assertNotIn(stale, readme)


class AuthOrderTests(unittest.TestCase):
    """M1: invalid API key must fail before profile lock/recover and before any profiles import work."""

    class FakeHandler:
        def __init__(self, headers, command='GET', path='/v1/lists'):
            self.headers = headers
            self.command = command
            self.path = path
            self.responded = []

        def respond(self, status, obj):
            self.responded.append((status, obj))

    def test_invalid_api_key_fails_before_profile_lock_or_recover(self):
        from app.services import profiles

        fake = self.FakeHandler(headers={'X-API-Key': 'definitely-wrong'}, command='GET', path='/v1/lists')
        lock_mock = mock.Mock(side_effect=AssertionError('profiles.lock must not run before auth'))
        recover_mock = mock.Mock(side_effect=AssertionError('profiles.recover must not run before auth'))
        with mock.patch.object(profiles, 'lock', lock_mock), mock.patch.object(profiles, 'recover', recover_mock):
            http_server.Handler.dispatch(fake)
        self.assertEqual(fake.responded, [(401, {'error': 'Неверный API-ключ'})])
        lock_mock.assert_not_called()
        recover_mock.assert_not_called()

    def test_missing_api_key_fails_before_profile_lock_or_recover(self):
        from app.services import profiles

        fake = self.FakeHandler(headers={}, command='POST', path='/v1/profiles')
        lock_mock = mock.Mock(side_effect=AssertionError('profiles.lock must not run before auth'))
        recover_mock = mock.Mock(side_effect=AssertionError('profiles.recover must not run before auth'))
        with mock.patch.object(profiles, 'lock', lock_mock), mock.patch.object(profiles, 'recover', recover_mock):
            http_server.Handler.dispatch(fake)
        self.assertEqual(fake.responded, [(401, {'error': 'Неверный API-ключ'})])
        lock_mock.assert_not_called()
        recover_mock.assert_not_called()


class SafeIntTests(unittest.TestCase):
    """M2: safe_int returns default for non-numeric/overflow values; normal case preserved."""

    def test_safe_int_normal_case(self):
        self.assertEqual(miner.safe_int('2', 7), 2)
        self.assertEqual(miner.safe_int(' 3 ', 7), 3)
        self.assertEqual(miner.safe_int('+6', 7), 6)
        self.assertEqual(miner.safe_int('-5', 7), -5)
        self.assertEqual(miner.safe_int('0', 7), 0)
        self.assertEqual(miner.safe_int(4, 7), 4)
        self.assertEqual(miner.safe_int('007', 99), 7)

    def test_safe_int_corrupt_inputs_return_default(self):
        corrupt = [
            '', ' ', 'abc', '1.5', 'nan', 'NaN', 'inf', 'Infinity', '-inf', '1e9999',
            '12x', 'x' * 100, '9' * 10000, None, [], {}, (), float('nan'),
            float('inf'), float('-inf'), object(),
        ]
        for bad in corrupt:
            with self.subTest(bad=repr(bad)[:40]):
                self.assertEqual(miner.safe_int(bad, 42), 42)

    def test_corrupt_stored_numbers_do_not_500_settings_diagnostics_refresh(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            db = os.path.join(d, 'bot.sqlite3')
            storage = Storage(db)
            with storage.db() as c:
                Storage.put(c, 'interval', 'broken')
                Storage.put(c, 'parse_errors', 'not-a-number')
                Storage.put(c, 'scan_seq', '???')
            with mock.patch.object(miner, 'DB', db):
                settings = miner.settings()
                self.assertEqual(settings['interval'], 2)
                diag = miner.diagnostics()
                self.assertEqual(diag['parse_errors'], 0)
                self.assertEqual(diag['scan_seq'], 0)
                self.assertEqual(diag['source_status'], 'waiting')
                refresh = miner.refresh()
                self.assertEqual(refresh, {'ok': True, 'status': 'requested', 'scan_seq': 0})


class ParserEventTests(unittest.TestCase):
    """M6 / spec Decision 14: parser.parse snapshot and balance events."""

    STAMP = '30/11/26 12:34:56'
    EXPECT_STAMP = '2026-11-30 12:34:56'

    def test_parse_snapshot_event(self):
        from app.domain import parser
        req = "{'operationName': 'ChannelPointsContext', 'variables': {'channelLogin': 'SomeUser'}}"
        resp = json.dumps({
            'data': {'community': {'channel': {
                'id': '12345',
                'self': {'communityPoints': {'balance': 250}},
                'communityPointsSettings': {
                    'customRewards': [
                        {'id': 'r1', 'title': 'Hydrate', 'cost': 100, 'isEnabled': True, 'pricingType': 'POINTS'},
                    ],
                    'automaticRewards': [
                        {'id': 'a1', 'type': 'SEND_HIGHLIGHTED_MESSAGE', 'cost': 500,
                         'isEnabled': False, 'pricingType': 'POINTS', 'defaultCost': 500},
                        {'id': 'a2', 'type': 'SKIP', 'cost': 1, 'isEnabled': True, 'pricingType': 'OTHER'},
                    ],
                },
            }}},
        })
        line = f"{self.STAMP} DEBUG ChannelPointsContext Data: {req}, Status code: 200, Content: {resp}"
        event = parser.parse(line)
        self.assertEqual(
            event,
            ('snapshot', '12345', 'someuser', 250,
             [('r1', 'Hydrate', 100, 1), ('a1', 'SEND_HIGHLIGHTED_MESSAGE', 500, 0)],
             self.EXPECT_STAMP),
        )

    def test_parse_snapshot_event_rejects_corrupt_inputs(self):
        from app.domain import parser
        # corrupt balance / missing lists / duplicate reward ids / bad login -> None
        base = {'data': {'community': {'channel': {
            'id': '1', 'self': {'communityPoints': {'balance': 5}},
            'communityPointsSettings': {'customRewards': [], 'automaticRewards': []}}}}}
        req = "{'operationName': 'ChannelPointsContext', 'variables': {'channelLogin': 'ok'}}"
        good = json.dumps(base)
        prefix = f"{self.STAMP} ChannelPointsContext Data: {req}, Status code: 200, Content: "
        self.assertIsNotNone(parser.parse(prefix + good))
        self.assertIsNone(parser.parse(prefix + '{not json'))
        bad_balance = json.loads(good); bad_balance['data']['community']['channel']['self']['communityPoints']['balance'] = 'x'
        self.assertIsNone(parser.parse(prefix + json.dumps(bad_balance)))
        missing = json.loads(good); missing['data']['community']['channel']['communityPointsSettings']['customRewards'] = 'x'
        self.assertIsNone(parser.parse(prefix + json.dumps(missing)))
        badlogin = "{'operationName': 'ChannelPointsContext', 'variables': {'channelLogin': 'bad name'}}"
        self.assertIsNone(parser.parse(f"{self.STAMP} ChannelPointsContext Data: {badlogin}, Status code: 200, Content: {good}"))

    def test_parse_balance_event(self):
        from app.domain import parser
        inner = {'type': 'points-earned', 'data': {'balance': {'channel_id': '12345', 'balance': 300}}}
        outer = {'type': 'MESSAGE', 'data': {'topic': 'community-points-user-v1.12345', 'message': json.dumps(inner)}}
        line = f"{self.STAMP} Received: {json.dumps(outer)}"
        self.assertEqual(parser.parse(line), ('balance', '12345', 300, self.EXPECT_STAMP))

        inner_spent = {'type': 'points-spent', 'data': {'balance': {'channel_id': '9', 'balance': 0}, 'channel_id': '9'}}
        outer_spent = {'type': 'MESSAGE', 'data': {'topic': 'community-points-user-v1.9', 'message': json.dumps(inner_spent)}}
        self.assertEqual(parser.parse(f"{self.STAMP} Received: {json.dumps(outer_spent)}"),
                         ('balance', '9', 0, self.EXPECT_STAMP))

        # unknown inner type / corrupt balance -> None
        bad = {'type': 'other', 'data': {'balance': {'channel_id': '1', 'balance': 1}}}
        outer_bad = {'type': 'MESSAGE', 'data': {'topic': 'community-points-user-v1.1', 'message': json.dumps(bad)}}
        self.assertIsNone(parser.parse(f"{self.STAMP} Received: {json.dumps(outer_bad)}"))


class StorageHelpersTests(unittest.TestCase):
    """M6 / spec Decision 14: Storage evaluate / shortage / mode helpers on a temporary DB."""

    def _make_db(self, d, balance=500, cost=100, fired=0):
        from app.infrastructure.storage import Storage
        st = Storage(os.path.join(d, 'bot.sqlite3'))
        with st.db() as c:
            c.execute("INSERT INTO channels(id,login,balance,alerts) VALUES('1','alpha',?,1)", (balance,))
            c.execute("INSERT INTO rewards(channel_id,id,title,cost,enabled,present) VALUES('1','r','Reward',?,1,1)", (cost,))
            c.execute("INSERT INTO watches(channel_id,reward_id,fired) VALUES('1','r',?)", (fired,))
        return st

    def test_evaluate_enqueues_then_clears_outbox(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._make_db(d, balance=500, cost=100)
            with st.db() as c:
                Storage.evaluate(c, '1')
                rows = [tuple(r) for r in c.execute("SELECT channel_id,reward_id FROM outbox").fetchall()]
                self.assertEqual(rows, [('1', 'r')])
                self.assertEqual(c.execute("SELECT fired FROM watches WHERE channel_id='1' AND reward_id='r'").fetchone()[0], 1)
                # not ready anymore -> outbox removed, fired reset
                c.execute("UPDATE channels SET balance=10 WHERE id='1'")
                Storage.evaluate(c, '1')
                self.assertEqual(c.execute("SELECT count(*) FROM outbox").fetchone()[0], 0)
                self.assertEqual(c.execute("SELECT fired FROM watches WHERE channel_id='1' AND reward_id='r'").fetchone()[0], 0)

    def test_shortage(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._make_db(d, balance=500, cost=100)
            with st.db() as c:
                self.assertEqual(Storage.shortage(c, '1', 500), 0)
                self.assertEqual(Storage.shortage(c, '1', 50), 50)
                self.assertIsNone(Storage.shortage(c, '1', None))
                self.assertIsNone(Storage.shortage(c, '1', 500, alerts=False))
                self.assertIsNone(Storage.shortage(c, 'no-watches', 500))

    def test_mode_helpers_defaults_and_setters(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._make_db(d)
            with st.db() as c:
                # defaults
                self.assertEqual(Storage.retention(c, '1'), ('inherit', False))
                self.assertEqual(Storage.aggregate(c, '1'), ('inherit', False))
                self.assertEqual(Storage.online_only(c, '1'), ('inherit', False))
                # per-channel mode
                Storage.set_channel_mode(c, '1', 'retention', 'yes')
                self.assertEqual(Storage.retention(c, '1'), ('yes', True))
                Storage.set_channel_mode(c, '1', 'aggregate_shortage', 'no')
                self.assertEqual(Storage.aggregate(c, '1'), ('no', False))
                Storage.set_channel_mode(c, '1', 'online_only', 'yes')
                self.assertEqual(Storage.online_only(c, '1'), ('yes', True))
                # back to inherit
                Storage.set_channel_mode(c, '1', 'online_only', 'inherit')
                self.assertEqual(Storage.online_only(c, '1'), ('inherit', False))
                # invalid key/mode rejected
                with self.assertRaises(ValueError):
                    Storage.set_channel_mode(c, '1', 'nope', 'yes')
                with self.assertRaises(ValueError):
                    Storage.set_channel_mode(c, '1', 'retention', 'maybe')
                # global mode
                Storage.set_global_mode(c, 'retention_global', 'yes')
                self.assertEqual(Storage.retention(c, '1')[1], True)  # channel override still wins
                Storage.set_channel_mode(c, '1', 'retention', 'inherit')
                self.assertEqual(Storage.retention(c, '1'), ('inherit', True))
                Storage.set_global_mode(c, 'aggregate_shortage_global', 'yes')
                self.assertEqual(Storage.aggregate(c, '1'), ('no', False))  # channel 'no' override wins
                Storage.set_channel_mode(c, '1', 'aggregate_shortage', 'inherit')
                self.assertEqual(Storage.aggregate(c, '1'), ('inherit', True))
                with self.assertRaises(ValueError):
                    Storage.set_global_mode(c, 'retention_global', 'maybe')

    def test_corrupt_mode_values_fall_back_to_inherit(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._make_db(d)
            with st.db() as c:
                Storage.put(c, 'retention:1', 'garbage')
                Storage.put(c, 'retention_global', 'garbage')
                self.assertEqual(Storage.retention(c, '1'), ('inherit', False))


class ReplaceMinerListTests(unittest.TestCase):
    """M6 / spec Decision 14: profile_model.replace_miner_list roundtrip."""

    DATA = (b"import twitch_miner\n"
            b"from twitch_miner import Streamer, StreamerSettings\n"
            b"twitch_miner.mine([Streamer('alpha')])\n")

    def test_replace_miner_list_roundtrip(self):
        from app.services import profile_model
        original = self.DATA
        # span of the original list
        o_start, o_end, _ = profile_model._list_parts(original)
        original_list_bytes = original[o_start:o_end]

        new_list = b"[Streamer('alpha'), Streamer('beta', settings=StreamerSettings(make_predictions=False))]"
        encoded = base64.b64encode(new_list).decode('ascii')

        out = profile_model.replace_miner_list(original, encoded, ['alpha', 'beta'])
        # original untouched
        self.assertEqual(original, self.DATA)
        # replaced span is exactly the supplied list bytes
        n_start, n_end, logins = profile_model._list_parts(out)
        self.assertEqual((n_start, n_end), (o_start, o_start + len(new_list)))
        self.assertEqual(out[n_start:n_end], new_list)
        self.assertEqual(logins, ['alpha', 'beta'])
        # parsed settings survive
        _, _, items = miner.parse_config(out)
        beta = next(i for i in items if i['login'] == 'beta')
        self.assertFalse(beta['settings']['make_predictions'])

        # roundtrip back to the original list bytes restores original input
        back = profile_model.replace_miner_list(
            out, base64.b64encode(original_list_bytes).decode('ascii'), ['alpha'])
        self.assertEqual(back, original)

    def test_replace_miner_list_rejects_mismatch(self):
        from app.services import profile_model
        encoded = base64.b64encode(b"[Streamer('alpha'), Streamer('beta')]").decode('ascii')
        with self.assertRaises(ValueError):
            profile_model.replace_miner_list(self.DATA, encoded, ['alpha'])  # wrong expected logins
        with self.assertRaises(ValueError):
            profile_model.replace_miner_list(self.DATA, 'not valid base64!!', ['alpha'])
        with self.assertRaises((ValueError, miner.Problem)):
            profile_model.replace_miner_list(self.DATA, base64.b64encode(b"Streamer('alpha')").decode('ascii'), ['alpha'])  # not a list


class ProfileNameValueTests(unittest.TestCase):
    """M6 / spec Decision 14: profiles.name_value."""

    def test_name_value_normalizes_and_validates(self):
        from app.services import profiles
        self.assertEqual(profiles.name_value('  Hello World  '), ('Hello World', 'hello world'))
        self.assertEqual(profiles.name_value('STRASSE'), ('STRASSE', 'strasse'))
        self.assertEqual(profiles.name_value('Основной'), ('Основной', 'основной'))
        self.assertEqual(profiles.name_value('x' * 80), ('x' * 80, 'x' * 80))
        for bad in ('', '   ', None, 123, 'x' * 81, 'a\nb', 'a\tb', 'a\x00b', 'a\x1fb', '\nname', 'name\n'):
            with self.subTest(bad=repr(bad)):
                with self.assertRaises(miner.Problem) as ctx:
                    profiles.name_value(bad)
                self.assertEqual(ctx.exception.status, 400)


class RewardTrackingTests(unittest.TestCase):
    """Availability and price change tracking for watched rewards."""

    def _storage(self, d, alerts=1):
        from app.infrastructure.storage import Storage
        st = Storage(os.path.join(d, 'bot.sqlite3'))
        with st.db() as c:
            c.execute(
                'INSERT INTO channels(id,login,balance,alerts) VALUES(?,?,?,?)',
                ('1', 'alpha', 500, alerts)
            )
            c.execute(
                "INSERT INTO rewards(channel_id,id,title,cost,enabled,present,paused,in_stock) "
                "VALUES('1','r','Reward',100,1,1,0,1)"
            )
            c.execute(
                "INSERT INTO watches(channel_id,reward_id,watch_token) VALUES('1','r','tok')"
            )
            Storage.init_watch_state(c, '1', 'r')
        return st

    def _events(self, st):
        with st.db() as c:
            return [dict(r) for r in c.execute(
                "SELECT kind,message FROM outbox ORDER BY id"
            )]

    def _clear_events(self, st):
        with st.db() as c:
            c.execute('DELETE FROM outbox')

    def test_price_change_directions_and_global_toggle(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            with st.db() as c:
                c.execute("UPDATE rewards SET cost=150 WHERE id='r'")
                Storage.process_reward_events(c)
            events = self._events(st)
            self.assertEqual([e['kind'] for e in events], ['price'])
            self.assertIn('выросла', events[0]['message'])
            self.assertIn('+50', events[0]['message'])
            self._clear_events(st)

            with st.db() as c:
                c.execute("UPDATE rewards SET cost=90 WHERE id='r'")
                Storage.process_reward_events(c)
            events = self._events(st)
            self.assertEqual([e['kind'] for e in events], ['price'])
            self.assertIn('снизилась', events[0]['message'])
            self.assertIn('−60', events[0]['message'])
            self._clear_events(st)

            with st.db() as c:
                Storage.set_reward_notify_global(c, 'reward_price_global', 'no')
                c.execute("UPDATE rewards SET cost=120 WHERE id='r'")
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])

            with st.db() as c:
                c.execute("UPDATE rewards SET cost=130 WHERE id='r'")
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])
            with st.db() as c:
                Storage.set_reward_notify_global(c, 'reward_price_global', 'yes')
                c.execute("UPDATE rewards SET cost=140 WHERE id='r'")
                Storage.process_reward_events(c)
            events = self._events(st)
            self.assertEqual([e['kind'] for e in events], ['price'])
            self.assertIn('130 → 140', events[0]['message'])

    def test_availability_transitions(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            steps = [
                ("UPDATE rewards SET enabled=0 WHERE id='r'",
                 'перестала быть доступной', 'выключена стримером'),
                ("UPDATE rewards SET enabled=1 WHERE id='r'",
                 'снова доступна для покупки', None),
                ("UPDATE rewards SET paused=1 WHERE id='r'",
                 'перестала быть доступной', 'на паузе'),
                ("UPDATE rewards SET paused=0,in_stock=0 WHERE id='r'",
                 'нет в наличии', None),
                ("UPDATE rewards SET in_stock=1 WHERE id='r'",
                 'снова доступна для покупки', None),
                ("UPDATE rewards SET present=0 WHERE id='r'",
                 'Награда пропала', None),
                ("UPDATE rewards SET present=1 WHERE id='r'",
                 'снова появилась', 'Доступна для покупки'),
            ]
            for sql, expected, extra in steps:
                with self.subTest(sql=sql):
                    with st.db() as c:
                        c.execute(sql)
                        Storage.process_reward_events(c)
                    events = self._events(st)
                    self.assertEqual(len(events), 1, events)
                    self.assertEqual(events[0]['kind'], 'availability')
                    self.assertIn(expected, events[0]['message'])
                    if extra:
                        self.assertIn(extra, events[0]['message'])
                    self._clear_events(st)

    def test_alerts_and_global_toggle_keep_baseline_valid(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d, alerts=0)
            with st.db() as c:
                c.execute("UPDATE rewards SET cost=200,enabled=0 WHERE id='r'")
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])

            with st.db() as c:
                c.execute("UPDATE channels SET alerts=1 WHERE id='1'")
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])

            with st.db() as c:
                Storage.set_reward_notify_global(c, 'reward_availability_global', 'no')
                c.execute("UPDATE rewards SET present=0 WHERE id='r'")
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])

            with st.db() as c:
                Storage.set_reward_notify_global(c, 'reward_availability_global', 'yes')
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])

            with st.db() as c:
                c.execute("UPDATE rewards SET present=1 WHERE id='r'")
                Storage.process_reward_events(c)
            events = self._events(st)
            self.assertEqual([e['kind'] for e in events], ['availability'])
            self.assertIn('Сейчас выключена стримером.', events[0]['message'])

    def test_uninitialized_watch_baseline_is_silent(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            with st.db() as c:
                c.execute("DELETE FROM watches")
                c.execute(
                    "INSERT INTO watches(channel_id,reward_id,watch_token) "
                    "VALUES('1','r','fresh')"
                )
                c.execute("UPDATE rewards SET cost=250 WHERE id='r'")
                Storage.process_reward_events(c)
            self.assertEqual(self._events(st), [])
            with st.db() as c:
                row = c.execute(
                    "SELECT state_initialized,state_cost FROM watches WHERE reward_id='r'"
                ).fetchone()
                self.assertEqual(tuple(row), (1, 250))

    def test_events_survive_ready_evaluate_and_delivery_keeps_watch(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            with st.db() as c:
                c.execute("UPDATE rewards SET enabled=0 WHERE id='r'")
                Storage.process_reward_events(c)
                c.execute("UPDATE watches SET fired=1 WHERE reward_id='r'")
                c.execute(
                    "INSERT INTO outbox(channel_id,reward_id,message,event_token,kind) "
                    "VALUES('1','r','ready','readytok','ready')"
                )
                Storage.evaluate(c, '1')
                kinds = [r[0] for r in c.execute(
                    'SELECT kind FROM outbox ORDER BY id'
                ).fetchall()]
                self.assertEqual(kinds, ['availability'])
                item = c.execute(
                    "SELECT * FROM outbox WHERE kind='availability'"
                ).fetchone()
                Storage.delivered(c, item)
                self.assertEqual(
                    c.execute("SELECT count(*) FROM watches WHERE reward_id='r'").fetchone()[0],
                    1
                )
                self.assertEqual(
                    c.execute('SELECT count(*) FROM outbox').fetchone()[0], 0
                )

    def test_api_settings_include_reward_notification_toggles(self):
        with tempfile.TemporaryDirectory() as d:
            local = os.path.join(d, 'bot.sqlite3')
            self._storage(d)
            with mock.patch.object(miner, 'DB', local):
                defaults = miner.settings()
                self.assertEqual(defaults['reward_availability_global'], 'yes')
                self.assertEqual(defaults['reward_price_global'], 'yes')
                updated = miner.settings({
                    'reward_availability_global': 'no',
                    'reward_price_global': 'no',
                })
                self.assertEqual(updated['reward_availability_global'], 'no')
                self.assertEqual(updated['reward_price_global'], 'no')
                with self.assertRaises(miner.Problem):
                    miner.settings({'reward_price_global': 'maybe'})

    def test_paused_or_out_of_stock_rewards_are_not_ready_or_shortage(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            with st.db() as c:
                c.execute("UPDATE rewards SET paused=1 WHERE id='r'")
                Storage.evaluate(c, '1')
                self.assertEqual(c.execute('SELECT count(*) FROM outbox').fetchone()[0], 0)
                self.assertEqual(
                    c.execute("SELECT fired FROM watches WHERE reward_id='r'").fetchone()[0],
                    0
                )
                self.assertIsNone(Storage.shortage(c, '1', 500))

                c.execute("UPDATE rewards SET paused=0,in_stock=0 WHERE id='r'")
                Storage.evaluate(c, '1')
                self.assertEqual(c.execute('SELECT count(*) FROM outbox').fetchone()[0], 0)
                self.assertIsNone(Storage.shortage(c, '1', 500))

                c.execute("UPDATE rewards SET in_stock=1 WHERE id='r'")
                Storage.evaluate(c, '1')
                self.assertEqual(
                    [r[0] for r in c.execute('SELECT kind FROM outbox')], ['ready']
                )

    def test_aggregate_reset_preserves_event_notifications(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            with st.db() as c:
                c.execute("UPDATE rewards SET enabled=0 WHERE id='r'")
                Storage.process_reward_events(c)
                c.execute("UPDATE watches SET fired=1 WHERE reward_id='r'")
                c.execute(
                    "INSERT INTO outbox(channel_id,reward_id,message,event_token,kind) "
                    "VALUES('1','r','ready','readytok','ready')"
                )
                Storage.reevaluate_channel(c, '1', reset=True)
                self.assertEqual(
                    [r[0] for r in c.execute('SELECT kind FROM outbox ORDER BY id')],
                    ['availability']
                )
                self.assertEqual(
                    c.execute("SELECT fired FROM watches WHERE reward_id='r'").fetchone()[0],
                    0
                )

    def test_api_disabling_channel_alerts_clears_pending_events(self):
        from app.infrastructure.storage import Storage
        with tempfile.TemporaryDirectory() as d:
            local = os.path.join(d, 'bot.sqlite3')
            st = self._storage(d)
            with st.db() as c:
                c.execute("UPDATE rewards SET enabled=0 WHERE id='r'")
                Storage.process_reward_events(c)
            self.assertEqual(len(self._events(st)), 1)
            with mock.patch.object(miner, 'DB', local):
                result = miner.channel_options('alpha', {'alerts': False})
            self.assertFalse(result['alerts'])
            self.assertEqual(self._events(st), [])

    def test_parser_persists_optional_paused_and_stock(self):
        from app.domain import parser
        with tempfile.TemporaryDirectory() as d:
            st = self._storage(d)
            req = "{'operationName': 'ChannelPointsContext', 'variables': {'channelLogin': 'alpha'}}"
            resp = json.dumps({'data': {'community': {'channel': {
                'id': '1',
                'self': {'communityPoints': {'balance': 500}},
                'communityPointsSettings': {
                    'customRewards': [
                        {'id': 'r', 'title': 'Reward', 'cost': 100,
                         'isEnabled': True, 'isPaused': True, 'isInStock': False,
                         'pricingType': 'POINTS'},
                    ],
                    'automaticRewards': [],
                },
            }}}})
            line = f"01/12/26 10:00:00 ChannelPointsContext Data: {req}, Status code: 200, Content: {resp}"
            event = parser.parse(line)
            self.assertEqual(
                event[4],
                [('r', 'Reward', 100, 1, 1, 0)]
            )
            with st.db() as c:
                c.execute('BEGIN IMMEDIATE')
                parser.apply(c, event)
            with st.db() as c:
                row = c.execute(
                    'SELECT paused,in_stock FROM rewards WHERE channel_id=? AND id=?',
                    ('1', 'r')
                ).fetchone()
                self.assertEqual(tuple(row), (1, 0))


class ChannelCleanupTests(unittest.TestCase):
    """Blacklisting removes all stored data for a channel."""

    CONFIG = b"import twitch_miner\nfrom twitch_miner import Streamer\ntwitch_miner.mine([Streamer('alpha')])\n"

    def _seed(self, db_path):
        from app.infrastructure.storage import Storage
        st = Storage(db_path)
        with st.db() as c:
            c.execute(
                "INSERT INTO channels(id,login,balance,alerts) VALUES('1','alpha',500,1)"
            )
            c.execute(
                "INSERT INTO rewards(channel_id,id,title,cost,enabled,present) "
                "VALUES('1','r','Reward',100,1,1)"
            )
            c.execute(
                "INSERT INTO watches(channel_id,reward_id,watch_token) "
                "VALUES('1','r','tok')"
            )
            c.execute(
                "INSERT INTO outbox(channel_id,reward_id,message,kind,event_token) "
                "VALUES('1','r','msg','ready','tok')"
            )
            c.execute("INSERT INTO settings(key,value) VALUES('retention:1','yes')")
            c.execute(
                "INSERT INTO channel_online(login,state,observed_at) "
                "VALUES('alpha','online','now')"
            )
        return st

    def _assert_purged(self, db_path):
        from app.infrastructure.storage import Storage
        st = Storage(db_path)
        with st.db() as c:
            for sql in (
                "SELECT count(*) FROM channels WHERE login='alpha'",
                "SELECT count(*) FROM rewards WHERE channel_id='1'",
                "SELECT count(*) FROM watches WHERE channel_id='1'",
                "SELECT count(*) FROM outbox WHERE channel_id='1'",
                "SELECT count(*) FROM settings WHERE key='retention:1'",
                "SELECT count(*) FROM channel_online WHERE login='alpha'",
            ):
                self.assertEqual(c.execute(sql).fetchone()[0], 0, sql)

    def test_blacklist_in_miner_removes_channel_from_miner_and_purges(self):
        with tempfile.TemporaryDirectory() as d:
            db = os.path.join(d, 'bot.sqlite3')
            config_path = os.path.join(d, 'run.py')
            with open(config_path, 'wb') as f:
                f.write(self.CONFIG)
            self._seed(db)
            with mock.patch.object(miner, 'DB', db), \
                    mock.patch.object(miner, 'CONFIG', config_path):
                result = miner.lists_put('alpha', {'list': 'black'})
                self.assertEqual(result['list'], 'black')
                self.assertEqual(miner.lists_get()['black'], ['alpha'])
            with open(config_path, 'rb') as f:
                self.assertNotIn(b"Streamer('alpha')", f.read())
            self._assert_purged(db)

    def test_blacklist_non_miner_channel_purges_data(self):
        with tempfile.TemporaryDirectory() as d:
            db = os.path.join(d, 'bot.sqlite3')
            config_path = os.path.join(d, 'run.py')
            with open(config_path, 'wb') as f:
                f.write(b"import twitch_miner\nfrom twitch_miner import Streamer\n"
                        b"twitch_miner.mine([Streamer('beta')])\n")
            self._seed(db)
            with mock.patch.object(miner, 'DB', db), \
                    mock.patch.object(miner, 'CONFIG', config_path):
                miner.lists_put('alpha', {'list': 'black'})
                miner.sync_miner()
                lists = miner.lists_get()
                self.assertEqual(lists['black'], ['alpha'])
                self.assertEqual(lists['white'], ['beta'])
            self._assert_purged(db)

    def test_direct_miner_edit_purges_removed_channel(self):
        with tempfile.TemporaryDirectory() as d:
            db = os.path.join(d, 'bot.sqlite3')
            config_path = os.path.join(d, 'run.py')
            with open(config_path, 'wb') as f:
                f.write(self.CONFIG)
            self._seed(db)
            with mock.patch.object(miner, 'DB', db), \
                    mock.patch.object(miner, 'CONFIG', config_path):
                self.assertEqual(
                    [x['login'] for x in miner.config()], ['alpha']
                )
                miner.sync_miner()
                with open(config_path, 'wb') as f:
                    f.write(b"import twitch_miner\nfrom twitch_miner import Streamer\n"
                            b"twitch_miner.mine([])\n")
                self.assertEqual(miner.config(), [])
                miner.sync_miner()
                self.assertEqual(miner.lists_get()['black'], ['alpha'])
            self._assert_purged(db)


if __name__ == '__main__':
    unittest.main()
