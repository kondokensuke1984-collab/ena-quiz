# coding: utf-8
# 栄光 小5 冬期講習 英語（eikoh_202701）を index.html に入れ、図（images/t5e_*.svg）と英語の声（audio/touki5en/*.mp3、Mac の say）を作る。
# 直したら mondai.py → build.py → tools_extract_202609.py（前の分は入れかわる）
import hashlib,json,math,os,re,subprocess,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../..'); sys.path.insert(0,H)
import mondai
J=lambda s:json.dumps(s,ensure_ascii=False)
# ── 図
def svg(w,h,b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w*2}" height="{h*2}" font-family="Arial,sans-serif"><rect width="100%" height="100%" fill="#fff"/>{b}</svg>'
def clock(h,m):
    p=lambda d,r:(120+r*math.sin(math.radians(d)),120+r*math.cos(math.radians(d))*-1)
    o='<circle cx="120" cy="120" r="104" fill="#f8fafc" stroke="#1f2937" stroke-width="5"/>'
    for i in range(60):
        (a,b),(c,d)=p(i*6,98),p(i*6,90 if i%5==0 else 94); o+=f'<line x1="{a:.1f}" y1="{b:.1f}" x2="{c:.1f}" y2="{d:.1f}" stroke="#1f2937" stroke-width="{3 if i%5==0 else 1}"/>'
    for i in range(1,13): x,y=p(i*30,76); o+=f'<text x="{x:.1f}" y="{y+7:.1f}" font-size="20" font-weight="700" text-anchor="middle" fill="#1f2937">{i}</text>'
    for d,r,w,c in[(h%12*30+m/2,46,8,'#1d4ed8'),(m*6,66,5,'#dc2626')]: x,y=p(d,r); o+=f'<line x1="120" y1="120" x2="{x:.1f}" y2="{y:.1f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    return svg(240,240,o+'<circle cx="120" cy="120" r="7" fill="#1f2937"/>')
ball=lambda x,y:f'<circle cx="{x}" cy="{y}" r="22" fill="#f97316" stroke="#1f2937" stroke-width="3"/><path d="M{x-22},{y} H{x+22} M{x},{y-22} V{y+22}" stroke="#1f2937" stroke-width="2"/>'
K='stroke="#1f2937" stroke-width="3" stroke-linejoin="round"'
floor='<line x1="20" y1="202" x2="320" y2="202" stroke="#9ca3af" stroke-width="3"/>'
table=f'<rect x="70" y="92" width="200" height="16" rx="3" fill="#c08457" {K}/><rect x="84" y="108" width="14" height="94" fill="#c08457" {K}/><rect x="242" y="108" width="14" height="94" fill="#c08457" {K}/>'
back=f'<path d="M90,110 L120,86 H250 L220,110 Z" fill="#a16207" {K}/><path d="M220,110 L250,86 V178 L220,202 Z" fill="#ca8a04" {K}/>'
front=f'<rect x="90" y="110" width="130" height="92" fill="#eab308" {K}/>'
FIGS={'t0730':clock(7,30),'t0400':clock(4,0),'t0915':clock(9,15),'t1030':clock(10,30),
'p_on':svg(340,220,floor+table+ball(170,68)),'p_under':svg(340,220,floor+table+ball(170,179)),
'p_in':svg(340,220,floor+back+ball(168,98)+front),'p_by':svg(340,220,floor+back+front+ball(285,179))}
for k,v in FIGS.items(): open(f'{R}/images/t5e_{k}.svg','w',encoding='utf-8').write(v)
# ── 声：A/B の対話は女の人と男の人、ひとりは女の人。ファイル名は英文から作るので、同じ文は1つで使い回す
AD=os.path.join(R,'audio/touki5en'); os.makedirs(AD,exist_ok=True); used=set()
def voice(t):
    f=hashlib.md5(t.encode()).hexdigest()[:10]+'.mp3'; used.add(f); out=os.path.join(AD,f)
    if not os.path.exists(out):
        ls=[l for l in t.split('\n') if l.strip()]; who=[]; parts=[]
        with tempfile.TemporaryDirectory() as d:
            for i,l in enumerate(ls):
                m=re.match(r'([A-Za-z]+): ?(.*)',l); n,s=(m[1],m[2]) if m else ('',l)
                if n not in who: who.append(n)
                s=s.replace('U.S.A.','U S A').replace('U.K.','U K')
                a=f'{d}/{i}.aiff'; subprocess.run(['say','-v',['Samantha','Daniel'][who.index(n)%2],'-r','145','-o',a,s+' [[slnc 500]]'],check=True); parts+=['-i',a]
            c=len(ls); subprocess.run(['ffmpeg','-y','-loglevel','error',*parts,'-filter_complex',''.join(f'[{i}:a]aresample=24000[a{i}];' for i in range(c))+''.join(f'[a{i}]' for i in range(c))+f'concat=n={c}:v=0:a=1','-ac','1','-b:a','48k',f'{d}/o.mp3'],check=True); os.replace(f'{d}/o.mp3',out)
    assert os.path.getsize(out)>1500,t
    return '/audio/touki5en/'+f
with ThreadPoolExecutor(6) as ex: list(ex.map(voice,{x[k] for x in mondai.Q for k in('say','sayE') if x.get(k)}))   # 同時に6本ずつ作る
# ── 問題
U=[('1t','1 一日の生活：単語','⏰'),('1b','1 一日の生活：文','⏰'),('2t','2 スポーツ：単語','⚽'),('2b','2 スポーツ：文','⚽'),('3t','3 国：単語','🌏'),('3b','3 国：文','🌏'),('4t','4 日用品と家具：単語','👜'),('4b','4 日用品と家具：文','👜'),('k','きいて答える','🎧'),('r','対話文','💬'),('s','総合問題','🏁')]
A,Z='  // ▼ 栄光 冬期講習 英語（tools/touki5en/build.py が作る）','  // ▲ 栄光 冬期講習 英語'
base="tag: 'tag-touki', category: 'eigo', month: 'eikoh_202701'"
subj=[A,f"  touki_eng: {{ label: '冬期講習', icon: '🎿', {base}, isGroup: true }},"]+[f"  teng_{k}: {{ label: '{l}', icon: '{i}', {base}, parent: 'touki_eng'{', listenOnly: true' if k=='k' else ''} }}," for k,l,i in U]+[Z]
name={k:l for k,l,_ in U}; n={}; qs=[A]; seen=set()
for x in mondai.Q:
    u=x['u']; n[u]=n.get(u,0)+1
    d=dict(id=f'teng{u}_{n[u]:02}',subject='teng_'+u,month='eikoh_202701')
    key=(x['q'],x.get('say'),x.get('fig'),tuple(x.get('o',()))); assert key not in seen,key; seen.add(key)
    if 'inp' in x: assert re.fullmatch(r'[A-Za-z ]+',x['inp']),x['inp']; d.update(type='input',answer=x['inp'])
    elif 'sj' in x:
        d.update(type='selfjudge',answer=x['sj'])
        m=re.search(r'\n\( (.*?) \)\n',x['q'])
        if m:   # ならべかえ：答えの語が全部あり、あまりが ちょうど1つか たしかめる
            w=lambda s:sorted(s.lower().replace('?','').split()); rest=w(m[1].replace('/',' '))
            for t in w(re.sub(r'[.?]$','',x['sj'])): rest.remove(t)
            assert len(rest)==1,(x['sj'],rest)
    else:
        assert len(set(x['o']))==len(x['o'])>=2,x['q']; d.update(type='choice',options=x['o'],answer=x['a'])
        if x.get('keep'): d['keepOrder']=True
    if x.get('fig'): assert x['fig'] in FIGS; d['qImage']=f"/images/t5e_{x['fig']}.svg"
    for k in('say','sayE'):
        if x.get(k): d[k]=voice(x[k])
    if x.get('listen'): d['listen']=True
    assert (u=='k')==bool(x.get('listen'))
    d['q']=f"冬期 {name[u]}（{n[u]}）\n{x['q']}"; d['explanation']=x['e']
    qs.append('  { '+', '.join(f"{k}:"+(f"'{v}'" if k in('id','subject','month','type') else J(v)) for k,v in d.items())+' },')
qs.append(Z)
for f in os.listdir(AD):
    if f not in used: os.remove(os.path.join(AD,f))
cut=lambda s:re.sub(re.escape(A)+r'.*?'+re.escape(Z)+r'\n','',s,flags=re.S)
def put(s,head,end,ls): i=s.index(head); e=s.index(end,i)+1; return s[:e]+'\n'.join(ls)+'\n'+s[e:]
p=os.path.join(R,'index.html'); h=cut(open(p,encoding='utf-8').read())
h=put(h,'const SUBJECTS = {','\n};',subj); h=put(h,'const QUESTIONS = [','\n];',qs)
for o,w in [("desc: '冬期講習（算数・国語）と、割合と百分率'","desc: '冬期講習（算数・国語・英語）と、割合と百分率'"),("'eikoh_202701':   { kokugo: 'shiba', sansu: 'chita' }","'eikoh_202701':   { kokugo: 'shiba', sansu: 'chita', eigo: 'leo' }")]:
    if w not in h: assert h.count(o)==1,o; h=h.replace(o,w)
open(p,'w',encoding='utf-8').write(h)
print(sum(n.values()),n,len(used),'voices',sum(os.path.getsize(os.path.join(AD,f)) for f in used)//1024,'KB')
