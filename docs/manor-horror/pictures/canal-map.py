# Draws the map of town.md as SVG in the current folder. Metres in the town's own axes (x east, y north, origin in the middle of the canal, which is (-11, -45) in the axes of the manor). Take a screenshot for the PNG.
PAPER,INK,RED,SOFT='#f6f1e6','#2b2320','#a8321f','#8a7d70'
F="font-family='Noto Sans CJK SC, Noto Sans SC, WenQuanYi Zen Hei, sans-serif'"
K,W,H,OX,OY=32,1700,1560,50,130
X0,Y1=-25,20.5
o=[]
def p(x,y): return OX+(x-X0)*K, OY+(Y1-y)*K
def rect(x0,y0,x1,y1,fill='none',st=INK,w=2.5,dash=''):
    a,b=p(x0,y1); o.append(f"<rect x='{a:.1f}' y='{b:.1f}' width='{(x1-x0)*K:.1f}' height='{(y1-y0)*K:.1f}' fill='{fill}' stroke='{st}' stroke-width='{w}' stroke-dasharray='{dash}'/>")
def line(pts,st=INK,w=3,dash='',cap='butt'):
    q=' '.join('%.1f,%.1f'%p(*a) for a in pts); o.append(f"<polyline points='{q}' fill='none' stroke='{st}' stroke-width='{w}' stroke-dasharray='{dash}' stroke-linecap='{cap}'/>")
def raw(X,Y,t,size,fill=INK,a='start',w=400): o.append(f"<text x='{X:.1f}' y='{Y:.1f}' font-size='{size}' text-anchor='{a}' fill='{fill}' font-weight='{w}' {F}>{t}</text>")
def text(x,y,t,size=21,fill=INK,a='middle',w=400):
    X,Y=p(x,y)
    for i,l in enumerate(t.split('\n')): raw(X,Y+i*size*1.28,l,size,fill,a,w)
def door(x0,y0,x1,y1): line([(x0,y0),(x1,y1)],PAPER,11); line([(x0,y0),(x1,y1)],RED,5)
ROOM,SHUT,WAY,WATER='#efb8a4','#ddd5c5','#ece5d5','#b7cccd'
# ground
rect(-24.5,-3,24.5,3,WATER,'none'); rect(-22,3,22,7,WAY,SOFT,1.5); rect(-22,-7,22,-3,WAY,SOFT,1.5)
rect(-20,17.3,-4,19,WAY,SOFT,1.5); rect(-20,16,-12,17.3,WAY,SOFT,1.5); rect(10,7,12,19,WAY,SOFT,1.5); rect(-20,-16.6,0,-15,WAY,SOFT,1.5); rect(17,-15,19,-7,WAY,SOFT,1.5)
text(-1,.2,'canal 河, 6 m',22,'#4d6a6b'); text(-14.6,4.7,'north street, 4 m wide',19,SOFT,'start'); text(-14.6,-5.4,'south street',19,SOFT,'start')
text(-12,17.9,'back lane',18,SOFT); text(-9,-16.1,'back lane',18,SOFT)
# bridges, landing, gate
rect(-18.5,-3.4,-15.5,3.4,'#cfc6b4',INK,3); text(-17,.5,'stone\nbridge\n拱桥',18)
rect(15.2,-3.2,16.8,3.2,'#c9ad86',INK,3); text(17.2,.2,'plank bridge\n板桥',18,INK,'start')
rect(5,-3,8,-1.6,'#cfc6b4',INK,2); text(4.7,-2.2,'landing 埠头',18,INK,'end')
rect(-25,2.6,-22,7.4,ROOM,RED,3); text(-23.5,5.1,'QUAR-\nTER\nGATE',18,INK,w=700); 
line([(11,19),(11,20.6)],SOFT,3,'4 7'); text(11.6,19.6,'to the main gate of the manor',18,RED,'start')
line([(18,-15),(18,-17.6)],SOFT,3,'4 7'); text(16.5,-18.4,'to the harbour',18,SOFT,'start')
# rooms
rect(-20,7,-12,16,ROOM,RED,4); text(-16,12.2,'PAWNSHOP\n当铺\n8 × 9 m',22,w=700)
rect(-11,7,-5,15,SHUT); text(-8,11.2,'shut house A\n6 × 8 m',19,SOFT)
rect(-4,7,10,19,ROOM,RED,4); text(3,9.7,'INN 客栈: front hall, 14 × 5 m',22,w=700)
for a,b,c,d,t in ((-4,12,2,14.6,'room 1'),(4,12,10,14.6,'room 2'),(-4,14.7,2,17.3,'room 3'),(4,14.7,10,17.3,'room 4')): rect(a,b,c,d,'#f7dccf',INK,2); text((a+c)/2,(b+d)/2-.2,t,20)
rect(2,12,4,17.35,WAY,INK,1.5); rect(-4,17.35,10,19,WAY,INK,1.5); text(3,18,'passage',18,SOFT)
rect(12,7,17,12,ROOM,RED,4); text(14.5,10,'WATCH-\nTOWER 更楼\n5 × 5 m',20,w=700)
rect(17.4,7,22,15,SHUT); text(19.7,11.3,'shut\nhouse B',19,SOFT)
rect(-20,-15,-13,-7,ROOM,RED,4); text(-16.5,-10.3,'PAPER SHOP\n纸扎铺\n7 × 8 m',22,w=700)
rect(-12.6,-15,-8,-7,SHUT); text(-10.3,-10.8,'shut\nhouse B',19,SOFT); rect(-7.6,-15,-1.6,-7,SHUT); text(-4.6,-10.8,'shut house A',19,SOFT)
rect(0,-21,16,-7,ROOM,RED,4); rect(0,-21,16,-17,'#e39a84',INK,2); text(8,-19.2,'shed with vats',20)
for y in (-9.8,-11.2,-12.6,-14,-15.4): line([(2.2,y),(6.6,y)],'#3f5f8f',5); line([(9.4,y),(13.8,y)],'#3f5f8f',5)
text(8,-8.6,'DYE HOUSE 染坊: yard full of cloth, 16 × 14 m',21,w=700)
# doors
for d in ((-17,7,-15.4,7),(-19.4,16,-18.4,16),(1.8,7,4.2,7),(2.4,12,3.6,12),(-4,17.6,-4,18.7),(10,17.6,10,18.7),(14,7,15,7),(12,9,12,10),(2.4,17.35,3.6,17.35),(-17.3,-7,-15.7,-7),(-19.4,-15,-18.4,-15),(6.8,-7,9.2,-7),(0,-16.4,0,-15.2),(2,13,2,13.9),(4,13,4,13.9),(2,15.6,2,16.5),(4,15.6,4,16.5)): door(*d)
raw(50,58,'Quarter 2, Canal Street 河街: a proposal',38,w=700); raw(50,98,'Two streets, two bridges, one ring. No dead ends: every room has two ways out.',22)
y=H-32
for i,(c,s,t) in enumerate(((ROOM,RED,'rooms to walk into'),(SHUT,INK,'outside only'),(WAY,SOFT,'where people walk'))): o.append(f"<rect x='{50+i*250}' y='{y-20}' width='26' height='26' fill='{c}' stroke='{s}' stroke-width='2'/>"); raw(86+i*250,y,t,21)
o.append(f"<line x1='810' x2='{810+10*K}' y1='{y-6}' y2='{y-6}' stroke='{INK}' stroke-width='3'/>"); raw(822+10*K,y,'10 m',21); o.append(f"<line x1='1240' x2='1275' y1='{y-6}' y2='{y-6}' stroke='{RED}' stroke-width='5'/>"); raw(1286,y,'door',21); raw(W-50,y,'north is up',21,a='end')
open('canal-map.svg','w').write(f"<svg xmlns='http://www.w3.org/2000/svg' width='{W}' height='{H}' viewBox='0 0 {W} {H}'><rect width='{W}' height='{H}' fill='{PAPER}'/>{''.join(o)}</svg>")
