import { useState } from 'react';
import { useGame } from '../state/useGame';
import type { NengaGot } from '../state/GameProvider';
import { ITEM_BY_ID } from '../lib/items';
import { CAT_LABEL, dateKey, STAMP_MIN } from '../lib/study';
import { eventToday } from '../lib/detective';
import type { Friend } from '../lib/friends';
import {
  clearedCats, dailyQuestions, EXPRESS_PER_DAY, expressToday, inHand, KUJI, KUJI_BONUS, kujiActive, NENGA_REWARDS, NENGA_TITLE,
  nengaDaysLeft, nengaDouble, nengaOn, QUIZ_PER_DAY, recipients, replyOf, shuffledChoices, studiedOnDay,
} from '../lib/nenga';
import { CharSVG } from './CharSVG';
import { FurnitureSVG } from './FurnitureSVG';

// イベント「でんしょばとの ねんがじょう だいさくせん」の 全画面：あつめる（まめクイズ・そくたつ・おみくじ）／とどける／アルバム

type Tab = 'get' | 'send' | 'album';

const card = 'mt-3 rounded-2xl bg-white/95 p-3 shadow';
const quizLink = <a href="/" className="mt-1.5 inline-block rounded-full bg-rose-500 px-4 py-1.5 text-[13px] font-black text-white shadow">✏️ クイズへ</a>;

function RewardRow({ pts, done, total }: { pts: number; done: number; total: number }) {
  return (
    <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[10.5px] font-black leading-tight">
      {NENGA_REWARDS.map((r) => {
        const it = ITEM_BY_ID[r.item];
        const got = pts >= r.at;
        return (
          <div key={r.at} className={`flex flex-col items-center rounded-xl px-1 py-1.5 ${got ? 'bg-amber-200 text-amber-900' : 'bg-rose-50 text-rose-900/70'}`}>
            <div className={`flex h-[46px] items-center ${got ? '' : 'opacity-40 grayscale'}`}>
              {it.kind === 'furniture'
                ? <svg viewBox="-36 -70 72 78" width="42" height="46"><FurnitureSVG id={r.item} /></svg>
                : <span className="text-[32px] leading-none">{it.emoji}</span>}
            </div>
            {it.name}<span className="text-[10px] opacity-70">{got ? 'ゲット！' : `✉️ ${r.at}つう`}</span>
          </div>
        );
      })}
      <div className={`flex flex-col items-center rounded-xl px-1 py-1.5 ${total > 0 && done >= total ? 'bg-amber-200 text-amber-900' : 'bg-rose-50 text-rose-900/70'}`}>
        <div className={`flex h-[46px] items-center text-[32px] leading-none ${total > 0 && done >= total ? '' : 'opacity-40 grayscale'}`}>🏅</div>
        {NENGA_TITLE}<span className="text-[10px] opacity-70">ぜんいんに とどける</span>
      </div>
    </div>
  );
}

export function NengaModal({ friends, onClose }: { friends: Friend[]; onClose(): void }) {
  const g = useGame();
  const now = eventToday();
  const day = dateKey(now);
  const n = nengaOn(g.save.nenga, day);
  const studied = studiedOnDay(now);
  const gain = nengaDouble(now) ? 2 : 1;
  const left = nengaDaysLeft(now);
  const qs = dailyQuestions(day);
  const all = recipients(friends);
  const done = all.filter((f) => n.sent.includes(f.char));
  const hand = inHand(n);
  const express = expressToday(now);

  const [tab, setTab] = useState<Tab>('get');
  const [qi, setQi] = useState(() => qs.findIndex((q) => !(q.id in n.quiz)));
  const [picked, setPicked] = useState<string | null>(null);
  const [msg, setMsg] = useState<NengaGot | null>(null);
  const [reply, setReply] = useState<Friend | null>(null);

  const answer = (choice: string) => {
    if (picked || qi < 0) return;
    setPicked(choice);
    const r = g.nengaAnswer(day, qs[qi].id, choice === qs[qi].choices[0], gain);
    if (r) setMsg(r);
  };
  const next = () => {
    setPicked(null);
    setQi(qs.findIndex((q, i) => i > qi && !(q.id in n.quiz)));
  };
  const send = (f: Friend) => {
    const r = g.nengaSend(f.char, all.map((x) => x.char));
    if (!r) return;
    setMsg(r);
    setReply(f);
  };

  const q = qi >= 0 ? qs[qi] : null;
  const right = qs.filter((x) => n.quiz[x.id]).length;
  const kujiOpen = kujiActive(now);
  const drawn = n.kuji.day === day ? n.kuji : null;
  const kuji = drawn && KUJI.find((k) => k.id === drawn.id);
  const luckyDone = !!drawn && clearedCats(now).includes(drawn.cat);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#b91c1c] via-[#e11d48] to-[#fb923c]">
      <div className="mx-auto max-w-[560px] px-3 pb-10 pt-3">
        <div className="mb-2 flex items-center gap-2">
          <button className="whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-black text-ink shadow active:scale-95" onClick={onClose}>◀ しまへ</button>
          <div className="flex-1 text-center text-[17px] font-black leading-tight text-white drop-shadow">🕊️ ねんがじょう だいさくせん</div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white/90 p-2.5 shadow">
          <CharSVG charKey="pigeon" level={4} fillPct={1} size={58} label="クルル" />
          <div className="min-w-0 flex-1 text-[12.5px] font-bold leading-relaxed text-ink">
            <b className="text-rose-700">クルル</b>「ねんがじょうが いっぱい！ なかまに とどけるの、てつだって！」
            <div className="text-[11px] text-rose-900/60">1がつ31にちまで（{left > 0 ? `あと ${left}にち` : 'きょうが さいごの ひ！'}）</div>
          </div>
        </div>
        {gain === 2 && (
          <div className="mt-2 rounded-2xl bg-amber-300 px-3 py-2 text-[12.5px] font-black text-amber-950 shadow">🎍 おしょうがつ！ 1がつ3にちまで まめクイズの ✉️が 2ばい！</div>
        )}

        <div className="mt-2 rounded-2xl bg-white/90 p-3 shadow">
          <div className="flex items-end justify-between text-[12.5px] font-black text-rose-900">
            <span>てもとの ねんがじょう <b className="text-[20px] text-rose-600">✉️ {hand}</b></span>
            <span>とどけた {done.length} / {all.length}</span>
          </div>
          <div className="mt-0.5 text-right text-[11px] font-bold text-rose-900/60">これまでに あつめた ✉️ {n.pts}つう</div>
          <RewardRow pts={n.pts} done={done.length} total={all.length} />
        </div>

        {msg && (msg.rewards.length > 0 || msg.title) && (
          <div className="mt-2 rounded-2xl border-2 border-amber-400 bg-white px-3 py-2.5 text-center shadow-lg">
            {msg.rewards.map((id) => (
              <div key={id} className="text-[14px] font-black text-amber-700">
                🎁「{ITEM_BY_ID[id].name}」を もらった！ {ITEM_BY_ID[id].kind === 'furniture' ? 'しまの「かぐ」から おいてね' : '「きせかえ」で つけてね'}
              </div>
            ))}
            {msg.title && <div className="text-[14px] font-black text-rose-600">🏅 しょうごう「{msg.title}」！</div>}
          </div>
        )}

        <div className="mt-3 flex gap-1.5">
          {([['get', '✉️ あつめる'], ['send', `🕊️ とどける${hand > 0 && done.length < all.length ? ` ●${hand}` : ''}`], ['album', `📖 アルバム ${done.length}`]] as [Tab, string][]).map(([id, label]) => (
            <button key={id} className={`flex-1 rounded-xl px-1 py-2.5 text-[12.5px] font-black shadow ${tab === id ? 'bg-white text-rose-700' : 'bg-rose-900/40 text-white'}`} onClick={() => { setTab(id); setReply(null); }}>{label}</button>
          ))}
        </div>

        {tab === 'get' && (
          <>
            {kujiOpen && (
              <div className={card}>
                <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2">
                  <div className="text-[14px] font-black text-rose-900">🎍 おみくじ</div>
                  <div className="text-[11.5px] font-extrabold text-rose-600">1日 1かい・1がつ7にちまで</div>
                </div>
                {drawn && kuji ? (
                  <div className="rounded-xl bg-amber-50 px-3 py-2.5 text-center">
                    <div className="text-[30px] font-black leading-tight text-rose-600">{kuji.name}</div>
                    <div className="text-[13px] font-bold leading-relaxed text-ink">{kuji.text}</div>
                    <div className="mt-1.5 text-[13px] font-black text-rose-800">きょうの ラッキー教科：{CAT_LABEL[drawn.cat] ?? drawn.cat}</div>
                    {drawn.bonus ? (
                      <div className="mt-1 text-[12.5px] font-black text-emerald-700">🎉 ラッキーボーナス ✉️+{KUJI_BONUS} ゲットずみ！</div>
                    ) : luckyDone ? (
                      <button className="mt-1.5 w-full rounded-xl bg-rose-500 py-2.5 text-[14px] font-black text-white shadow active:scale-95" onClick={() => { const r = g.nengaKujiBonus(day); if (r) setMsg(r); }}>🎉 ラッキーボーナスを もらう（✉️+{KUJI_BONUS}）</button>
                    ) : (
                      <div className="mt-1 text-[12px] font-bold leading-relaxed text-rose-900/70">きょう この教科の 単元を 80てん いじょうで さいごまで とくと ✉️+{KUJI_BONUS}！<br />{quizLink}</div>
                    )}
                  </div>
                ) : studied ? (
                  <button className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 py-3 text-[15px] font-black text-white shadow active:scale-95" onClick={() => g.nengaKuji(day)}>🎍 おみくじを ひく</button>
                ) : (
                  <div className="rounded-xl bg-rose-50 px-3 py-3 text-center text-[13px] font-bold leading-relaxed text-rose-900">🔒 きょう クイズを {STAMP_MIN}もん やると ひけるよ<br />{quizLink}</div>
                )}
              </div>
            )}

            <div className={card}>
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2">
                <div className="text-[14px] font-black text-rose-900">📝 きょうの まめクイズ</div>
                <div className="text-[11.5px] font-extrabold text-rose-600">せいかい 1もん ＝ ✉️+{gain}・1日 {QUIZ_PER_DAY}もん</div>
              </div>
              {!studied ? (
                <div className="rounded-xl bg-rose-50 px-3 py-3 text-center text-[13px] font-bold leading-relaxed text-rose-900">🔒 きょう クイズを {STAMP_MIN}もん やると ちょうせん できるよ<br />{quizLink}</div>
              ) : q ? (
                <div>
                  <div className="mb-1 text-[11px] font-extrabold text-slate-500">しゃかい「{q.unit}」・{qi + 1} / {QUIZ_PER_DAY}</div>
                  <div className="mb-2 text-[15px] font-black leading-relaxed text-ink">{q.q}</div>
                  <div className="grid gap-1.5">
                    {shuffledChoices(q, day).map((c) => {
                      const isAns = c === q.choices[0];
                      const tone = !picked ? 'bg-rose-100 text-rose-950' : isAns ? 'bg-emerald-500 text-white' : c === picked ? 'bg-rose-400 text-white' : 'bg-slate-100 text-slate-400';
                      return (
                        <button key={c} disabled={!!picked} className={`rounded-xl px-3 py-2.5 text-left text-[14.5px] font-black shadow-sm active:scale-[0.98] ${tone}`} onClick={() => answer(c)}>
                          {picked && isAns ? '⭕ ' : picked && c === picked ? '❌ ' : ''}{c}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <div className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-[13px] font-bold leading-relaxed text-amber-900">
                      {picked === q.choices[0] ? `せいかい！ ✉️+${gain}` : `こたえは「${q.choices[0]}」`}　{q.note}
                      <button className="mt-1.5 block w-full rounded-xl bg-rose-500 py-2 text-[14px] font-black text-white shadow active:scale-95" onClick={next}>
                        {qs.some((x, i) => i > qi && !(x.id in n.quiz)) ? 'つぎの もんだい ▶' : 'おしまい'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-emerald-50 px-3 py-3 text-center text-[13px] font-bold text-emerald-800">きょうは {right} / {QUIZ_PER_DAY}もん せいかい！ また あした ちょうせんしてね</div>
              )}
            </div>

            <div className={card}>
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2">
                <div className="text-[14px] font-black text-rose-900">💨 そくたつ</div>
                <div className="text-[11.5px] font-extrabold text-rose-600">クリアした きょうか 1つ ＝ ✉️+1・1日 {EXPRESS_PER_DAY}つうまで</div>
              </div>
              {express > n.express ? (
                <button className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-rose-500 px-3 py-3 text-[15px] font-black text-white shadow active:scale-95" onClick={() => { const r = g.nengaExpress(day, express); if (r) setMsg(r); }}>💨 そくたつを うけとる（✉️+{express - n.express}）</button>
              ) : n.express >= EXPRESS_PER_DAY ? (
                <div className="rounded-xl bg-emerald-50 px-3 py-3 text-center text-[13px] font-bold text-emerald-800">きょうの そくたつは おしまい（✉️+{n.express}）。ありがとう！</div>
              ) : (
                <div className="rounded-xl bg-rose-50 px-3 py-3 text-center text-[12.5px] font-bold leading-relaxed text-rose-900">
                  {n.express > 0 ? 'あと 1きょうか クリアすると もう 1つう もらえるよ。' : 'きょう クイズで 単元を さいごまで といて 80てん いじょう とると、もらえるよ。'}<br />{quizLink}
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'send' && (
          <div className={card}>
            {reply ? (
              <div className="text-center">
                <div className="mx-auto max-w-[300px] rounded-xl border-4 border-double border-rose-400 bg-[#fffdf5] px-3 py-3">
                  <div className="text-[13px] font-black tracking-widest text-rose-600">🎍 謹賀新年 🎍</div>
                  <div className="flex justify-center"><CharSVG charKey={reply.char} level={reply.level} fillPct={reply.fill} size={92} stars={reply.stars} label={reply.name} /></div>
                  <div className="text-[14px] font-bold leading-relaxed text-ink">{replyOf(reply)}</div>
                  <div className="mt-1 text-right text-[12px] font-black text-rose-800">{reply.name}より</div>
                </div>
                <div className="mt-2 text-[12.5px] font-black text-emerald-700">📖 アルバムに はいったよ！</div>
                <button className="mt-2 w-full rounded-xl bg-rose-500 py-2.5 text-[14px] font-black text-white shadow active:scale-95" onClick={() => { setReply(null); setMsg(null); }}>つぎの なかまへ ▶</button>
              </div>
            ) : all.length === 0 ? (
              <div className="py-4 text-center text-[13px] font-bold leading-relaxed text-ink">なかまが まだ いないみたい。クイズの がめんを ひらいてから もどってきてね。<br />{quizLink}</div>
            ) : done.length >= all.length ? (
              <div className="py-4 text-center text-[14px] font-black text-emerald-700">🎉 ぜんいんに とどけたよ！ ありがとう！</div>
            ) : (
              <>
                <div className="mb-2 text-center text-[12.5px] font-bold text-rose-900">{hand > 0 ? 'だれに とどける？ タップしてね' : '✉️が ないよ。「あつめる」で ふやそう！'}</div>
                <div className="grid grid-cols-3 gap-2">
                  {all.filter((f) => !n.sent.includes(f.char)).map((f) => (
                    <button key={f.char} disabled={hand < 1} className={`flex flex-col items-center rounded-2xl bg-rose-50 px-1 py-2 active:scale-95 ${hand < 1 ? 'opacity-50' : ''}`} onClick={() => send(f)}>
                      <CharSVG charKey={f.char} level={f.level} fillPct={f.fill} size={62} stars={f.stars} label={f.name} />
                      <span className="text-[12px] font-black text-ink">{f.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'album' && (
          <div className={card}>
            {done.length === 0 && <div className="py-4 text-center text-[13px] font-bold text-ink">とどけると、なかまから おへんじが くるよ</div>}
            <div className="grid gap-2">
              {done.map((f) => (
                <div key={f.char} className="flex items-center gap-2 rounded-xl border-2 border-rose-200 bg-[#fffdf5] px-2 py-2">
                  <CharSVG charKey={f.char} level={f.level} fillPct={f.fill} size={56} stars={f.stars} label={f.name} />
                  <div className="min-w-0 flex-1 text-[13px] font-bold leading-relaxed text-ink">{replyOf(f)}<div className="text-right text-[11.5px] font-black text-rose-800">{f.name}より</div></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
