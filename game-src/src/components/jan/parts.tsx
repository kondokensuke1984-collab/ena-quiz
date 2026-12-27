import type { ReactNode } from 'react';

// 1月の島の ゲームで みんなが つかう 部品
export const INK = '#4c1d95';
export const W = 320;

/** 図の わく（白い カード） */
export function Card({ h = 180, children, bg = 'bg-white', onPointer }: { h?: number; children: ReactNode; bg?: string; onPointer?: (x: number, y: number) => void }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${h}`} className={`mb-2 w-full select-none rounded-2xl ${bg} shadow ring-1 ring-black/10`}
      onPointerDown={onPointer && ((e) => {
        const r = e.currentTarget.getBoundingClientRect();
        onPointer(((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * h);
      })}
    >
      {children}
    </svg>
  );
}
export function T({ x, y, children, size = 12, fill = '#1e1b4b', a = 'middle' }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; a?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} fontSize={size} fontWeight="900" fill={fill} textAnchor={a}>{children}</text>;
}

export function Decide({ on, onClick, label = 'これで きめる！' }: { on: boolean; onClick: () => void; label?: string }) {
  return <button className="btn-main" disabled={!on} onClick={onClick}>{label}</button>;
}

/** こたえを えらぶ */
export function Choices({ items, onPick, off }: { items: string[]; onPick: (c: string) => void; off: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((c) => (
        <button key={c} disabled={off} className="rounded-2xl bg-white px-2 py-3 text-[13px] font-black leading-snug text-ink shadow ring-1 ring-black/5 active:scale-[0.98] disabled:opacity-60" onClick={() => onPick(c)}>{c}</button>
      ))}
    </div>
  );
}

/** すうじの ボタン（iPad・スマホの キーボードを ださない） */
export function NumPad({ v, set, unit, onOk, off }: { v: string; set: (v: string) => void; unit: string; onOk: () => void; off: boolean }) {
  const push = (k: string) => {
    if (off) return;
    if (k === '⌫') { set(v.slice(0, -1)); return; }
    if (k === '.' && (v.includes('.') || !v)) return;
    if (v.length >= 7) return;
    set(v === '0' && k !== '.' ? k : v + k);
  };
  if (off) return v ? <div className="mb-2 rounded-xl bg-white py-1.5 text-center text-[13px] font-black text-ink ring-1 ring-black/10">きみの こたえ：{v}{unit}</div> : null;
  return (
    <div>
      <div className="mb-2 flex items-end justify-center gap-1.5 rounded-2xl bg-white px-3 py-2 shadow ring-1 ring-black/10">
        <span className="min-w-[90px] border-b-4 border-violet-300 text-center text-[26px] font-black leading-tight text-ink" aria-label="こたえ">{v || '？'}</span>
        <span className="pb-1 text-[15px] font-black text-ink">{unit}</span>
      </div>
      <div className="mb-2 grid grid-cols-6 gap-1.5">
        {['1', '2', '3', '4', '5', '⌫', '6', '7', '8', '9', '0', '.'].map((k) => (
          <button key={k} className={`rounded-xl py-2.5 text-[17px] font-black shadow ring-1 ring-black/5 active:scale-95 ${k === '⌫' ? 'bg-rose-100 text-rose-700' : 'bg-white text-ink'}`} onClick={() => push(k)}>{k}</button>
        ))}
      </div>
      <Decide on={v !== '' && !v.endsWith('.')} onClick={onOk} />
    </div>
  );
}

export function Btn({ onClick, children, off }: { onClick: () => void; children: ReactNode; off?: boolean }) {
  return <button disabled={off} className="flex-1 rounded-2xl bg-sky-500 px-2 py-2.5 text-[13px] font-black text-white shadow active:scale-95 disabled:opacity-40" onClick={onClick}>{children}</button>;
}
