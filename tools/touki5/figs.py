# coding: utf-8
# 栄光 小5 冬期講習 国語「情報」の表・グラフ（SVGで作図）
import math,os
K='#1f2937'; C=['#93c5fd','#fde68a','#fca5a5','#d1d5db']
T=lambda x,y,s,z=16,a='middle',w=600:f'<text x="{x:.1f}" y="{y:.1f}" font-size="{z}" fill="{K}" text-anchor="{a}" font-weight="{w}">{s}</text>'
R=lambda x,y,w,h,f:f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{f}" stroke="{K}" stroke-width="1.5"/>'
L=lambda a,b,c,d,s='#9ca3af',w=1:f'<line x1="{a:.1f}" y1="{b:.1f}" x2="{c:.1f}" y2="{d:.1f}" stroke="{s}" stroke-width="{w}"/>'
def svg(w,h,b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w*2}" height="{h*2}" font-family="\'Hiragino Sans\',\'Noto Sans JP\',sans-serif"><rect width="100%" height="100%" fill="#fff"/>{b}</svg>'
def table(title,rows,ws,note=''):
    W=sum(ws)+30; o=T(W/2,24,title,16)
    for r,row in enumerate(rows):
        x=15
        for w,v in zip(ws,row): o+=R(x,36+r*30,w,30,'#e0e7ff' if r==0 else '#fff')+T(x+w/2,57+r*30,v,15); x+=w
    y=36+len(rows)*30+20
    return svg(W,y+(6 if note else -6),o+(T(W-15,y-1,note,11,'end',400) if note else ''))
SRC='この問題のために作った数字です'
def pie():
    o=T(170,24,'いちばん好きな給食は何ですか',16); a=-90
    for (n,v),c in zip([('カレー',40),('あげパン',25),('ラーメン',15),('その他',20)],C):
        b=a+v*3.6; p=lambda d,r=105:(170+r*math.cos(math.radians(d)),148+r*math.sin(math.radians(d)))
        (x1,y1),(x2,y2),(mx,my)=p(a),p(b),p((a+b)/2,68)
        o+=f'<path d="M170,148 L{x1:.1f},{y1:.1f} A105,105 0 {int(v>50)} 1 {x2:.1f},{y2:.1f} Z" fill="{c}" stroke="{K}" stroke-width="1.5"/>'+T(mx,my,n,14)+T(mx,my+18,f'{v}％',14); a=b
    return svg(340,280,o+T(325,273,SRC,11,'end',400))
def axes(title,unit,mx,st,k):
    o=T(210,24,title,16)+T(48,44,unit,12)
    for v in range(0,mx+1,st): o+=L(55,240-v*k,400,240-v*k)+T(48,244-v*k,v,12,'end')
    return o
def bar():
    k=4.6;o=axes('けがをして保健室に来た人数（１か月）','（人）',40,10,k)
    for j,(n,v) in enumerate([('朝の時間',6),('中休み',24),('昼休み',32),('体育の時間',18),('放課後',12)]): o+=R(72+j*67,240-v*k,40,v*k,C[0])+T(92+j*67,235-v*k,v,14)+T(92+j*67,259,n,12)
    return svg(420,285,o+L(55,240,400,240,K,2)+T(405,279,SRC,11,'end',400))
def line():
    k=.42;o=axes('学校図書室の本の貸し出し数（１か月の平均）','（さつ）',400,100,k);pt=[(90+j*70,240-v*k,v) for j,v in enumerate([200,220,230,240,400])]
    o+='<polyline points="'+' '.join(f'{x},{y:.1f}' for x,y,_ in pt)+'" fill="none" stroke="#2563eb" stroke-width="3"/>'
    for j,(x,y,v) in enumerate(pt): o+=f'<circle cx="{x}" cy="{y:.1f}" r="5" fill="#2563eb"/>'+T(x-(12 if j==3 else 0),y-12,v,14)+T(x,259,f'{2021+j}年',13)
    return svg(420,285,o+L(55,240,400,240,K,2)+T(405,279,SRC,11,'end',400))
def obi():
    o=T(215,24,'友だちとの連絡に、どちらを使いますか（100人ずつ）',15)
    for j,(n,a) in enumerate([('小学生',60),('中学生',35),('高校生',10)]):
        y=44+j*48;o+=T(68,y+23,n,14,'end')+R(80,y,a*3.2,34,C[0])+R(80+a*3.2,y,(100-a)*3.2,34,C[1])+T(80+a*1.6,y+23,f'{a}人' if a>=20 else a,14)+T(80+(100+a)*1.6,y+23,f'{100-a}人',14)
    o+=R(130,196,16,16,C[0])+T(152,209,'電話',14,'start')+R(220,196,16,16,C[1])+T(242,209,'メッセージ',14,'start')
    return svg(420,236,o+T(405,230,SRC,11,'end',400))
t=[5.4,6.1,9.4,14.3,18.8,21.9,25.7,26.9,23.3,18.0,12.5,7.7]; JMA='気象庁の平年値（1991〜2020年）'
ch=[('北海道',23,4),('東北',18,7),('関東',9,34),('中部',16,17),('近畿',10,18),('中国',8,6),('四国',5,3),('九州・沖縄',11,11)]
assert sum(x[1] for x in ch)==sum(x[2] for x in ch)==100
FIGS={'kion':table('【表１】１月の平均気温と降水量',[('都市','平均気温','降水量'),('札幌','−3.2度','108.4mm'),('東京','5.4度','59.7mm'),('福岡','6.9度','74.4mm'),('那覇','17.3度','101.6mm')],[100,120,120],JMA),
'tokyo':table('【表２】東京の月別平均気温',[('月','気温','月','気温')]+[(f'{j+1}月',f'{t[j]}度',f'{j+7}月',f'{t[j+6]}度') for j in range(6)],[70,100,70,100],JMA),
'chiiki':table('地域別の面積と人口の割合',[('地域','面積','人口')]+[(a,f'{b}％',f'{c}％') for a,b,c in ch],[130,100,100]),
'kyushoku':pie(),'kega':bar(),'kashidashi':line(),'renraku':obi()}
if __name__=='__main__':
    D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../images')
    for k,v in FIGS.items(): open(f'{D}/t5_{k}.svg','w',encoding='utf-8').write(v)
    print(len(FIGS),'figs')
