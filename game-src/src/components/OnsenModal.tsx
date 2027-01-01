import { useEffect, useMemo, useState } from 'react';
import type { Friend } from '../lib/friends';
import { sfx } from '../lib/sound';
import type { PlayerKey } from '../types';
import { CharSVG } from './CharSVG';
import { KidSVG } from './KidSVG';

// ゆきみ おんせん（bd_onsen）：おゆを えらんで、なかまと いっしょに 10まで かぞえる。メダル・なかよし度は かえない。

const BATHS = [
  { id: 'yuzu', label: '🍋 ゆずゆ', water: '#a7e3d4', bits: '🍋', fact: '日本では 冬至（1年で いちばん 昼が みじかい日）に、ゆずゆに はいる ならわしが あるよ。' },
  { id: 'sakura', label: '🌸 さくらゆ', water: '#f9c6d8', bits: '🌸', fact: 'ゆげの 正体は 小さな 水の つぶ。水じょう気が 空気で ひやされて、目に みえるように なったんだ。' },
  { id: 'nigori', label: '🥛 にごりゆ', water: '#eef2f0', bits: '', fact: '火山の ちかくの おんせんは、地下の マグマの ねつで あたためられた 地下水だよ。' },
  { id: 'momiji', label: '🍁 もみじゆ', water: '#f6c9a0', bits: '🍁', fact: 'あたたかい おゆは かるくて 上に、つめたい 水は おもくて 下に いくよ。だから はいる まえに かきまぜるんだ。' },
];
const LINES = ['ふぅ〜、ごくらく ごくらく', 'ゆきを みながら おふろ、さいこう！', 'ほっぺが まっかに なってきた', 'べんきょうの つかれが とけていく〜'];

export function OnsenModal({ who, friends, onClose }: { who: PlayerKey; friends: Friend[]; onClose(): void }) {
  const [bath, setBath] = useState(BATHS[0]);
  const [n, setN] = useState(0);            // 0＝まだ・1〜10＝かぞえている・11＝おわり
  const guests = useMemo(() => [...friends].sort(() => Math.random() - 0.5).slice(0, 3), []);   // ひらいた ときの 3にん
  const line = useMemo(() => LINES[Math.floor(Math.random() * LINES.length)], [bath]);
  useEffect(() => {
    if (n < 1 || n > 10) return;
    sfx(n === 10 ? 'star' : 'water');
    const t = window.setTimeout(() => setN(n + 1), 1000);
    return () => window.clearTimeout(t);
  }, [n]);
  const soak = n >= 1;
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-3" onClick={onClose}>
      <div className="panel max-h-[88vh] w-full max-w-[440px] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 text-[14px] font-black text-ink">♨️ ゆきみ おんせん</div>
        <div className="relative h-56 overflow-hidden rounded-2xl bg-gradient-to-b from-indigo-300 via-sky-100 to-white">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} className="onsen-snow absolute text-white" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i * 0.7)}s`, fontSize: 9 + (i % 3) * 4 }}>●</span>
          ))}
          <svg viewBox="0 0 400 224" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
            <path d="M0 120 L70 50 L130 105 L210 30 L300 110 L350 70 L400 115 V224 H0Z" fill="#94a9d6" />
            <path d="M210 30 L180 60 L197 56 L210 68 L225 55 L245 62Z M70 50 L50 70 L66 67 L78 75 L92 70Z M350 70 L334 83 L350 80 L366 84Z" fill="#fff" />
            {Array.from({ length: 27 }, (_, i) => <rect key={i} x={i * 15} y={92 + (i % 2) * 3} width="13" height="60" rx="5" fill={i % 3 ? '#a9b657' : '#8d9c3f'} stroke="#55601f" strokeWidth="1.4" />)}
            <rect x="0" y="106" width="400" height="5" fill="#7c4a22" /><rect x="0" y="134" width="400" height="5" fill="#7c4a22" />
          </svg>
          <div className="absolute inset-x-0 bottom-[46px] flex justify-around px-6">
            <div className="transition-transform duration-1000" style={{ transform: `translateY(${soak ? 40 : -2}px)` }}><KidSVG who={who} size={84} /></div>
            {guests.map((f, i) => (
              <div key={f.id} className="transition-transform duration-1000" style={{ transform: `translateY(${soak ? 26 + (i % 2) * 4 : -4}px)` }}>
                <CharSVG charKey={f.char} level={f.level} fillPct={f.fill} size={92} stars={f.stars} label={f.name} />
              </div>
            ))}
          </div>
          {/* 手前の おゆが からだを かくす */}
          <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[84px] w-full">
            <path d="M0 24 q25 -9 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V90 H0Z" fill={bath.water} opacity="0.93" />
            <path d="M20 42 q20 -6 40 0 M150 50 q24 -7 48 0 M290 40 q22 -6 44 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
            {Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={i * 40} cy={86 - (i % 2) * 4} rx="27" ry="15" fill={['#a8a29e', '#8d8782', '#bdb7b1'][i % 3]} stroke="#57534e" strokeWidth="2" />)}
          </svg>
          {bath.bits && [12, 34, 58, 82].map((x, i) => <span key={x} className="onsen-bob absolute bottom-[38px] text-[17px]" style={{ left: `${x}%`, animationDelay: `${-i * 0.6}s` }}>{bath.bits}</span>)}
          {[18, 42, 66, 86].map((x, i) => <span key={'s' + x} className="onsen-steam absolute bottom-[70px] h-9 w-9 rounded-full bg-white" style={{ left: `${x}%`, animationDelay: `${-i * 0.9}s` }} />)}
          {n >= 1 && n <= 10 && <div className="absolute inset-x-0 top-3 text-center text-[44px] font-black text-white" style={{ textShadow: '0 2px 8px #1e3a8a, 0 0 2px #1e3a8a' }}>{n}</div>}
        </div>
        {n === 0 && (
          <>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {BATHS.map((b) => (
                <button key={b.id} className={`rounded-xl px-0.5 py-2 text-[11px] font-black ${bath.id === b.id ? 'bg-rose-600 text-white shadow' : 'bg-rose-50 text-rose-900'}`} onClick={() => { sfx('splash'); setBath(b); }}>{b.label}</button>
              ))}
            </div>
            <button className="btn-main mt-2" onClick={() => { sfx('splash'); setN(1); }}>♨️ はいって 10まで かぞえる</button>
          </>
        )}
        {n >= 1 && n <= 10 && <div className="mt-2 rounded-2xl bg-rose-50 px-3 py-3 text-center text-[13px] font-black text-ink">{guests[0] ? `${guests[0].name}「${line}」` : 'ふぅ〜、ごくらく ごくらく'}</div>}
        {n > 10 && (
          <>
            <div className="mt-2 rounded-2xl bg-amber-50 px-3 py-3 text-[13px] font-bold leading-relaxed text-ink"><b>ぽかぽかに なったよ！</b><br />💡 {bath.fact}</div>
            <button className="btn-main mt-2" onClick={() => setN(0)}>べつの おゆにも はいる</button>
          </>
        )}
        <button className="mt-2 w-full rounded-2xl bg-slate-100 py-2.5 text-[13px] font-black text-ink" onClick={onClose}>しまに もどる</button>
      </div>
    </div>
  );
}
