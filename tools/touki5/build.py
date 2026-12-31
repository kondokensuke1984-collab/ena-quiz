# coding: utf-8
# 栄光 小5 冬期講習 国語（eikoh_202701）を index.html・js/passage.js に入れる。直したら figs.py → build.py → tools_extract_202609.py（前の分は入れかわる）
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../..'); sys.path.insert(0,H)
import figs,mondai,honbun
J=lambda s:json.dumps(s,ensure_ascii=False)
U=[('1','1 物語①','🎬'),('2','2 物語②','🥁'),('3','3 説明文①','🚦'),('4','4 説明文②','🐢'),('5','5 情報','📊'),('6','6 短歌・俳句・古典','🌸'),('w','言葉','💬'),('y','漢字の読み','👀'),('k','漢字の書き','✏️'),('s','総合問題','🏁')]
A,Z='  // ▼ 栄光 冬期講習 国語（tools/touki5/build.py が作る）','  // ▲ 栄光 冬期講習 国語'
base="tag: 'tag-touki', category: 'kokugo', month: 'eikoh_202701'"
subj=[A,f"  touki_kok: {{ label: '冬期講習', icon: '🎿', {base}, isGroup: true }},"]+[f"  tkok_{k}: {{ label: '{l}', icon: '{i}', {base}, parent: 'touki_kok' }}," for k,l,i in U]+[Z]
name={k:l for k,l,_ in U}; n={}; qs=[A]
for x in mondai.Q:
    u=x['u']; n[u]=n.get(u,0)+1
    d=dict(id=f'tkok{u}_{n[u]:02}',subject='tkok_'+u,month='eikoh_202701')
    if x.get('ps'): assert x['ps'] in honbun.PS; d['passage']=x['ps']
    if 'a' in x: assert re.fullmatch('[ぁ-んー]+',x['a']),x['a']; d.update(type='input',answer=x['a'])
    elif 'sj' in x: d.update(type='selfjudge',answer=x['sj'])
    else:
        assert len(set(x['o']))==len(x['o'])>=2,x['q']; k=x['keep']; d.update(type='choice',options=x['o'],answer=k or 0)
        if k is not None: d['keepOrder']=True
    if x.get('fig'): assert x['fig'] in figs.FIGS; d['qImage']=f"/images/t5_{x['fig']}.svg"
    d['q']=f"冬期 {name[u]}（{n[u]}）\n{x['q']}"; d['explanation']=x['e']
    qs.append('  { '+', '.join(f"{k}:"+(f"'{v}'" if k in('id','subject','month','type') else J(v)) for k,v in d.items())+' },')
qs.append(Z)
cut=lambda s:re.sub(re.escape(A)+r'.*?'+re.escape(Z)+r'\n','',s,flags=re.S)
def put(s,head,end,ls): i=s.index(head); e=s.index(end,i)+1; return s[:e]+'\n'.join(ls)+'\n'+s[e:]
p=os.path.join(R,'index.html'); h=cut(open(p,encoding='utf-8').read())
h=put(h,'const SUBJECTS = {','\n};',subj); h=put(h,'const QUESTIONS = [','\n];',qs)
for o,w in [("desc: '冬期講習（算数：分数・平均・速さ・面積・総合問題）と、割合と百分率'","desc: '冬期講習（算数・国語・英語）と、割合と百分率'"),("'eikoh_202701':   { sansu: 'chita' }","'eikoh_202701':   { kokugo: 'shiba', sansu: 'chita', eigo: 'leo' }")]:
    if w not in h: assert h.count(o)==1,o; h=h.replace(o,w)
open(p,'w',encoding='utf-8').write(h)
p=os.path.join(R,'js/passage.js'); s=cut(open(p,encoding='utf-8').read())
s=put(s,'const PASSAGES = {','\n};',[A]+[f'  {k}: {J(v)},' for k,v in honbun.PS.items()]+[Z])
open(p,'w',encoding='utf-8').write(s)
print(sum(n.values()),n)
