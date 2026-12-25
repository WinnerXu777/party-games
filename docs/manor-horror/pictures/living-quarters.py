# Draws the two maps of living-quarters.md as SVG in the current folder. Metres in the courtyard's axes (x east, y north). Take a screenshot of each for the PNG.

PAPER,INK,RED,SOFT='#f6f1e6','#2b2320','#a8321f','#8a7d70'
F="font-family='Noto Sans CJK SC, Noto Sans SC, WenQuanYi Zen Hei, sans-serif'"
class M:
    def __init__(s,x0,x1,y0,y1,k,ox,oy): s.x0,s.y1,s.k,s.ox,s.oy=x0,y1,k,ox,oy; s.o=[]
    def p(s,x,y): return s.ox+(x-s.x0)*s.k, s.oy+(s.y1-y)*s.k
    def rect(s,x0,y0,x1,y1,fill='none',st=INK,w=2,dash='',r=0):
        a,b=s.p(x0,y1); s.o.append(f"<rect x='{a:.1f}' y='{b:.1f}' width='{(x1-x0)*s.k:.1f}' height='{(y1-y0)*s.k:.1f}' rx='{r}' fill='{fill}' stroke='{st}' stroke-width='{w}' stroke-dasharray='{dash}'/>")
    def line(s,pts,st=INK,w=2,dash='',cap='round'):
        q=' '.join('%.1f,%.1f'%s.p(*p) for p in pts); s.o.append(f"<polyline points='{q}' fill='none' stroke='{st}' stroke-width='{w}' stroke-dasharray='{dash}' stroke-linecap='{cap}' stroke-linejoin='round'/>")
    def text(s,x,y,t,size=20,fill=INK,a='middle',w=400):
        X,Y=s.p(x,y)
        for i,l in enumerate(t.split('\n')): s.o.append(f"<text x='{X:.1f}' y='{Y+i*size*1.28:.1f}' font-size='{size}' text-anchor='{a}' fill='{fill}' font-weight='{w}' {F}>{l}</text>")
    def ell(s,x,y,rx,ry,fill): X,Y=s.p(x,y); s.o.append(f"<ellipse cx='{X}' cy='{Y}' rx='{rx*s.k}' ry='{ry*s.k}' fill='{fill}'/>")
    def door(s,x0,y0,x1,y1,st=RED): s.line([(x0,y0),(x1,y1)],PAPER,9,cap='butt'); s.line([(x0,y0),(x1,y1)],st,4,cap='butt')
def out(path,W,H,o): open(path,'w').write(f"<svg xmlns='http://www.w3.org/2000/svg' width='{W}' height='{H}' viewBox='0 0 {W} {H}'><rect width='{W}' height='{H}' fill='{PAPER}'/>{''.join(o)}</svg>")

# ---------------------------------------------------------------- 1. the whole manor
k=19.5; W,H=1680,1130; m=M(-17,66,-14,34,k,30,110)
BUILT,NEW,YARD='#e3d9c4','#efb8a4','#ece5d5'
m.ell(17.6,-2.6,5.4,9.0,'#c3d0cf')
m.rect(-10.7,-11.2,10.7,4.7,YARD); m.rect(-4.5,4.8,4.5,10.7,BUILT); m.rect(-10.1,5,-4.6,10.7,BUILT); m.rect(4.6,5,10.1,10.7,BUILT)
m.text(0,-4.2,'Courtyard\n庭院',24); m.text(0,8.3,'Opera Stage\n戏台',22)
m.rect(10.7,0.9,24.8,2.7,'#d6d0c3'); m.text(17.6,3.3,'bridge',18,SOFT); m.line([(24.8,1.8),(30.2,1.8)],SOFT,3,'3 8')
m.rect(30.2,-4,38.2,7.6,YARD); m.rect(38.2,-3.8,46,7.4,BUILT); m.text(42.1,2.4,'Ancestral\nHall 祠堂',22)
m.rect(38,7.7,48,9.3,'#d6d0c3',w=1.5); m.text(43,8.15,'lane',17,SOFT); m.rect(38,9.4,48,17.3,BUILT); m.text(43,13.7,'Counting\nHouse 账房',22); m.rect(42.8,17.3,48,21,YARD); m.text(45.4,18.8,'yard',17,SOFT)
m.rect(48.2,-0.5,64,17.4,BUILT,r=26); m.text(56.1,9,'Rockery Grotto\n假山',22)
# the house
m.rect(-4,10.9,4,21.8,'#f7dccf',RED,2,'7 6'); m.text(0,17.2,'Back yard\nand well 后院',20)
m.rect(-14.6,22.6,14.6,31.6,NEW,RED,4); m.text(0,27.4,'THE FAMILY HOUSE 内宅',29,INK,w=700); m.text(0,25.3,'living room, bedrooms, servants. Two floors',19)
m.line([(14.8,22.9),(49.8,22.9),(49.8,19.7),(57,19.7),(57,17.6)],RED,15); m.line([(14.8,22.9),(49.8,22.9),(49.8,19.7),(57,19.7),(57,17.6)],'#f7dccf',10); m.text(32,24,'new passage, closes the ring: about 23 seconds',20,RED)
for x in (-2.85,2.85): m.door(x-.65,10.8,x+.65,10.8)
m.door(-1,22.6,1,22.6); m.door(14.6,22.2,14.6,23.7); m.door(-2,-11.2,2,-11.2,INK); m.text(0,-12.9,'main gate',18,SOFT)
m.text(12.3,14.6,'through the two stage doors:\nabout 13 seconds from\nthe middle of the courtyard',19,RED,'start'); m.line([(12,13.4),(3.9,11.2)],RED,2)
m.o.append(f"<text x='40' y='62' font-size='38' font-weight='700' fill='{INK}' {F}>Where the family lived</text><text x='40' y='104' font-size='22' fill='{INK}' {F}>The house stands behind the stage. Today it is only scenery that you see from the courtyard.</text>")
y=1095
for i,(c,t,s_) in enumerate(((NEW,'new',RED),(BUILT,'already modelled',INK))): m.o.append(f"<rect x='{40+i*150}' y='{y-20}' width='26' height='26' fill='{c}' stroke='{s_}' stroke-width='2'/><text x='{76+i*150}' y='{y}' font-size='21' fill='{INK}' {F}>{t}</text>")
a=430; m.o.append(f"<line x1='{a}' x2='{a+10*k}' y1='{y-6}' y2='{y-6}' stroke='{INK}' stroke-width='3'/><text x='{a+10*k+12}' y='{y}' font-size='21' fill='{INK}' {F}>10 m, about 5 seconds of walking</text><text x='1640' y='{y}' font-size='21' text-anchor='end' fill='{INK}' {F}>north is up</text>")
out('living-quarters-manor.svg',W,H,m.o)

# ---------------------------------------------------------------- 2. the rooms (house axes: origin at the middle of the front)
k=50; W,H=1680,1400
def frame(m,x0,x1,yf):
    m.rect(x0,yf,x1,6.8,'#fff8ec',INK,5)
g=M(-16.4,16.4,-1.6,9.6,k,20,170)
g.rect(-14.6,6.8,14.6,9.0,'#b9aa98',INK,4); g.text(0,7.55,'servants\' alley 备弄: narrow, no windows, no light',21)
g.rect(-14.6,-1.0,14.6,0.55,'#e9dfca',INK,2); g.text(-8,-0.35,'veranda 檐廊',20,SOFT); g.text(8,-0.35,'veranda',20,SOFT)
E=[-14.6,-9.29,-3.98,3.98,9.29,14.6]; C=['#d9d4e6','#f3d9c9','#f6e3b0','#dfe6cf','#cfe2e6']
N=[('SERVANTS','下房','6 quilts on one long bed,\nand a seventh'),('LADY OF THE HOUSE','太太房','covered mirror, all the keys,\nshe counts everybody'),('LIVING ROOM','大堂','dinner for five, six bowls.\nClock, vase, empty mirror stand,\nheights cut into a pillar'),('OLD MASTER','老爷房','three bolts inside,\na dummy in the bed'),('YOUNGEST CHILD','小少爷房','toys, drawings on the wall,\nthe nanny\'s mat at the door')]
for i in range(5): g.rect(E[i],0.55,E[i+1],6.8,C[i],INK,5); c=(E[i]+E[i+1])/2; g.text(c,4.3,N[i][0],25 if i!=2 else 30,w=700); g.text(c,3.68,N[i][1],24); g.text(c,2.95,N[i][2],18.5)
for a,b in ((-11.2,-10.0),(-5.9,-4.7),(-1.2,1.2),(4.7,5.9),(10.0,11.2)): g.door(a,0.55,b,0.55)
for a,b in ((-13.9,-12.9),(-8.9,-7.9),(2.3,3.3),(7.9,8.9),(12.9,13.9)): g.door(a,6.8,b,6.8)
for x in (-3.98,3.98): g.door(x,5.3,x,6.3)
g.door(14.6,7.4,14.6,8.6); g.door(9.29,5.3,9.29,6.3)
for sx in (-1,1):
    for q in range(12): X=sx*(4.6+q*0.42); g.line([(X,8.05),(X,8.95)],INK,1.5)
    g.rect(sx*7-1.05,8.2,sx*7+1.05,8.75,'#b9aa98','none',0); g.text(sx*7,8.35,'stairs up',19)
g.text(14.95,-0.25,'to the\ngrotto',18,RED,'start'); g.text(0,-1.45,'back yard and stage doors',19,RED)
u=M(-16.4,16.4,-1.6,9.6,k,20,790)
u.rect(-13,6.8,13,9.0,'#cdbfae',INK,4); u.text(0,7.55,'back gallery, stairs down at both sides',21); u.rect(-13,0.2,13,1.45,'#e9dfca',INK,2); u.text(0,0.72,'balcony, right above the back yard and the stage doors',20,SOFT)
for i in range(12): g.ell(-14.6+i*29.2/11,-0.75,.17,.17,INK)           # pillars of the front: every door lies between two of them
for i in range(10): u.ell(-13+i*26/9,0.15,.16,.16,INK)
for a,b,n,z,t,c in ((-13,-7.22,'DAUGHTER','小姐房','embroidery at the window:\nwho came out of the stage?','#f0d3dc'),(-7.22,7.22,'SHEET LOFT','晾衣楼','rows of white sheets left to dry.\nYour lantern throws every shadow on them','#f4f1ea'),(7.22,13,'ELDEST SON','大少爷房','masks and a costume:\nhe wanted to be on the stage','#d3dfd0')):
    u.rect(a,1.45,b,6.8,c,INK,5); q=(a+b)/2; u.text(q,4.8,n,25,w=700); u.text(q,4.2,z,24); u.text(q,3.5,t,18.5)
for a,b in ((-9.3,-8.1),(8.1,9.3),(-0.8,0.8)): u.door(a,1.45,b,1.45)
for a,b in ((-12.2,-11.2),(11.2,12.2),(-0.6,0.6)): u.door(a,6.8,b,6.8)
for x in (-7.22,7.22): u.door(x,4.9,x,5.9)
o=g.o+u.o+[f"<text x='40' y='62' font-size='38' font-weight='700' fill='{INK}' {F}>The family house, room by room</text>",f"<text x='40' y='112' font-size='26' font-weight='700' fill='{RED}' {F}>Downstairs</text><text x='190' y='112' font-size='21' fill='{INK}' {F}>build first. Red marks are doors, black dots are pillars. Every room has at least two doors.</text>",f"<text x='40' y='770' font-size='26' font-weight='700' fill='{RED}' {F}>Upstairs</text><text x='160' y='770' font-size='21' fill='{INK}' {F}>second step</text>",f"<line x1='40' x2='{40+5*k}' y1='1362' y2='1362' stroke='{INK}' stroke-width='3'/><text x='{52+5*k}' y='1369' font-size='21' fill='{INK}' {F}>5 m</text><text x='1640' y='1369' font-size='21' text-anchor='end' fill='{INK}' {F}>north is up, the courtyard is below</text>"]
out('living-quarters-rooms.svg',W,H,o)
