import { useState } from 'react';
import { useGame } from '../../state/useGame';
import { ITEM_BY_ID } from '../../lib/items';
import { sfx } from '../../lib/sound';
import { CharSVG } from '../CharSVG';
import { JAN_BUILDING_BY_ID, JAN_HEARTS, JAN_STAGES, JAN_STAGE_BY_ID, makeTask, stagesOf, taskCount, type JanBd, type JanStageId, type Task } from '../../lib/jan';
import { PlayArea } from './plays';

// 1月の島の たてもの：1単元＝1ステージ。手を うごかして たしかめて、「きめる」で こたえる。
// メダルは つかわない・ふやさない。

interface Play { stage: JanStageId; qi: number; task: Task; key: number; hearts: number; miss: number; phase: 'ask' | 'right' | 'wrong' | 'over' | 'clear'; hint: boolean }
const BTN2 = 'w-full rounded-2xl bg-gray-100 py-2 text-[12px] font-black text-ink';

export function JanModal({ bd, onClose }: { bd: JanBd; onClose: () => void }) {
  const g = useGame();
  const b = JAN_BUILDING_BY_ID[bd];
  const stages = stagesOf(bd);
  const cleared = g.save.jan.cleared;
  const reward = ITEM_BY_ID[b.reward];
  const [p, setP] = useState<Play | null>(null);
  const [res, setRes] = useState<{ isNew: boolean; rewards: string[]; title: string | null } | null>(null);

  const start = (stage: JanStageId) => {
    g.janPlay();
    setRes(null);
    setP((o) => ({ stage, qi: 0, task: makeTask(stage, 0), key: (o?.key ?? 0) + 1, hearts: JAN_HEARTS, miss: 0, phase: 'ask', hint: false }));
  };
  const judge = (ok: boolean) => setP((o) => {
    if (!o || o.phase !== 'ask') return o;
    if (ok) return { ...o, phase: 'right' };
    const hearts = o.hearts - 1;
    return { ...o, hearts, miss: o.miss + 1, phase: hearts <= 0 ? 'over' : 'wrong' };
  });
  const answer = (ok: boolean) => { sfx(ok ? 'star' : 'ng'); judge(ok); };
  const go = (qi: number) => p && setP({ ...p, qi, task: makeTask(p.stage, qi), key: p.key + 1, phase: 'ask', hint: false });
  const next = () => {
    if (!p) return;
    if (p.qi + 1 < taskCount(p.stage)) { go(p.qi + 1); return; }
    setRes(g.janClear(p.stage));
    setP({ ...p, phase: 'clear' });
  };
  const back = () => { setP(null); setRes(null); };
  const face = (size: number) => <CharSVG charKey={b.char} level={6} fillPct={100} size={size} label={b.charName} />;

  if (!p) {
    const left = stages.filter((s) => !cleared.includes(s.id)).length;
    return (
      <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-3" onClick={onClose}>
        <div className="panel max-h-[90vh] w-full max-w-[460px] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="mb-1 flex items-center justify-between">
            <div className="text-[15px] font-black text-ink">{b.emoji} {b.name}</div>
            <button className="rounded-full bg-gray-100 px-3 py-1 text-[12px] font-black text-ink" onClick={onClose}>とじる</button>
          </div>
          <div className="mb-2 flex items-center gap-2 rounded-2xl bg-sky-50 px-3 py-2">
            {face(52)}
            <div className="text-[12px] font-bold leading-relaxed text-ink">{b.hello}</div>
          </div>
          {stages.map((s) => (
            <button key={s.id} className="mb-2 flex w-full items-center gap-3 rounded-2xl bg-white px-3 py-3 text-left shadow ring-1 ring-black/5 active:scale-[0.99]" onClick={() => start(s.id)}>
              <div className="text-[34px]">{s.emoji}</div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-black text-indigo-900/60">1月の {s.cat}「{s.unit}」</div>
                <div className="text-[15px] font-black text-ink">{s.game}</div>
                <div className="text-[11px] font-black text-violet-700">ぜんぶで {taskCount(s.id)}もん</div>
              </div>
              <div className="text-[20px]">{cleared.includes(s.id) ? '✅' : '▶'}</div>
            </button>
          ))}
          <div className="mb-2 rounded-2xl bg-violet-50 px-3 py-2 text-center text-[12px] font-black text-violet-800">
            🎁 ごほうび：{reward.emoji} {reward.name}{g.save.owned.includes(b.reward) ? '（もらったよ）' : `（あと ${left}ステージ）`}
          </div>
          <div className="rounded-2xl bg-amber-50 px-3 py-2 text-center text-[11px] font-bold text-ink">
            1月の しま ぜんたい：{cleared.length} / {JAN_STAGES.length} クリア　すうじは まいかい かわるよ
          </div>
        </div>
      </div>
    );
  }

  const st = JAN_STAGE_BY_ID[p.stage];
  const n = taskCount(p.stage);
  const multi = p.task.answer.includes('\n');
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-3">
      <div className="panel max-h-[94vh] w-full max-w-[460px] overflow-y-auto">
        <div className="mb-1 flex items-center justify-between">
          <div className="text-[14px] font-black text-ink">{st.emoji} {st.game}　<span className="text-[12px] text-indigo-900/60">{p.phase === 'clear' ? 'クリア！' : `${p.qi + 1} / ${n}`}</span></div>
          <div className="flex items-center gap-1.5">
            <span className="whitespace-nowrap text-[13px]">{'❤️'.repeat(p.hearts)}{'🤍'.repeat(JAN_HEARTS - p.hearts)}</span>
            <button className="whitespace-nowrap rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-black text-ink" onClick={back}>やめる</button>
          </div>
        </div>
        <div className="mb-2 flex gap-1">
          {Array.from({ length: n }, (_, i) => <div key={i} className={`h-2 flex-1 rounded-full ${i < p.qi || p.phase === 'clear' || (i === p.qi && p.phase === 'right') ? 'bg-emerald-500' : i === p.qi ? 'bg-amber-400' : 'bg-gray-200'}`} />)}
        </div>

        {p.phase !== 'clear' && (
          <>
            <div className="mb-2 flex items-start gap-2 rounded-2xl bg-sky-50 px-2 py-2">
              <div className="shrink-0">{face(44)}</div>
              <div className="text-[12.5px] font-bold leading-relaxed text-ink">
                {p.qi === 0 && p.phase === 'ask' && <div className="mb-1 text-[11.5px] text-indigo-900/70">{st.intro}</div>}
                {p.task.text}
              </div>
            </div>
            <PlayArea key={p.key} task={p.task} done={p.phase !== 'ask'} judge={answer} />
          </>
        )}

        {p.phase === 'ask' && (
          <div className="mt-2">
            {p.hint ? <div className="rounded-2xl bg-sky-50 px-3 py-2 text-[12px] font-bold leading-relaxed text-sky-900">💡 {p.task.hint}</div> : <button className={BTN2} onClick={() => setP({ ...p, hint: true })}>💡 ヒント</button>}
          </div>
        )}

        {p.phase === 'right' && (
          <div className="rounded-2xl bg-emerald-50 px-3 py-3 text-center">
            <div className="mb-1 text-[15px] font-black text-emerald-800">⭕ せいかい！{!multi && `　${p.task.answer}`}</div>
            <div className="mb-2 whitespace-pre-line text-left text-[12px] font-bold leading-relaxed text-ink">{p.task.explain}</div>
            <button className="btn-main" onClick={next}>{p.qi + 1 < n ? 'つぎの もんだいへ ▶' : 'クリア！ 🎉'}</button>
          </div>
        )}

        {(p.phase === 'wrong' || p.phase === 'over') && (
          <div className="rounded-2xl bg-rose-50 px-3 py-3">
            <div className="mb-1 whitespace-pre-line text-center text-[13.5px] font-black text-rose-700">ざんねん！ こたえは{multi ? '\n' : ' '}{p.task.answer}</div>
            <div className="mb-2 whitespace-pre-line rounded-xl bg-white px-2 py-2 text-[12px] font-bold leading-relaxed text-ink">{p.task.explain}</div>
            {p.phase === 'wrong' ? <button className="btn-main" onClick={() => go(p.qi)}>もういちど</button> : (
              <>
                <div className="mb-2 text-center text-[12px] font-black text-rose-700">❤️が なくなっちゃった…。さいしょから やりなおそう</div>
                <button className="btn-main" onClick={() => start(p.stage)}>さいしょから ちょうせん</button>
              </>
            )}
          </div>
        )}

        {p.phase === 'clear' && (
          <div className="rounded-2xl bg-emerald-50 px-3 py-3 text-center">
            <div className="bubble-pop mb-1 text-4xl">🎉</div>
            <div className="mb-1 text-[14px] font-black text-emerald-800">{st.game}　クリア！</div>
            <div className="mb-2 text-[11.5px] font-bold text-ink">まちがえた かいすう：{p.miss}かい</div>
            {res?.rewards.map((r) => <div key={r} className="mb-2 text-[12px] font-black text-violet-700">🎁 ごほうび：{ITEM_BY_ID[r].emoji} {ITEM_BY_ID[r].name}（「かぐ」から おけるよ）</div>)}
            {res?.title && <div className="mb-2 text-[13px] font-black text-amber-700">👑 しょうごう「{res.title}」を もらったよ！</div>}
            <div className="mb-2 text-[11px] font-bold text-indigo-900/60">1月の しま：{cleared.length} / {JAN_STAGES.length} クリア</div>
            <button className="btn-main mb-1.5" onClick={back}>{b.name}に もどる</button>
            <button className={BTN2} onClick={onClose}>とじる</button>
          </div>
        )}
      </div>
    </div>
  );
}
