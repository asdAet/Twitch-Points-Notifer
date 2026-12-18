"""Telegram-интерфейс. Доступ ограничен одним Telegram user ID."""
import asyncio, io, os, time, logging, json, secrets, re, fcntl, sqlite3, traceback
from contextlib import asynccontextmanager
from telegram import InlineKeyboardButton as B, InlineKeyboardMarkup as M, Update
from telegram.ext import Application, CommandHandler, CallbackQueryHandler, MessageHandler, filters
from telegram.error import TelegramError, BadRequest
from app.infrastructure.storage import Storage
from app.interfaces.telegram import archives, ui
from app.services import miner, profiles
from app import config as cfg

os.umask(0o077)
TOKEN=os.environ['BOT_TOKEN']
OWNER=int(os.environ['TELEGRAM_USER_ID'])
db=Storage(os.environ.get('BOT_DB',cfg.BOT_DB))
PAGE=cfg.TELEGRAM_PAGE_SIZE
DEFAULT_REWARD_SUFFIX=re.compile(r'^[A-Z][A-Z0-9_]*$')
NOTIFY_CLAIM_TIMEOUT=120
NOTIFY_DB_RETRIES=5

def allowed(u): return u.effective_user and u.effective_user.id==OWNER and u.effective_chat and u.effective_chat.type=='private'
def page_buttons(prefix,p,n):
    pages=max(1,(n+PAGE-1)//PAGE)
    buttons=[]
    if pages>1:
        buttons.append(B(cfg.BTN_PREV,callback_data=f'{prefix}:{(p-1)%pages}'))
    buttons.append(B(f'{p+1}/{pages}',callback_data='noop'))
    if pages>1:
        buttons.append(B(cfg.BTN_NEXT,callback_data=f'{prefix}:{(p+1)%pages}'))
    return buttons

def channel(c,num):
    return c.execute('SELECT rowid,* FROM channels WHERE rowid=? AND login<>\'\'',(num,)).fetchone()
def source_status(c):
    status=db.get(c,'source_status',cfg.DEFAULT_SOURCE_STATUS)
    if not db.get(c,'heartbeat',''): return status
    try:
        hb,interval=db.heartbeat(c)
    except (ValueError,TypeError,OverflowError): return cfg.COLLECTOR_STATUS_ERROR
    return cfg.COLLECTOR_STALE if time.time()-hb>db.stale_after(interval) else status

def short(s,n=45): return (s[:n-1]+'…') if len(s)>n else s

def _confirmed_archives(c):
    return archives.parse_entries(db.get(c,'archive_confirmation','[]'))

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
                if not item: return cfg.PROFILE_NOT_FOUND,M([[B(cfg.BTN_BACK_PROFILES,callback_data='profiles:0')]])
                return cfg.PROFILE_DELETE_CONFIRM.format(name=item['name']),M([[B(cfg.BTN_DELETE,callback_data=f'pdc:{pid}',style='danger'),B(cfg.BTN_CANCEL,callback_data='profiles:0')]])
            p=max(0,min(int(parts[1]) if len(parts)>1 else 0,max(0,(len(state['profiles'])-1)//PAGE)))
            rows=[]
            for item in state['profiles'][p*PAGE:(p+1)*PAGE]:
                pid=item['id']; active=pid==state['active']
                rows.append([B((cfg.CHECK_MARK if active else '')+short(item['name'],35),callback_data=f'pa:{pid}' if not active else 'noop'),B(cfg.BTN_EDIT,callback_data=f'pr:{pid}'),B(cfg.BTN_DELETE_ICON,callback_data=f'pdelete:{pid}' if not active else 'noop')])
            rows += [[B(cfg.BTN_PROFILE_CREATE,callback_data='pc')],[B(cfg.BTN_BACK_MENU,callback_data='home:0')],page_buttons('profiles',p,len(state['profiles']))]
            return cfg.PROFILES_TITLE,M(rows)
        except (miner.Problem,ValueError,IndexError) as e:
            return cfg.PROFILES_UNAVAILABLE_PREFIX+getattr(e,'msg',str(e)),M([[B(cfg.BTN_BACK_MENU,callback_data='home:0')]])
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
            text=cfg.HOME_TITLE.format(
                channel_count=len(channels), notify_count=n,
                last_data=db.get(c,'last_data',cfg.NO_VALUE)
            )
            for x in channels[p*PAGE:(p+1)*PAGE]:
                b=f"{x['balance']:,}" if x['balance'] is not None else cfg.NO_DATA
                missing=shortage(c,x)
                icon=cfg.ICON_HOME_READY if missing==0 else cfg.ICON_HOME_SHORTAGE if missing is not None else cfg.ICON_HOME_EMPTY
                suffix='' if missing is None else cfg.HOME_SHORTAGE_SUFFIX.format(missing=missing) if missing else cfg.HOME_READY_SUFFIX
                text+=cfg.HOME_CHANNEL_LINE.format(icon=icon, login=x['login'], balance=b, suffix=suffix)
            if miner_error: text+=cfg.HOME_MINER_ERROR.format(error=miner_error)
            status=source_status(c)
            if status!='ok': text+=cfg.HOME_STATUS_WARNING.format(status=status)
            rows=[
                [B(cfg.BTN_CHANNELS,callback_data='channels:last',style='primary'),
                 B(cfg.BTN_NOTIFICATIONS,callback_data='watched:0',style='primary')],
                [B(cfg.BTN_MINER,callback_data='miner:0'),
                 B(cfg.BTN_WHITELIST,callback_data='lists:white:0'),
                 B(cfg.BTN_BLACKLIST,callback_data='lists:black:0')],
                [B(cfg.BTN_PROFILES,callback_data='profiles:0')],
                [B(cfg.BTN_REFRESH_NOW,callback_data='refresh')],
                [B(cfg.BTN_SETTINGS,callback_data='settings')],
                page_buttons('home',p,len(channels))
            ]
        elif kind == 'miner':
            p=max(0,int(parts[1]) if len(parts)>1 else 0)
            try:
                channels=miner.config()
            except miner.Problem as e:
                return cfg.MINER_UNAVAILABLE_PREFIX+e.msg,M([[B(cfg.BTN_BACK_MENU,callback_data='home:0')]])
            p=max(0,min(p,max(0,(len(channels)-1)//PAGE)))
            text=cfg.MINER_SCREEN_TITLE.format(count=len(channels))
            rows=[[B(x['login'],callback_data=f"minerch:{x['login']}")] for x in channels[p*PAGE:(p+1)*PAGE]]
            rows += [[B(cfg.BTN_ADD_CHANNEL,callback_data='mineradd')],
                     [B(cfg.BTN_BACK_MENU,callback_data='home:0')],
                     page_buttons('miner',p,len(channels))]
        elif kind == 'minerch':
            login=parts[1]
            try:
                item=next(x for x in miner.config() if x['login']==login)
            except (StopIteration,miner.Problem):
                return cfg.MINER_CHANNEL_NOT_FOUND,M([[B(cfg.BTN_BACK_MINER,callback_data='miner:0')]])
            text=cfg.MINER_CHANNEL_TITLE.format(login=login)
            names=dict(cfg.MINER_CHANNEL_SETTINGS)
            rows=[]
            for key,label in names.items():
                val=item['settings'].get(key)
                rows.append([B(
                    label,
                    callback_data=f'mset:{login}:{key}',
                    style='success' if val is True else 'danger' if val is False else None
                )])
            rows += [[B(cfg.BTN_EDIT_NICK,callback_data=f'mrename:{login}')],
                     [B(cfg.BTN_DELETE_FROM_MINER,callback_data=f'mdel:{login}',style='danger')],
                     [B(cfg.BTN_RESTART_MINER,callback_data='mrestart')],
                     [B(cfg.BTN_BACK_MINER,callback_data='miner:0')]]
        elif kind == 'lists':
            list_kind=parts[1] if len(parts)>1 else 'white'
            if list_kind not in ('white','black'):
                return cfg.INVALID_LIST,M([[B(cfg.BTN_BACK_MENU,callback_data='home:0')]])
            p=max(0,int(parts[2]) if len(parts)>2 else 0)
            try:
                names=miner.lists_get()[list_kind]
            except miner.Problem as e:
                return cfg.LISTS_UNAVAILABLE_PREFIX+e.msg,M([[B(cfg.BTN_BACK_MENU,callback_data='home:0')]])
            p=max(0,min(p,max(0,(len(names)-1)//PAGE)))
            title=cfg.LIST_TITLES[list_kind]
            text=cfg.CHANNELS_TITLE_LINE.format(title=title, count=len(names))
            rows=[[B(name,callback_data=f'listitem:{list_kind}:{name}')]
                   for name in names[p*PAGE:(p+1)*PAGE]]
            rows += [[B(cfg.BTN_ADD,callback_data=f'listadd:{list_kind}')],
                     [B(cfg.BTN_BACK_MENU,callback_data='home:0')],
                     page_buttons(f'lists:{list_kind}',p,len(names))]
        elif kind == 'listitem':
            list_kind,login=parts[1],parts[2]
            title=cfg.LIST_TITLES[list_kind]
            text=cfg.LIST_ITEM_TITLE.format(title=title, login=login)
            target='black' if list_kind=='white' else 'white'
            rows=[
                [B(cfg.MOVE_TO_LIST_BUTTON.format(target=target),callback_data=f'move:{login}:{target}')],
                [B(cfg.BTN_DELETE_FROM_LIST,callback_data=f'listdel:{login}',style='danger')],
                [B(cfg.BTN_BACK_LIST,callback_data=f'lists:{list_kind}:0')]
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
            text=cfg.CHANNELS_TITLE_LINE.format(
                title=cfg.CHANNELS_TITLE if kind=='channels' else cfg.WATCHED_CHANNELS_TITLE,
                count=len(channels)
            )
            if miner_error: text+=cfg.HOME_MINER_ERROR.format(error=miner_error)
            # ЦВЕТА КНОПОК: зелёный — уведомления активны.
            for x in channels[p*PAGE:(p+1)*PAGE]:
                active=bool(x['has_watch'] and x['alerts'])
                rows.append([B(
                    short(x['login']),
                    callback_data=f"channel:{x['rowid']}",
                    style='success' if active else None
                )])
            rows += [[B(cfg.BTN_BACK_MENU,callback_data='home:0')],page_buttons(kind,p,len(channels))]
        elif kind in ('channel','rewards','chsettings','clearconfirm'):
            ch=channel(c,int(parts[1]))
            if not ch: return cfg.CHANNEL_NOT_FOUND,M([[B(cfg.BTN_BACK_MENU,callback_data='home:0')]])
            rid=ch['rowid']; cid=ch['id']
            if kind=='channel':
                count=c.execute('SELECT count(*) FROM watches WHERE channel_id=?',(cid,)).fetchone()[0]
                balance=f"{ch['balance']:,}" if ch['balance'] is not None else cfg.NO_DATA
                text=cfg.CHANNEL_SCREEN.format(
                    login=ch['login'], balance=balance,
                    updated=ch['balance_at'] or cfg.NO_DATA,
                    rewards_at=ch['rewards_at'] or cfg.NO_DATA,
                    reward_count=count,
                    alerts=cfg.ICON_ENABLED if ch['alerts'] else cfg.ICON_DISABLED
                )
                rows=[[B(cfg.BTN_REWARDS_AND_NOTIFICATIONS,callback_data=f'rewards:{rid}:0')],[B(cfg.BTN_CHANNEL_SETTINGS,callback_data=f'chsettings:{rid}')],[B(cfg.BTN_BACK_CHANNELS,callback_data='channels:last')]]
            elif kind=='rewards':
                p=int(parts[2])
                rewards=c.execute('''SELECT r.rowid,r.*, w.reward_id IS NOT NULL AS selected FROM rewards r LEFT JOIN watches w ON w.channel_id=r.channel_id AND w.reward_id=r.id WHERE r.channel_id=? AND (r.present=1 OR w.reward_id IS NOT NULL) ORDER BY r.present DESC, r.title COLLATE NOCASE''',(cid,)).fetchall()
                if db.get(c,'hide_default_rewards',cfg.DEFAULT_HIDE_DEFAULT_REWARDS) == 'yes':
                    rewards=[r for r in rewards if not is_default_reward(cid,r['id'])]
                p=max(0,min(p,max(0,(len(rewards)-1)//PAGE)))
                text=cfg.REWARDS_TITLE.format(login=ch['login'])
                if not rewards: text+=cfg.REWARDS_EMPTY
                for x in rewards[p*PAGE:(p+1)*PAGE]:
                    # The button colour already communicates selected/active
                    # state. Do not repeat it as «вкл./выкл.» in the label.
                    label=cfg.REWARD_LABEL.format(
                        title=short(x['title'],32),
                        cost=x['cost'],
                        suffix='' if x['present'] else cfg.REWARD_MISSING_LABEL
                    )
                    active=bool(x['selected'] and ch['alerts'])
                    rows.append([B(
                        label,
                        callback_data=f"toggle:{x['rowid']}:{p}",
                        style='success' if active else
                              'primary' if x['selected'] else None
                    )])
                rows += [[B(cfg.BTN_BACK_CHANNEL,callback_data=f'channel:{rid}')],page_buttons(f'rewards:{rid}',p,len(rewards))]
            elif kind=='chsettings':
                settings = [
                    (key, label,
                     db.retention(c, cid) if key=='retention' else
                     db.aggregate(c, cid) if key=='aggregate_shortage' else
                     db.online_only(c, cid))
                    for key, label in cfg.CHANNEL_SETTINGS_OPTIONS
                ]
                text=cfg.CHANNEL_SETTINGS_TITLE.format(
                    login=ch['login'],
                    alerts=cfg.CHANNEL_SETTINGS_ON if ch['alerts'] else cfg.CHANNEL_SETTINGS_OFF
                )
                rows=[[B(cfg.BTN_ALERTS_PREFIX + (cfg.BTN_ENABLED_SHORT if ch['alerts'] else cfg.BTN_DISABLED_SHORT),
                         callback_data=f'alerts:{rid}', style='success' if ch['alerts'] else 'danger')]]
                for key, label, (mode, effective) in settings:
                    text += cfg.CHANNEL_SETTINGS_LINE.format(
                        label=label,
                        state=cfg.CHANNEL_SETTINGS_EFFECTIVE_ON if effective else cfg.CHANNEL_SETTINGS_EFFECTIVE_OFF,
                        mode=cfg.CHANNEL_SETTINGS_INHERIT if mode == 'inherit' else cfg.CHANNEL_SETTINGS_OWN
                    )
                    rows.append([B(label, callback_data='noop')])
                    rows.append([B((cfg.CHECK_MARK if mode == value else '') + caption,
                                   callback_data=f'chmode:{rid}:{key}:{value}',
                                   style='success' if mode == value else None)
                                 for value, caption in cfg.CHANNEL_SETTINGS_MODES])
                rows += [[B(cfg.BTN_CLEAR_ALL_REWARDS, callback_data=f'clearconfirm:{rid}')],
                         [B(cfg.BTN_BACK_CHANNEL,callback_data=f'channel:{rid}')]]
            else:
                text=cfg.CLEAR_CONFIRM
                rows=[[B(cfg.BTN_YES_CLEAR,callback_data=f'clear:{rid}',style='danger'),B(cfg.BTN_CANCEL,callback_data=f'chsettings:{rid}')]]
        elif kind=='settings':
            retention_global = db.get(c, 'retention_global', cfg.DEFAULT_RETENTION_GLOBAL) == 'yes'
            aggregate_global = db.get(c, 'aggregate_shortage_global', cfg.DEFAULT_AGGREGATE_SHORTAGE_GLOBAL) == 'yes'
            online_only = db.get(c, 'online_only_global', cfg.DEFAULT_ONLINE_ONLY_GLOBAL) == 'yes'
            hide_default_rewards = db.get(c, 'hide_default_rewards', cfg.DEFAULT_HIDE_DEFAULT_REWARDS) == 'yes'
            availability_global = db.get(c, 'reward_availability_global', cfg.DEFAULT_REWARD_AVAILABILITY_GLOBAL) == 'yes'
            price_global = db.get(c, 'reward_price_global', cfg.DEFAULT_REWARD_PRICE_GLOBAL) == 'yes'
            text=cfg.SETTINGS_SCREEN.format(
                interval=db.get(c,'interval',str(cfg.DEFAULT_INTERVAL_SECONDS)),
                retention=cfg.SETTINGS_ON if retention_global else cfg.SETTINGS_OFF,
                aggregate=cfg.SETTINGS_ON if aggregate_global else cfg.SETTINGS_OFF,
                online_only=cfg.SETTINGS_ON if online_only else cfg.SETTINGS_OFF,
                hide_default=cfg.SETTINGS_HIDDEN if hide_default_rewards else cfg.SETTINGS_SHOWN,
                availability=cfg.SETTINGS_ON if availability_global else cfg.SETTINGS_OFF,
                price=cfg.SETTINGS_ON if price_global else cfg.SETTINGS_OFF
            )
            rows = [
                [B(cfg.BTN_INTERVAL, callback_data='interval')],
                [B(cfg.BTN_SAVE_NOTIFICATIONS, callback_data='retainglobal', style='success' if retention_global else 'danger')],
                [B(cfg.BTN_AGGREGATE_SHORTAGE, callback_data='aggregateglobal', style='success' if aggregate_global else 'danger')],
                [B(cfg.BTN_ONLY_ONLINE, callback_data='onlineonlyglobal', style='success' if online_only else 'danger')],
                [B(cfg.BTN_HIDE_DEFAULT, callback_data='hidedefault', style='success' if hide_default_rewards else 'danger')],
                [B(cfg.BTN_AVAILABILITY, callback_data='availglobal', style='success' if availability_global else 'danger')],
                [B(cfg.BTN_PRICE, callback_data='priceglobal', style='success' if price_global else 'danger')],
                [B(cfg.BTN_DIAGNOSTICS, callback_data='diagnostics')],
            ]
            if db.get(c,'archive_present')=='1': rows.append([B(cfg.BTN_DELETE_ARCHIVES,callback_data='deleteconfirm')])
            rows.append([B(cfg.BTN_BACK_MENU,callback_data='home:0')])
        elif kind=='deleteconfirm':
            token=db.get(c,'archive_confirmation_token')
            entries=_confirmed_archives(c)

            if not entries or not token:
                text=cfg.ARCHIVES_NOT_FOUND
                rows=[[B(cfg.BTN_BACK_SETTINGS,callback_data='settings')]]
            else:
                total=sum(e['size'] for e in entries)
                limit=20
                names='\n'.join(e['name'] for e in entries[:limit])
                if len(entries)>limit:
                    names+=cfg.ARCHIVES_MORE.format(count=len(entries)-limit)

                text=cfg.ARCHIVES_CONFIRM.format(
                    count=len(entries), size_mib=total/1048576, names=names
                )
                rows=[[
                    B(cfg.BTN_YES_DELETE,callback_data='delete:'+token,style='danger'),
                    B(cfg.BTN_CANCEL,callback_data='settings')
                ]]
        elif kind=='diagnostics':
            text=cfg.DIAGNOSTICS_SCREEN.format(
                source=source_status(c),
                last_check=db.get(c,'last_check',cfg.NO_VALUE),
                last_data=db.get(c,'last_data',cfg.NO_VALUE),
                parse_errors=db.get(c,'parse_errors','0'),
                outbox_count=c.execute('SELECT count(*) FROM outbox').fetchone()[0],
                archive=cfg.DIAGNOSTICS_ARCHIVE_FOUND if db.get(c,'archive_present')=='1' else cfg.DIAGNOSTICS_ARCHIVE_NOT_FOUND
            )
            rows=[[B(cfg.BTN_CHECK,callback_data='refreshdiag')],[B(cfg.BTN_BACK_SETTINGS,callback_data='settings')]]
        else: return render('home:0')
    return text,M(rows)

def _tag_markup(markup):
    active=profiles.active_id()
    if active is None: return markup
    token=ui.base36(active); rows=[]
    for row in markup.inline_keyboard:
        out=[]
        for b in row:
            data=ui.tag_callback_data(b.callback_data, token)
            out.append(B(b.text,callback_data=data,style=b.style) if data != b.callback_data else b)
        rows.append(out)
    return M(rows)

async def show(update, view, notice=''):
    try:
        text,markup=render(view)
        markup=_tag_markup(markup)
    except ui.CallbackTooLong:
        # A scoped action does not fit into callback_data. Never truncate it:
        # fall back to the main menu with an explicit notice instead.
        notice=(notice+'\n\n' if notice else '')+cfg.CALLBACK_TOO_LONG
        try:
            text,markup=render('home:0')
            markup=_tag_markup(markup)
        except ui.CallbackTooLong:
            text=cfg.CALLBACK_TOO_LONG; markup=None; notice=''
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
    if not allowed(update): await q.answer(cfg.ACCESS_DENIED,show_alert=True); return
    await q.answer()
    v,tag=ui.split_callback(q.data); parts=v.split(':'); op=parts[0]
    try:
        current=profiles.active_id()
        if op in ui.SCOPED_OPS and current is not None and (not tag or tag!=ui.base36(current)):
            await show(update,'home:0',cfg.PROFILE_CHANGED_REOPEN); return
        if op=='noop': return
        if op=='pa':
            try:
                result=profiles.switch(int(parts[1]))
                await show(update,'profiles:0',cfg.PROFILE_SWITCHED_RESTART if result['restart_required'] else cfg.PROFILE_ALREADY_ACTIVE)
            except miner.Problem as e: await show(update,'profiles:0',cfg.PROFILE_SWITCH_FAILED_PREFIX+e.msg)
            return
        if op=='pc':
            ctx.user_data['await_profile_create']=True
            ctx.user_data['channel_action_profile']=current
            await q.edit_message_text(cfg.PROFILE_CREATE_PROMPT); return
        if op=='pr':
            ctx.user_data['await_profile_rename']=int(parts[1])
            ctx.user_data['channel_action_profile']=current
            await q.edit_message_text(cfg.PROFILE_RENAME_PROMPT); return
        if op=='pdc':
            try: profiles.delete(int(parts[1])); await show(update,'profiles:0',cfg.PROFILE_DELETED)
            except miner.Problem as e: await show(update,'profiles:0',cfg.PROFILE_DELETE_FAILED_PREFIX+e.msg)
            return
        if op in ('mineradd','mrename','listadd'):
            ctx.user_data['channel_action_profile']=current
        if op=='mineradd':
            ctx.user_data['await_miner_add']=True
            await q.edit_message_text(cfg.MINER_ADD_PROMPT)
            return
        if op=='mrestart':
            try:
                miner.docker('restart','--time','20',miner.MINER)
                await show(update,'miner:0',cfg.MINER_RESTARTED)
            except miner.Problem as e:
                await show(update,'miner:0',cfg.MINER_RESTART_FAILED_PREFIX+e.msg)
            return
        if op=='mset':
            login,field=parts[1],parts[2]
            if field not in miner.OPTIONS:
                await show(update,'miner:0',cfg.INVALID_SETTING); return
            try:
                item=next(x for x in miner.config() if x['login']==login)
                current=item['settings'].get(field)
                value=not current if isinstance(current,bool) else True
                result=miner.config('edit',login,{field:value})
                await show(update,'minerch:'+login,cfg.MINER_SETTING_SAVED)
            except (StopIteration,miner.Problem) as e:
                await show(update,'miner:0',cfg.MINER_SETTING_FAILED_PREFIX+getattr(e,'msg',str(e)))
            return
        if op=='mdel':
            login=parts[1]
            try:
                miner.config('delete',login)
                await show(update,'miner:0',
                           cfg.MINER_CHANNEL_DELETED.format(login=login))
            except miner.Problem as e:
                await show(update,'miner:0',cfg.MINER_CHANNEL_DELETE_FAILED_PREFIX+e.msg)
            return
        if op=='mrename':
            ctx.user_data['await_miner_rename']=parts[1]
            await q.edit_message_text(cfg.MINER_RENAME_PROMPT)
            return
        if op=='listadd':
            ctx.user_data['await_listadd']=parts[1]
            await q.edit_message_text(cfg.LIST_ADD_PROMPT)
            return
        if op=='move':
            login,target=parts[1],parts[2]
            try:
                miner.lists_put(login,{'list':target})
                await show(update,'lists:'+target+':0',
                           cfg.MOVE_DONE.format(login=login,target=target))
            except miner.Problem as e:
                await show(update,'listitem:'+('white' if target=='black' else 'black')+':'+login,
                           cfg.MOVE_FAILED_PREFIX+e.msg)
            return
        if op=='listdel':
            login=parts[1]
            try:
                miner.lists_put(login,{'list':None})
                await show(update,'home:0',cfg.LIST_ITEM_DELETED.format(login=login))
            except miner.Problem as e:
                await show(update,'home:0',cfg.LIST_ITEM_DELETE_FAILED_PREFIX+e.msg)
            return
        if op=='interval':
            ctx.user_data['await_interval']=True
            await q.edit_message_text(cfg.INTERVAL_PROMPT); return
        if op in ('refresh','refreshdiag'):
            with db.tx() as c:
                seq=int(db.get(c,'scan_seq','0')); before=int(db.get(c,'total_events','0')); db.put(c,'refresh_request',time.time_ns())
            await q.edit_message_text(cfg.REFRESH_STARTED)
            result=cfg.REFRESH_NO_RESPONSE
            for _ in range(30):
                await asyncio.sleep(.5)
                with db.db() as c:
                    if int(db.get(c,'scan_seq','0'))>seq:
                        status=db.get(c,'source_status')
                        if status!='ok': result=cfg.REFRESH_READ_ERROR; break
                        if db.get(c,'caught_up')=='1':
                            count=int(db.get(c,'total_events','0'))-before
                            result=cfg.REFRESH_DONE_NEW.format(count=count) if count else cfg.REFRESH_DONE_NONE
                            break
            await show(update,'diagnostics' if op=='refreshdiag' else 'home:0',result); return
        if op=='retainglobal':
            with db.tx() as c:
                value = 'no' if db.get(c, 'retention_global', cfg.DEFAULT_RETENTION_GLOBAL) == 'yes' else 'yes'
                db.set_global_mode(c, 'retention_global', value)
            await show(update, 'settings')
            return

        if op=='aggregateglobal':
            with db.tx() as c:
                value = 'no' if db.get(c, 'aggregate_shortage_global', cfg.DEFAULT_AGGREGATE_SHORTAGE_GLOBAL) == 'yes' else 'yes'
                db.set_global_mode(c, 'aggregate_shortage_global', value)
            await show(update, 'settings')
            return

        if op=='onlineonlyglobal':
            with db.tx() as c:
                value='no' if db.get(c,'online_only_global',cfg.DEFAULT_ONLINE_ONLY_GLOBAL) == 'yes' else 'yes'
                db.set_global_mode(c,'online_only_global',value)
            await show(update,'settings')
            return

        if op in ('allalerts', 'allretention', 'allaggregate'):
            await show(update, 'settings', cfg.OLD_ALL_BUTTONS_NOTICE)
            return

        if op=='chmode':
            if len(parts) != 4 or parts[2] not in ('retention','aggregate_shortage','online_only') or parts[3] not in ('inherit','yes','no'):
                await show(update, 'home:0', cfg.INVALID_SETTING)
                return
            found=False
            with db.tx() as c:
                ch=channel(c,int(parts[1]))
                if ch:
                    db.set_channel_mode(c,ch['id'],parts[2],parts[3]); found=True
            if not found:
                await show(update,'home:0',cfg.CHANNEL_NOT_FOUND); return
            await show(update,f'chsettings:{parts[1]}',cfg.SETTING_SAVED)
            return

        if op=='hidedefault':
            with db.tx() as c:
                value='no' if db.get(c,'hide_default_rewards',cfg.DEFAULT_HIDE_DEFAULT_REWARDS) == 'yes' else 'yes'
                db.put(c,'hide_default_rewards',value)
            await show(update, 'settings')
            return

        if op in ('availglobal', 'priceglobal'):
            key = 'reward_availability_global' if op == 'availglobal' else 'reward_price_global'
            default = (
                cfg.DEFAULT_REWARD_AVAILABILITY_GLOBAL
                if key == 'reward_availability_global'
                else cfg.DEFAULT_REWARD_PRICE_GLOBAL
            )
            with db.tx() as c:
                value = 'no' if db.get(c, key, default) == 'yes' else 'yes'
                db.set_reward_notify_global(c, key, value)
            await show(update, 'settings')
            return

        if op in ('retainchannel', 'aggregatechannel'):
            await show(update, f'chsettings:{parts[1]}', cfg.CHOOSE_CHANNEL_OR_GENERAL)
            return

        if op=='deleteconfirm':
            with db.tx() as c:
                entries=archives.parse_entries(db.get(c,'archive_entries','[]'))
                if entries:
                    db.put(c,'archive_confirmation',json.dumps(entries))
                    db.put(c,'archive_confirmation_token',secrets.token_hex(8))
                    db.put(c,'archive_confirmation_at',time.time())
                else: archives.clear(c,db)
            await show(update,'deleteconfirm')
            return

        if op=='delete':
            token=parts[1] if len(parts)>1 else ''
            notice=''
            with db.tx() as c:
                expected=db.get(c,'archive_confirmation_token')
                entries=_confirmed_archives(c)
                current=archives.parse_entries(db.get(c,'archive_entries','[]'))
                valid=archives.confirmation_valid(
                    token,expected,entries,current,
                    archives.confirmation_time(db.get(c,'archive_confirmation_at','0')),
                    time.time(),cfg.ARCHIVE_CONFIRM_TTL_SECONDS
                )
                if not valid:
                    if expected or entries: archives.clear(c,db)
                    notice=cfg.CONFIRMATION_EXPIRED
                elif db.get(c,'delete_requested','0')=='1':
                    notice=cfg.DELETE_ALREADY_PENDING
                else:
                    db.put(c,'archive_delete_payload',json.dumps(entries))
                    db.put(c,'delete_request_token',secrets.token_hex(16))
                    db.put(c,'delete_requested','1')
                    db.put(c,'delete_result',cfg.DELETE_REQUEST_SENT)
                    archives.clear(c,db)
            await show(update,'settings',notice)
            return
        if op=='toggle':
            rewardrow=int(parts[1]); p=int(parts[2])
            view=f'home:0'; notice=''
            with db.tx() as c:
                r=c.execute('SELECT r.*,ch.rowid AS chrow FROM rewards r JOIN channels ch ON ch.id=r.channel_id WHERE r.rowid=?',(rewardrow,)).fetchone()
                if not r:
                    notice=cfg.REWARD_NOT_FOUND
                else:
                    view=f"rewards:{r['chrow']}:{p}"
                    if c.execute('SELECT 1 FROM watches WHERE channel_id=? AND reward_id=?',(r['channel_id'],r['id'])).fetchone():
                        c.execute('DELETE FROM watches WHERE channel_id=? AND reward_id=?',(r['channel_id'],r['id']))
                        c.execute('DELETE FROM outbox WHERE channel_id=? AND reward_id=?',(r['channel_id'],r['id']))
                        if db.aggregate(c,r['channel_id'])[1]: db.reevaluate_channel(c,r['channel_id'],reset=True)
                    elif not r['present']:
                        notice=cfg.REWARD_MISSING
                    else:
                        c.execute("INSERT INTO watches(channel_id,reward_id,watch_token) VALUES(?,?,lower(hex(randomblob(16))))",(r['channel_id'],r['id']))
                        db.init_watch_state(c,r['channel_id'],r['id'])
                        db.reevaluate_channel(c,r['channel_id'],reset=db.aggregate(c,r['channel_id'])[1])
            await show(update,view,notice); return
        if op in ('alerts','clear'):
            found=True
            with db.tx() as c:
                ch=channel(c,int(parts[1]))
                if not ch:
                    found=False
                elif op=='clear':
                    c.execute('DELETE FROM watches WHERE channel_id=?',(ch['id'],))
                    c.execute('DELETE FROM outbox WHERE channel_id=?',(ch['id'],))
                else:
                    c.execute('UPDATE channels SET alerts=1-alerts WHERE id=?',(ch['id'],))
                    if ch['alerts']: c.execute('DELETE FROM outbox WHERE channel_id=?',(ch['id'],))
                    db.evaluate(c,ch['id'])
            if not found:
                await show(update,'home:0',cfg.CHANNEL_NOT_FOUND); return
            await show(update,f'chsettings:{parts[1]}'); return
        await show(update,v)
    except (ValueError,IndexError): await show(update,'home:0',cfg.INVALID_ACTION)

async def text_handler(update,ctx):
    if not allowed(update): return
    t=update.message.text.strip()
    if ui.deferred_action_stale(ctx.user_data, profiles.active_id()):
        for k in ('await_miner_add','await_miner_rename','await_listadd','await_profile_create','await_profile_rename','channel_action_profile'): ctx.user_data.pop(k,None)
        await show(update,'home:0',cfg.PROFILE_CHANGED_RESTART); return
    if ctx.user_data.get('await_profile_create'):
        try: profiles.create(t); ctx.user_data.pop('await_profile_create',None); ctx.user_data.pop('channel_action_profile',None); await show(update,'profiles:0',cfg.PROFILE_CREATED)
        except miner.Problem as e: await update.message.reply_text(e.msg+cfg.PROFILE_TRY_AGAIN_SUFFIX)
        return
    if ctx.user_data.get('await_profile_rename'):
        try: profiles.rename(ctx.user_data['await_profile_rename'],t); ctx.user_data.pop('await_profile_rename',None); ctx.user_data.pop('channel_action_profile',None); await show(update,'profiles:0',cfg.PROFILE_RENAMED)
        except miner.Problem as e: await update.message.reply_text(e.msg+cfg.PROFILE_TRY_AGAIN_SUFFIX)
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
                cfg.MINER_ADDED.format(login=login),
                reply_markup=M([[B(cfg.BTN_MINER,callback_data='miner:0')],
                                [B(cfg.BTN_RESTART_MINER,callback_data='mrestart')]])
            )
        except miner.Problem as e:
            await update.message.reply_text(cfg.MINER_ADD_FAILED_PREFIX+e.msg)
        return
    if ctx.user_data.get('await_miner_rename'):
        old=ctx.user_data.pop('await_miner_rename')
        try:
            login=miner.login_value(t)
            miner.config('edit',old,{'login':login})
            await update.message.reply_text(cfg.MINER_RENAMED.format(login=login))
        except miner.Problem as e:
            await update.message.reply_text(cfg.MINER_RENAME_FAILED_PREFIX+e.msg)
        return
    if ctx.user_data.get('await_listadd'):
        kind=ctx.user_data.pop('await_listadd')
        names=[x.strip().lstrip('@') for x in t.splitlines() if x.strip()]
        if not names:
            await update.message.reply_text(cfg.LIST_EMPTY); return
        done=[]; errors=[]
        for i,name in enumerate(names):
            try:
                miner.lists_put(name,{'list':kind,'operation_id':f'tg-{time.time_ns()}-{i}'})
                done.append(miner.login_value(name))
            except miner.Problem as e:
                errors.append(f'{name}: {e.msg}')
        message=cfg.LIST_ADDED.format(kind=kind,count=len(done))
        if errors:
            shown=errors[:cfg.MAX_LIST_ERRORS]
            message+=cfg.LIST_ERRORS_HEADER+'\n'.join(shown)
            if len(errors)>len(shown):
                message+=cfg.LIST_ERRORS_MORE.format(count=len(errors)-len(shown))
        await update.message.reply_text(message)
        return
    if not ctx.user_data.get('await_interval'): return
    if not t.isascii() or not t.isdigit() or int(t)<1 or int(t)>999999999:
        await update.message.reply_text(cfg.INTERVAL_INVALID); return
    with db.tx() as c: db.put(c,'interval',int(t)); db.put(c,'refresh_request',time.time_ns())
    ctx.user_data.pop('await_interval',None)
    await show(update,'settings',cfg.INTERVAL_SAVED)

async def notifications(app):
    """Deliver outbox items with an explicit claim, so a crash cannot silently lose them.

    Delivery is at-least-once: a claim older than CLAIM_TIMEOUT is reset to
    'pending' and the message may be sent again if the process died between the
    Telegram call and marking the row delivered.
    """
    while True:
        item=None
        try:
            with db.tx() as c:
                item=db.claim_next(c,time.time(),NOTIFY_CLAIM_TIMEOUT)
            if item:
                await app.bot.send_message(chat_id=OWNER,text=item['message'].removesuffix(cfg.LEGACY_NOTIFICATION_SUFFIX))
                await _mark_delivered(item)
            else: await asyncio.sleep(2)
        except (TelegramError,OSError):
            logging.warning(cfg.LOG_NOTIFY_SEND_FAILED)
            if item:
                try:
                    with db.tx() as c: db.release_claim(c,item)
                except Exception: logging.warning(cfg.LOG_NOTIFY_QUEUE_ERROR)
            await asyncio.sleep(30)
        except Exception:
            logging.warning(cfg.LOG_NOTIFY_QUEUE_ERROR)
            await asyncio.sleep(30)

async def _mark_delivered(item):
    """Remove a claimed row after the send, retrying ordinary DB failures."""
    for attempt in range(NOTIFY_DB_RETRIES):
        try:
            with db.tx() as c:
                db.confirm_delivery(c,item)
            return
        except sqlite3.Error:
            if attempt==NOTIFY_DB_RETRIES-1:
                # Leave the row claimed; the stale reset retries it (at-least-once).
                logging.warning(cfg.LOG_NOTIFY_DB_FAILED)
                return
            await asyncio.sleep(.2+.1*attempt)

async def post_init(app): app.bot_data['task']=asyncio.create_task(notifications(app))
async def post_shutdown(app):
    app.bot_data['task'].cancel()
    try: await app.bot_data['task']
    except asyncio.CancelledError: pass

async def error_handler(update, context):
    error=context.error
    logging.error(cfg.LOG_TELEGRAM_HANDLER_ERROR,exc_info=error)
    if not (update and allowed(update) and update.effective_message): return
    message=update.effective_message
    try:
        if error is None:
            await message.reply_text(cfg.GENERIC_ERROR); return
        report=ui.error_report(error)
        text=cfg.GENERIC_ERROR_REASON.format(reason=report)
        if ui.message_fits(text):
            await message.reply_text(text); return
        # Telegram rejects longer messages; the report is never cut, it is attached.
        await message.reply_text(cfg.GENERIC_ERROR_ATTACHED)
        details=''.join(traceback.format_exception(error)).encode('utf-8')
        await message.reply_document(io.BytesIO(details),filename='error.txt')
    except TelegramError as reply_error:
        logging.warning(cfg.LOG_TELEGRAM_REPLY_FAILED,exc_info=reply_error)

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
