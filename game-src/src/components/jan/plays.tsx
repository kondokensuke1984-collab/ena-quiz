import { useEffect, useRef, useState } from 'react';
import {
  checkString, GRAPH_NAME, KNOB_LABEL, STRING_BASE, stringAmp, stringFreq, tankAt, tankFull,
  type GraphKind, type Knob, type OrderScene, type StringSet, type Task,
} from '../../lib/jan';
import { bellRing, pluck, rumble, sfx, soundMode, yahoo } from '../../lib/sound';
import { Btn, Card, Choices, Decide, INK, NumPad, T, W } from './parts';
import { Fig, GraphPic } from './figs';
import { AirWall, CloudPlay, FrontPlay, KidanMap, SidePlay, SpinPlay, TaifuScene, WinterScene } from './weather';

type Of<K extends Task['t']> = Extract<Task, { t: K }>;
interface P<K extends Task['t']> { task: Of<K>; done: boolean; judge: (ok: boolean) => void }

const same = (v: string, x: number) => Math.abs(Number(v) - x) < 1e-6;

/** start() から なん秒 たったか（max で とまる）。とじたら とめる */
function useClock(max: number, onEnd?: () => void) {
  const [t, setT] = useState(0);
  const [run, setRun] = useState(false);
  const raf = useRef(0);
  const end = useRef(onEnd);
  end.current = onEnd;   // いつも 今の 答えで よぶ（start した ときの 古い値で 判定しない）
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const start = () => {
    cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    setRun(true); setT(0);
    const step = () => {
      const e = (performance.now() - t0) / 1000;
      if (e >= max) { setT(max); setRun(false); end.current?.(); return; }
      setT(e); raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  return { t, run, start };
}

// ───────── 音１ ─────────
function Echo({ task, done, judge }: P<'echo'>) {
  const [v, setV] = useState('');
  const [n, setN] = useState(0);
  const mt = task.kind === 'mountain';
  const c = useClock(task.sec, () => { setN((x) => x + 1); if (mt) yahoo(0.45); else rumble(); });
  const go = () => { if (mt) yahoo(1); c.start(); };
  const k = c.t / task.sec, x = mt ? (k < 0.5 ? 70 + k * 2 * 180 : 250 - (k - 0.5) * 2 * 180) : 245 - k * 175;
  const flash = !mt && c.run && c.t < 0.25;
  return (
    <>
      <Card h={150} bg={mt ? 'bg-sky-100' : 'bg-slate-700'}>
        {flash && <rect width={W} height="150" fill="#fef9c3" />}
        <rect y="122" width={W} height="28" fill={mt ? '#86efac' : '#475569'} />
        {mt ? (
          <><path d="M232 122 L282 34 L330 122 Z" fill="#65a30d" stroke={INK} strokeWidth="2" /><path d="M266 62 L282 34 L298 62 L288 56 L282 64 L275 56 Z" fill="#fff" /></>
        ) : (
          <><g fill="#cbd5e1"><circle cx="248" cy="34" r="20" /><circle cx="272" cy="28" r="24" /><circle cx="294" cy="38" r="18" /></g>{(flash || (!c.run && n === 0)) && <path d="M268 52 L250 86 L264 84 L254 118 L284 76 L270 78 L282 52 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />}</>
        )}
        <circle cx="46" cy="88" r="13" fill="#fed7aa" stroke={INK} strokeWidth="2" /><path d="M33 86 Q46 64 59 86 Z" fill="#7c2d12" />
        <rect x="35" y="101" width="22" height="26" rx="7" fill="#f472b6" stroke={INK} strokeWidth="2" /><ellipse cx="50" cy="93" rx="3" ry={c.run && c.t < 0.6 && mt ? 4 : 1.5} fill="#be123c" />
        {c.run && [0, 7, 14].map((d) => <path key={d} d={`M${x + (mt && k < 0.5 ? -d : d)} 76 q${mt && k < 0.5 ? 9 : -9} 14 0 28`} fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />)}
        <rect x="112" y="8" width="96" height="30" rx="10" fill="#1e1b4b" /><T x={160} y={30} size={18} fill="#a7f3d0">{c.t.toFixed(1)}秒</T>
        <T x={160} y={143} size={11} fill={mt ? '#14532d' : '#fff'}>{n ? `${mt ? 'さけんでから きこえるまで' : '光ってから きこえるまで'} ${task.sec.toFixed(1)}秒` : 'ストップウォッチで はかろう'}</T>
      </Card>
      {!done && <div className="mb-2 flex"><Btn off={c.run} onClick={go}>{mt ? '📣 ヤッホー！' : '⚡ かみなりを まつ'}{n > 0 && '（もういちど）'}</Btn></div>}
      {n > 0 && <NumPad v={v} set={setV} unit="m" off={done} onOk={() => judge(same(v, task.value))} />}
    </>
  );
}

const DOTS = Array.from({ length: 36 }, (_, i) => [126 + ((i * 41) % 68), 52 + ((i * i * 7 + i * 29) % 76)] as const);
function Bell({ task, done, judge }: P<'bell'>) {
  const [air, setAir] = useState(5);
  const [tick, setTick] = useState(0);
  const ring = (a: number) => { bellRing(a / 5); setTick((x) => x + 1); };
  return (
    <>
      <Card h={165}>
        <path d="M148 8 H172 V34 Q214 50 208 100 Q202 140 160 140 Q118 140 112 100 Q106 50 148 34 Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" />
        {DOTS.slice(0, Math.round((36 * air) / 5)).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill="#38bdf8" />)}
        <line x1="160" y1="8" x2="160" y2="66" stroke="#64748b" strokeWidth="2" />
        <g transform="translate(160 66)"><path d="M-15 26 Q-14 0 0 0 Q14 0 15 26 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="2" /><circle cy="28" r="5" fill="#b45309" /></g>
        <g key={tick}>{tick > 0 && Array.from({ length: air }, (_, i) => <g key={i} className="animate-pulse" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round"><path d={`M${222 + i * 11} ${84 - i * 6} q8 ${12 + i * 5} 0 ${24 + i * 12}`} /><path d={`M${98 - i * 11} ${84 - i * 6} q-8 ${12 + i * 5} 0 ${24 + i * 12}`} /></g>)}</g>
        <T x={160} y={158}>空気の 量：{'●'.repeat(air)}{'○'.repeat(5 - air)}</T>
      </Card>
      {!done && (
        <div className="mb-2 flex gap-2">
          <Btn onClick={() => ring(air)}>🔔 ならす</Btn>
          <Btn off={air === 0} onClick={() => { setAir(air - 1); ring(air - 1); }}>🫧 空気を ぬく</Btn>
          <Btn off={air === 5} onClick={() => { setAir(5); ring(5); }}>空気を もどす</Btn>
        </div>
      )}
      {!done && (air < 4 ? <Choices items={task.choices} off={done} onPick={(c) => judge(c === task.answer)} /> : <div className="rounded-xl bg-sky-50 py-2 text-center text-[12px] font-black text-sky-900">空気を なんかいか ぬいて みよう</div>)}
    </>
  );
}

const LANES = [['空気（気体）', 340, '#bae6fd', '💨'], ['水（液体）', 1500, '#60a5fa', '💧'], ['鉄（固体）', 6000, '#94a3b8', '🔩']] as const;
function Race({ task, done, judge }: P<'race'>) {
  // こたえを えらぶと レースが はじまる
  const [got, setGot] = useState<string | null>(null);
  const c = useClock(3.2, () => judge(got === task.answer));
  return (
    <>
      <Card h={132}>
        {LANES.map(([n, v, col, e], i) => {
          const p = Math.min(1, (c.t / 3.2) * (v / 1500));
          return (
            <g key={n} transform={`translate(0 ${8 + i * 40})`}>
              <rect x="8" width="304" height="34" rx="8" fill={col} opacity={got && got !== n ? 0.55 : 1} stroke={got === n ? '#f97316' : INK} strokeWidth={got === n ? 4 : 1.5} />
              <T x={16} y={13} size={10} a="start">{n}</T>
              <text x={22 + p * 262} y="29" fontSize="18" textAnchor="middle">🔊</text>
              <T x={262} y={24} size={15} a="end">{done ? `${v}m/秒` : p >= 1 ? 'ゴール！' : e}</T>
            </g>
          );
        })}
      </Card>
      {!done && <Choices items={task.choices} off={got !== null} onPick={(x) => { setGot(x); sfx('launch'); c.start(); }} />}
    </>
  );
}

// ───────── 音２ ─────────
function wave(s: StringSet, y: number) {
  const n = (stringFreq(s) / 330) * 4, a = stringAmp(s) * 13;
  return Array.from({ length: 141 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 2} ${(y - Math.sin((i / 140) * Math.PI * 2 * n) * a).toFixed(1)}`).join(' ');
}
function Strings({ task, done, judge }: P<'string'>) {
  const [s, setS] = useState<StringSet>(STRING_BASE);
  const [shown, setShown] = useState<StringSet | null>(null);
  const play = (x: StringSet) => { pluck(stringFreq(x), stringAmp(x)); setShown(x); };
  const end = [190, 230, 270][s.len], th = [1.6, 3.2, 5.4][s.thick];
  return (
    <>
      <Card h={196}>
        <rect x="24" y="40" width="262" height="24" rx="5" fill="#d6a85f" stroke="#7c4a12" strokeWidth="2" />
        <path d="M40 40 L46 28 L52 40 Z" fill="#92400e" /><path d={`M${end - 6} 40 L${end} 28 L${end + 6} 40 Z`} fill="#92400e" />
        <path d="M30 28 H290 Q296 28 296 36 V46" fill="none" stroke="#475569" strokeWidth={th} />
        <path key={shown ? JSON.stringify(shown) + s.len : 'x'} d={`M46 28 Q${(46 + end) / 2} ${28 - 9 * stringAmp(s)} ${end} 28`} fill="none" stroke="#f97316" strokeWidth={th} className="animate-pulse" />
        {Array.from({ length: s.weight + 1 }, (_, i) => <rect key={i} x="283" y={46 + i * 13} width="26" height="11" rx="3" fill="#64748b" stroke="#1e293b" strokeWidth="1.4" />)}
        <T x={(46 + end) / 2} y={57} size={11} fill="#fff">ふるえる 長さ</T>
        <rect x="14" y="92" width="292" height="98" rx="8" fill="#0f172a" />
        <path d={wave(STRING_BASE, 122)} fill="none" stroke="#64748b" strokeWidth="2" /><T x={20} y={104} size={9} fill="#cbd5e1" a="start">もとの 音</T>
        {shown && <path d={wave(shown, 164)} fill="none" stroke="#4ade80" strokeWidth="2.6" />}<T x={20} y={148} size={9} fill="#86efac" a="start">{shown ? 'いま はじいた 音' : '「はじく」を おすと 波が でるよ'}</T>
      </Card>
      {!done && (
        <>
          {task.knobs.map((k: Knob) => (
            <div key={k} className="mb-1.5 flex items-center gap-1.5">
              <div className="w-[108px] shrink-0 text-[11.5px] font-black leading-tight text-ink">{KNOB_LABEL[k].name}</div>
              {KNOB_LABEL[k].opts.map((o, i) => (
                <button key={o} className={`flex-1 rounded-xl py-2 text-[12px] font-black shadow ring-1 ring-black/5 ${s[k] === i ? 'bg-amber-400 text-ink' : 'bg-white text-ink'}`} onClick={() => { const n = { ...s, [k]: i as 0 | 1 | 2 }; setS(n); play(n); }}>{o}</button>
              ))}
            </div>
          ))}
          <div className="mb-2 flex gap-2"><Btn onClick={() => play(STRING_BASE)}>🔈 もとの 音</Btn><Btn onClick={() => play(s)}>🎸 はじく</Btn></div>
          {soundMode() === 'off' && <div className="mb-2 text-center text-[11px] font-bold text-rose-700">いまは 音が オフ。波の かたちで しらべよう（音の ボタンで オンに できるよ）</div>}
          <Decide on={shown !== null} onClick={() => judge(checkString(task, s))} />
        </>
      )}
    </>
  );
}

// ───────── 実験器具・通信（じゅんばん） ─────────
function Burner({ scene, got }: { scene: 'burnerOn' | 'burnerOff'; got: string[] }) {
  const has = (i: string) => got.includes(i);
  const lit = scene === 'burnerOn' ? has('2') : !(has('1') || has('2') || has('3'));
  const blue = scene === 'burnerOn' ? has('4') : !has('0');
  const big = scene === 'burnerOff' || has('3');
  return (
    <Card h={118} bg="bg-slate-100">
      <path d="M118 106 H202 L192 94 H128 Z" fill="#475569" /><rect x="152" y="46" width="16" height="50" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
      <rect x="144" y="62" width="32" height="9" rx="3" fill="#38bdf8" stroke="#334155" strokeWidth="1.6" /><T x={182} y={70} size={10} a="start">空気調節ねじ</T>
      <rect x="144" y="77" width="32" height="9" rx="3" fill="#fb923c" stroke="#334155" strokeWidth="1.6" /><T x={182} y={86} size={10} a="start">ガス調節ねじ</T>
      <path d="M128 98 H60" stroke="#f59e0b" strokeWidth="6" /><rect x="66" y="90" width="12" height="16" rx="3" fill="#ef4444" /><T x={72} y={84} size={10}>コック</T><circle cx="42" cy="98" r="12" fill="#64748b" /><T x={36} y={80} size={10}>元せん</T>
      {lit && <g transform={`translate(160 46) scale(${big ? 1 : 0.6})`}><path className="animate-pulse" d="M-10 0 Q-14 -18 0 -42 Q14 -18 10 0 Z" fill={blue ? '#3b82f6' : '#fb923c'} /><path d="M-5 0 Q-7 -10 0 -22 Q7 -10 5 0 Z" fill={blue ? '#bfdbfe' : '#fde047'} /></g>}
      <T x={312} y={18} size={11} a="end" fill={lit ? (blue ? '#1d4ed8' : '#c2410c') : '#475569'}>{lit ? (blue ? '青い ほのお' : 'オレンジの ほのお') : '火は ついていない'}</T>
    </Card>
  );
}
function Scene({ scene, got }: { scene: OrderScene; got: string[] }) {
  if (scene === 'winter') return <WinterScene got={got} />;
  if (scene === 'taifu') return <TaifuScene got={got} />;
  return <Burner scene={scene} got={got} />;
}
function Order({ task, done, judge }: P<'order'>) {
  const [got, setGot] = useState<string[]>([]);
  const [mix] = useState(() => {
    let m = [...task.steps];
    do { m = m.map((s) => [Math.random(), s] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]); } while (m.every((s, i) => s.id === task.steps[i].id));
    return m;
  });
  const label = (id: string) => task.steps.find((s) => s.id === id)!.label;
  return (
    <>
      {task.scene && <Scene scene={task.scene} got={done ? task.steps.map((s) => s.id) : got} />}
      {got.map((id, i) => (
        <div key={id} className={`mb-1 flex items-center gap-2 rounded-xl px-2 py-1.5 text-[12.5px] font-black text-ink ${done ? (id === String(i) ? 'bg-emerald-100' : 'bg-rose-100') : 'bg-amber-100'}`}>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">{i + 1}</span><span>{label(id)}{done && (id === String(i) ? '　⭕' : '　✖')}</span>
        </div>
      ))}
      {!done && (
        <>
          <div className="my-2 grid gap-1.5">
            {mix.filter((s) => !got.includes(s.id)).map((s) => <button key={s.id} className="rounded-xl bg-white px-3 py-2.5 text-left text-[12.5px] font-black leading-snug text-ink shadow ring-1 ring-black/10 active:scale-[0.98]" onClick={() => { sfx('gift'); setGot([...got, s.id]); }}>{s.label}</button>)}
          </div>
          <div className="mb-2 flex"><Btn off={!got.length} onClick={() => setGot(got.slice(0, -1))}>↩ 1つ もどす</Btn></div>
          <Decide on={got.length === task.steps.length} onClick={() => judge(got.every((id, i) => id === String(i)))} />
        </>
      )}
    </>
  );
}

// ───────── 水量とグラフ・すい ─────────
function TankPlay({ task, done, judge }: P<'tank'>) {
  const k = task.tank, full = tankFull(k);
  const [t, setT] = useState(0);
  const [v, setV] = useState('');
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setT((x) => Math.min(full, x + full / 90)), 45);
    return () => window.clearInterval(id);
  }, [run, full]);
  useEffect(() => { if (t >= full) setRun(false); }, [t, full]);
  const tw = 118, sx = tw / (k.wa + k.wb), sy = 96 / k.h, bx = 12, by = 142, d = tankAt(k, t);
  const xa = k.wa * sx, xb = k.wb * sx;
  const gx = (m: number) => 172 + (m / full) * 136, gy = (c: number) => by - c * sy;
  const pts = Array.from({ length: 121 }, (_, i) => (full * i) / 120);
  const line = (to: number) => [...pts.filter((p) => p < to), to].map((p, i) => `${i ? 'L' : 'M'}${gx(p).toFixed(1)} ${gy(tankAt(k, p).a).toFixed(1)}`).join(' ');
  return (
    <>
      <Card h={170}>
        <rect x={bx} y={by - d.a * sy} width={xa} height={d.a * sy} fill="#60a5fa" />
        {k.wb > 0 && (k.kind === 'step'
          ? d.a > k.wall && <rect x={bx + xa} y={by - d.a * sy} width={xb} height={(d.a - k.wall) * sy} fill="#60a5fa" />
          : <rect x={bx + xa} y={by - d.b * sy} width={xb} height={d.b * sy} fill="#60a5fa" />)}
        {k.kind === 'step' && <rect x={bx + xa} y={by - k.wall * sy} width={xb} height={k.wall * sy} fill="#cbd5e1" stroke={INK} strokeWidth="2" />}
        {k.kind === 'wall' && <><rect x={bx + xa - 2} y={by - k.wall * sy} width="4" height={k.wall * sy} fill={INK} /><T x={bx + xa / 2} y={by - 6} size={13}>A</T><T x={bx + xa + xb / 2} y={by - 6} size={13}>B</T></>}
        <path d={`M${bx} ${by - k.h * sy} V${by} H${bx + tw} V${by - k.h * sy}`} fill="none" stroke={INK} strokeWidth="3" />
        <path d={`M4 26 H${bx + 18} V38`} fill="none" stroke="#64748b" strokeWidth="7" />{run && <line x1={bx + 18} y1="38" x2={bx + 18} y2={by - d.a * sy} stroke="#60a5fa" strokeWidth="4" />}
        <T x={bx + xa / 2} y={by + 14} size={10}>{k.kind === 'wall' ? `${k.wa}cm` : k.kind === 'plain' ? 'よこ25cm' : ''}</T>{k.kind === 'wall' && <T x={bx + xa + xb / 2} y={by + 14} size={10}>？</T>}
        <path d={`M172 30 V${by} H314`} fill="none" stroke="#334155" strokeWidth="2" /><T x={176} y={24} size={10} a="start">{k.kind === 'wall' ? 'Aの 深さ(cm)' : '深さ(cm)'}</T><T x={314} y={by + 25} size={10} a="end">時間(分)</T>
        {k.marks.map((m) => <g key={m.t}><path d={`M172 ${gy(m.d)} H${gx(m.t)} V${by}`} fill="none" stroke="#94a3b8" strokeDasharray="3 3" /><T x={168} y={gy(m.d) + 4} size={11} a="end">{m.d}</T><T x={gx(m.t)} y={by + 13} size={11}>{m.t}</T></g>)}
        <path d={line(full)} fill="none" stroke="#fecaca" strokeWidth="3" />{t > 0 && <path d={line(t)} fill="none" stroke="#ef4444" strokeWidth="3.4" />}<circle cx={gx(t)} cy={gy(d.a)} r="4.5" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
      </Card>
      <div className="mb-2 flex items-center gap-2">
        <Btn onClick={() => { if (t >= full) setT(0); setRun(!run); }}>{run ? '⏸ とめる' : '🚰 水を いれる'}</Btn>
        <input aria-label="時間" type="range" className="flex-[2]" min={0} max={full} step={full / 200} value={t} onChange={(e) => { setRun(false); setT(Number(e.target.value)); }} />
      </div>
      <NumPad v={v} set={setV} unit={task.unit} off={done} onOk={() => judge(same(v, task.value))} />
    </>
  );
}

function Net({ task, done, judge }: P<'net'>) {
  const [a, setA] = useState(60);
  const s = 68 / task.l, cx = 84, cy = 82, L = 68;
  const h = (a / 360) * Math.PI * 2, st = -Math.PI / 2 - h / 2;
  const p = (r: number, q: number) => `${(cx + r * Math.cos(q)).toFixed(1)} ${(cy + r * Math.sin(q)).toFixed(1)}`;
  const need = (360 * task.r) / task.l, ratio = a / need, R = Math.max(18, task.r * s), bx = 245, by = 92, u = Math.min(0.9999, ratio) * Math.PI * 2;
  const set = (x: number) => setA(Math.max(30, Math.min(330, x)));
  return (
    <>
      <Card h={170}>
        <path d={`M${cx} ${cy} L${p(L, st)} A${L} ${L} 0 ${a > 180 ? 1 : 0} 1 ${p(L, st + h)} Z`} fill="#fde68a" stroke={INK} strokeWidth="2" /><path d={`M${p(L, st)} A${L} ${L} 0 ${a > 180 ? 1 : 0} 1 ${p(L, st + h)}`} fill="none" stroke="#ef4444" strokeWidth="5" />
        <T x={cx} y={cy + 20} size={15}>{a}度</T><T x={cx} y={164} size={11}>おうぎ形（半径 {task.l}cm）</T>
        <circle cx={bx} cy={by} r={R} fill="#e0f2fe" stroke="#94a3b8" strokeWidth="5" /><path d={`M${bx} ${by - R} A${R} ${R} 0 ${u > Math.PI ? 1 : 0} 1 ${bx + R * Math.sin(u)} ${by - R * Math.cos(u)}`} fill="none" stroke="#ef4444" strokeWidth="5" />
        <T x={bx} y={by + 4} size={11}>{task.r}cm</T><T x={bx} y={164} size={11}>底面の 円</T>
        <T x={bx} y={18} size={11} fill={done && ratio === 1 ? '#047857' : '#be123c'}>{done && ratio === 1 ? 'ぴったり！' : ratio > 1.12 ? 'あまっちゃう' : ratio < 0.88 ? 'たりない' : 'もうすこし…？'}</T>
      </Card>
      {!done && (
        <>
          <div className="mb-1 text-center text-[11px] font-black text-rose-700">赤い 弧が、底面の まわりを ちょうど 1しゅう すれば OK！</div>
          <div className="mb-2 flex items-center gap-2">
            <button className="rounded-xl bg-white px-3 py-2 text-[13px] font-black text-ink shadow ring-1 ring-black/10" onClick={() => set(a - 3)}>−3度</button>
            <input aria-label="中心角" type="range" className="min-w-0 flex-1" min={30} max={330} step={3} value={a} onChange={(e) => setA(Number(e.target.value))} />
            <button className="rounded-xl bg-white px-3 py-2 text-[13px] font-black text-ink shadow ring-1 ring-black/10" onClick={() => set(a + 3)}>＋3度</button>
          </div>
          <Decide on onClick={() => judge(a === need)} label={`${a}度で きめる！`} />
        </>
      )}
    </>
  );
}

function Pour({ task, done, judge }: P<'pour'>) {
  const [n, setN] = useState(0);
  const lv = (76 * n) / 3;
  return (
    <>
      <Card h={150}>
        <g transform="translate(80 0)"><path d="M-38 34 L0 110 L38 34 Z" fill={n < 3 ? '#60a5fa' : '#eff6ff'} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" /><ellipse cy="34" rx="38" ry="9" fill={n < 3 ? '#93c5fd' : '#fff'} stroke={INK} strokeWidth="2" /></g>
        <T x={160} y={78} size={24} fill="#f97316">▶</T>
        <g transform="translate(240 0)">
          <rect x="-38" y={110 - lv} width="76" height={lv} fill="#60a5fa" /><path d="M-38 34 V110 A38 9 0 0 0 38 110 V34" fill={n ? 'none' : '#eff6ff'} stroke={INK} strokeWidth="2.4" />{n > 0 && <path d="M-37 110 A38 9 0 0 0 37 110 Z" fill="#60a5fa" />}
          <ellipse cy={110 - lv} rx="38" ry="9" fill={n ? '#93c5fd' : '#eff6ff'} stroke={INK} strokeWidth="1.4" /><ellipse cy="34" rx="38" ry="9" fill="none" stroke={INK} strokeWidth="2" />
        </g>
        <T x={160} y={142} size={13}>{n === 0 ? '底面と 高さは おなじ' : `${n}はい いれた${n === 3 ? ' → いっぱい！' : ''}`}</T>
      </Card>
      {!done && <><div className="mb-2 flex gap-2"><Btn off={n >= 3} onClick={() => { sfx('splash'); setN(n + 1); }}>💧 そそぐ</Btn><Btn off={!n} onClick={() => setN(0)}>からに する</Btn></div><Choices items={task.choices} off={done} onPick={(c) => judge(c === task.answer)} /></>}
    </>
  );
}

// ───────── 平均・速さ ─────────
function Level({ task, done, judge }: P<'level'>) {
  const [vs, setVs] = useState(task.vals);
  const [hold, setHold] = useState<number | null>(null);
  const n = vs.length, cw = 300 / n;
  const tap = (x: number) => {
    if (done) return;
    const i = Math.max(0, Math.min(n - 1, Math.floor((x - 10) / cw)));
    if (hold === null) { if (vs[i] > 0) { sfx('gift'); setHold(i); } return; }
    if (hold !== i && vs[i] < 9) { sfx('heart'); setVs(vs.map((v, j) => (j === hold ? v - 1 : j === i ? v + 1 : v))); }
    setHold(null);
  };
  return (
    <>
      <Card h={176} bg="bg-sky-100" onPointer={(x) => tap(x)}>
        <rect y="152" width={W} height="24" fill="#fff" />
        {vs.map((v, i) => (
          <g key={i} transform={`translate(${10 + i * cw} 0)`}>
            <rect x="3" y="4" width={cw - 6} height="148" rx="8" fill={hold === i ? '#fde68a' : '#fff'} opacity={hold === i ? 0.7 : 0.35} />
            {Array.from({ length: v }, (_, j) => <rect key={j} x={cw / 2 - 19} y={137 - j * 15 - (hold === i && j === v - 1 ? 7 : 0)} width="38" height="14" rx="4" fill={hold === i && j === v - 1 ? '#fb923c' : '#e0f2fe'} stroke="#0369a1" strokeWidth="1.6" />)}
            <T x={cw / 2} y={169} size={14}>{v}</T>
          </g>
        ))}
      </Card>
      {!done && <><div className="mb-2 text-center text-[11.5px] font-black text-sky-900">{hold === null ? 'とりたい れつを タップ' : 'おきたい れつを タップ'}</div><Decide on={hold === null} onClick={() => judge(vs.every((v) => v === vs[0]))} label="たいらに なった！" /></>}
    </>
  );
}

function Train({ task, done, judge }: P<'train'>) {
  const [v, setV] = useState('');
  const [go, setGo] = useState(false);
  const end = go || done ? Math.min(1.17, Number(v || 0) / task.value) : 0;
  const c = useClock(2.2, () => judge(same(v, task.value)));
  const e = c.t / 2.2, pos = 34 + 218 * end * (1 - (1 - e) * (1 - e));
  const hit = done && same(v, task.value);
  return (
    <>
      <Card h={126} bg="bg-sky-100">
        <rect y="88" width={W} height="38" fill="#bbf7d0" /><path d={`M0 92 H${W}`} stroke="#475569" strokeWidth="3" /><path d={`M0 97 H${W}`} stroke="#92400e" strokeWidth="5" strokeDasharray="4 7" />
        {[34, 252].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><rect x="-3" y="34" width="6" height="56" fill="#64748b" /><rect x="-22" y="20" width="44" height="20" rx="5" fill="#fff" stroke={INK} strokeWidth="2" /><T x={0} y={35}>{'AB'[i]}駅</T></g>)}
        <path d="M44 114 H242" stroke="#dc2626" strokeWidth="2" /><T x={143} y={110} size={13} fill="#dc2626">{task.dist}</T><T x={143} y={34} size={13}>{task.sign}</T>
        <g transform={`translate(${pos} 0)`}><path d="M-34 90 V74 Q-34 64 -24 64 H10 Q26 66 34 84 V90 Z" fill="#fff" stroke={INK} strokeWidth="2.4" /><path d="M-34 80 H31" stroke="#2563eb" strokeWidth="4" />{[-26, -14, -2].map((x) => <rect key={x} x={x} y="68" width="8" height="7" rx="1.5" fill="#38bdf8" />)}</g>
        {done && <T x={W / 2} y={60} size={14} fill={hit ? '#047857' : '#be123c'}>{hit ? 'ぴったり とうちゃく！' : end > 1 ? '駅を とおりすぎた…' : '駅に とどかなかった…'}</T>}
      </Card>
      {!go && <NumPad v={v} set={setV} unit={task.unit} off={done} onOk={() => { setGo(true); sfx('launch'); c.start(); }} />}
    </>
  );
}

function Num({ task, done, judge }: P<'num'>) {
  const [v, setV] = useState('');
  return <>{task.fig && <Fig fig={task.fig} />}<NumPad v={v} set={setV} unit={task.unit} off={done} onOk={() => judge(same(v, task.value))} /></>;
}

// ───────── カードを つなぐ ─────────
const PAIR_COL = ['#fecaca', '#fde68a', '#bbf7d0', '#bfdbfe', '#e9d5ff'];
const SPOT: Record<string, [number, number]> = { 水力: [54, 58], 地熱: [160, 58], 風力: [266, 58], 火力: [92, 160], 原子力: [246, 160] };
const PLANT: Record<string, string> = { 水力: '💧', 火力: '🔥', 原子力: '⚛️', 地熱: '♨️', 風力: '🌀' };
function PlantMap({ put, all, onSpot, right }: { put: Record<string, string>; all: boolean; onSpot: (id: string) => void; right: { id: string; label: string }[] }) {
  return (
    <svg viewBox="0 0 320 216" className="mb-2 w-full select-none rounded-2xl bg-sky-300 shadow ring-1 ring-black/10">
      <path d="M0 0 H320 V158 Q270 142 214 156 Q170 170 128 156 Q70 144 0 160 Z" fill="#bbf7d0" stroke="#fef3c7" strokeWidth="5" />
      <path d="M8 62 L36 12 L58 40 L78 14 L104 62 Z" fill="#65a30d" stroke={INK} strokeWidth="1.6" /><path d="M42 48 H70 L66 62 H46 Z" fill="#e2e8f0" stroke={INK} strokeWidth="1.4" /><path d="M42 48 Q56 38 70 48 Z" fill="#38bdf8" />
      <path d="M118 62 L148 20 H172 L202 62 Z" fill="#a16207" stroke={INK} strokeWidth="1.6" /><path d="M148 20 L154 30 L160 23 L166 30 L172 20 Z" fill="#ef4444" /><circle cx="160" cy="11" r="6" fill="#e5e7eb" /><circle cx="168" cy="6" r="5" fill="#f3f4f6" />
      <path d="M216 62 Q264 14 314 62 Z" fill="#4ade80" stroke={INK} strokeWidth="1.6" /><path d="M222 20 q12 -8 24 0 M284 16 q12 -8 24 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {[[10, 40], [26, 50], [42, 34], [128, 32], [144, 44]].map(([x, h]) => <g key={x}><rect x={x} y={148 - h} width="13" height={h} fill="#64748b" stroke={INK} strokeWidth="1.2" />{Array.from({ length: Math.floor(h / 9) }, (_, i) => <rect key={i} x={x + 3} y={152 - h + i * 9} width="7" height="4" fill={all ? '#fde047' : '#1e293b'} />)}</g>)}
      <T x={92} y={116} size={12}>大都市</T><T x={258} y={118} size={10} fill="#166534">人の すくない 海べ</T>
      {right.map((r) => {
        const [x, y] = SPOT[r.id], got = put[r.id];
        return (
          <g key={r.id} style={{ cursor: 'pointer' }} role="button" aria-label={r.label} onClick={() => onSpot(r.id)}>
            <circle cx={x} cy={y} r="19" fill={got ? '#fff' : '#fef9c3'} stroke="#f97316" strokeWidth="3" strokeDasharray={got ? undefined : '5 3'} />
            {got ? <><text x={x} y={y + 3} fontSize="15" textAnchor="middle">{PLANT[got]}</text><T x={x} y={y + 14} size={9}>{got}</T></> : <T x={x} y={y + 6} size={16} fill="#f97316">？</T>}
            <rect x={x - (y > 100 ? 66 : 50)} y={y + 21} width={y > 100 ? 132 : 100} height="15" rx="6" fill="#fff" opacity="0.92" /><T x={x} y={y + 32} size={9}>{r.label}</T>
          </g>
        );
      })}
    </svg>
  );
}
function Pair({ task, done, judge }: P<'pair'>) {
  const [sel, setSel] = useState<string | null>(task.left[0].id);
  const [put, setPut] = useState<Record<string, string>>({});   // 右のid → 左のid
  const used = Object.values(put);
  const place = (r: string) => {
    if (done) return;
    const n = { ...put };
    if (!sel) { if (!n[r]) return; setSel(n[r]); delete n[r]; setPut(n); return; }
    Object.keys(n).forEach((k) => { if (n[k] === sel) delete n[k]; });
    n[r] = sel; setPut(n); sfx('gift');
    setSel(task.left.find((l) => !Object.values(n).includes(l.id))?.id ?? null);
  };
  const col = (l: string) => PAIR_COL[task.left.findIndex((x) => x.id === l) % PAIR_COL.length];
  const all = used.length === task.left.length;
  return (
    <>
      {task.map === 'kidan' && <KidanMap put={put} right={task.right} onSpot={place} />}
      {task.map === 'plant' && <PlantMap put={put} right={task.right} onSpot={place} all={done && task.right.every((r) => put[r.id] === r.id)} />}
      {!done && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {task.left.map((l) => (
            <button key={l.id} className={`rounded-xl px-3 py-2 text-[13px] font-black text-ink shadow ring-black/10 active:scale-95 ${sel === l.id ? 'ring-4 ring-orange-500' : 'ring-1'} ${used.includes(l.id) && sel !== l.id ? 'opacity-40' : ''}`} style={{ background: col(l.id) }} onClick={() => setSel(l.id)}>{l.label}</button>
          ))}
        </div>
      )}
      {!task.map && task.right.map((r) => (
        <button key={r.id} className="mb-1.5 flex w-full items-center gap-2 rounded-xl bg-white px-2 py-2 text-left shadow ring-1 ring-black/10" onClick={() => place(r.id)}>
          <span className="min-w-[92px] rounded-lg px-1.5 py-1.5 text-center text-[12px] font-black text-ink" style={{ background: put[r.id] ? col(put[r.id]) : '#f3f4f6' }}>{put[r.id] ?? 'ここに'}</span>
          <span className="text-[12px] font-black leading-snug text-ink">{r.label}{done && (put[r.id] === r.id ? '　⭕' : `　✖ → ${r.id}`)}</span>
        </button>
      ))}
      {!done && <><div className="mb-2 mt-1 text-center text-[11px] font-black text-indigo-900/70">{sel ? `「${sel}」は どこかな？` : 'なおしたい ところを タップすると はずせるよ'}</div><Decide on={all} onClick={() => judge(task.right.every((r) => put[r.id] === r.id))} /></>}
    </>
  );
}

function Multi({ task, done, judge }: P<'multi'>) {
  const [on, setOn] = useState<string[]>([]);
  const ok = on.length === task.ok.length && task.ok.every((x) => on.includes(x));
  return (
    <>
      {task.scene === 'night' && (
        <Card h={96} bg="bg-slate-800">
          <g fill="#64748b"><ellipse cx="80" cy="22" rx="50" ry="12" /><ellipse cx="220" cy="18" rx="66" ry="13" /></g>
          {[20, 62, 104, 146, 188, 230, 272].map((x, i) => { const h = 34 + ((i * 17) % 26); return <g key={x}><rect x={x} y={96 - h} width="30" height={h} fill="#334155" stroke="#0f172a" />{[0, 1, 2, 3].map((j) => <rect key={j} x={x + 5 + (j % 2) * 12} y={102 - h + Math.floor(j / 2) * 13} width="8" height="8" fill={done && ok ? '#fde047' : '#0f172a'} />)}</g>; })}
        </Card>
      )}
      <div className="mb-2 grid grid-cols-2 gap-2">
        {task.items.map((x) => <button key={x} aria-pressed={on.includes(x)} disabled={done} className={`rounded-2xl px-2 py-3 text-[14px] font-black text-ink shadow ring-1 ring-black/10 active:scale-[0.98] ${on.includes(x) ? 'bg-amber-300' : 'bg-white'}`} onClick={() => setOn(on.includes(x) ? on.filter((y) => y !== x) : [...on, x])}>{on.includes(x) ? '✔ ' : ''}{x}{done && (task.ok.includes(x) ? '　⭕' : '')}</button>)}
      </div>
      {!done && <Decide on={on.length > 0} onClick={() => judge(ok)} />}
    </>
  );
}

// ───────── 円高・円安、グラフ ─────────
function Yen({ task, done, judge }: P<'yen'>) {
  const [v, setV] = useState(task.start);
  const box = (x: number, e: string, a: string, b: string, c: string) => (
    <g transform={`translate(${x} 0)`}><rect x="4" y="50" width="150" height="82" rx="10" fill="#fff" stroke={INK} strokeWidth="2" /><text x="28" y="86" fontSize="26" textAnchor="middle">{e}</text><T x={96} y={68} size={10}>{a}</T><T x={96} y={92} size={14} fill="#1d4ed8">{b}</T><T x={79} y={122} size={10} fill="#6b7280">{c}</T></g>
  );
  return (
    <>
      <Card h={140} bg="bg-emerald-50">
        <rect x="70" y="6" width="180" height="36" rx="12" fill="#1e1b4b" /><T x={160} y={31} size={19} fill="#fde68a">1ドル＝{v}円</T><T x={314} y={16} size={9} a="end">はじめ</T><T x={314} y={29} size={11} a="end">{task.start}円</T>
        {box(0, '🚗', 'アメリカでの ねだん', `${Math.round(1200000 / v).toLocaleString()}ドル`, '日本の 車（120万円）を 輸出')}{box(162, '🌾', '日本での ねだん', `${(100 * v).toLocaleString()}円`, '100ドルの 小麦を 輸入')}
      </Card>
      {!done && <><input aria-label="1ドルの ねだん" type="range" className="mb-2 w-full" min={80} max={160} step={5} value={v} onChange={(e) => setV(Number(e.target.value))} /><Decide on={v !== task.start} onClick={() => judge(task.goal === 'up' ? v < task.start : v > task.start)} /></>}
    </>
  );
}
function GraphPick({ task, done, judge }: P<'graph'>) {
  const [ks] = useState<GraphKind[]>(() => (['line', 'bar', 'pie', 'band'] as GraphKind[]).map((k) => [Math.random(), k] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]));
  return <div className="mb-2 grid grid-cols-2 gap-2">{ks.map((k) => <button key={k} disabled={done} className={`rounded-2xl bg-white p-2 shadow active:scale-[0.98] ${done && k === task.ok ? 'ring-4 ring-emerald-500' : 'ring-1 ring-black/10'}`} onClick={() => judge(k === task.ok)}><GraphPic k={k} /><div className="text-[13px] font-black text-ink">{GRAPH_NAME[k]}</div></button>)}</div>;
}
function Slope({ task, done, judge }: P<'slope'>) {
  const [sel, setSel] = useState<number | null>(null);
  const lo = Math.min(...task.pts), hi = Math.max(...task.pts), x = (i: number) => 40 + i * 64, y = (v: number) => 122 - ((v - lo) / (hi - lo)) * 92;
  return (
    <>
      <Card h={156} onPointer={(px) => { if (!done) setSel(Math.max(0, Math.min(3, Math.floor((px - 40) / 64)))); }}>
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={x(i) + 1} y="12" width="62" height="122" fill={done && i === task.ok ? '#a7f3d0' : sel === i ? '#fde68a' : i % 2 ? '#f8fafc' : '#eef2ff'} /><T x={x(i) + 32} y={149} size={14}>{'アイウエ'[i]}</T></g>)}
        <path d="M40 10 V134 H300" fill="none" stroke="#475569" strokeWidth="2" />
        <path d={task.pts.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ')} fill="none" stroke="#ef4444" strokeWidth="3.4" />{task.pts.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4.4" fill="#ef4444" />)}
      </Card>
      {!done && <Decide on={sel !== null} onClick={() => judge(sel === task.ok)} />}
    </>
  );
}

export function PlayArea({ task, done, judge }: { task: Task; done: boolean; judge: (ok: boolean) => void }) {
  const p = { done, judge };
  switch (task.t) {
    case 'echo': return <Echo task={task} {...p} />;
    case 'bell': return <Bell task={task} {...p} />;
    case 'race': return <Race task={task} {...p} />;
    case 'string': return <Strings task={task} {...p} />;
    case 'order': return <Order task={task} {...p} />;
    case 'tank': return <TankPlay task={task} {...p} />;
    case 'net': return <Net task={task} {...p} />;
    case 'pour': return <Pour task={task} {...p} />;
    case 'level': return <Level task={task} {...p} />;
    case 'train': return <Train task={task} {...p} />;
    case 'num': return <Num task={task} {...p} />;
    case 'pair': return <Pair task={task} {...p} />;
    case 'multi': return <Multi task={task} {...p} />;
    case 'yen': return <Yen task={task} {...p} />;
    case 'cloud': return <CloudPlay task={task} {...p} />;
    case 'airwall': return <AirWall task={task} {...p} />;
    case 'front': return <FrontPlay task={task} {...p} />;
    case 'spin': return <SpinPlay task={task} {...p} />;
    case 'side': return <SidePlay task={task} {...p} />;
    case 'graph': return <GraphPick task={task} {...p} />;
    case 'slope': return <Slope task={task} {...p} />;
    case 'choice': return <>{task.fig && <Fig fig={task.fig} />}{!done && <Choices items={task.choices} off={done} onPick={(c) => judge(c === task.answer)} />}</>;
  }
}
