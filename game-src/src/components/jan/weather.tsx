import { useEffect, useState, type ReactNode } from 'react';
import type { Task } from '../../lib/jan';
import { sfx } from '../../lib/sound';
import { Btn, Card, Choices, Decide, INK, T, W } from './parts';

// 天気の変化１・２の ゲーム
type Of<K extends Task['t']> = Extract<Task, { t: K }>;
interface P<K extends Task['t']> { task: Of<K>; done: boolean; judge: (ok: boolean) => void }

const BLUE = '#60a5fa', RED = '#fb7185';
const Cloud = ({ x, y, s = 1, fill = '#fff' }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}><circle cx="-13" cy="2" r="9" /><circle cx="0" cy="-5" r="12" /><circle cx="13" cy="2" r="9" /><rect x="-20" y="1" width="40" height="10" rx="5" /></g>
);
/** むきの ある 矢印（x1,y1 → x2,y2） */
function Arrow({ x1, y1, x2, y2, c = '#f97316', w = 5 }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.2;
  const p = (d: number) => `${(x2 - h * Math.cos(a + d)).toFixed(1)} ${(y2 - h * Math.sin(a + d)).toFixed(1)}`;
  return <g><line x1={x1} y1={y1} x2={x2 - h * 0.7 * Math.cos(a)} y2={y2 - h * 0.7 * Math.sin(a)} stroke={c} strokeWidth={w} strokeLinecap="round" /><path d={`M${x2} ${y2} L${p(0.55)} L${p(-0.55)} Z`} fill={c} /></g>;
}

// ───────── 雲の 量 ─────────
const SKY: [number, number][] = [[52, 40], [150, 34], [250, 44], [100, 66], [204, 70], [290, 82], [36, 90], [148, 98], [244, 108], [84, 118]];
export function CloudPlay({ task, done, judge }: P<'cloud'>) {
  const [n, setN] = useState(5);
  const set = (x: number) => { sfx('gift'); setN(Math.max(0, Math.min(10, x))); };
  return (
    <>
      <Card h={164} bg="bg-sky-300">
        <circle cx="286" cy="28" r="17" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
        {SKY.slice(0, n).map(([x, y]) => <Cloud key={x} x={x} y={y} s={1.55} fill="#f8fafc" />)}
        <rect y="140" width={W} height="24" fill="#fff" opacity="0.9" />
        <T x={W / 2} y={157} size={14}>空ぜんたいを 10と すると、雲の 量は {n}</T>
      </Card>
      {!done && <><div className="mb-2 flex gap-2"><Btn off={n <= 0} onClick={() => set(n - 1)}>☁️ へらす</Btn><Btn off={n >= 10} onClick={() => set(n + 1)}>☁️ ふやす</Btn></div><Decide on onClick={() => judge(n === task.ok)} label={`雲の 量 ${n}で きめる！`} /></>}
    </>
  );
}

// ───────── 日本の まわりの 地図 ─────────
function JapanMap({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 216" className="mb-2 w-full select-none rounded-2xl bg-sky-200 shadow ring-1 ring-black/10">
      <path d="M0 0 H200 L184 34 L170 47 L160 58 L143 59 L117 86 L127 100 L127 121 L109 125 L111 108 L99 97 L100 86 L80 90 L80 76 L65 88 L74 104 L65 120 L80 142 L82 165 L68 188 L40 206 L0 214 Z" fill="#fef3c7" stroke="#d6a85f" strokeWidth="1.4" strokeLinejoin="round" />
      <g fill="#86efac" stroke="#15803d" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M205 39 L226 51 L228 56 L216 67 L199 65 L196 71 L193 66 L202 57 Z" />
        <path d="M199 75 L206 75 L210 87 L205 100 L204 119 L197 125 L180 127 L170 137 L163 129 L138 132 L136 129 L151 120 L170 120 L177 107 L187 107 L197 90 L196 81 Z" />
        <path d="M146 136 L162 132 L160 138 L149 142 Z" /><path d="M128 136 L138 133 L144 138 L138 153 L131 154 L129 144 Z" />
      </g>
      {children}
    </svg>
  );
}
const KIDAN_SPOT: Record<string, [number, number]> = { シベリア: [70, 36], オホーツク海: [258, 34], 揚子江: [63, 152], 小笠原: [256, 176] };
const KIDAN_COL: Record<string, string> = { シベリア: '#93c5fd', オホーツク海: '#67e8f9', 揚子江: '#fdba74', 小笠原: '#fca5a5' };
export function KidanMap({ put, onSpot, right }: { put: Record<string, string>; onSpot: (id: string) => void; right: { id: string; label: string }[] }) {
  return (
    <JapanMap>
      {right.map((r) => {
        const [x, y] = KIDAN_SPOT[r.id], got = put[r.id];
        return (
          <g key={r.id} style={{ cursor: 'pointer' }} role="button" aria-label={r.label} onClick={() => onSpot(r.id)}>
            <ellipse cx={x} cy={y} rx="59" ry="30" fill={got ? KIDAN_COL[got] : '#fff'} opacity="0.92" stroke="#f97316" strokeWidth="2.6" strokeDasharray={got ? undefined : '6 4'} />
            <T x={x} y={y - 1} size={got ? 13 : 17} fill={got ? undefined : '#f97316'}>{got ?? '？'}</T><T x={x} y={y + 14} size={9}>{r.label}</T>
          </g>
        );
      })}
    </JapanMap>
  );
}

// ───────── 冷たい 空気と 暖かい 空気の じっけん ─────────
export function AirWall({ task, done, judge }: P<'airwall'>) {
  const [open, setOpen] = useState(false);
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setK((x) => Math.min(1, x + 0.03)), 40);
    return () => window.clearInterval(id);
  }, [open]);
  const top = 160 - 70 * k, bot = 160 + 90 * k;
  return (
    <>
      <Card h={146}>
        <rect x="30" y="26" width="260" height="92" fill={RED} opacity="0.75" /><path d={`M30 26 H${top} L${bot} 118 H30 Z`} fill={BLUE} />
        <path d="M30 20 V118 H290 V20" fill="none" stroke={INK} strokeWidth="3" />
        {!open && <rect x="157" y="14" width="6" height="104" fill="#78350f" />}
        <T x={74} y={96} size={12} fill="#fff">冷たい 空気</T><T x={236} y={52} size={12} fill="#fff">暖かい 空気</T>
        <T x={W / 2} y={137} size={11}>{open ? '板を はずした' : 'まん中の 板で わけてある'}</T>
      </Card>
      {!done && <><div className="mb-2 flex gap-2"><Btn off={open} onClick={() => { sfx('gift'); setOpen(true); }}>🧪 板を はずす</Btn><Btn off={!open} onClick={() => { setOpen(false); setK(0); }}>もとに もどす</Btn></div><Choices items={task.choices} off={done} onPick={(c) => judge(c === task.answer)} /></>}
    </>
  );
}

// ───────── じゅんばんの 絵（えらんだ ものが でてくる） ─────────
export function WinterScene({ got }: { got: string[] }) {
  const has = (i: string) => got.includes(i);
  return (
    <Card h={132} bg="bg-sky-100">
      <path d="M0 104 H70 V132 H0 Z" fill="#fde68a" /><rect x="70" y="108" width="92" height="24" fill="#3b82f6" /><path d="M162 108 L206 50 L250 108 H284 V132 H162 Z" fill="#65a30d" /><rect x="284" y="110" width="36" height="22" fill="#3b82f6" />
      <T x={34} y={122} size={11}>大陸</T><T x={114} y={125} size={11} fill="#fff">日本海</T><T x={206} y={125} size={11} fill="#fff">日本</T><T x={302} y={125} size={9} fill="#fff">太平洋</T>
      {has('0') && <Arrow x1={14} y1={82} x2={76} y2={82} c="#38bdf8" />}
      {has('1') && <g fill="none" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round">{[88, 108, 128, 148].map((x) => <path key={x} d={`M${x} 104 q-6 -7 0 -13 q6 -6 0 -13`} />)}</g>}
      {has('2') && <><Arrow x1={154} y1={92} x2={184} y2={54} c="#38bdf8" /><Cloud x={176} y={28} s={1.5} fill="#94a3b8" /></>}
      {has('3') && [150, 162, 174, 186].map((x, i) => <circle key={x} cx={x} cy={56 + (i % 2) * 14} r="3.4" fill="#fff" stroke="#64748b" />)}
      {has('4') && <><Arrow x1={226} y1={56} x2={266} y2={98} c="#fb923c" /><circle cx="288" cy="28" r="14" fill="#fde047" stroke="#f59e0b" strokeWidth="2" /></>}
    </Card>
  );
}
export function TaifuScene({ got }: { got: string[] }) {
  const has = (i: string) => got.includes(i);
  return (
    <JapanMap>
      <ellipse cx="252" cy="150" rx="44" ry="26" fill="#fca5a5" opacity="0.8" /><T x={252} y={154} size={10}>太平洋高気圧</T>
      {has('0') && <><circle cx="284" cy="200" r="11" fill="#fff" stroke="#7c3aed" strokeWidth="3" /><circle cx="284" cy="200" r="3.4" fill="#7c3aed" /></>}
      {has('1') && <Arrow x1={266} y1={200} x2={196} y2={194} c="#7c3aed" />}{has('2') && <Arrow x1={186} y1={188} x2={178} y2={150} c="#7c3aed" />}{has('3') && <Arrow x1={182} y1={140} x2={244} y2={84} c="#7c3aed" />}
    </JapanMap>
  );
}

// ───────── 前線 ─────────
export function FrontPlay({ task, done, judge }: P<'front'>) {
  const [k, setK] = useState<'warm' | 'cold' | null>(null);
  const drops = (xs: number[], y: number, h: number, w: number) => <g stroke="#1d4ed8" strokeWidth={w} strokeLinecap="round" className="animate-pulse">{xs.map((x) => <line key={x} x1={x} y1={y} x2={x - 3} y2={y + h} />)}</g>;
  return (
    <>
      <Card h={164} bg="bg-sky-50">
        <rect y="20" width={W} height="116" fill={RED} opacity="0.35" />
        {k === 'warm' && <><path d={`M96 136 L${W} 62 V136 Z`} fill={BLUE} /><g>{[[150, 88], [192, 72], [234, 57], [276, 42]].map(([x, y]) => <Cloud key={x} x={x} y={y} s={1.25} fill="#94a3b8" />)}</g>{drops([158, 180, 202, 224, 246, 268, 290, 312], 116, 9, 2)}<Arrow x1={22} y1={118} x2={84} y2={118} c="#e11d48" w={7} /><Arrow x1={104} y1={100} x2={134} y2={74} c="#e11d48" /></>}
        {k === 'cold' && <><path d="M0 40 H96 Q160 62 168 136 H0 Z" fill={BLUE} /><g><Cloud x={186} y={82} s={1.2} fill="#64748b" /><Cloud x={184} y={60} s={1.5} fill="#64748b" /><Cloud x={186} y={38} s={1.8} fill="#94a3b8" /></g>{drops([170, 178, 186, 194, 202], 98, 30, 3.6)}<Arrow x1={54} y1={112} x2={138} y2={112} c="#1d4ed8" w={7} /><Arrow x1={232} y1={124} x2={216} y2={74} c="#e11d48" /></>}
        {k === null && <><path d="M0 20 H160 V136 H0 Z" fill={BLUE} opacity="0.35" /><T x={W / 2} y={82} size={13}>下の ボタンで 空気を うごかそう</T></>}
        {k && <><T x={k === 'warm' ? 46 : 58} y={k === 'warm' ? 98 : 92} size={11}>{k === 'warm' ? '暖かい 空気' : '冷たい 空気'}</T><T x={k === 'warm' ? 274 : 272} y={k === 'warm' ? 108 : 98} size={11}>{k === 'warm' ? '冷たい 空気' : '暖かい 空気'}</T></>}
        <rect y="136" width={W} height="28" fill="#a16207" /><T x={W / 2} y={154} size={11} fill="#fff">地面</T>
      </Card>
      {!done && <><div className="mb-2 flex gap-2"><Btn onClick={() => { sfx('gift'); setK('warm'); }}>🔴 暖かい 空気が おす</Btn><Btn onClick={() => { sfx('gift'); setK('cold'); }}>🔵 冷たい 空気が おす</Btn></div><Decide on={k !== null} onClick={() => judge(k === task.ok)} /></>}
    </>
  );
}

// ───────── 台風 ─────────
/** うずの 矢印。画面で 反時計回り＝角度が へる むき */
function Swirl({ ccw, inn, r0 = 66, r1 = 26 }: { ccw: boolean; inn: boolean; r0?: number; r1?: number }) {
  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const at = (s: number): [number, number] => { const a = (i * Math.PI) / 3 + (ccw ? -1 : 1) * s * 1.25, r = inn ? r0 + (r1 - r0) * s : r1 + (r0 - r1) * s; return [r * Math.cos(a), r * Math.sin(a)]; };
        const pts = Array.from({ length: 13 }, (_, j) => at((j / 12) * 0.86)), [ax, ay] = at(0.8), [bx, by] = at(1);
        return <g key={i}><path d={pts.map(([x, y], j) => `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')} fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" /><Arrow x1={ax} y1={ay} x2={bx} y2={by} c="#2563eb" w={4} /></g>;
      })}
    </g>
  );
}
export function SpinPlay({ done, judge }: P<'spin'>) {
  const [ccw, setCcw] = useState<boolean | null>(null);
  const [inn, setInn] = useState<boolean | null>(null);
  const row = (name: string, v: boolean | null, set: (b: boolean) => void, yes: string, no: string) => (
    <div className="mb-1.5 flex items-center gap-1.5">
      <div className="w-[76px] shrink-0 text-[11.5px] font-black leading-tight text-ink">{name}</div>
      {[true, false].map((b) => <button key={String(b)} aria-pressed={v === b} className={`flex-1 rounded-xl py-2.5 text-[12.5px] font-black text-ink shadow ring-1 ring-black/5 ${v === b ? 'bg-amber-400' : 'bg-white'}`} onClick={() => { sfx('gift'); set(b); }}>{b ? yes : no}</button>)}
    </div>
  );
  return (
    <>
      <Card h={176} bg="bg-sky-100">
        <g transform={`translate(${W / 2} 88)`}>
          <circle r="76" fill="#e2e8f0" />
          {ccw !== null && inn !== null ? <Swirl ccw={ccw} inn={inn} /> : <T x={0} y={48} size={11}>2つ えらぶと 風が ふくよ</T>}
          <circle r="14" fill="#fff" stroke={INK} strokeWidth="2" /><T x={0} y={4} size={10}>中心</T>
        </g>
        <T x={24} y={20} size={11}>北 ↑</T>
      </Card>
      {!done && <>{row('まわる むき', ccw, setCcw, '↺ 反時計回り', '↻ 時計回り')}{row('風は 中心に', inn, setInn, 'ふきこむ', 'ふきだす')}<Decide on={ccw !== null && inn !== null} onClick={() => judge(ccw === true && inn === true)} /></>}
    </>
  );
}
export function SidePlay({ task, done, judge }: P<'side'>) {
  const [sel, setSel] = useState<'right' | 'left' | null>(null);
  const cx = W / 2, cy = 96, a = (task.head * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a);   // すすむ むき（画面の 角度。上＝-90）
  const half = (s: 'right' | 'left') => {
    const k = s === 'right' ? 1 : 0, col = done && s === task.ok ? '#6ee7b7' : sel === s ? '#fde68a' : '#e2e8f0';
    return <path d={`M${cx + 66 * ux} ${cy + 66 * uy} A66 66 0 0 ${k} ${cx - 66 * ux} ${cy - 66 * uy} Z`} fill={col} stroke={INK} strokeWidth="1.6" />;
  };
  // 右がわ＝すすむ むきから 時計回りに 90度（y が 下むきの 画面なので (-uy, ux)）
  const lab = (s: 'right' | 'left') => { const d = s === 'right' ? 88 : -88; return <T x={cx - uy * d} y={cy + ux * d + 5} size={15}>{(s === 'right') === task.flip ? 'ア' : 'イ'}</T>; };
  return (
    <>
      <Card h={196} bg="bg-sky-100" onPointer={(x, y) => { if (!done) { sfx('gift'); setSel(-(x - cx) * uy + (y - cy) * ux > 0 ? 'right' : 'left'); } }}>
        {half('right')}{half('left')}
        <g transform={`translate(${cx} ${cy})`}><Swirl ccw inn r0={58} r1={20} /></g>
        <Arrow x1={cx} y1={cy} x2={cx + 90 * ux} y2={cy + 90 * uy} c="#dc2626" w={7} /><circle cx={cx} cy={cy} r="8" fill="#fff" stroke={INK} strokeWidth="2" />
        {lab('right')}{lab('left')}
        <T x={10} y={20} size={11} a="start">北 ↑</T><T x={10} y={188} size={10} a="start" fill="#dc2626">赤い 矢印＝台風が すすむ むき</T>
      </Card>
      {!done && <Decide on={sel !== null} onClick={() => judge(sel === task.ok)} label={sel ? 'この はんぶんに きめる！' : 'はんぶんを タップ'} />}
    </>
  );
}
