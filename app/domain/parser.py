"""Разбираем только нужные записи. Никогда не сохраняем исходные строки."""
import ast, json, re
from datetime import datetime

from app import config as cfg

STAMP = re.compile(r'^(\d{2}/\d{2}/\d{2} \d{2}:\d{2}:\d{2})')
LOGIN = re.compile(r'^[a-zA-Z0-9_]{1,25}$')

def parse(line):
    try:
        m=STAMP.match(line)
        # Время — метка майнера, без предположений о часовом поясе.
        stamp=datetime.strptime(m.group(1), '%d/%m/%y %H:%M:%S').strftime('%Y-%m-%d %H:%M:%S') if m else None
        if 'ChannelPointsContext' in line and 'Data: ' in line and ', Status code: 200, Content: ' in line:
            req=ast.literal_eval(line.split('Data: ',1)[1].split(', Status code:',1)[0])
            if not isinstance(req,dict) or req.get('operationName')!='ChannelPointsContext': return None
            login=(req.get('variables') or {}).get('channelLogin')
            response=json.loads(line.split(', Status code: 200, Content: ',1)[1])
            if response.get('errors') or not isinstance(login,str) or not LOGIN.fullmatch(login): return None
            ch=(((response.get('data') or {}).get('community') or {}).get('channel') or {})
            cid=ch.get('id'); balance=((ch.get('self') or {}).get('communityPoints') or {}).get('balance')
            st=ch.get('communityPointsSettings') or {}
            custom=st.get('customRewards'); automatic=st.get('automaticRewards')
            if cid is None or type(balance) is not int or not 0 <= balance <= 9223372036854775807 or not isinstance(custom,list) or not isinstance(automatic,list): return None
            rewards=[]; seen=set()
            for x in custom+automatic:
                if not isinstance(x,dict): return None
                if x.get('pricingType') != 'POINTS': continue
                rid=x.get('id'); title=x.get('title') or x.get('type'); cost=x.get('cost')
                if cost is None: cost=x.get('defaultCost')
                enabled=x.get('isEnabled')
                if rid is None or not isinstance(title,str) or not title or type(cost) is not int or not 0 <= cost <= 9223372036854775807 or type(enabled) is not bool or str(rid) in seen: return None
                seen.add(str(rid))
                # Optional Twitch fields for custom rewards: absent means
                # "not paused / in stock" so older payloads stay compatible.
                has_stock=('isPaused' in x or 'isInStock' in x)
                if has_stock:
                    paused=x.get('isPaused',False); in_stock=x.get('isInStock',True)
                    if paused is None: paused=False
                    if in_stock is None: in_stock=True
                    if type(paused) is not bool or type(in_stock) is not bool: return None
                    rewards.append((str(rid),title[:500],cost,int(enabled),int(paused),int(in_stock)))
                else:
                    rewards.append((str(rid),title[:500],cost,int(enabled)))
            return ('snapshot',str(cid),login.lower(),balance,rewards,stamp)
        if 'Received: ' in line and 'community-points-user-v1.' in line:
            outer=json.loads(line.split('Received: ',1)[1]); inner=json.loads(outer['data']['message'])
            if inner.get('type') not in ('points-earned','points-spent'): return None
            data=inner['data']; balance=data['balance']; cid=balance.get('channel_id') or data.get('channel_id'); n=balance.get('balance')
            if cid is None or type(n) is not int or not 0 <= n <= 9223372036854775807: return None
            return ('balance',str(cid),n,stamp)
    except (ValueError,TypeError,KeyError,AttributeError,SyntaxError,OverflowError,RecursionError):
        return None
    return None

def _accept(old_stamp, stamp):
    """События без метки времени не должны затирать состояние с меткой."""
    if not old_stamp:
        return True
    if not stamp:
        return False
    return stamp >= old_stamp

def apply(c, event):
    typ,cid,*rest=event
    if typ=='snapshot':
        login,balance,rewards,stamp=rest
        old=c.execute('SELECT balance_at,rewards_at FROM channels WHERE id=?',(cid,)).fetchone()
        if old is None:
            c.execute('INSERT INTO channels(id,login,balance,balance_at,rewards_at) VALUES(?,?,?,?,?)',(cid,login,balance,stamp,stamp))
        else:
            c.execute('UPDATE channels SET login=? WHERE id=?',(login,cid))
            if _accept(old['balance_at'],stamp):
                c.execute('UPDATE channels SET balance=?,balance_at=? WHERE id=?',(balance,stamp,cid))
        if old is None or _accept(old['rewards_at'],stamp):
            c.execute('UPDATE rewards SET present=0 WHERE channel_id=?',(cid,))
            c.executemany('''INSERT INTO rewards(channel_id,id,title,cost,enabled,present,paused,in_stock) VALUES(?,?,?,?,?,1,?,?)
                 ON CONFLICT(channel_id,id) DO UPDATE SET title=excluded.title,cost=excluded.cost,enabled=excluded.enabled,paused=excluded.paused,in_stock=excluded.in_stock,present=1''',
                 [(cid,r[0],r[1],r[2],r[3],r[4] if len(r)>4 else 0,r[5] if len(r)>5 else 1) for r in rewards])
            c.execute('UPDATE channels SET rewards_at=? WHERE id=?',(stamp,cid))
    else:
        n,stamp=rest
        # Если событие пришло раньше ответа с id, сохраняем баланс до появления имени.
        old=c.execute('SELECT balance_at FROM channels WHERE id=?',(cid,)).fetchone()
        if old is None:
            c.execute('INSERT INTO channels(id,login,balance,balance_at) VALUES(?,?,?,?)',(cid,'',n,stamp))
        elif _accept(old['balance_at'],stamp):
            c.execute('UPDATE channels SET balance=?,balance_at=? WHERE id=?',(n,stamp,cid))
