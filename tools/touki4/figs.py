# coding: utf-8
# 小4 冬期講習の図（ぜんぶ SVG で作図。教材の図は使っていない）
import math
K='#1f2937'; B='#2563eb'; R='#dc2626'
def svg(w,h,body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w*2}" height="{h*2}" font-family="\'Hiragino Sans\',\'Noto Sans JP\',sans-serif"><rect width="100%" height="100%" fill="#fff"/>{body}</svg>'
def T(x,y,s,c=K,z=17,a='middle'): return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{z}" fill="{c}" text-anchor="{a}" font-weight="600">{s}</text>'
def L(x1,y1,x2,y2,c=K,w=2,d=''): return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{d}"' if d else '')+'/>'
def P(pts,f='#eff6ff',c=K): return '<polygon points="'+' '.join(f'{x:.1f},{y:.1f}' for x,y in pts)+f'" fill="{f}" stroke="{c}" stroke-width="2" stroke-linejoin="round"/>'
def D(d,f='none',c=K,w=2,ds=''): return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}"'+(f' stroke-dasharray="{ds}"' if ds else '')+'/>'
def E(x,y,rx,ry,f='none',c=K,ds=''): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{c}" stroke-width="2"'+(f' stroke-dasharray="{ds}"' if ds else '')+'/>'
def ra(x,y,sx=1,sy=-1): return D(f'M{x+10*sx},{y} V{y+10*sy} H{x}',w=1.3)

def polygon(angs, hide):
    """内角どおりに正しく作図。hide 番目を ㋐ にする"""
    n=len(angs); assert sum(angs)==180*(n-2)
    h=0; dirs=[]
    for i in range(n): dirs.append((math.cos(math.radians(h)),math.sin(math.radians(h)))); h-=180-angs[(i+1)%n]
    ln=[1.0]*n
    # 最後の2辺の長さで とじる
    sx=sum(ln[i]*dirs[i][0] for i in range(n-2)); sy=sum(ln[i]*dirs[i][1] for i in range(n-2))
    (a,c),(b,d)=dirs[n-2],dirs[n-1]; det=a*d-b*c
    ln[n-2]=(-sx*d+b*sy)/det; ln[n-1]=(-a*sy+c*sx)/det
    assert min(ln)>0.3,ln
    p=[(0,0)]
    for i in range(n-1): p.append((p[-1][0]+ln[i]*dirs[i][0],p[-1][1]+ln[i]*dirs[i][1]))
    X=[q[0] for q in p];Y=[q[1] for q in p]; s=230/max(max(X)-min(X),max(Y)-min(Y))
    p=[((x-min(X))*s+30,(y-min(Y))*s+25) for x,y in p]
    cx=sum(x for x,_ in p)/n; cy=sum(y for _,y in p)/n
    o=P(p)
    for i,(x,y) in enumerate(p):
        dd=math.hypot(cx-x,cy-y); k=36/dd
        o+=T(x+(cx-x)*k,y+(cy-y)*k+6,'㋐' if i==hide else f'{angs[i]}°',R if i==hide else K,16)
    return svg(290,round(max(y for _,y in p)+28),o)

def para(): return svg(300,190,P([(30,150),(200,150),(260,40),(90,40)])+L(90,40,90,150,B,2,'5 4')+ra(90,150)+T(112,102,'6cm',B)+T(115,174,'7cm'))
def tri(): return svg(300,190,P([(30,150),(260,150),(190,30)])+L(190,30,190,150,B,2,'5 4')+ra(190,150,-1)+T(165,100,'8cm',B)+T(145,174,'9cm'))
def trap(): return svg(300,190,P([(30,150),(260,150),(200,40),(75,40)])+L(75,40,75,150,B,2,'5 4')+ra(75,150)+T(98,102,'6cm',B)+T(138,30,'5cm')+T(145,174,'9cm'))
def quad(): return svg(320,230,P([(20,110),(110,30),(300,110),(200,200)])+L(20,110,300,110)+L(110,30,110,110,B,2,'5 4')+L(200,110,200,200,B,2,'5 4')+ra(110,110)+ra(200,110,-1,1)+T(135,78,'5cm',B)+T(226,155,'8cm',B)+T(152,128,'14cm',z=15))
def sector(r,deg,lab):
    s=130; a=math.radians(deg); x,y=40,170
    if deg>90: x=150
    ex,ey=x+s*math.cos(a),y-s*math.sin(a)
    m=a/2
    o=D(f'M{x},{y} L{x+s},{y} A{s},{s} 0 0 0 {ex:.1f},{ey:.1f} Z','#eff6ff')
    o+=D(f'M{x+24},{y} A24,24 0 0 0 {x+24*math.cos(a):.1f},{y-24*math.sin(a):.1f}',w=1.3)
    o+=T(x+46*math.cos(m),y-46*math.sin(m)+6,f'{deg}°',R,15)+T(x+s/2,y+22,lab)
    return svg(300 if deg>90 else 200,205,o)
def semi(): return svg(280,170,D('M30,130 A110,110 0 0 1 250,130 Z','#eff6ff')+T(140,153,'20cm'))
def track(): return svg(340,170,D('M80,30 H260 A54,54 0 0 1 260,138 H80 A54,54 0 0 1 80,30 Z','#eff6ff')+L(80,30,80,138,K,1.5,'5 4')+L(260,30,260,138,K,1.5,'5 4')+T(170,162,'10cm')+T(103,90,'6cm'))
def box(a,b,c):  # 横a 奥行b 高さc（文字）
    o=P([(40,70),(200,70),(200,180),(40,180)])+P([(40,70),(95,30),(255,30),(200,70)],'#dbeafe')+P([(200,70),(255,30),(255,140),(200,180)],'#bfdbfe')
    return svg(310,212,o+T(120,202,a)+T(248,175,b,a='start')+T(262,92,c,a='start'))
def triprism(a,b,c,h):
    # 底面は直角三角形（a,b が直角をはさむ辺）
    A,Bp,C=(60,60),(200,60),(60,20); H=130
    dn=lambda p:(p[0],p[1]+H)
    A=(70,75);Bp=(230,75);C=(120,25)
    o=P([A,Bp,dn(Bp),dn(A)])+P([A,Bp,C],'#dbeafe')+L(*C,*dn(C),K,1.5,'5 4')+L(*dn(A),*dn(C),K,1.5,'5 4')+L(*dn(C),*dn(Bp),K,1.5,'5 4')
    # 直角は C
    o+=D(f'M{C[0]-7},{C[1]+7} l8,6 l8,-7',w=1.3)
    return svg(300,240,o+T(82,46,a,a='end')+T(188,42,b,a='start')+T(150,94,c)+T(240,145,h,a='start'))
def trapprism():
    A,B2,C,Dd=(50,90),(230,90),(170,35),(90,35); H=110
    dn=lambda p:(p[0],p[1]+H)
    o=P([A,B2,dn(B2),dn(A)])+P([A,B2,C,Dd],'#dbeafe')+L(90,35,90,90,B,1.6,'4 3')+ra(90,90)
    o+=L(*Dd,*dn(Dd),K,1.4,'5 4')+L(*C,*dn(C),K,1.4,'5 4')+L(*dn(A),*dn(Dd),K,1.4,'5 4')+L(*dn(Dd),*dn(C),K,1.4,'5 4')+L(*dn(C),*dn(B2),K,1.4,'5 4')
    return svg(300,220,o+T(130,26,'3cm')+T(112,72,'4cm',B,15)+T(160,108,'7cm')+T(240,152,'9cm',a='start'))
def boxnet():
    s=13; a,b,c=8*s,5*s,3*s; x,y=70,30+c
    r=lambda X,Y,W,H:P([(X,Y),(X+W,Y),(X+W,Y+H),(X,Y+H)])
    o=r(x,y,a,b)+r(x,y-c,a,c)+r(x,y+b,a,c)+r(x,y+b+c,a,b)+r(x-c,y,c,b)+r(x+a,y,c,b)
    return svg(270,round(y+2*b+c+30),o+T(x+a/2,y+2*b+c+22,'8cm')+T(x+a+c+8,y+b/2+6,'5cm',a='start')+T(x+a+8,y+b+c/2+6,'3cm',a='start'))
def cyl(r,h): return svg(260,240,D('M50,50 V190 A70,22 0 0 0 190,190 V50','#eff6ff')+E(120,50,70,22,'#dbeafe')+D('M50,190 A70,22 0 0 1 190,190',w=1.4,ds='5 4')+L(120,50,190,50,B)+T(152,44,r,B,15)+T(200,128,h,a='start'))
def halfcyl(): return svg(260,240,D('M50,50 V190 A70,40 0 0 0 190,190 V50','#eff6ff')+D('M50,50 A70,40 0 0 0 190,50 Z','#dbeafe')+L(50,190,190,190,K,1.4,'5 4')+T(120,42,'8cm')+T(200,128,'10cm',a='start'))
def cone(r,h,l):
    return svg(280,240,D('M130,25 L50,185 A80,22 0 0 0 210,185 Z','#eff6ff')+D('M50,185 A80,22 0 0 1 210,185',w=1.4,ds='5 4')+L(130,25,130,185,R,1.8,'5 4')+L(130,185,210,185,B)+ra(130,185)+T(124,152,h,R,15,'end')+T(168,180,r,B,15)+T(178,98,l,a='start'))
def frustum():
    o=D('M95,110 L50,200 A90,24 0 0 0 230,200 L185,110','#eff6ff')+E(140,110,45,12,'#dbeafe')+D('M50,200 A90,24 0 0 1 230,200',w=1.4,ds='5 4')
    o+=L(95,110,140,20,K,1.3,'5 4')+L(185,110,140,20,K,1.3,'5 4')+L(140,20,140,200,R,1.6,'5 4')+L(140,110,185,110,B)+L(140,200,230,200,B)
    o+=T(208,114,'3cm',B,14)+T(188,195,'6cm',B,14)+L(30,20,30,110,R,1.4)+L(30,110,30,200,R,1.4)+L(24,20,36,20,R,1.4)+L(24,110,36,110,R,1.4)+L(24,200,36,200,R,1.4)+T(40,72,'6cm',R,14,'start')+T(36,150,'6cm',R,14,'start')
    return svg(280,240,o)
def cylnet():
    return svg(330,250,P([(20,85),(310,85),(310,170),(20,170)])+E(165,45,40,40,'#dbeafe')+E(165,210,40,38,'#dbeafe').replace('ry="38"','ry="40"').replace('cy="210"','cy="210"')+L(125,45,205,45,B)+T(165,39,'10cm',B,14)+L(24,155,306,155,R,1.6)+D('M32,150 L24,155 L32,160 M298,150 L306,155 L298,160',c=R,w=1.6)+T(165,146,'㋐',R))

# ── 理科 ──
def bat(x,y,n=1,v=False):  # よこ向き回路の電池記号（長い方が＋）
    o=''; w=n*14
    o+=f'<rect x="{x-w/2-3}" y="{y-3}" width="{w+6}" height="6" fill="#fff"/>'
    for i in range(n):
        X=x-w/2+i*14+3; o+=L(X,y-13,X,y+13)+L(X+7,y-7,X+7,y+7,K,4)
        if i<n-1: o+=L(X+7,y,X+14,y)
    return o+L(x-w/2-3,y,x-w/2+3,y)+L(x+w/2-4,y,x+w/2+3,y)
def bulb(x,y): return f'<circle cx="{x}" cy="{y}" r="12" fill="#fef9c3" stroke="{K}" stroke-width="2"/>'+L(x-8.5,y-8.5,x+8.5,y+8.5)+L(x-8.5,y+8.5,x+8.5,y-8.5)
def circ(kind,x,y,name):
    o=T(x+60,y-22,name,R,18)
    if kind=='1': o+=D(f'M{x},{y} H{x+120} V{y+80} H{x} Z')+bulb(x+60,y)+bat(x+60,y+80)
    if kind=='bs': o+=D(f'M{x},{y} H{x+120} V{y+80} H{x} Z')+bulb(x+60,y)+bat(x+60,y+80,2)
    if kind=='bp': o+=D(f'M{x},{y} H{x+120} V{y+80} H{x} Z')+D(f'M{x},{y+48} H{x+120}')+bulb(x+60,y)+bat(x+60,y+48)+bat(x+60,y+80)
    if kind=='ls': o+=D(f'M{x},{y} H{x+120} V{y+80} H{x} Z')+bulb(x+38,y)+bulb(x+82,y)+bat(x+60,y+80)
    if kind=='lp': o+=D(f'M{x},{y} H{x+120} V{y+80} H{x} Z')+D(f'M{x},{y+36} H{x+120}')+bulb(x+60,y)+bulb(x+60,y+36)+bat(x+60,y+80)
    return o
def circuits():
    return svg(500,290,circ('1',30,45,'ア')+circ('bs',190,45,'イ')+circ('bp',350,45,'ウ')+circ('ls',110,185,'エ')+circ('lp',270,185,'オ'))
def pend():
    x,y,l=150,25,140; o=L(60,y,240,y,K,5)
    for a,n in((-35,'A'),(-18,'B'),(0,'C'),(18,'D'),(35,'E')):
        X=x+l*math.sin(math.radians(a));Y=y+l*math.cos(math.radians(a))
        o+=L(x,y,X,Y,K,1.4,'' if a==-35 else '4 4')+f'<circle cx="{X:.1f}" cy="{Y:.1f}" r="9" fill="{"#64748b" if a==-35 else "#e2e8f0"}" stroke="{K}" stroke-width="1.6"/>'+T(X,Y+29,n)
    return svg(300,210,o)
def tempgraph():
    A=[(0,8),(3,6),(6,5),(9,11),(12,17),(14,19),(15,18.5),(18,14),(21,11),(24,9)]
    Bb=[(0,11),(3,10.5),(6,10.5),(9,11.5),(12,12.5),(14,13),(15,12.8),(18,12),(21,11.5),(24,11)]
    X=lambda t:50+t*11.5; Y=lambda v:215-v*9
    o=''
    for v in range(0,21,5): o+=L(50,Y(v),326,Y(v),'#cbd5e1',1)+T(42,Y(v)+5,str(v),z=13,a='end')
    for t in range(0,25,3): o+=L(X(t),Y(0),X(t),Y(20),'#e2e8f0',1)+T(X(t),234,str(t),z=13)
    for d,c,s in((A,R,''),(Bb,B,'6 4')): o+='<polyline points="'+' '.join(f'{X(t):.1f},{Y(v):.1f}' for t,v in d)+f'" fill="none" stroke="{c}" stroke-width="2.5"'+(f' stroke-dasharray="{s}"' if s else '')+'/>'
    return svg(370,255,o+T(X(17.2),Y(17.4),'A',R)+T(X(2),Y(12),'B',B)+T(30,22,'(℃)',z=12)+T(345,234,'(時)',z=12))
def flower():
    o=D('M150,190 V150',w=8,c='#65a30d')+D('M150,150 C60,150 40,90 45,45 C90,60 125,95 138,140 Z','#fbcfe8')+D('M150,150 C240,150 260,90 255,45 C210,60 175,95 162,140 Z','#fbcfe8')
    o+=D('M128,152 Q95,150 88,128 Q115,128 138,145 Z','#bbf7d0')+D('M172,152 Q205,150 212,128 Q185,128 162,145 Z','#bbf7d0')
    o+=E(150,132,15,20,'#d9f99d')+E(150,136,5,7,'#fff')+L(150,112,150,58,K,5)+E(150,54,9,5,'#fde047')
    for x in(118,182): o+=D(f'M{150+(x-150)*.35:.0f},145 Q{x},120 {x},80',w=2)+E(x,74,5,9,'#f59e0b')
    for x1,y1,x2,y2,n in((182,72,285,72,'ア'),(155,52,285,40,'イ'),(245,95,285,105,'ウ'),(205,138,285,140,'エ'),(155,137,285,175,'オ')): o+=L(x1,y1,x2,y2,'#64748b',1.2)+T(298,y2+6,n,R)
    return svg(320,205,o)
FIGS=dict(para=para(),tri=tri(),trap=trap(),quad=quad(),penta=polygon([95,120,110,100,115],4),hexa=polygon([130,115,125,110,120,120],5),
 sec1=sector(9,120,'9cm'),sec2=sector(12,45,'12cm'),sec3=sector(6,90,'6cm'),sec4=sector(9,40,'9cm'),semi=semi(),track=track(),
 box1=box('7cm','4cm','5cm'),box2=box('6cm','4cm','3cm'),tp1=triprism('3cm','4cm','5cm','10cm'),tp2=triprism('6cm','8cm','10cm','15cm'),trp=trapprism(),bnet=boxnet(),
 cyl=cyl('3cm','10cm'),half=halfcyl(),cone=cone('5cm','12cm','13cm'),frus=frustum(),cnet=cylnet(),
 circ=circuits(),pend=pend(),temp=tempgraph(),flower=flower())
if __name__=='__main__':
    import os,sys
    out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../images')
    for k,v in FIGS.items(): open(f'{out}/t4_{k}.svg','w').write(v)
    print(len(FIGS))
