# 栄光 1月 冬期講習 算数の図（images/tw_*.svg）。座標は 上向きが＋・実際の長さ（cm / m）
import math, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'images')
FONT = "font-family=\"'Hiragino Sans','Noto Sans JP',sans-serif\""
class Fig:
    def __init__(s, w=340, size=None):
        s.el = []; s.pts = []; s.w = w
    def P(s, p): s.pts.append(p); return p
    def poly(s, pts, fill='none', stroke='#1f2937', sw=2): [s.P(p) for p in pts]; s.el.append(('poly', pts, fill, stroke, sw))
    def shade(s, *pts): s.poly(pts, '#cbd5e1')
    def white(s, *pts): s.poly(pts, '#ffffff')
    def shape(s, *pts): s.poly(pts)
    def line(s, a, b, dash=False): s.P(a); s.P(b); s.el.append(('line', a, b, dash))
    def dash(s, a, b): s.line(a, b, True)
    def ra(s, o, a, b): s.el.append(('ra', o, a, b))           # o が直角の頂点。a・b の方へ
    def dim(s, a, b, t, off, at=.5): s.el.append(('dim', a, b, t, off, at))   # off：px。進む向きの左が＋
    def name(s, p, t, dx, dy): s.el.append(('txt', p, t, dx, dy, 16, 'bold'))
    def text(s, p, t, dx=0, dy=0, fs=15): s.el.append(('txt', p, t, dx, dy, fs, 'normal'))
    def save(s, fn):
        xs = [p[0] for p in s.pts]; ys = [p[1] for p in s.pts]
        k = min(s.w / (max(xs) - min(xs)), 230 / (max(ys) - min(ys)))
        pad = 48
        X = lambda p: ((p[0] - min(xs)) * k + pad, (max(ys) - p[1]) * k + pad)
        W = (max(xs) - min(xs)) * k + pad * 2; H = (max(ys) - min(ys)) * k + pad * 2
        a, b = [], []
        for e in s.el:
            if e[0] == 'poly':
                a.append(f'<polygon points="{" ".join("%.1f,%.1f" % X(p) for p in e[1])}" fill="{e[2]}" stroke="{e[3]}" stroke-width="{e[4]}" stroke-linejoin="round"/>')
            elif e[0] == 'line':
                (x1, y1), (x2, y2) = X(e[1]), X(e[2])
                a.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#1f2937" stroke-width="{1.5 if e[3] else 2}"{" stroke-dasharray=%s5 4%s" % (chr(34), chr(34)) if e[3] else ""}/>')
            elif e[0] == 'ra':
                o = X(e[1]); v = []
                for q in e[2:]:
                    q = X(q); d = math.hypot(q[0] - o[0], q[1] - o[1]); v.append(((q[0] - o[0]) / d * 10, (q[1] - o[1]) / d * 10))
                p1 = (o[0] + v[0][0], o[1] + v[0][1]); p3 = (o[0] + v[1][0], o[1] + v[1][1]); p2 = (p1[0] + v[1][0], p1[1] + v[1][1])
                a.append('<polyline points="%.1f,%.1f %.1f,%.1f %.1f,%.1f" fill="none" stroke="#1f2937" stroke-width="1.2"/>' % (*p1, *p2, *p3))
            elif e[0] == 'dim':
                p, q = X(e[1]), X(e[2]); d = math.hypot(q[0] - p[0], q[1] - p[1]); off = e[4]
                n = ((q[1] - p[1]) / d, -(q[0] - p[0]) / d)
                c = ((p[0] + q[0]) / 2 + n[0] * off * 2, (p[1] + q[1]) / 2 + n[1] * off * 2); t = e[5]
                m = tuple((1 - t) ** 2 * p[i] + 2 * t * (1 - t) * c[i] + t * t * q[i] for i in (0, 1))
                a.append('<path d="M%.1f,%.1f Q%.1f,%.1f %.1f,%.1f" fill="none" stroke="#64748b" stroke-width="1.1"/>' % (*p, *c, *q))
                w = sum(9 if ch.isascii() else 15 for ch in e[3]) + 4
                sg = 1 if off > 0 else -1; dist = abs(off) * 4 * t * (1 - t)   # 字が 線に かぶらないよう 外へ ずらす
                sh = max(0, abs(n[0]) * w / 2 + abs(n[1]) * 9 + 3 - dist) * sg; m = (m[0] + n[0] * sh, m[1] + n[1] * sh)
                b.append(f'<rect x="{m[0]-w/2:.1f}" y="{m[1]-9:.1f}" width="{w}" height="18" rx="3" fill="#ffffff"/><text x="{m[0]:.1f}" y="{m[1]+5.5:.1f}" text-anchor="middle" font-size="15" fill="#1d4ed8" font-weight="bold">{e[3]}</text>')
            else:
                x, y = X(e[1]); b.append(f'<text x="{x+e[3]:.1f}" y="{y+e[4]+5.5:.1f}" text-anchor="middle" font-size="{e[5]}" font-weight="{e[6]}" fill="#111827">{e[2]}</text>')
        open(os.path.join(OUT, fn + '.svg'), 'w', encoding='utf-8').write(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H:.0f}" width="{W*2:.0f}" height="{H*2:.0f}" {FONT}><rect width="100%" height="100%" fill="#ffffff"/>{"".join(a)}{"".join(b)}</svg>\n')
def foot(p, a, b):
    t = ((p[0]-a[0])*(b[0]-a[0]) + (p[1]-a[1])*(b[1]-a[1])) / ((b[0]-a[0])**2 + (b[1]-a[1])**2)
    return (a[0] + t*(b[0]-a[0]), a[1] + t*(b[1]-a[1]))
def names4(f, A, B, C, D):
    f.name(A, 'A', -8, -14); f.name(B, 'B', -13, 10); f.name(C, 'C', 10, 14); f.name(D, 'D', 10, -14)
def rh(f, D, C, t, off=20):          # D から ま下へ 高さ（C の のばした線まで）
    F = (D[0], C[1]); f.dash(D, F); f.dash(C, F); f.ra(F, D, C); f.dim(D, F, t, off)

# ── 5 平行四辺形・三角形 ──
s = 44 ** .5
f = Fig(); f.shape((0,0),(15,0),(15+s,10),(s,10)); f.dash((s,10),(s,0)); f.ra((s,0),(s,10),(0,0)); f.dim((s,10),(s,0),'10cm',18); f.dim((15+s,10),(15,0),'12cm',18); f.dim((15,0),(0,0),'15cm',18); f.save('tw_5k1_1')
h = 360/19; s = (400-h*h) ** .5; A=(s,h); D=(19+s,h); C=(19,0); F=foot(A,C,D)
f = Fig(); f.shape(A,(0,0),C,D); f.dash(A,F); f.ra(F,A,D); f.dim(F,A,'18cm',14); f.dim(D,C,'20cm',20); f.dim(C,(0,0),'19cm',18); f.save('tw_5k1_2')
f = Fig(); f.shape((0,0),(24,0),(40,30),(16,30)); rh(f,(40,30),(24,0),'30cm'); f.dim((0,0),(16,30),'34cm',20); f.dim((24,0),(0,0),'24cm',18); f.save('tw_5k1_3')
f = Fig(); f.shape((0,0),(12,0),(9.4,7)); f.dash((9.4,7),(9.4,0)); f.ra((9.4,0),(9.4,7),(12,0)); f.dim((9.4,0),(9.4,7),'7cm',18); f.dim((12,0),(0,0),'12cm',18); f.save('tw_5k2_1')
f = Fig(); f.shape((0,0),(16,0),(21.5,15)); rh(f,(21.5,15),(16,0),'15cm'); f.dim((16,0),(0,0),'16cm',18); f.save('tw_5k2_2')
h = 272/18; A=((289-h*h)**.5,h); C=(18,0); F=foot(C,(0,0),A)
f = Fig(); f.shape((0,0),C,A); f.dash(C,F); f.ra(F,C,A); f.dim((0,0),A,'17cm',20); f.dim(C,F,'16cm',14); f.dim(C,(0,0),'18cm',18); f.save('tw_5k2_3')
A,B,C,D,p=(5,10),(0,0),(16,0),(21,10),(9.5,0)
f = Fig(); f.shade(A,B,p); f.shade(D,p,C); f.shape(A,B,C,D); rh(f,D,C,'10cm'); f.dim(C,B,'16cm',18); names4(f,A,B,C,D); f.save('tw_5k3_1')
A,B,C,D,p=(7,15),(0,0),(24,0),(31,15),(3.7,8)
f = Fig(); f.shade(A,p,D); f.shade(p,B,C); f.shape(A,B,C,D); rh(f,D,C,'15cm'); f.dim(C,B,'24cm',18); names4(f,A,B,C,D); f.save('tw_5k3_2')
f = Fig(); f.shape((0,0),(12,0),(30,21),(18,21)); rh(f,(30,21),(12,0),'□cm'); f.dim((12,0),(0,0),'12cm',18); f.dim((30,0),(12,0),'18cm',18); f.save('tw_5r1_1')
s=(35*35-32*32)**.5
f = Fig(); f.shape((0,32),(s,0),(35+s,0),(35,32)); f.dash((0,32),(0,0)); f.dash((0,0),(s,0)); f.ra((0,0),(0,32),(s,0)); f.dim((0,0),(0,32),'32cm',20); f.dim((0,32),(35,32),'□cm',18); f.dim((35,32),(35+s,0),'35cm',20); f.save('tw_5r1_2')
A=(16.25+s,32)
f = Fig(); f.shape((0,0),(16.25,0),A); rh(f,A,(16.25,0),'32cm'); f.dim(A,(16.25,0),'35cm',-10,.62); f.dim((16.25,0),(0,0),'□cm',18); f.save('tw_5r2_1')
A=(14.4,19.2)
f = Fig(); f.shape((0,0),(40,0),A); f.dash(A,(14.4,0)); f.ra((14.4,0),A,(0,0)); f.dim(A,(14.4,0),'□cm',18); f.dim((0,0),A,'24cm',20); f.dim(A,(40,0),'32cm',20); f.dim((40,0),(0,0),'40cm',18); f.save('tw_5r2_2')
A,B,C,D=(12,16),(0,0),(24,0),(36,16); F=foot(A,C,D)
f = Fig(); f.shape(A,B,C,D); f.dash(B,(0,16)); f.dash((0,16),A); f.ra((0,16),A,B); f.dim(B,(0,16),'16cm',20); f.dash(A,F); f.ra(F,A,D); f.dim(F,A,'19.2cm',14); f.dim(C,B,'24cm',18); names4(f,A,B,C,D); f.save('tw_5r3')
A=(13.5-(324-256)**.5,16); B=(0,0); C=(13.5,0); F=foot(B,A,C)
f = Fig(); f.shape(A,B,C); f.dash(B,F); f.ra(F,B,A); f.dim(F,B,'12cm',14); f.dim(C,B,'13.5cm',18); f.name(A,'A',0,-14); f.name(B,'B',-13,8); f.name(C,'C',13,8); f.save('tw_5r4')
A,B,C,D=(7,25),(0,0),(36,0),(43,25); L=lambda y:(7*y/25,y); R=lambda y:(36+7*y/25,y)
f = Fig(); f.shade(A,B,C,D); f.white(L(9),R(9),R(15),L(15)); f.white((19,0),(25,0),(25,25),(19,25)); f.poly([(19.15,9.15),(24.85,9.15),(24.85,14.85),(19.15,14.85)],'#ffffff','#ffffff'); f.shape(A,B,C,D)
f.poly([L(9.3),(18,9.3),(18,14.7),L(14.7)],'#ffffff','none'); f.poly([(26,9.3),R(9.3),R(14.7),(26,14.7)],'#ffffff','none'); f.shape(A,B,C,D)
f.ra((25,25),(19,25),(25,15)); f.ra((25,15),(25,25),(36,15)); rh(f,D,C,'25m',22); f.dim((19,25),(25,25),'6m',15); f.dim((25,0),(19,0),'6m',12); f.dim((25,15),(25,9),'6m',12); f.dim(C,B,'36m',36,.3); f.save('tw_5r6')
A,B,C,D,E=(18.5,23),(0,0),(30,0),(18.5,8),(18.5,0)
f = Fig(); f.shade(A,B,D,C); f.shape(A,B,C); f.dash(A,E); f.ra(E,A,C); f.dim(D,A,'15cm',18); f.dim(E,D,'8cm',14); f.dim(C,B,'30cm',26); f.name(A,'A',0,-14); f.name(B,'B',-13,6); f.name(C,'C',13,6); f.name(D,'D',14,-5); f.name(E,'E',0,14); f.save('tw_5r7')
A,B,C,D,p=(-3,12),(0,0),(18,0),(15,12),(-1.1,4.4)
f = Fig(); f.shade(A,p,D); f.shade(p,B,C); f.shape(A,B,C,D); f.dash(A,(-3,0)); f.dash((-3,0),B); f.ra((-3,0),A,B); f.dim((-3,0),A,'12cm',20); f.dim(C,B,'18cm',18); f.name(A,'A',0,-14); f.name(D,'D',8,-14); f.name(B,'B',0,15); f.name(C,'C',12,10); f.save('tw_5r8_1')
f = Fig(); f.shade((0,29),(12,10),(0,0),(39,10)); f.line((0,29),(0,0)); f.dash((0,10),(39,10)); f.ra((0,10),(0,29),(12,10)); f.dim((0,0),(0,29),'29cm',20); f.dim((12,10),(39,10),'27cm',12); f.save('tw_5r8_2')
A,B,C,D=(9,17),(0,0),(32,0),(41,17)
f = Fig(); f.shade(B,(13.5,0),(13.5,17)); f.shade((13.5,0),(20,0),(20.5,17)); f.shade((20,0),C,D); f.shape(A,B,C,D); rh(f,D,C,'17cm'); f.dim(C,B,'32cm',18); names4(f,A,B,C,D); f.save('tw_5r8_3')
A,B,C,D=(6,17),(0,0),(20,0),(26,17)
f = Fig(); f.shade((16,17),(3.9,11.05),(10,0),(22.7,7.65)); f.shape(A,B,C,D); rh(f,D,C,'17cm'); f.dim(A,(16,17),'10cm',15); f.dim((16,17),D,'10cm',15); f.dim((10,0),B,'10cm',15); f.dim(C,(10,0),'10cm',15); f.name(A,'A',-13,-6); f.name(B,'B',-13,6); f.name(C,'C',8,15); f.name(D,'D',13,-6); f.save('tw_5r8_4')

# ── 6 台形・いろいろな図形 ──
f = Fig(); f.shape((0,0),(15,0),(12.5,10),(4.5,10)); f.dash((4.5,10),(4.5,0)); f.ra((4.5,0),(4.5,10),(0,0)); f.dim((4.5,10),(4.5,0),'10cm',18); f.dim((4.5,10),(12.5,10),'8cm',16); f.dim((15,0),(0,0),'15cm',18); f.save('tw_6k1_1')
f = Fig(); f.shape((0,0),(12,0),(12,8),(0,3)); f.ra((0,0),(12,0),(0,3)); f.ra((12,0),(0,0),(12,8)); f.dim((0,0),(0,3),'3cm',20); f.dim((12,8),(12,0),'8cm',20); f.dim((12,0),(0,0),'12cm',18); f.dim((0,3),(12,8),'13cm',20); f.save('tw_6k1_2')
f = Fig(); f.shape((0,0),(12,0),(8,6),(0,6)); f.ra((0,0),(12,0),(0,6)); f.ra((0,6),(8,6),(0,0)); f.dim((0,0),(0,6),'□cm',20); f.dim((0,6),(8,6),'8cm',18); f.dim((12,0),(0,0),'12cm',18); f.save('tw_6k3_1')
f = Fig(); f.shape((4,0),(16,0),(24,12),(0,12)); f.dash((9,12),(9,0)); f.ra((9,0),(9,12),(4,0)); f.ra((9,12),(9,0),(0,12)); f.dim((9,12),(9,0),'12cm',18); f.dim((0,12),(24,12),'24cm',18); f.dim((16,0),(4,0),'□cm',18); f.save('tw_6k3_2')
f = Fig(200); f.shape((0,0),(7,0),(7,7),(0,7)); f.dash((0,0),(7,7)); f.dim((0,0),(7,7),'7cm',16); f.save('tw_6k4_1')
f = Fig(); f.shape((0,6),(7.5,0),(15,6),(7.5,12)); f.dash((0,6),(15,6)); f.dash((7.5,0),(7.5,12)); f.ra((7.5,6),(0,6),(7.5,12)); f.dim((15,6),(0,6),'15cm',14,.72); f.dim((7.5,12),(7.5,0),'12cm',16,.28); f.save('tw_6k4_2')
f = Fig(); f.shape((0,0),(25,0),(19.5,10),(6.5,10)); f.dash((10,10),(10,0)); f.ra((10,0),(10,10),(0,0)); f.ra((10,10),(10,0),(6.5,10)); f.dim((10,10),(10,0),'10cm',18); f.dim((6.5,10),(19.5,10),'13cm',18); f.dim((25,0),(0,0),'□cm',18); f.save('tw_6r1_1')
f = Fig(); f.shape((0,0),(16,0),(16,-11),(0,-8)); f.ra((0,0),(16,0),(0,-8)); f.ra((16,0),(0,0),(16,-11)); f.dim((0,-8),(0,0),'8cm',20); f.dim((16,0),(16,-11),'11cm',20); f.dim((0,0),(16,0),'□cm',18); f.save('tw_6r1_2')
A,B,C,D=(5,10),(0,0),(16,0),(16,10)
f = Fig(); f.shape(A,B,C,D); f.dash((7.5,10),(7.5,0)); f.ra((7.5,0),(7.5,10),B); f.ra((7.5,10),(7.5,0),A); f.dim((7.5,10),(7.5,0),'□cm',18); f.dim(A,D,'11cm',16); f.dim(C,B,'16cm',18); names4(f,A,B,C,D); f.save('tw_6r3')
f = Fig(); f.shape((0,8.5),(6.3,0),(18,8.5),(6.3,15)); f.dash((0,8.5),(18,8.5)); f.dash((6.3,0),(6.3,15)); f.ra((6.3,8.5),(0,8.5),(6.3,15)); f.dim((0,8.5),(18,8.5),'18cm',12,.68); f.dim((6.3,15),(6.3,0),'15cm',14,.72); f.save('tw_6r4_1')
f = Fig(); f.shape((0,4),(25.5,0),(30,4),(25.5,14)); f.dash((0,4),(30,4)); f.dash((25.5,0),(25.5,14)); f.ra((25.5,4),(30,4),(25.5,0)); f.dim((0,4),(30,4),'30cm',12,.42); f.dim((25.5,0),(25.5,14),'14cm',16,.66); f.save('tw_6r4_2')
A,B,C,D=(0,27),(7,0),(37,0),(45,27)
f = Fig(); f.shade(A,B,C,D); f.white((16,27),(13.5,0),(29.5,0),(23,27)); f.shape(A,B,C,D); rh(f,D,C,'27m'); f.dim(A,D,'45m',18); f.dim((23,27),(16,27),'7m',12); f.dim((13.5,0),(29.5,0),'16m',12); f.dim(C,B,'30m',18); f.name(A,'A',-12,-6); f.name(B,'B',-13,8); f.name(C,'C',4,15); f.name(D,'D',12,-8); f.save('tw_6r5_1')
A,B,C,D=(8.5,15),(0,0),(28,0),(25.5,15)
f = Fig(); f.shade(A,B,C,D); f.white((10.5,15),(7,0),(10,0),(13.5,15)); f.white((19.5,15),(17,0),(20,0),(21.5,15)); f.shape(A,B,C,D); f.dash(B,(0,15)); f.dash((0,15),A); f.ra((0,15),A,B); f.dim(B,(0,15),'15m',20)
f.dim(A,D,'17m',22); f.text((12,15),'3m',-3,13,13); f.text((20.5,15),'2m',-2,13,12); f.text((8.5,0),'3m',3,-11,13); f.text((18.5,0),'3m',2,-11,13); f.dim(C,B,'28m',18); f.name(A,'A',-10,-12); f.name(B,'B',-13,6); f.name(C,'C',13,6); f.name(D,'D',12,-8); f.save('tw_6r5_2')
A,B,C,D,E,F=(12,9),(0,0),(12,-9),(24,0),(8,0),(16,0)
f = Fig(); f.shade(A,B,C,D); f.white(A,E,C,F); f.dash(B,D); f.dash(A,C); f.ra((12,0),A,F); f.dim((12,0),A,'9cm',12,.6); f.dim(E,B,'8cm',14); f.dim(D,F,'8cm',14); f.name(A,'A',0,-14); f.name(B,'B',-14,0); f.name(C,'C',0,15); f.name(D,'D',14,0); f.name(E,'E',-9,-12); f.name(F,'F',10,-12); f.save('tw_6r6')
A,B,C,D,E,F=(2.5,10),(0,0),(20,0),(14.5,10),(16,0),(18.5,10)
f = Fig(); f.shape(A,B,C,D); f.dash(D,F); f.dash(F,E); f.dim(A,D,'12cm',16); f.dim(C,B,'20cm',18); names4(f,A,B,C,D); f.name(E,'E',-9,-12); f.name(F,'F',10,-10); f.save('tw_6r7')

# ── 総合 ──
f = Fig(); f.shape((0,0),(24,0),(24,12),(0,16)); f.shade((0,16),(14,0),(24,12)); f.ra((0,0),(24,0),(0,16)); f.ra((24,0),(0,0),(24,12)); f.dim((0,0),(0,16),'16cm',20); f.dim((24,12),(24,0),'12cm',20); f.dim((14,0),(0,0),'14cm',18); f.dim((24,0),(14,0),'10cm',18); f.save('tw_s1_5')
A,B,C,D,E=(0,17),(0,0),(16,0),(0,12),(12,0)
f = Fig(); f.shade(A,D,E,C); f.shape(A,B,C); f.ra(B,A,C); f.dim(D,A,'5cm',18); f.dim(E,B,'12cm',18); f.dim(C,E,'4cm',18); f.text(E,'45°',-34,-10,14); f.name(A,'A',0,-14); f.name(D,'D',-14,4); f.name(B,'B',-13,8); f.name(E,'E',0,15); f.name(C,'C',14,4); f.save('tw_s1_7')
A,B,C,D=(7.5,18),(0,0),(26,0),(33.5,18); F=foot(C,A,B)
f = Fig(); f.shape(A,B,C,D); f.dash(C,F); f.ra(F,C,B); rh(f,D,C,'18cm'); f.dim(F,C,'24cm',12); f.dim(C,B,'26cm',18); names4(f,A,B,C,D); f.save('tw_s2_5')
T,U,V,W,M=(0,18),(35,18),(29,0),(6,0),(17.5,10)
f = Fig(); f.shape(T,U,V,W); f.shade(T,W,M); f.shade(U,V,M); f.dash((17.5,18),(17.5,0)); f.ra((17.5,18),T,M); f.ra((17.5,0),W,M); f.dim((17.5,18),M,'8cm',14); f.dim(M,(17.5,0),'10cm',14); f.dim(T,U,'35cm',18); f.dim(V,W,'23cm',18); f.save('tw_s2_7')

# ── 表 ──
def table(fn, rows, cw, head_row=True, head_col=False):
    rhh = 38; W = sum(cw); H = rhh * len(rows); o = []
    for i, r in enumerate(rows):
        x = 0
        for j, c in enumerate(r):
            hd = (head_row and i == 0) or (head_col and j == 0)
            o.append(f'<rect x="{x+8}" y="{i*rhh+8}" width="{cw[j]}" height="{rhh}" fill="{"#e2e8f0" if hd else "#ffffff"}" stroke="#334155" stroke-width="1.3"/><text x="{x+8+cw[j]/2}" y="{i*rhh+8+25}" text-anchor="middle" font-size="17" fill="#111827">{c}</text>'); x += cw[j]
    open(os.path.join(OUT, fn + '.svg'), 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W+16} {H+16}" width="{(W+16)*2}" height="{(H+16)*2}" {FONT}><rect width="100%" height="100%" fill="#ffffff"/>{"".join(o)}</svg>\n')
table('tw_3k2', [['まさき','つよし','たいち','かずや'],['600円','900円','800円','500円']], [90]*4)
table('tw_3k6', [['','面積(km²)','人口(人)'],['A市','67','47200'],['B市','94','57600']], [70,120,120], True, True)
table('tw_3r2', [['月','火','水','木','金','土','日'],['15分','24分','18分','16分','0分','56分','81分']], [62]*7)
table('tw_3r3', [['使った数','日数'],['0個','2日'],['2個','3日'],['3個','1日'],['4個','3日'],['6個','1日']], [130,110])
table('tw_3r4', [['1回目','2回目','3回目','4回目'],['29.4m','28.7m','30.2m','29.7m']], [90]*4)
table('tw_3r7', [['','面積(km²)','人口(人)'],['A県','12500','2300000'],['B県','2300','1400000']], [70,120,130], True, True)
