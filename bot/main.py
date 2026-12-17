"""Telegram-интерфейс. Доступ ограничен одним Telegram user ID."""
import asyncio, os, time, logging, json, secrets, re, fcntl
from contextlib import asynccontextmanager
from telegram import InlineKeyboardButton as B, InlineKeyboardMarkup as M, Update
from telegram.ext import Application, CommandHandler, CallbackQueryHandler, MessageHandler, filters
from telegram.error import TelegramError, BadRequest
from .storage import Storage
import miner_api as miner
from . import profiles

os.umask(0o077)
TOKEN=os.environ['BOT_TOKEN']
OWNER=int(os.environ['TELEGRAM_USER_ID'])
db=Storage(os.environ.get('BOT_DB','/data/bot.sqlite3'))
PAGE=8
DEFAULT_REWARD_SUFFIX=re.compile(r'^[A-Z][A-Z0-9_]*$')

def allowed(u): return u.effective_user and u.effective_user.id==OWNER and u.effective_chat and u.effective_chat.type=='private'
def page_buttons(prefix,p,n):
    pages=max(1,(n+PAGE-1)//PAGE)
    buttons=[]
    if pages>1:
        buttons.append(B('◀️',callback_data=f'{prefix}:{(p-1)%pages}'))
    buttons.append(B(f'{p+1}/{pages}',callback_data='noop'))
    if pages>1:
        buttons.append(B('▶️',callback_data=f'{prefix}:{(p+1)%pages}'))
    return buttons

def channel(c,num):
    return c.execute('SELECT rowid,* FROM channels WHERE rowid=? AND login<>\'\'',(num,)).fetchone()
def source_status(c):
    status=db.get(c,'source_status','ожидание сборщика')
    try:
        last=float(db.get(c,'heartbeat','0')); interval=int(db.get(c,'interval','2'))
        if last and time.time()-last>max(90,interval*2+30): return 'Сборщик давно не отвечает'
    except ValueError: return 'Ошибка состояния сборщика'
    return status

def short(s,n=45): return (s[:n-1]+'…') if len(s)>n else s

def shortage(c, channel):
    return db.shortage(c, channel['id'], channel['balance'], channel['alerts'])

def is_default_reward(channel_id, reward_id):
    reward_id=str(reward_id or '')
    prefix=str(channel_id)+':'
    return reward_id.startswith(prefix) and bool(
        DEFAULT_REWARD_SUFFIX.fullmatch(reward_id[len(prefix):])
    )

def render(view):
    parts=view.split(':'); kind=parts[0]; rows=[]
    miner_channels=[]; miner_error=None
    if kind in ('home','channels','watched'):
        try: miner_channels=miner.config()
        except miner.Problem as e: miner_error=e.msg
    if kind in ('profiles','pdelete'):
        try:
            state=profiles.list_profiles()
            if kind=='pdelete':
                pid=int(parts[1]); item=next((x for x in state['profiles'] if x['id']==pid),None)
                if not item: return 'Профиль не найден.',M([[B('⬅️ Профили',callback_data='profiles:0')]])
                return 'Удалить профиль «'+item['name']+'»?',M([[B('Удалить',callback_data=f'pdc:{pid}',style='danger'),B('Отмена',callback_data='profiles:0')]])
            p=max(0,min(int(parts[1]) if len(parts)>1 else 0,max(0,(len(state['profiles'])-1)//PAGE)))
            rows=[]
            for item in state['profiles'][p*PAGE:(p+1)*PAGE]:
                pid=item['id']; active=pid==state['active']
                rows.append([B(('✓ ' if active else '')+short(item['name'],35),callback_data=f'pa:{pid}' if not active else 'noop'),B('✏️',callback_data=f'pr:{pid}'),B('🗑',callback_data=f'pdelete:{pid}' if not active else 'noop')])
            rows += [[B('➕ Создать пустой профиль',callback_data='pc')],[B('⬅️ Меню',callback_data='home:0')],page_buttons('profiles',p,len(state['profiles']))]
            return '👤 Профили каналов\nВыберите профиль для переключения. После этого перезапустите майнер вручную.',M(rows)
        except (miner.Problem,ValueError,IndexError) as e:
            return 'Профили недоступны: '+getattr(e,'msg',str(e)),M([[B('⬅️ Меню',callback_data='home:0')]])
    with db.db() as c:
        if kind=='home':
            p=int(parts[1]) if len(parts)>1 else 0
            stored={
                row['login'].lower(): row for row in c.execute(
                    """SELECT ch.*,EXISTS(SELECT 1 FROM watches w WHERE w.channel_id=ch.id) AS has_watch FROM channels ch WHERE login<>''"""
                ).fetchall()
            }
            channels=[]
            for item in miner_channels:
                row=stored.get(item['login'].lower())
                channels.append(
                    dict(row) if row is not None else
                    {'id':None,'login':item['login'],'balance':None,'alerts':0,'has_watch':0}
                )
            def home_sort_key(item):
                missing=shortage(c,item)
                if missing == 0:
                    return (0,0,item['login'].lower())
                if missing is not None:
                    return (1,missing,item['login'].lower())
                return (2,0,item['login'].lower())
            channels.sort(key=home_sort_key)
            p=max(0,min(p,max(0,(len(channels)-1)//PAGE)))
            n=sum(1 for x in channels if x['alerts'] and x['has_watch'])
            text=f"📊 Статистика\nКаналов в майнере: {len(channels)}\nС уведомлениями: {n}\nПоследние данные: {db.get(c,'last_data','нет')} (время лога)\n"
            for x in channels[p*PAGE:(p+1)*PAGE]:
                b=f"{x['balance']:,}" if x['balance'] is not None else 'нет данных'
                missing=shortage(c,x)
                icon='✅' if missing==0 else '🟡' if missing is not None else '⬜'
                suffix='' if missing is None else f" · −{missing:,}" if missing else ' · готово'
                text+=f"\n{icon} {x['login']} — {b}{suffix}"
            if miner_error: text+='\n\n⚠️ Майнер недоступен: '+miner_error
            status=source_status(c)
            if status!='ok': text+='\n\n⚠️ '+status
            rows=[
                [B('Каналы',callback_data='channels:last',style='primary'),
                 B('Уведомления',callback_data='watched:0',style='primary')],
                [B('⛏ Майнер',callback_data='miner:0'),
                 B('✅ Whitelist',callback_data='lists:white:0'),
                 B('🚫 Blacklist',callback_data='lists:black:0')],
                [B('👤 Профили',callback_data='profiles:0')],
                [B('🔄 Обновить сейчас',callback_data='refresh')],
                [B('⚙️ Настройки',callback_data='settings')],
                page_buttons('home',p,len(channels))
            ]
        elif kind == 'miner':
            p=max(0,int(parts[1]) if len(parts)>1 else 0)
            try:
                channels=miner.config()
            except miner.Problem as e:
                return '⛏ Майнер недоступен: '+e.msg,M([[B('⬅️ Меню',callback_data='home:0')]])
            p=max(0,min(p,max(0,(len(channels)-1)//PAGE)))
            text=f'⛏ Каналы майнера: {len(channels)}'
            rows=[[B(x['login'],callback_data=f"minerch:{x['login']}")] for x in channels[p*PAGE:(p+1)*PAGE]]
            rows += [[B('➕ Добавить канал',callback_data='mineradd')],
                     [B('⬅️ Меню',callback_data='home:0')],
                     page_buttons('miner',p,len(channels))]
        elif kind == 'minerch':
            login=parts[1]
            try:
                item=next(x for x in miner.config() if x['login']==login)
            except (StopIteration,miner.Problem):
                return 'Канал майнера не найден.',M([[B('⬅️ Майнер',callback_data='miner:0')]])
            text=f"⛏ {login}\nНастройки (изменения применятся после перезапуска майнера):"
            names={
                'make_predictions':'Участвовать в предсказаниях',
                'follow_raid':'Следовать за рейдами',
                'claim_drops':'Получать Drops',
                'watch_streak':'Серия просмотров',
            }
            rows=[]
            for key,label in names.items():
                val=item['settings'].get(key)
                rows.append([B(
                    label,
                    callback_data=f'mset:{login}:{key}',
                    style='success' if val is True else 'danger' if val is False else None
                )])
            rows += [[B('✏️ Изменить ник',callback_data=f'mrename:{login}')],
                     [B('🗑 Удалить из майнера',callback_data=f'mdel:{login}',style='danger')],
                     [B('🔄 Перезапустить майнер',callback_data='mrestart')],
                     [B('⬅️ Майнер',callback_data='miner:0')]]
        elif kind == 'lists':
            list_kind=parts[1] if len(parts)>1 else 'white'
            if list_kind not in ('white','black'):
                return 'Некорректный список.',M([[B('⬅️ Меню',callback_data='home:0')]])
            p=max(0,int(parts[2]) if len(parts)>2 else 0)
            try:
                names=miner.lists_get()[list_kind]
            except miner.Problem as e:
                return 'Списки недоступны: '+e.msg,M([[B('⬅️ Меню',callback_data='home:0')]])
            p=max(0,min(p,max(0,(len(names)-1)//PAGE)))
            title='Whitelist' if list_kind=='white' else 'Blacklist'
            text=f'{title}: {len(names)}'
            rows=[[B(name,callback_data=f'listitem:{list_kind}:{name}')]
                   for name in names[p*PAGE:(p+1)*PAGE]]
            rows += [[B('➕ Добавить',callback_data=f'listadd:{list_kind}')],
                     [B('⬅️ Меню',callback_data='home:0')],
                     page_buttons(f'lists:{list_kind}',p,len(names))]
        elif kind == 'listitem':
            list_kind,login=parts[1],parts[2]
            title='Whitelist' if list_kind=='white' else 'Blacklist'
            text=f'{title}: {login}'
            target='black' if list_kind=='white' else 'white'
            rows=[
                [B(f'Перенести в {target}',callback_data=f'move:{login}:{target}')],
                [B('Удалить из списка',callback_data=f'listdel:{login}',style='danger')],
                [B('⬅️ Список',callback_data=f'lists:{list_kind}:0')]
            ]
        elif kind in ('channels','watched'):
            if kind=='channels' and parts[1]=='last':
                saved=db.get(c,'channels_page','0')
                p=int(saved) if saved.isascii() and saved.isdigit() else 0
            else:
                p=int(parts[1])
            where="WHERE ch.login<>''"
            if kind=='watched': where+=" AND ch.alerts=1 AND EXISTS (SELECT 1 FROM watches w WHERE w.channel_id=ch.id)"
            miner_logins={x['login'].lower() for x in miner_channels}
            channels=[
                row for row in c.execute(
                    f"SELECT ch.rowid,ch.*,EXISTS(SELECT 1 FROM watches w WHERE w.channel_id=ch.id) AS has_watch FROM channels ch {where} ORDER BY login"
                ).fetchall()
                if row['login'].lower() in miner_logins
            ]
            p=max(0,min(p,max(0,(len(channels)-1)//PAGE)))
            if kind=='channels': db.put(c,'channels_page',p)
            text=('Каналы' if kind=='channels' else 'Каналы с уведомлениями')+f': {len(channels)}'
            if miner_error: text+='\n\n⚠️ Майнер недоступен: '+miner_error
            # ЦВЕТА КНОПОК: зелёный — уведомления активны.
            for x in channels[p*PAGE:(p+1)*PAGE]:
                active=bool(x['has_watch'] and x['alerts'])
                rows.append([B(
                    short(x['login']),
                    callback_data=f"channel:{x['rowid']}",
                    style='success' if active else None
                )])
            rows += [[B('⬅️ Меню',callback_data='home:0')],page_buttons(kind,p,len(channels))]
        elif kind in ('channel','rewards','chsettings','clearconfirm'):
            ch=channel(c,int(parts[1]))
            if not ch: return 'Канал не найден.',M([[B('⬅️ Меню',callback_data='home:0')]])
            rid=ch['rowid']; cid=ch['id']
            if kind=='channel':
                count=c.execute('SELECT count(*) FROM watches WHERE channel_id=?',(cid,)).fetchone()[0]
                balance=f"{ch['balance']:,}" if ch['balance'] is not None else 'нет данных'
                text=f"📺 {ch['login']}\nБаланс: {balance}\nОбновлён: {ch['balance_at'] or 'нет данных'}\nНаграды обновлены: {ch['rewards_at'] or 'нет данных'}\nВыбрано наград: {count}\nУведомления: {'✅' if ch['alerts'] else '🔴'}"
                rows=[[B('Награды и уведомления',callback_data=f'rewards:{rid}:0')],[B('Настройки канала',callback_data=f'chsettings:{rid}')],[B('⬅️ Каналы',callback_data='channels:last')]]
            elif kind=='rewards':
                p=int(parts[2])
                rewards=c.execute('''SELECT r.rowid,r.*, w.reward_id IS NOT NULL AS selected FROM rewards r LEFT JOIN watches w ON w.channel_id=r.channel_id AND w.reward_id=r.id WHERE r.channel_id=? AND (r.present=1 OR w.reward_id IS NOT NULL) ORDER BY r.present DESC, r.title COLLATE NOCASE''',(cid,)).fetchall()
                if db.get(c,'hide_default_rewards','no') == 'yes':
                    rewards=[r for r in rewards if not is_default_reward(cid,r['id'])]
                p=max(0,min(p,max(0,(len(rewards)-1)//PAGE)))
                text=f"🎁 {ch['login']} — награды за баллы\nНажми, чтобы выбрать или снять выбор."
                if not rewards: text+='\nНаград в логе пока нет.'
                for x in rewards[p*PAGE:(p+1)*PAGE]:
                    # The button colour already communicates selected/active
                    # state. Do not repeat it as «вкл./выкл.» in the label.
                    label=f"{short(x['title'],32)} · {x['cost']:,}"
                    if not x['present']:
                        label += ' · отсутствует'
                    active=bool(x['selected'] and ch['alerts'])
                    rows.append([B(
                        label,
                        callback_data=f"toggle:{x['rowid']}:{p}",
                        style='success' if active else
                              'primary' if x['selected'] else None
                    )])
                rows += [[B('⬅️ Канал',callback_data=f'channel:{rid}')],page_buttons(f'rewards:{rid}',p,len(rewards))]
            elif kind=='chsettings':
                settings = [
                    ('retention', '💾 Сохранять', db.retention(c, cid)),
                    ('aggregate_shortage', '🧮 Суммировать', db.aggregate(c, cid)),
                    ('online_only', '🟢 Только онлайн', db.online_only(c, cid)),
                ]
                text=(f"⚙️ {ch['login']}\n"
                      f"Уведомления: {'включены' if ch['alerts'] else 'выключены'}\n\n"
                      "Для каждого параметра выберите: общую настройку или значение канала.\n"
                      "Текущее значение:")
                rows=[[B('🔔 Уведомления: ' + ('вкл.' if ch['alerts'] else 'выкл.'),
                         callback_data=f'alerts:{rid}', style='success' if ch['alerts'] else 'danger')]]
                for key, label, (mode, effective) in settings:
                    text += f"\n{label}: {'вкл.' if effective else 'выкл.'} ({'общее' if mode == 'inherit' else 'канала'})"
                    rows.append([B(label, callback_data='noop')])
                    rows.append([B(('✓ ' if mode == value else '') + caption,
                                   callback_data=f'chmode:{rid}:{key}:{value}',
                                   style='success' if mode == value else None)
                                 for value, caption in [('inherit','Общее'),('yes','Вкл.'),('no','Выкл.')]])
                rows += [[B('Снять выбор со всех наград', callback_data=f'clearconfirm:{rid}')],
                         [B('⬅️ Канал',callback_data=f'channel:{rid}')]]
            else:
                text='Снять выбор со всех наград этого канала?'
                rows=[[B('Да, снять',callback_data=f'clear:{rid}',style='danger'),B('Отмена',callback_data=f'chsettings:{rid}')]]
        elif kind=='settings':
            retention_global = db.get(c, 'retention_global', 'no') == 'yes'
            aggregate_global = db.get(c, 'aggregate_shortage_global', 'no') == 'yes'
            online_only = db.get(c, 'online_only_global', 'no') == 'yes'
            hide_default_rewards = db.get(c, 'hide_default_rewards', 'no') == 'yes'
            availability_global = db.get(c, 'reward_availability_global', 'yes') == 'yes'
            price_global = db.get(c, 'reward_price_global', 'yes') == 'yes'
            text=(
                f"⚙️ Общие настройки\nЧастота чтения лога: {db.get(c,'interval','2')} сек.\n"
                f"💾 Сохранять: {'вкл.' if retention_global else 'выкл.'}\n"
                f"🧮 Суммировать: {'вкл.' if aggregate_global else 'выкл.'}\n"
                f"🟢 Только онлайн: {'вкл.' if online_only else 'выкл.'}\n"
                f"🙈 Стандартные награды: {'скрыты' if hide_default_rewards else 'показаны'}\n"
                f"📦 Доступность наград: {'вкл.' if availability_global else 'выкл.'}\n"
                f"💰 Изменение цены: {'вкл.' if price_global else 'выкл.'}\n\n"
                "💾 После уведомления оставлять награду в отслеживании.\n"
                "🧮 Вкл.: ждать баллы на все выбранные награды; выкл.: достаточно самой дешёвой.\n"
                "🟢 Только онлайн: дополнительно ждать подтверждённого онлайна канала.\n"
                "🙈 Скрыть встроенные награды в списке.\n"
                "📦 Уведомлять, если выбранная награда появилась или пропала, а также стала доступна или недоступна для покупки.\n"
                "💰 Уведомлять, если цена выбранной награды выросла или снизилась.\n"
                "Для каждого канала можно выбрать общие настройки или свои."
            )
            rows = [
                [B('⏱ Частота обновления', callback_data='interval')],
                [B('💾 Сохранять уведомления', callback_data='retainglobal', style='success' if retention_global else 'danger')],
                [B('🧮 Суммировать нехватку', callback_data='aggregateglobal', style='success' if aggregate_global else 'danger')],
                [B('🟢 Уведомлять только онлайн', callback_data='onlineonlyglobal', style='success' if online_only else 'danger')],
                [B('🙈 Скрыть стандартные награды', callback_data='hidedefault', style='success' if hide_default_rewards else 'danger')],
                [B('📦 Доступность наград', callback_data='availglobal', style='success' if availability_global else 'danger')],
                [B('💰 Изменение цены', callback_data='priceglobal', style='success' if price_global else 'danger')],
                [B('Диагностика', callback_data='diagnostics')],
            ]
            if db.get(c,'archive_present')=='1': rows.append([B('Удалить архивы логов',callback_data='deleteconfirm')])
            rows.append([B('⬅️ Меню',callback_data='home:0')])
        elif kind=='deleteconfirm':
            entries=json.loads(db.get(c,'archive_confirmation','[]'))
            token=db.get(c,'archive_confirmation_token')

            if not entries or not token:
                text='Архивы не найдены. Обновите данные и попробуйте снова.'
                rows=[[B('⬅️ Настройки',callback_data='settings')]]
            else:
                total=sum(e['size'] for e in entries)
                names='\n'.join(e['name'] for e in entries[:20])
                if len(entries)>20:
                    names+=f"\n... и ещё {len(entries)-20}"

                text=(
                    f"Удалить архивы: {len(entries)} шт., "
                    f"{total/1048576:.2f} МиБ?\n"
                    f"{names}\n\n"
                    "Активный лог не удаляется. "
                    "Восстановление может быть невозможно."
                )
                rows=[[
                    B('Да, удалить',callback_data='delete:'+token,style='danger'),
                    B('Отмена',callback_data='settings')
                ]]
        elif kind=='diagnostics':
            text=(f"🔧 Диагностика\nИсточник: {source_status(c)}\n"
                  f"Последняя проверка: {db.get(c,'last_check','нет')}\nПоследние данные: {db.get(c,'last_data','нет')}\n"
                  f"Ошибок разбора: {db.get(c,'parse_errors','0')}\nВ очереди уведомлений: {c.execute('SELECT count(*) FROM outbox').fetchone()[0]}\n"
                  f"Архив: {'найден' if db.get(c,'archive_present')=='1' else 'не обнаружен / не проверен'}\n"
                  'Отчёт содержит состояние, время и счётчики; токены и содержимое лога не включаются. Его можно скопировать из сообщения.')
            rows=[[B('🔄 Проверить',callback_data='refreshdiag')],[B('⬅️ Настройки',callback_data='settings')]]
        else: return render('home:0')
    return text,M(rows)

SCOPED_OPS={'mineradd','mset','mdel','mrename','listadd','move','listdel','toggle','alerts','clear','chmode','pa','pc','pr','pdc'}

def _base36(n):
    result=''; chars='0123456789abcdefghijklmnopqrstuvwxyz'
    while n: n,r=divmod(n,36); result=chars[r]+result
    return result or '0'

def _tag_markup(markup):
    active=profiles.active_id()
    if active is None: return markup
    token=_base36(active); rows=[]
    for row in markup.inline_keyboard:
        out=[]
        for b in row:
            data=b.callback_data
            if isinstance(data,str) and data.split(':')[0] in SCOPED_OPS:
                data+='|'+token
                if len(data.encode('utf8'))>64: raise ValueError('Callback data too long')
                out.append(B(b.text,callback_data=data,style=b.style))
            else: out.append(b)
        rows.append(out)
    return M(rows)

async def show(update, view, notice=''):
    text,markup=render(view)
    markup=_tag_markup(markup)
    if notice: text += '\n\n'+notice
    if update.callback_query:
        try: await update.callback_query.edit_message_text(text,reply_markup=markup)
        except BadRequest as e:
            if 'not modified' not in str(e).lower(): raise
    else: await update.effective_message.reply_text(text,reply_markup=markup)

async def start(update,ctx):
    if not allowed(update): return
    for key in ('await_interval','await_miner_add','await_miner_rename','await_listadd','await_profile_create','await_profile_rename','channel_action_profile'):
        ctx.user_data.pop(key,None)
    await show(update,'home:0')

async def callback(update,ctx):
    q=update.callback_query
    if not allowed(update): await q.answer('Нет доступа',show_alert=True); return
    await q.answer()
    v,sep,tag=q.data.partition('|'); parts=v.split(':'); op=parts[0]
    try:
        current=profiles.active_id()
        if op in SCOPED_OPS and current is not None and (not sep or tag!=_base36(current)):
            await show(update,'home:0','Профиль изменился. Откройте нужный канал заново.'); return
        if op=='noop': return
        if op=='pa':
            try:
                result=profiles.switch(int(parts[1]))
                await show(update,'profiles:0','Профиль включён. Перезапустите майнер вручную.' if result['restart_required'] else 'Этот профиль уже активен.')
            except miner.Problem as e: await show(update,'profiles:0','Не удалось переключить профиль: '+e.msg)
            return
        if op=='pc':
            ctx.user_data['await_profile_create']=True
            ctx.user_data['channel_action_profile']=current
            await q.edit_message_text('Отправьте название нового пустого профиля. Для отмены — /start.'); return
        if op=='pr':
            ctx.user_data['await_profile_rename']=int(parts[1])
            ctx.user_data['channel_action_profile']=current
            await q.edit_message_text('Отправьте новое название профиля. Для отмены — /start.'); return
        if op=='pdc':
            try: profiles.delete(int(parts[1])); await show(update,'profiles:0','Профиль удалён.')
            except miner.Problem as e: await show(update,'profiles:0','Не удалось удалить профиль: '+e.msg)
            return
        if op in ('mineradd','mrename','listadd'):
            ctx.user_data['channel_action_profile']=current
        if op=='mineradd':
            ctx.user_data['await_miner_add']=True
            await q.edit_message_text(
                'Отправь ник Twitch. Канал добавится один раз с настройками: '
                'предсказания — нет, рейды/Drops/серия просмотров — да. Для отмены — /start.'
            )
            return
        if op=='mrestart':
            try:
                miner.docker('restart','--time','20',miner.MINER)
                await show(update,'miner:0','Майнер перезапущен.')
            except miner.Problem as e:
                await show(update,'miner:0','Не удалось перезапустить майнер: '+e.msg)
            return
        if op=='mset':
            login,field=parts[1],parts[2]
            if field not in miner.OPTIONS:
                await show(update,'miner:0','Некорректная настройка.'); return
            try:
                item=next(x for x in miner.config() if x['login']==login)
                current=item['settings'].get(field)
                value=not current if isinstance(current,bool) else True
                result=miner.config('edit',login,{field:value})
                await show(update,'minerch:'+login,
                           'Сохранено. Перезапустите майнер для применения.')
            except (StopIteration,miner.Problem) as e:
                await show(update,'miner:0','Не удалось изменить настройку: '+getattr(e,'msg',str(e)))
            return
        if op=='mdel':
            login=parts[1]
            try:
                miner.config('delete',login)
                await show(update,'miner:0',
                           f'{login} удалён из майнера и добавлен в blacklist.')
            except miner.Problem as e:
                await show(update,'miner:0','Не удалось удалить канал: '+e.msg)
            return
        if op=='mrename':
            ctx.user_data['await_miner_rename']=parts[1]
            await q.edit_message_text('Отправь новый ник Twitch. Для отмены — /start.')
            return
        if op=='listadd':
            ctx.user_data['await_listadd']=parts[1]
            await q.edit_message_text(
                'Отправь один или несколько ников, по одному в строке. Для отмены — /start.'
            )
            return
        if op=='move':
            login,target=parts[1],parts[2]
            try:
                miner.lists_put(login,{'list':target})
                await show(update,'lists:'+target+':0',
                           f'{login} перенесён в {target}.')
            except miner.Problem as e:
                await show(update,'listitem:'+('white' if target=='black' else 'black')+':'+login,
                           'Не удалось перенести: '+e.msg)
            return
        if op=='listdel':
            login=parts[1]
            try:
                miner.lists_put(login,{'list':None})
                await show(update,'home:0',f'{login} удалён из списка.')
            except miner.Problem as e:
                await show(update,'home:0','Не удалось удалить из списка: '+e.msg)
            return
        if op=='interval':
            ctx.user_data['await_interval']=True
            await q.edit_message_text('Отправь целое число секунд (не меньше 1). Для отмены — /start.'); return
        if op in ('refresh','refreshdiag'):
            with db.db() as c:
                seq=int(db.get(c,'scan_seq','0')); before=int(db.get(c,'total_events','0')); db.put(c,'refresh_request',time.time_ns())
            await q.edit_message_text('Проверяю лог…')
            result='Сборщик не ответил. Проверь службу в диагностике.'
            for _ in range(30):
                await asyncio.sleep(.5)
                with db.db() as c:
                    if int(db.get(c,'scan_seq','0'))>seq:
                        status=db.get(c,'source_status')
                        if status!='ok': result='Ошибка чтения лога.'; break
                        if db.get(c,'caught_up')=='1':
                            count=int(db.get(c,'total_events','0'))-before
                            result='Проверка завершена. Новых записей: '+str(count) if count else 'Проверка завершена. Новых данных нет.'
                            break
            await show(update,'diagnostics' if op=='refreshdiag' else 'home:0',result); return
        if op=='retainglobal':
            with db.db() as c:
                c.execute('BEGIN IMMEDIATE')
                value = 'no' if db.get(c, 'retention_global', 'no') == 'yes' else 'yes'
                db.set_global_mode(c, 'retention_global', value)
            await show(update, 'settings')
            return

        if op=='aggregateglobal':
            with db.db() as c:
                c.execute('BEGIN IMMEDIATE')
                value = 'no' if db.get(c, 'aggregate_shortage_global', 'no') == 'yes' else 'yes'
                db.set_global_mode(c, 'aggregate_shortage_global', value)
            await show(update, 'settings')
            return

        if op=='onlineonlyglobal':
            with db.db() as c:
                c.execute('BEGIN IMMEDIATE')
                value='no' if db.get(c,'online_only_global','no') == 'yes' else 'yes'
                db.set_global_mode(c,'online_only_global',value)
            await show(update,'settings')
            return

        if op in ('allalerts', 'allretention', 'allaggregate'):
            await show(update, 'settings', 'Кнопки «Всем» заменены общими настройками.')
            return

        if op=='chmode':
            if len(parts) != 4 or parts[2] not in ('retention','aggregate_shortage','online_only') or parts[3] not in ('inherit','yes','no'):
                await show(update, 'home:0', 'Некорректная настройка.')
                return
            with db.db() as c:
                c.execute('BEGIN IMMEDIATE')
                ch=channel(c,int(parts[1]))
                if not ch:
                    await show(update,'home:0','Канал не найден.'); return
                db.set_channel_mode(c,ch['id'],parts[2],parts[3])
            await show(update,f'chsettings:{parts[1]}','Настройка сохранена.')
            return

        if op=='hidedefault':
            with db.db() as c:
                value='no' if db.get(c,'hide_default_rewards','no') == 'yes' else 'yes'
                db.put(c,'hide_default_rewards',value)
            await show(update, 'settings')
            return

        if op in ('availglobal', 'priceglobal'):
            key = 'reward_availability_global' if op == 'availglobal' else 'reward_price_global'
            with db.db() as c:
                c.execute('BEGIN IMMEDIATE')
                value = 'no' if db.get(c, key, 'yes') == 'yes' else 'yes'
                db.set_reward_notify_global(c, key, value)
            await show(update, 'settings')
            return

        if op in ('retainchannel', 'aggregatechannel'):
            await show(update, f'chsettings:{parts[1]}', 'Выберите общее значение или настройку канала.')
            return

        if op=='deleteconfirm':
            with db.db() as c:
                entries=db.get(c,'archive_entries','[]')
                db.put(c,'archive_confirmation',entries)
                db.put(c,'archive_confirmation_token',secrets.token_hex(8))
            await show(update,'deleteconfirm')
            return

        if op=='delete':
            with db.db() as c:
                token=parts[1] if len(parts)>1 else ''
                expected=db.get(c,'archive_confirmation_token')

                if not token or token!=expected:
                    notice='Подтверждение устарело. Откройте список архивов снова.'
                elif db.get(c,'delete_requested','0')=='1':
                    notice='Предыдущий запрос ещё выполняется.'
                else:
                    db.put(
                        c,'archive_delete_payload',
                        db.get(c,'archive_confirmation','[]')
                    )
                    db.put(c,'archive_confirmation_token','')
                    db.put(c,'delete_requested','1')
                    db.put(c,'delete_result','Запрос удаления передан сборщику.')
                    notice=''

            await show(update,'settings',notice)
            return
        if op=='toggle':
            rewardrow=int(parts[1]); p=int(parts[2])
            with db.db() as c:
                r=c.execute('SELECT r.*,ch.rowid AS chrow FROM rewards r JOIN channels ch ON ch.id=r.channel_id WHERE r.rowid=?',(rewardrow,)).fetchone()
                if not r: await show(update,'home:0','Награда не найдена.'); return
                if c.execute('SELECT 1 FROM watches WHERE channel_id=? AND reward_id=?',(r['channel_id'],r['id'])).fetchone():
                    c.execute('DELETE FROM watches WHERE channel_id=? AND reward_id=?',(r['channel_id'],r['id']))
                    c.execute('DELETE FROM outbox WHERE channel_id=? AND reward_id=?',(r['channel_id'],r['id']))
                    if db.aggregate(c,r['channel_id'])[1]: db.reevaluate_channel(c,r['channel_id'],reset=True)
                else:
                    if not r['present']:
                        await show(update,f"rewards:{r['chrow']}:{p}",'Награда отсутствует.'); return
                    c.execute("INSERT INTO watches(channel_id,reward_id,watch_token) VALUES(?,?,lower(hex(randomblob(16))))",(r['channel_id'],r['id']))
                    db.init_watch_state(c,r['channel_id'],r['id'])
                    db.reevaluate_channel(c,r['channel_id'],reset=db.aggregate(c,r['channel_id'])[1])
                view=f"rewards:{r['chrow']}:{p}"
            await show(update,view); return
        if op in ('alerts','clear'):
            with db.db() as c:
                ch=channel(c,int(parts[1]))
                if not ch: await show(update,'home:0','Канал не найден.'); return
                if op=='clear':
                    c.execute('DELETE FROM watches WHERE channel_id=?',(ch['id'],))
                    c.execute('DELETE FROM outbox WHERE channel_id=?',(ch['id'],))
                else:
                    c.execute('UPDATE channels SET alerts=1-alerts WHERE id=?',(ch['id'],))
                    if ch['alerts']: c.execute('DELETE FROM outbox WHERE channel_id=?',(ch['id'],))
                    db.evaluate(c,ch['id'])
            await show(update,f'chsettings:{parts[1]}'); return
        await show(update,v)
    except (ValueError,IndexError): await show(update,'home:0','Некорректное действие.')

async def text_handler(update,ctx):
    if not allowed(update): return
    t=update.message.text.strip()
    if any(ctx.user_data.get(k) for k in ('await_miner_add','await_miner_rename','await_listadd','await_profile_create','await_profile_rename')) and ctx.user_data.get('channel_action_profile')!=profiles.active_id():
        for k in ('await_miner_add','await_miner_rename','await_listadd','await_profile_create','await_profile_rename','channel_action_profile'): ctx.user_data.pop(k,None)
        await show(update,'home:0','Профиль изменился. Начните действие заново.'); return
    if ctx.user_data.get('await_profile_create'):
        try: profiles.create(t); ctx.user_data.pop('await_profile_create',None); ctx.user_data.pop('channel_action_profile',None); await show(update,'profiles:0','Пустой профиль создан.')
        except miner.Problem as e: await update.message.reply_text(e.msg+' Попробуйте ещё раз или /start.')
        return
    if ctx.user_data.get('await_profile_rename'):
        try: profiles.rename(ctx.user_data['await_profile_rename'],t); ctx.user_data.pop('await_profile_rename',None); ctx.user_data.pop('channel_action_profile',None); await show(update,'profiles:0','Название изменено.')
        except miner.Problem as e: await update.message.reply_text(e.msg+' Попробуйте ещё раз или /start.')
        return
    if ctx.user_data.get('await_miner_add'):
        ctx.user_data.pop('await_miner_add',None)
        try:
            login=miner.login_value(t)
            miner.config('add',payload={
                'login':login,'make_predictions':False,'follow_raid':True,
                'claim_drops':True,'watch_streak':True
            })
            await update.message.reply_text(
                f'{login} добавлен в майнер и whitelist. Перезапустите майнер для применения.',
                reply_markup=M([[B('⛏ Майнер',callback_data='miner:0')],
                                [B('Перезапустить майнер',callback_data='mrestart')]])
            )
        except miner.Problem as e:
            await update.message.reply_text('Не удалось добавить канал: '+e.msg)
        return
    if ctx.user_data.get('await_miner_rename'):
        old=ctx.user_data.pop('await_miner_rename')
        try:
            login=miner.login_value(t)
            miner.config('edit',old,{'login':login})
            await update.message.reply_text(
                f'Канал переименован в {login}. Старый ник добавлен в blacklist. '
                'Перезапустите майнер для применения.'
            )
        except miner.Problem as e:
            await update.message.reply_text('Не удалось переименовать канал: '+e.msg)
        return
    if ctx.user_data.get('await_listadd'):
        kind=ctx.user_data.pop('await_listadd')
        names=[x.strip().lstrip('@') for x in t.splitlines() if x.strip()]
        if not names:
            await update.message.reply_text('Список пуст.'); return
        done=[]; errors=[]
        for i,name in enumerate(names):
            try:
                miner.lists_put(name,{'list':kind,'operation_id':f'tg-{time.time_ns()}-{i}'})
                done.append(miner.login_value(name))
            except miner.Problem as e:
                errors.append(f'{name}: {e.msg}')
        message=f'Добавлено в {kind}: {len(done)}.'
        if errors: message+='\nОшибки:\n'+'\n'.join(errors[:10])
        await update.message.reply_text(message)
        return
    if not ctx.user_data.get('await_interval'): return
    if not t.isascii() or not t.isdigit() or len(t)>9 or int(t)<1:
        await update.message.reply_text('Введите целое число секунд от 1. Для отмены — /start.'); return
    with db.db() as c: db.put(c,'interval',int(t)); db.put(c,'refresh_request',time.time_ns())
    ctx.user_data.pop('await_interval',None)
    await show(update,'settings','Частота сохранена.')

async def notifications(app):
    while True:
        try:
            with db.db() as c:
                c.execute('BEGIN IMMEDIATE')
                item=c.execute('SELECT * FROM outbox ORDER BY id LIMIT 1').fetchone()
                if item:
                    db.evaluate(c,item['channel_id'])
                    item=c.execute('SELECT * FROM outbox WHERE id=? AND event_token=?',
                                   (item['id'],item['event_token'])).fetchone()
            if item:
                await app.bot.send_message(chat_id=OWNER,text=item['message'].removesuffix('\nБаллов хватает. Дополнительные ограничения проверяй на Twitch.'))
                with db.db() as c: db.delivered(c,item)
            else: await asyncio.sleep(2)
        except (TelegramError,OSError):
            logging.warning('Не удалось отправить уведомление; повтор через 30 секунд')
            await asyncio.sleep(30)
        except Exception:
            logging.warning('Ошибка очереди уведомлений; повтор через 30 секунд')
            await asyncio.sleep(30)

async def post_init(app): app.bot_data['task']=asyncio.create_task(notifications(app))
async def post_shutdown(app):
    app.bot_data['task'].cancel()
    try: await app.bot_data['task']
    except asyncio.CancelledError: pass

async def error_handler(update, context):
    logging.warning('Ошибка обработки Telegram-запроса; попробуйте снова')
    if update and allowed(update) and update.effective_message:
        try: await update.effective_message.reply_text('Не удалось выполнить действие. Проверьте диагностику и повторите.')
        except TelegramError: pass

@asynccontextmanager
async def _serialized():
    os.makedirs(os.path.dirname(profiles.LOCKFILE),exist_ok=True)
    fd=os.open(profiles.LOCKFILE,os.O_CREAT|os.O_RDWR,0o600)
    try:
        while True:
            try: fcntl.flock(fd,fcntl.LOCK_EX|fcntl.LOCK_NB); break
            except BlockingIOError: await asyncio.sleep(.05)
        profiles.recover()
        yield
    finally:
        fcntl.flock(fd,fcntl.LOCK_UN); os.close(fd)

async def serialized_start(update,ctx):
    async with _serialized(): await start(update,ctx)

async def serialized_callback(update,ctx):
    # Refresh can wait for the collector for up to 15 seconds; it doesn't modify profile data.
    if update.callback_query and update.callback_query.data in ('refresh','refreshdiag'):
        await callback(update,ctx); return
    async with _serialized(): await callback(update,ctx)

async def serialized_text(update,ctx):
    async with _serialized(): await text_handler(update,ctx)

def main():
    logging.basicConfig(level=logging.WARNING,format='%(levelname)s: %(message)s')
    logging.getLogger('httpx').setLevel(logging.CRITICAL+1)
    logging.getLogger('telegram').setLevel(logging.CRITICAL+1)
    app=Application.builder().token(TOKEN).post_init(post_init).post_shutdown(post_shutdown).build()
    app.add_error_handler(error_handler)
    app.add_handler(CommandHandler('start',serialized_start)); app.add_handler(CallbackQueryHandler(serialized_callback)); app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND,serialized_text))
    app.run_polling(allowed_updates=Update.ALL_TYPES)
if __name__=='__main__': main()
