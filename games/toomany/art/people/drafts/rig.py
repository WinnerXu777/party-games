import sys; sys.path.insert(0,'/home/user/party-games/games/toomany/art/people')
import numpy as np, moves as M
from build_player import *; from human import Human; from who import PLAYER
H=Human(PLAYER); r=Rig(H,M.STAND); p=game(r.places)*SIZE
for n,q in zip(NAMES,p): print(n,q.round(4))
x=H.skin(r.base); 
for s in ('L','R'):
    for b in ('foot','toe1-1'): print(b,s,(game((r.base[b+'.'+s]@np.r_[H.head(b+'.'+s),1])[:3])*SIZE).round(3),(game((r.base[b+'.'+s]@np.r_[H.tail(b+'.'+s),1])[:3])*SIZE).round(3))
print([b for b in H.order if 'toe' in b or 'foot' in b][:12]); i=[H.order.index(b) for b in H.order if b.startswith(('foot','toe')) and b.endswith('L')]; k=H.W[:,i].sum(1)>.5; k&=np.isin(np.arange(len(k)),H.verts('body')); print('foot box',(game(x[k])*SIZE).min(0).round(3),(game(x[k])*SIZE).max(0).round(3))
import json; json.dump(dict(bones=NAMES,places=p.round(5).tolist()),open('/home/user/party-games/games/toomany/art/people/rig.json','w'),separators=(',',':'))
