# coding: utf-8
# 栄光 1月 割合と百分率の図（images/wr_*.svg）
import math, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'images')
FONT = "font-family=\"'Hiragino Sans','Noto Sans JP',sans-serif\""
def save(fn, W, H, body):
    open(os.path.join(OUT, fn + '.svg'), 'w', encoding='utf-8').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*2}" height="{H*2}" {FONT}><rect width="100%" height="100%" fill="#ffffff"/>{body}</svg>\n')
def T(x, y, s, fs=17, anchor='middle', w='normal', c='#111827'):
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-size="{fs}" font-weight="{w}" fill="{c}">{s}</text>'
def L(x1, y1, x2, y2, dash=False):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#1f2937" stroke-width="{1.3 if dash else 2}"{" stroke-dasharray=%s5 4%s" % (chr(34), chr(34)) if dash else ""}/>'

# ── 数直線（上：量、下：割合）。r は 真ん中の目もりの割合 ──
def numline(fn, r, top_mid, top_one, unit):
    x0, x1 = 34, 274; xm = x0 + (x1 - x0) * r; yt, yb = 46, 112
    b = L(x0, yt, 330, yt) + L(x0, yb, 330, yb)
    for x, a, c in ((x0, '0', '0'), (xm, top_mid, '㋑'), (x1, top_one, '1')):
        b += L(x, yt, x, yb, True) + L(x, yt - 6, x, yt + 6) + L(x, yb - 6, x, yb + 6) + T(x, yt - 14, a, 19) + T(x, yb + 27, c, 19)
    b += T(338, yt - 14, unit, 15, 'middle') + T(338, yb + 26, '割合', 15, 'middle')
    save(fn, 376, 152, b)
numline('wr_27_2', .6, '□', '㋐', '（人）')
numline('wr_27_5', .7, '㋐', '□', '（円）')

# ── 表 ──
def table(fn, rows, cw):
    rh = 38; b = ''
    for i, r in enumerate(rows):
        x = 8
        for j, c in enumerate(r):
            hd = i == 0 or j == 0
            b += f'<rect x="{x}" y="{i*rh+8}" width="{cw[j]}" height="{rh}" fill="{"#e2e8f0" if hd else "#ffffff"}" stroke="#334155" stroke-width="1.3"/>' + T(x + cw[j] / 2, i * rh + 33, c); x += cw[j]
    save(fn, sum(cw) + 16, rh * len(rows) + 16, b)
table('wr_28_1', [['チーム','勝ち数','試合数'],['A','9','15'],['B','10','25'],['C','11','20']], [90,110,110])
table('wr_ma_5t', [['種類','さっ数（さつ）'],['物語','㋐'],['科学',''],['図鑑','336'],['辞典','252'],['その他','420'],['合計','㋑']], [110,150])

# ── 円グラフ（真上から時計まわり）。parts：(割合, [ラベルの行], 色) ──
def pie(fn, title, parts):
    assert abs(sum(p[0] for p in parts) - 100) < 1e-9
    cx, cy, R = 170, 186, 136; b = T(cx, 28, title, 18, w='bold'); t = ''; a = 0
    pt = lambda deg, r: (cx + r * math.sin(math.radians(deg)), cy - r * math.cos(math.radians(deg)))
    for v, lab, col in parts:
        d = v * 3.6; p, q = pt(a, R), pt(a + d, R)
        b += f'<path d="M{cx},{cy} L{p[0]:.1f},{p[1]:.1f} A{R},{R} 0 {int(d > 180)} 1 {q[0]:.1f},{q[1]:.1f} Z" fill="{col}" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/>'
        m = pt(a + d / 2, R * .66)
        for i, s in enumerate(lab): t += T(m[0], m[1] + 6 + (i - (len(lab) - 1) / 2) * 19, s, 15.5)
        a += d
    save(fn, 340, 334, b + t)
pie('wr_ma_5g', '図書室の本の割合', [(38, ['物語','38%'], '#dbeafe'), (26, ['科学'], '#dcfce7'), (12, ['図鑑','12%'], '#fef3c7'), (9, ['辞典'], '#fce7f3'), (15, ['その他'], '#f1f5f9')])
pie('wr_mb_2', '好きなおやつの割合', [(27.9, ['チョコ','レート','27.9%'], '#fde68a'), (20.6, ['ケーキ','20.6%'], '#fce7f3'), (15, ['クッキー','15%'], '#ffedd5'), (12.4, ['プリン','12.4%'], '#fef9c3'), (24.1, ['その他','24.1%'], '#f1f5f9')])
table('wr_28k_x1', [['クラス','入った数（回）','シュート数（回）'],['1組','16','20'],['2組','24','40'],['3組','16','25']], [80,130,150])
table('wr_28k_1', [['クラブ','希望者数（人）','定員（人）'],['サッカー','30','25'],['野球','42','30'],['美術','9','12']], [100,130,110])
