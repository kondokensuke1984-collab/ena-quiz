import { useState } from 'react';
import type { GraphKind, TaskFig } from '../../lib/jan';
import { Card, INK, T, W } from './parts';

// うごかして たしかめる ちいさな 図（こたえは 数字や えらぶ ボタンで）

function Stepper({ n, set, max, label }: { n: number; set: (n: number) => void; max: number; label: string }) {
  return (
    <div className="mb-2 flex items-center justify-center gap-3">
      <button className="h-10 w-12 rounded-xl bg-white text-[20px] font-black text-ink shadow ring-1 ring-black/10 active:scale-95 disabled:opacity-30" disabled={n <= 1} onClick={() => set(n - 1)}>−</button>
      <span className="min-w-[120px] text-center text-[14px] font-black text-ink">{label}</span>
      <button className="h-10 w-12 rounded-xl bg-white text-[20px] font-black text-ink shadow ring-1 ring-black/10 active:scale-95 disabled:opacity-30" disabled={n >= max} onClick={() => set(n + 1)}>＋</button>
    </div>
  );
}

function Matches() {
  const [n, setN] = useState(1);
  const s = 44, x0 = W / 2 - (n * s) / 2, y0 = 30;
  const stick = (k: string, x1: number, y1: number, x2: number, y2: number, hot: boolean) => (
    <g key={k}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={hot ? '#f97316' : '#d6a85f'} strokeWidth="5" strokeLinecap="round" />
      <circle cx={x2} cy={y2} r="4" fill="#dc2626" />
    </g>
  );
  return (
    <>
      <Card h={110}>
        {stick('l', x0, y0 + s - 6, x0, y0 + 6, n === 1)}
        {Array.from({ length: n }, (_, i) => {
          const hot = i === n - 1, x = x0 + i * s;
          return [stick('t' + i, x + 6, y0, x + s - 6, y0, hot), stick('b' + i, x + 6, y0 + s, x + s - 6, y0 + s, hot), stick('r' + i, x + s, y0 + s - 6, x + s, y0 + 6, hot)];
        })}
        <T x={W / 2} y={98} size={13}>正方形 {n}こ → マッチぼう {3 * n + 1}本</T>
      </Card>
      <Stepper n={n} set={setN} max={6} label={`正方形 ${n}こ`} />
    </>
  );
}

const ODD = ['#f472b6', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a78bfa', '#f87171'];
function Odd() {
  const [n, setN] = useState(1);
  const s = 17, x0 = W / 2 - (n * s) / 2;
  return (
    <>
      <Card h={158}>
        {Array.from({ length: n * n }, (_, i) => {
          const c = i % n, r = Math.floor(i / n);
          return <rect key={i} x={x0 + c * s} y={8 + r * s} width={s - 1.5} height={s - 1.5} rx="3" fill={ODD[Math.max(c, r) % ODD.length]} stroke={INK} strokeWidth="0.8" />;
        })}
        <T x={W / 2} y={148} size={12}>{Array.from({ length: n }, (_, i) => 2 * i + 1).join('＋')}＝{n * n}</T>
      </Card>
      <Stepper n={n} set={setN} max={7} label={`奇数を ${n}こ たす`} />
    </>
  );
}

function Solid({ round, a, h, la, lh }: { round: boolean; a: number; h: number; la: string; lh: string }) {
  const k = 100 / Math.max(a * 2, h), rx = Math.max(38, Math.min(80, a * k)), hh = Math.max(60, Math.min(105, h * k)), cx = W / 2, by = 128, ty = by - hh;
  return (
    <Card h={165}>
      {round ? (
        <>
          <path d={`M${cx - rx} ${by} L${cx} ${ty} L${cx + rx} ${by} A${rx} ${rx * 0.28} 0 0 1 ${cx - rx} ${by}`} fill="#fde68a" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d={`M${cx - rx} ${by} A${rx} ${rx * 0.28} 0 0 1 ${cx + rx} ${by}`} fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="4 4" />
          <line x1={cx} y1={by} x2={cx + rx} y2={by} stroke="#2563eb" strokeWidth="2.4" />
          <T x={cx + rx / 2} y={by + 13} fill="#2563eb">{la}</T>
        </>
      ) : (
        <>
          <path d={`M${cx - rx} ${by + 8} L${cx + rx * 0.45} ${by + 14} L${cx + rx} ${by - 12} L${cx} ${ty} Z`} fill="#bae6fd" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1={cx + rx * 0.45} y1={by + 14} x2={cx} y2={ty} stroke={INK} strokeWidth="2.4" />
          <path d={`M${cx - rx} ${by + 8} L${cx - rx * 0.45} ${by - 16} L${cx + rx} ${by - 12} M${cx - rx * 0.45} ${by - 16} L${cx} ${ty}`} fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="4 4" />
          <T x={cx - rx * 0.3} y={by + 29} fill="#2563eb">{la}</T>
          <T x={cx + rx * 0.86 + 14} y={by + 16} fill="#2563eb">{la}</T>
        </>
      )}
      <line x1={cx} y1={ty} x2={cx} y2={by} stroke="#dc2626" strokeWidth="2.4" strokeDasharray="5 3" />
      <path d={`M${cx - rx - 26} ${ty} V${by} M${cx - rx - 31} ${ty} h10 M${cx - rx - 31} ${by} h10`} stroke="#dc2626" strokeWidth="1.8" fill="none" />
      <T x={cx - rx - 34} y={by - hh / 2 + 4} fill="#dc2626" a="end" size={13}>高さ {lh}</T>
    </Card>
  );
}

export function Fig({ fig }: { fig: TaskFig }) {
  switch (fig.t) {
    case 'match': return <Matches />;
    case 'odd': return <Odd />;
    case 'pyramid': return <Solid round={false} a={fig.a / 2} h={fig.h} la={`${fig.a}cm`} lh={`${fig.h}cm`} />;
    case 'cone': return <Solid round a={fig.r} h={fig.h} la={`${fig.r}cm`} lh={`${fig.h}cm`} />;
    case 'seq': return (
      <Card h={86}>
        {fig.nums.map((n, i) => (
          <g key={i} transform={`translate(${30 + i * 52} 38)`}>
            <circle r="19" fill={ODD[i]} stroke={INK} strokeWidth="2" />
            <T x={0} y={5} size={15}>{n}</T>
            <T x={0} y={34} size={10} fill="#6b7280">{i + 1}番目</T>
          </g>
        ))}
        <T x={296} y={44} size={18}>…</T>
      </Card>
    );
    case 'beads': {
      const c = fig.cycle.length, n = c * Math.floor(14 / c);
      return (
        <Card h={72}>
          <T x={18} y={40} size={16}>0.</T>
          {Array.from({ length: n }, (_, i) => (
            <g key={i} transform={`translate(${42 + i * 19.4} 34)`}>
              <circle r="9.2" fill={ODD[i % c]} stroke={INK} strokeWidth="1.4" />
              <T x={0} y={4.5}>{fig.cycle[i % c]}</T>
            </g>
          ))}
          <T x={W / 2} y={64} size={11} fill="#6b7280">おなじ 色の ならびが くりかえすよ（{c}こで 1セット）</T>
        </Card>
      );
    }
    case 'people': return (
      <Card h={140}>
        {fig.names.map((n, i) => {
          const v = fig.vals[i], hh = v === null ? 0 : v * 1.5, x = 40 + i * 66;
          return (
            <g key={n}>
              {v === null
                ? <rect x={x} y={45} width="44" height="67" rx="4" fill="#fff" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 4" />
                : <rect x={x} y={112 - hh} width="44" height={hh} rx="4" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />}
              <T x={x + 22} y={v === null ? 84 : 106} size={13}>{v === null ? '？' : v}</T>
              <T x={x + 22} y={130}>{n}</T>
            </g>
          );
        })}
        <line x1="24" x2="296" y1={112 - fig.avg * 1.5} y2={112 - fig.avg * 1.5} stroke="#dc2626" strokeWidth="2.4" strokeDasharray="7 4" />
        <T x={312} y={12} size={11} fill="#dc2626" a="end">赤い線＝平均 {fig.avg}{fig.unit}</T>
      </Card>
    );
    case 'area': {
      const tot = fig.n1 + fig.n2, w1 = (260 * fig.n1) / tot, y = (a: number) => 122 - (a - 60) * 3;
      return (
        <Card h={156}>
          <rect x="30" y={y(fig.a1)} width={w1} height={122 - y(fig.a1)} fill="#93c5fd" stroke={INK} strokeWidth="2" />
          <rect x={30 + w1} y={y(fig.a2)} width={260 - w1} height={122 - y(fig.a2)} fill="#f9a8d4" stroke={INK} strokeWidth="2" />
          <T x={30 + w1 / 2} y={y(fig.a1) + 18}>{fig.a1}点</T><T x={30 + w1 + (260 - w1) / 2} y={y(fig.a2) + 18}>{fig.a2}点</T>
          <T x={30 + w1 / 2} y={138} fill="#1d4ed8">{fig.n1}人</T><T x={30 + w1 + (260 - w1) / 2} y={138} fill="#be185d">{fig.n2}人</T>
          <T x={W / 2} y={152} size={10} fill="#6b7280">面積＝点数の 合計。ならすと 平均に なるよ（下は しょうりゃく）</T>
        </Card>
      );
    }
    case 'forestry': return (
      <Card h={150}>
        <T x={W / 2} y={16}>林業で はたらく 人の 数（万人）</T>
        {([['1960年', 43.9], ['2020年', 6.4]] as const).map(([n, v], i) => (
          <g key={n}>
            <rect x={85 + i * 95} y={126 - v * 1.9} width="54" height={v * 1.9} fill={['#4ade80', '#fb923c'][i]} stroke={INK} strokeWidth="2" />
            <T x={112 + i * 95} y={122 - v * 1.9} size={14}>{v}</T><T x={112 + i * 95} y={142}>{n}</T>
          </g>
        ))}
        <line x1="60" x2="262" y1="126" y2="126" stroke={INK} strokeWidth="2" />
      </Card>
    );
    case 'dollar': return (
      <Card h={92} bg="bg-emerald-50">
        {[fig.from, fig.to].map((v, i) => (
          <g key={i} transform={`translate(${75 + i * 170} 46)`}>
            <rect x="-62" y="-32" width="124" height="60" rx="10" fill={i ? '#fef9c3' : '#fff'} stroke={INK} strokeWidth="2" />
            <T x={0} y={-10} size={11}>{i ? 'いま' : 'まえ'}</T><T x={0} y={14} size={17}>1ドル＝{v}円</T>
          </g>
        ))}
        <T x={W / 2} y={52} size={20} fill="#dc2626">▶</T>
      </Card>
    );
  }
}

/** グラフ 4しゅるいの 絵 */
export function GraphPic({ k }: { k: GraphKind }) {
  const C = ['#f97316', '#38bdf8', '#4ade80', '#e5e7eb'];
  return (
    <svg viewBox="0 0 120 74" className="w-full">
      {(k === 'line' || k === 'bar') && <path d="M14 6 V64 H114" fill="none" stroke="#475569" strokeWidth="2.4" />}
      {k === 'line' && <><path d="M22 54 L40 46 L58 26 L76 14 L94 32 L110 50" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinejoin="round" />{[[22, 54], [40, 46], [58, 26], [76, 14], [94, 32], [110, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.6" fill="#ef4444" />)}</>}
      {k === 'bar' && [48, 34, 24, 12].map((h, i) => <rect key={i} x={24 + i * 23} y={64 - h} width="15" height={h} fill="#fb923c" stroke="#9a3412" strokeWidth="1.4" />)}
      {k === 'pie' && <g transform="translate(60 37)"><circle r="32" fill={C[3]} stroke={INK} strokeWidth="1.6" /><path d="M0 0 V-32 A32 32 0 0 1 19 25.8 Z" fill={C[0]} stroke={INK} strokeWidth="1.6" /><path d="M0 0 L19 25.8 A32 32 0 0 1 -30 10 Z" fill={C[1]} stroke={INK} strokeWidth="1.6" /><path d="M0 0 L-30 10 A32 32 0 0 1 -26 -18 Z" fill={C[2]} stroke={INK} strokeWidth="1.6" /></g>}
      {k === 'band' && [[50, 30, 14, 14], [38, 32, 24, 14], [24, 34, 36, 14]].map((r, i) => { let x = 6; return <g key={i}>{r.map((w, j) => { const e = <rect key={j} x={x} y={8 + i * 21} width={w} height="14" fill={C[j]} stroke={INK} strokeWidth="1.2" />; x += w; return e; })}</g>; })}
    </svg>
  );
}
