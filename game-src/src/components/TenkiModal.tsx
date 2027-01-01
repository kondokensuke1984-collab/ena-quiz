import { useState } from 'react';
import { dateKey } from '../lib/study';
import { weatherFor, type Weather } from '../lib/sky';
import { sfx } from '../lib/sound';

// おてんき タワー（bd_tenki）：きょう・あした・あさっての しまの 天気（lib/sky の weatherFor＝ほんとうに その日 そうなる）と、天気の まめちしき。

const W: Record<Weather, { emoji: string; name: string; tip: string; bg: string }> = {
  sunny: { emoji: '☀️', name: 'はれ', tip: 'おさんぽ びより！', bg: 'from-sky-300 to-amber-100' },
  cloudy: { emoji: '☁️', name: 'くもり', tip: 'のんびり すごそう', bg: 'from-slate-300 to-slate-100' },
  rain: { emoji: '☔', name: 'あめ', tip: 'かさを わすれずに', bg: 'from-blue-400 to-blue-100' },
  rainbow: { emoji: '🌈', name: 'にじ', tip: 'にじが みえるよ！', bg: 'from-sky-300 to-pink-100' },
};
const TIPS = [
  '日本の 天気は、西から 東へ かわる ことが 多いよ。上空に 西からの つよい 風（へんせい風）が ふいているからなんだ。',
  '夕やけが みえたら、つぎの日は 晴れる ことが 多い。太陽の しずむ 西の 空が 晴れている しょうこだよ。',
  '雲の りょうで 天気が きまるよ。空ぜんたいを 10として、雲が 0〜8なら 晴れ、9〜10なら くもり。',
  '晴れた日の 気温は、午後2時ごろに いちばん 高くなるよ。まず 地面が あたたまって、それから 空気が あたたまるからだよ。',
  'ひゃくようばこは 白くて、とびらは 北むき。日光が 直せつ はいらないように なっているんだ。',
];

export function TenkiModal({ onClose }: { onClose(): void }) {
  const [tip, setTip] = useState(() => new Date().getDate() % TIPS.length);
  const now = new Date();
  const days = ['きょう', 'あした', 'あさって'].map((label, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    return { label, date: `${d.getMonth() + 1}/${d.getDate()}（${'日月火水木金土'[d.getDay()]}）`, w: W[weatherFor(dateKey(d))] };
  });
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-3" onClick={onClose}>
      <div className="panel max-h-[88vh] w-full max-w-[440px] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 text-[14px] font-black text-ink">🌤️ おてんき タワー</div>
        <div className="grid grid-cols-3 gap-2">
          {days.map((d, i) => (
            <div key={d.label} className={`rounded-2xl bg-gradient-to-b ${d.w.bg} px-1 py-3 text-center ${i === 1 ? 'ring-4 ring-amber-400' : ''}`}>
              <div className="text-[13px] font-black text-ink">{d.label}</div>
              <div className="text-[10px] font-bold text-ink/70">{d.date}</div>
              <div className="my-1 text-[44px] leading-none">{d.w.emoji}</div>
              <div className="text-[14px] font-black text-ink">{d.w.name}</div>
              <div className="text-[10px] font-bold text-ink/70">{d.w.tip}</div>
            </div>
          ))}
        </div>
        <div className="mt-1 text-center text-[10px] font-bold text-indigo-900/50">アンリノ島の 天気だよ（ほんとうの 天気よほうとは ちがうよ）</div>
        <div className="mt-2 rounded-2xl bg-sky-50 px-3 py-3 text-[13px] font-bold leading-relaxed text-ink">
          <div className="text-[11px] font-black text-sky-800">💡 天気の まめちしき</div>
          {TIPS[tip]}
        </div>
        <button className="btn-main mt-2" onClick={() => { sfx('letter'); setTip((tip + 1) % TIPS.length); }}>もう1つ きく</button>
        <button className="mt-2 w-full rounded-2xl bg-slate-100 py-2.5 text-[13px] font-black text-ink" onClick={onClose}>しまに もどる</button>
      </div>
    </div>
  );
}
