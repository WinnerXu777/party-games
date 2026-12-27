# Draws the big map of town.md as SVG in the current folder. Metres in the axes of the manor's courtyard (x east, y north), so the manor stays where it is. Take a screenshot for the PNG.
PAPER,INK,RED,SOFT='#f6f1e6','#2b2320','#a8321f','#8a7d70'
F="font-family='Noto Sans CJK SC, Noto Sans SC, WenQuanYi Zen Hei, sans-serif'"
K,W,H,OX,OY,X0,Y1=5.8,1750,1500,50,130,-122,50
o=[]
def p(x,y): return OX+(x-X0)*K, OY+(Y1-y)*K
def rect(x0,y0,x1,y1,fill='none',st=INK,w=2,dash=''):
    a,b=p(x0,y1); o.append(f"<rect x='{a:.1f}' y='{b:.1f}' width='{(x1-x0)*K:.1f}' height='{(y1-y0)*K:.1f}' fill='{fill}' stroke='{st}' stroke-width='{w}' stroke-dasharray='{dash}'/>")
def line(pts,st=INK,w=3,dash='',join='miter'):
    q=' '.join('%.1f,%.1f'%p(*a) for a in pts); o.append(f"<polyline points='{q}' fill='none' stroke='{st}' stroke-width='{w}' stroke-dasharray='{dash}' stroke-linejoin='{join}'/>")
def raw(X,Y,t,size,fill=INK,a='start',w=400): o.append(f"<text x='{X:.1f}' y='{Y:.1f}' font-size='{size}' text-anchor='{a}' fill='{fill}' font-weight='{w}' {F}>{t}</text>")
def text(x,y,t,size=20,fill=INK,a='middle',w=400):
    X,Y=p(x,y)
    for i,l in enumerate(t.split('\n')): raw(X,Y+i*size*1.3,l,size,fill,a,w)
def name(x,y,n,t,sub): text(x,y,f'{n}  {t}',23,w=700); text(x,y-5.4,sub,18)
HAVE,NEW,WAY,WATER,WALL='#e3d9c4','#efb8a4','#fffaf0','#b7cccd','#6d6258'
rect(-114,-158,118,44,'#ebe3d2',WALL,9)                                                        # the city wall
line([(-121,-45),(17,-45),(17,-165)],WATER,6*K)                                                # the canal
rect(6,-150,34,-112,WATER,'none')                                                              # the harbour basin
for a in ([(-110,-21),(124,-21)],[(-41,-21),(-41,-165)],[(-110,-95.5),(88,-95.5)],[(87,-21),(87,-98.4)],[(0,-11),(0,-30)]): line(a,WAY,6*K if a[0][0]!=0 else 5*K)
text(-76,-22,'Main Street 大街',17,SOFT); text(55,-96.7,'Harbour Street',17,SOFT); text(-101,-46,'canal 河',17,'#4d6a6b')
for x,y in ((-41,-45),(17,-95.5),(-86,-45)): rect(x-3.6,y-5,x+3.6,y+5,'#cfc6b4',INK,2) if y!=-95.5 else rect(x-5,y-3.6,x+5,y+3.6,'#cfc6b4',INK,2)
rect(-17,-13,73,32,HAVE,INK,4); text(28,15,'1  THE MANOR 子夜深宅',27,w=700); text(28,8.6,'modelled: courtyard, stage, garden, hall, house,\nCounting House, Apothecary, grotto, cellar',18)
rect(-3,-13.8,3,-12,RED,RED); text(4.5,-16.4,'main gate',17,RED,'start')
rect(-36,-66,13.5,-26,NEW,RED,4); line([(-36,-45),(13.5,-45)],WATER,6*K); name(-11.5,-34.4,2,'CANAL STREET 河街','inn, pawnshop, watchtower'); text(-11.5,-57.5,'dye house, paper shop',18)
rect(-104,-90,-48,-51,NEW,RED,4); name(-76,-67,3,'MARKET 集市','stalls, tea house, puppet stage')
rect(24,-84,81,-28,NEW,RED,4); name(52.5,-53,4,'TEMPLE 城隍庙','City God, ten judges, a bell')
rect(-104,-14,-30,34,NEW,RED,4); name(-67,13,5,'COURT 县衙','drum, courtroom, jail')
rect(48,-150,106,-102,NEW,RED,4); name(77,-122,6,'EXAM GROUND 考棚','rows of tiny cells, all alike')
rect(-14,-152,44,-103,'none',RED,4,'14 7'); text(-4,-121,'7  HAR-\nBOUR\n码头',21,w=700); text(39,-127,'ware-\nhouses',17); text(20,-131,'basin',17,'#4d6a6b')
rect(-104,-150,-48,-102,NEW,RED,4); name(-76,-122,8,'BACK LANES 陋巷','a maze of poor houses')
rect(128,-41,160,-5,NEW,RED,4); text(144,-17,'9  GRAVEYARD',21,w=700); text(144,-23,'坟地',20); text(144,-29,'outside the wall',17); line([(118,-21),(128,-21)],WAY,5*K)
rect(80,-13,112,38,'#e2dac9','none'); text(96,13,'shut houses,\nonly seen',17,SOFT); rect(-34,-90,10,-70,'#e2dac9','none'); text(-12,-81.5,'shut houses, only seen',17,SOFT)
def gate(x,y,v): rect(x-1,y-4,x+1,y+4,RED,RED) if v else rect(x-4,y-1,x+4,y+1,RED,RED)
for g in ((-36,-39.5,1),(-46,-58,1),(-76,-91,0),(-67,-15,0),(52,-27,0),(0,-25,0),(-90,-15,0),(60,-100.5,0),(38,-101,0),(83,-60,1),(77,-100,0),(-10,-100,0),(-76,-100,0),(-46,-125,1)): gate(*g)
rect(-46,-161,-36,-155,INK,INK); rect(-117,-26,-111,-16,INK,INK); rect(115,-26,121,-16,INK,INK); text(-109,-30.5,'WEST GATE 西门',18,RED,'start',700); text(114,-30.5,'EAST GATE 东门',18,RED,'end',700); text(-41,-170,'SOUTH GATE 南门',19,RED,w=700); 
raw(50,58,'The town around the manor 县城: the plan',38,w=700); raw(50,98,'The manor stays as it is and becomes one of nine quarters. A city night opens the manor and two others, and ends at the nearest city gate.',22)
y=H-32
for i,(c,s,t) in enumerate(((HAVE,INK,'already modelled'),(NEW,RED,'new'),(RED,RED,'quarter gate, locked at night'),(INK,INK,'city gate, a way out'))): o.append(f"<rect x='{50+[0,205,300,625][i]}' y='{y-20}' width='26' height='26' fill='{c}' stroke='{s}' stroke-width='2'/>"); raw(86+[0,205,300,625][i],y,t,21)
o.append(f"<line x1='915' x2='{915+50*K}' y1='{y-6}' y2='{y-6}' stroke='{INK}' stroke-width='3'/>"); raw(927+50*K,y,'50 m, 25 seconds of walking',21); raw(W-50,y,'north is up',21,a='end')
open('city-map.svg','w').write(f"<svg xmlns='http://www.w3.org/2000/svg' width='{W}' height='{H}' viewBox='0 0 {W} {H}'><rect width='{W}' height='{H}' fill='{PAPER}'/>{''.join(o)}</svg>")
