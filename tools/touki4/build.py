# coding: utf-8
# 小4 冬期講習（ena 202701）を index.html・js/passage.js に入れる。問題を直したら もう一度回す（前の分は入れかわる）
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../..'); sys.path.insert(0,H)
import figs,sansu,bunkei
from fractions import Fraction as F
J=lambda s:json.dumps(s,ensure_ascii=False)
U={'san':('sansu',[('s1','1 速さと単位','🚗'),('s2','2 道のり・時間','⏱️'),('s3','3 面積と角','🔺'),('s4','4 円とおうぎ形','🍕'),('s5','5 角柱','🧊'),('s6','6 円柱・円すい','🍦'),('s7','7 分配算・年令算','👨‍👧'),('s8','8 割合','📊')]),
 'rik':('rika',[('r1','1 植物','🌼'),('r2','2 天気','🌤️'),('r3','3 電流','💡'),('r4','4 ふり子','🕰️')]),
 'sha':('shakai',[('h1','1 日本の農業','🌾'),('h2','2 日本の工業','🏭'),('h3','3 国内の交通','🚄'),('h4','4 日本の貿易','🚢')]),
 'kok':('kokugo',[('k1','1 指示語・接続語','👉'),('k2','2 段落の構成','🧱'),('k3','3 品詞','🏷️'),('k4','4 場面','🎬'),('k5','5 心情の変化','💗'),('k6','6 文の型・接続語','🔗'),('k7','7 要旨','🎯'),('k8','8 和語・ことわざ','🍵')])}
A,Z='  // ▼ 小4冬期講習（tools/touki4/build.py が作る）','  // ▲ 小4冬期講習'
subj=[A];name={}
for g,(cat,cs) in U.items():
    base=f"tag: 'tag-touki', category: '{cat}', month: '202701'"
    subj.append(f"  t4_{g}: {{ label: '冬期講習', icon: '⛄', {base}, isGroup: true }},")
    for k,l,i in cs:
        name[k]=l; subj.append(f"  t4_{k}: {{ label: '{l}', icon: '{i}', {base}, parent: 't4_{g}' }},")
subj.append(Z)
qs=[A];n={}
for x in sansu.Q+bunkei.Q:
    u=x['u']; n[u]=n.get(u,0)+1
    d=dict(id=f't4{u}_{n[u]:02}',subject='t4_'+u,month='202701')
    if x.get('ps'): d['passage']=x['ps']
    if 'a' in x: d.update(type='input',answer=x['a']); 
    elif 'sj' in x: d.update(type='selfjudge',answer=x['sj'])
    else:
        k=x['keep']; d.update(type='choice',options=x['o'],answer=k or 0)
        if k is not None: d['keepOrder']=True
    if x.get('mr'): d['mustReduce']=True
    if x.get('fig'): assert x['fig'] in figs.FIGS; d['qImage']=f"/images/t4_{x['fig']}.svg"
    d['q']=f"冬期 {name[u]}（{n[u]}）\n{x['q']}"; d['explanation']=x['e']
    body=', '.join(f"{k}:"+(f"'{v}'" if k in('id','subject','month','type') else J(v)) for k,v in d.items())
    qs.append('  { '+body+' },')
qs.append(Z)
p=os.path.join(R,'index.html'); h=open(p,encoding='utf-8').read()
h=re.sub(re.escape(A)+r'.*?'+re.escape(Z)+r'\n','',h,flags=re.S)
i=h.index('const SUBJECTS = {'); e=h.index('\n};',i)+1
h=h[:e]+'\n'.join(subj)+'\n'+h[e:]
i=h.index('const QUESTIONS = ['); e=h.index('\n];',i)+1
h=h[:e]+'\n'.join(qs)+'\n'+h[e:]
if '冬期講習（4教科）' not in h: 
    o="desc: '算数：速さ２・平均"; assert h.count(o)==1; h=h.replace(o,"desc: '冬期講習（4教科）／算数：速さ２・平均")
open(p,'w',encoding='utf-8').write(h)
p=os.path.join(R,'js/passage.js'); s=open(p,encoding='utf-8').read()
s=re.sub(re.escape(A)+r'.*?'+re.escape(Z)+r'\n','',s,flags=re.S)
i=s.index('const PASSAGES = {'); e=s.index('\n};',i)+1
s=s[:e]+A+'\n'+''.join(f'  {k}: {J(v)},\n' for k,v in bunkei.PS.items())+Z+'\n'+s[e:]
open(p,'w',encoding='utf-8').write(s)
print(sum(n.values()),n)
