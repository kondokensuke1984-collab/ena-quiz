// 1月の島（jan）の ゲーム：1月の 15単元を、手を うごかして たしかめながら れんしゅうする。
//   ・たてもの 6つ × ステージ（1単元＝1ステージ、ぜんぶで 15）。まちがえると ❤️が へる（3つ）
//   ・ステージを クリア → スタンプ。たてものの ステージを ぜんぶ クリア → 家具。15こ ぜんぶ → しょうごう
//   ・メダルは つかわない・ふやさない（11月の島と おなじ）
// 理科・社会の 中身は 1月の 問題データ（data/questions_202701.json の ot1/ot2/jkg/tnk1/tnk2/ksg/drk/bek/tsn/tki）の
// 答えと 解説に ある ことだけを 使う。ふやすときも、問題データで 確かめた ことだけに する。

import type { CharKey } from './chars';

export type JanBd = 'bd_otohall' | 'bd_jikken' | 'bd_mizu' | 'bd_kazu' | 'bd_denki' | 'bd_boueki';
export type JanStageId =
  | 'oto1' | 'oto2' | 'kigu' | 'tenki1' | 'tenki2' | 'suiryo' | 'suitai' | 'heikin' | 'kisoku' | 'hayasa'
  | 'denryoku' | 'kosan' | 'boueki' | 'tsushin' | 'toukei';

export const JAN_HEARTS = 3;
export const JAN_TITLE = '1月の しま はかせ';

export interface JanStage { id: JanStageId; bd: JanBd; cat: string; unit: string; game: string; emoji: string; intro: string }
export const JAN_STAGES: JanStage[] = [
  { id: 'oto1', bd: 'bd_otohall', cat: '理科', unit: '音１', game: 'やまびこ はかせ', emoji: '⛰️', intro: '音は 空気の 中を 1秒間に 340m すすむよ。やまびこは「いって かえる」ことに ちゅうい！' },
  { id: 'oto2', bd: 'bd_otohall', cat: '理科', unit: '音２', game: 'モノコード こうぼう', emoji: '🎸', intro: 'げんの 長さ・太さ・はりの 強さを かえて、ねらった 音を つくろう。ほんとうに 音が なるよ！' },
  { id: 'kigu', bd: 'bd_jikken', cat: '理科', unit: '実験器具', game: 'てじゅん マスター', emoji: '⚗️', intro: 'ガスバーナーや けんび鏡を、正しい じゅんばんで つかえるかな？ ただしい じゅんに タップしよう！' },
  { id: 'tenki1', bd: 'bd_jikken', cat: '理科', unit: '天気の変化１', game: 'おてんき けんきゅうじょ', emoji: '🌦️', intro: '雲や 空気の かたまりを うごかして、日本の 天気の ひみつを しらべよう！' },
  { id: 'tenki2', bd: 'bd_jikken', cat: '理科', unit: '天気の変化２', game: '台風 ついせきたい', emoji: '🌀', intro: '前線や 台風を じぶんで うごかして、雨や 風の ふきかたを たしかめよう！' },
  { id: 'suiryo', bd: 'bd_mizu', cat: '算数', unit: '水量とグラフ', game: '水そう シミュレーター', emoji: '🚰', intro: '水を いれると グラフが うごくよ。グラフが まがる ところで、水そうに なにが おきているかな？' },
  { id: 'suitai', bd: 'bd_mizu', cat: '算数', unit: '角すいと円すい', game: 'すいの こうぼう', emoji: '🍦', intro: 'おうぎ形を まげて 円すいを つくったり、水を うつして 体積を たしかめたり するよ（円周率は 3.14）' },
  { id: 'heikin', bd: 'bd_kazu', cat: '算数', unit: '平均', game: 'ゆきならし', emoji: '⛄', intro: '平均は「でこぼこを たいらに ならした 高さ」。ゆきの ブロックを うごかして たいらに しよう！' },
  { id: 'kisoku', bd: 'bd_kazu', cat: '算数', unit: '規則性', game: 'きまり さがし', emoji: '🪜', intro: 'すこしずつ ふやして みて、きまりを みつけよう。みつけたら とおくの 番号も けいさんで わかる！' },
  { id: 'hayasa', bd: 'bd_kazu', cat: '算数', unit: '速さ２', game: 'ぴったり しんかんせん', emoji: '🚄', intro: '計算が あっていれば、しんかんせんが えきに ぴったり とまるよ。分と 時間の たんいに 気をつけて！' },
  { id: 'denryoku', bd: 'bd_denki', cat: '社会', unit: '電力', game: '発電所を たてよう', emoji: '💡', intro: '発電所には、それぞれ むいている 場所が あるよ。正しい 場所に たてて、まちに あかりを つけよう！' },
  { id: 'kosan', bd: 'bd_denki', cat: '社会', unit: '鉱産資源', game: 'しげん たんけん', emoji: '⛏️', intro: '石炭・原油・鉄鉱石… なにに つかう？ どこの 国から くる？ カードを つなごう！' },
  { id: 'boueki', bd: 'bd_boueki', cat: '社会', unit: '貿易', game: '円高・円安 ダイヤル', emoji: '💴', intro: 'ダイヤルを まわすと 1ドルの ねだんが かわるよ。車と 小麦の ねだんは どうなるかな？' },
  { id: 'tsushin', bd: 'bd_boueki', cat: '社会', unit: '通信', game: 'つうしん タイムトラベル', emoji: '📻', intro: 'うまの リレーから スマートフォンまで。れんらくの しかたを 古い じゅんに ならべよう！' },
  { id: 'toukei', bd: 'bd_boueki', cat: '社会', unit: '統計資料', game: 'グラフ たんてい', emoji: '📊', intro: 'しらべたい ことに よって、むいている グラフは ちがうよ。ぴったりの グラフを えらぼう！' },
];
export const JAN_STAGE_BY_ID = Object.fromEntries(JAN_STAGES.map((s) => [s.id, s])) as Record<JanStageId, JanStage>;

export interface JanBuilding { id: JanBd; name: string; emoji: string; char: CharKey; charName: string; hello: string; reward: string }
/** たてもの（しまの ならび）。char＝あんないする 1月の なかま */
export const JAN_BUILDINGS: JanBuilding[] = [
  { id: 'bd_otohall', name: 'おとの ホール', emoji: '🎸', char: 'bat', charName: 'ヒビキ', hello: 'ぼくは 音で まわりを しらべる こうもり！ 音の ふしぎを じっけんしよう。', reward: 'fn_ja_mono' },
  { id: 'bd_jikken', name: 'じっけんしつ', emoji: '⚗️', char: 'bat', charName: 'ヒビキ', hello: 'きけんな どうぐも、じゅんばんを まもれば だいじょうぶ。天気の じっけんも できるよ！', reward: 'fn_ja_burner' },
  { id: 'bd_mizu', name: 'みずの とう', emoji: '🚰', char: 'flamingo', charName: 'ミナモ', hello: '水べの ことなら まかせて！ 水そうと 円すいで じっけんだよ。', reward: 'fn_ja_tank' },
  { id: 'bd_kazu', name: 'かずの ひろば', emoji: '🧮', char: 'flamingo', charName: 'ミナモ', hello: 'ならして、ならべて、はしらせて。かずと あそぼう！', reward: 'fn_ja_train' },
  { id: 'bd_denki', name: 'でんりょく センター', emoji: '💡', char: 'pigeon', charName: 'クルル', hello: 'まちの あかりは どこから くるのかな？ そらから みると よく わかるよ！', reward: 'fn_ja_wind' },
  { id: 'bd_boueki', name: 'ぼうえき みなと', emoji: '🚢', char: 'pigeon', charName: 'クルル', hello: 'せかい中の にもつと たよりが あつまる みなとだよ。クルックー♪', reward: 'fn_ja_ship' },
];
export const JAN_BUILDING_BY_ID = Object.fromEntries(JAN_BUILDINGS.map((b) => [b.id, b])) as Record<JanBd, JanBuilding>;
export const JAN_BUILT: string[] = JAN_BUILDINGS.map((b) => b.id);
export const stagesOf = (bd: JanBd) => JAN_STAGES.filter((s) => s.bd === bd);

/** ステージを 1つ クリアした あとの ようすから、もらえる 家具（たてものの ステージが そろった）と しょうごう */
export function janGains(cleared: string[], owned: string[], titles: string[]): { rewards: string[]; title: string | null } {
  const rewards = JAN_BUILDINGS.filter((b) => stagesOf(b.id).every((s) => cleared.includes(s.id)) && !owned.includes(b.reward)).map((b) => b.reward);
  const all = JAN_STAGES.every((s) => cleared.includes(s.id));
  return { rewards, title: all && !titles.includes(JAN_TITLE) ? JAN_TITLE : null };
}

// ───────── もんだい ─────────
export type Knob = 'len' | 'thick' | 'weight' | 'force';
export type StringSet = Record<Knob, 0 | 1 | 2>;
export type GraphKind = 'line' | 'bar' | 'pie' | 'band';

export type TaskFig =
  | { t: 'match'; }                                             // マッチぼうの 正方形
  | { t: 'seq'; nums: number[] }
  | { t: 'odd'; }                                               // きすうの 和＝正方形
  | { t: 'beads'; cycle: string }
  | { t: 'pyramid'; a: number; h: number }
  | { t: 'cone'; r: number; h: number }
  | { t: 'area'; n1: number; a1: number; n2: number; a2: number }
  | { t: 'people'; names: string[]; vals: (number | null)[]; avg: number; unit: string }
  | { t: 'forestry' }
  | { t: 'dollar'; from: number; to: number };

export type PairMap = 'plant' | 'kidan';
export type OrderScene = 'burnerOn' | 'burnerOff' | 'winter' | 'taifu';
interface Base { text: string; hint: string; explain: string; answer: string }
export type Task = Base & (
  | { t: 'echo'; kind: 'mountain' | 'thunder'; sec: number; value: number }
  | { t: 'bell'; choices: string[] }
  | { t: 'race'; choices: string[] }
  | { t: 'string'; knobs: Knob[]; pitch: -1 | 0 | 1; amp: -1 | 0 | 1; best?: boolean }
  | { t: 'order'; steps: { id: string; label: string }[]; scene?: OrderScene; note?: string }
  | { t: 'tank'; tank: Tank; value: number; unit: string }
  | { t: 'net'; r: number; l: number; value: number }
  | { t: 'pour'; choices: string[] }
  | { t: 'level'; vals: number[]; unit: string }
  | { t: 'train'; value: number; unit: string; dist: string; sign: string }
  | { t: 'num'; value: number; unit: string; fig?: TaskFig }
  | { t: 'pair'; left: { id: string; label: string }[]; right: { id: string; label: string }[]; map?: PairMap }
  | { t: 'multi'; items: string[]; ok: string[]; scene?: 'night' }
  | { t: 'yen'; start: number; goal: 'up' | 'down' }           // up＝円高・down＝円安
  | { t: 'cloud'; ok: number }                                  // 雲の 量 0〜10
  | { t: 'airwall'; choices: string[] }                         // 冷たい 空気と 暖かい 空気の じっけん
  | { t: 'front'; ok: 'warm' | 'cold' }                         // warm＝温暖前線・cold＝寒冷前線
  | { t: 'spin' }                                               // 台風の 風（反時計回りに ふきこむ）
  | { t: 'side'; head: number; ok: 'right' | 'left'; flip: boolean }   // head＝すすむ むき（画面の 角度。北＝-90）
  | { t: 'graph'; ok: GraphKind }
  | { t: 'slope'; pts: number[]; ok: number }
  | { t: 'choice'; choices: string[]; fig?: TaskFig }
);

/** 水そう：左 A（はば wa）・しきり（高さ wall）・右 B（はば wb）。step＝下が せまい 2だんの 水そう */
export interface Tank {
  kind: 'plain' | 'step' | 'wall';
  wa: number; wb: number; depth: number; wall: number; h: number;
  rate: number;            // cm³/分
  marks: { t: number; d: number }[];   // グラフに かく 目もり
}
/** t分後の A の 深さ と B の 深さ（cm） */
export function tankAt(k: Tank, t: number): { a: number; b: number } {
  const v = k.rate * t;
  const sa = k.wa * k.depth, sb = k.wb * k.depth;
  if (k.kind === 'plain') { const d = Math.min(k.h, v / sa); return { a: d, b: d }; }
  if (k.kind === 'step') {
    if (v <= sa * k.wall) return { a: v / sa, b: 0 };
    const d = Math.min(k.h, k.wall + (v - sa * k.wall) / (sa + sb));
    return { a: d, b: d };
  }
  if (v <= sa * k.wall) return { a: v / sa, b: 0 };
  if (v <= (sa + sb) * k.wall) return { a: k.wall, b: (v - sa * k.wall) / sb };
  const d = Math.min(k.h, v / (sa + sb));
  return { a: d, b: d };
}
export function tankFull(k: Tank): number {
  const sa = k.wa * k.depth, sb = k.wb * k.depth;
  if (k.kind === 'plain') return (sa * k.h) / k.rate;
  if (k.kind === 'step') return (sa * k.wall + (sa + sb) * (k.h - k.wall)) / k.rate;
  return ((sa + sb) * k.h) / k.rate;
}

// ── モノコード ──
export const KNOB_LABEL: Record<Knob, { name: string; opts: [string, string, string] }> = {
  len: { name: 'げんの 長さ', opts: ['短い', 'ふつう', '長い'] },
  thick: { name: 'げんの 太さ', opts: ['細い', 'ふつう', '太い'] },
  weight: { name: 'おもり（はりの 強さ）', opts: ['1こ', '2こ', '3こ'] },
  force: { name: 'はじく 強さ', opts: ['弱く', 'ふつう', '強く'] },
};
export const STRING_BASE: StringSet = { len: 1, thick: 1, weight: 1, force: 1 };
/** 弦の 振動数：長さと 太さに 反比例、はる力の 平方根に 比例 */
export function stringFreq(s: StringSet): number {
  return 330 * (40 / [30, 40, 50][s.len]) * (1 / [0.8, 1, 1.25][s.thick]) * Math.sqrt([1, 2, 3][s.weight] / 2);
}
export const stringAmp = (s: StringSet) => [0.45, 1, 1.7][s.force];
export function checkString(task: Extract<Task, { t: 'string' }>, s: StringSet): boolean {
  const r = stringFreq(s) / stringFreq(STRING_BASE), a = stringAmp(s) / stringAmp(STRING_BASE);
  const sign = (x: number) => (x > 1.005 ? 1 : x < 0.995 ? -1 : 0);
  if (task.best) return s.len === 0 && s.thick === 0 && s.weight === 2;
  return sign(r) === task.pitch && sign(a) === task.amp;
}

// ── どうぐ ──
const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
export function shuffle<T>(xs: readonly T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** 小数の ごさを けす */
export const nice = (x: number) => Number(x.toFixed(4));

type PairRow = [string, string];
function pair(text: string, hint: string, rows: readonly PairRow[], n: number, explain: string, map?: PairMap): Task {
  const use = map ? rows : shuffle(rows).slice(0, n);
  return {
    t: 'pair', text, hint, map,
    left: shuffle(use.map(([l]) => ({ id: l, label: l }))),
    right: map ? use.map(([l, r]) => ({ id: l, label: r })) : shuffle(use.map(([l, r]) => ({ id: l, label: r }))),
    answer: use.map(([l, r]) => `${l} → ${r}`).join('\n'), explain,
  };
}
function order(text: string, steps: string[], explain: string, scene?: OrderScene, hint = 'さいしょに やることは どれかな？', note?: string): Task {
  return { t: 'order', text, hint, explain, scene, note, steps: steps.map((label, i) => ({ id: String(i), label })), answer: steps.map((s, i) => `${i + 1}. ${s}`).join('\n') };
}
const choice = (text: string, answer: string, wrong: string[], hint: string, explain: string, fig?: TaskFig): Task =>
  ({ t: 'choice', text, answer, hint, explain, fig, choices: shuffle([answer, ...wrong]) });
const num = (text: string, value: number, unit: string, hint: string, explain: string, fig?: TaskFig): Task =>
  ({ t: 'num', text, value: nice(value), unit, answer: `${nice(value)}${unit}`, hint, explain, fig });

// ── 単元ごとの もんだい ──
type Maker = () => Task;

const oto1: Maker[] = [
  () => {
    const sec = pick([2, 3, 4]); const d = 170 * sec;
    return { t: 'echo', kind: 'mountain', sec, value: d, answer: `${d}m`,
      text: '「ヤッホー！」と さけんで、やまびこが かえるまでの 時間を はかろう。むこうの 山まで 何m あるかな？（音は 1秒間に 340m）',
      hint: '音は 山まで いって、かえって くる。すすんだ きょりは 山までの 2つぶん だよ。',
      explain: `音は ${sec}秒間に 340×${sec}＝${340 * sec}(m) すすむ。\nこれは「いき」と「かえり」を あわせた きょり だから、\n山までは ${340 * sec}÷2＝${d}(m)` };
  },
  () => {
    const sec = pick([2, 3, 4, 5]); const d = 340 * sec;
    return { t: 'echo', kind: 'thunder', sec, value: d, answer: `${d}m`,
      text: 'かみなりが ピカッと 光ってから「ゴロゴロ」が きこえるまでの 時間を はかろう。かみなりまで 何m あるかな？（音は 1秒間に 340m）',
      hint: '光は いっしゅんで とどく。だから はかった 時間は、音だけが かかった 時間（かたみち）だよ。',
      explain: `光は いっしゅんで とどくので、音が ${sec}秒間に すすんだ きょりを もとめる。\n340×${sec}＝${d}(m)\nやまびこと ちがって かたみち だから 2で わらないよ。` };
  },
  () => ({ t: 'bell', answer: 'だんだん 小さくなる', choices: ['だんだん 大きくなる', 'だんだん 小さくなる', 'だんだん 高くなる', 'かわらない'],
    text: 'フラスコの 中で すずを ならすよ。ポンプで 空気を ぬいていくと、すずの 音は どうなる？',
    hint: 'フラスコの 中で 音を つたえているのは 何だろう？ ポンプを おして たしかめよう。',
    explain: 'すずの 音は フラスコの 中の 空気が つたえている。空気が へると つたえる ものが すくなくなるので、音は だんだん 小さくなる。\n空気などが まったく ない ところを「真空」といい、真空では 音は つたわらない。' }),
  () => ({ t: 'race', answer: '鉄（固体）', choices: ['空気（気体）', '水（液体）', '鉄（固体）'],
    text: '音の つたわる 速さ きょうそう！ 音が いちばん 速く つたわるのは どれ？',
    hint: '鉄ぼうに 耳を つけると、とおくを たたいた 音が きこえるね。',
    explain: '音の つたわる 速さは 固体 ＞ 液体 ＞ 気体 の じゅん。\n空気＝1秒間に 約340m、水＝約1500m、鉄＝約6000m。' }),
];

const STR_ONE: { k: Knob; name: string; up: string; down: string }[] = [
  { k: 'len', name: 'げんの 長さ', up: '短く', down: '長く' },
  { k: 'thick', name: 'げんの 太さ', up: '細く', down: '太く' },
  { k: 'weight', name: 'おもりの 数', up: 'ふやして 強く はると', down: 'へらして 弱く はると' },
];
const strOne = (o: typeof STR_ONE[number], up: boolean): Task => ({
  t: 'string', knobs: [o.k], pitch: up ? 1 : -1, amp: 0, answer: `${o.name}を かえる`,
  text: `かえて いいのは「${o.name}」だけ。もとの 音より ${up ? '高い' : '低い'} 音に しよう！`,
  hint: 'はじいて 波を みよう。波の 数が 多いほど 高い 音だよ。',
  explain: `${o.k === 'weight' ? `おもりを ${up ? o.up : o.down}` : `げんを ${up ? o.up : o.down} すると`}、1秒間に ふるえる 回数（振動数）が ${up ? '多く なって 高い' : '少なく なって 低い'} 音に なる。\n高い 音＝短い・細い・強く はる` });
const oto2: Maker[] = [
  () => strOne(STR_ONE[0], pick([true, false])),
  () => strOne(pick(STR_ONE.slice(1)), pick([true, false])),
  () => ({ t: 'string', knobs: ['len', 'force'], pitch: -1, amp: 1, answer: 'げんを 長くして、強く はじく',
    text: 'もとの 音より「低くて 大きい」音に しよう！',
    hint: '「高い・低い」と「大きい・小さい」は べつべつに 考えよう。',
    explain: '低くする → げんを 長くする（振動数が へる）\n大きくする → 強く はじく（ふれる はば＝振幅が 大きくなる）\n強く はじいても 音の 高さは かわらないよ。' }),
  () => ({ t: 'string', knobs: ['len', 'thick', 'weight'], pitch: 1, amp: 0, best: true, answer: '短い・細い・おもり3こ',
    text: 'さいごは ボス！ この モノコードで だせる「いちばん 高い 音」を つくろう。',
    hint: '高い 音の じょうけんは 3つ。長さ・太さ・はりの 強さ。',
    explain: 'いちばん 高い 音＝げんが 短い・細い・強く はる（おもりが 多い）。\n3つとも そろえると、振動数が いちばん 多くなる。' }),
];

const kigu: Maker[] = [
  () => order('ガスバーナーに 火を つけて、青い ほのおに しよう。正しい じゅんに タップ！', [
    '2つの 調節ねじが しまっているか たしかめる', '元せん → コックの じゅんに あける', 'ガス調節ねじを あけて 火を つける', 'ガス調節ねじで ほのおの 大きさを きめる', '空気調節ねじを あけて 青い ほのおに する',
  ], '「ガスが 先、空気が あと」と おぼえよう。\nまず ガスだけを だして 火を つけ、大きさを きめてから 空気を いれて 青い ほのおに する。', 'burnerOn', 'さいしょは あんぜんの かくにん。火を つけるときは、ガスと 空気の どちらが 先かな？'),
  () => order('ガスバーナーの 火を けそう。正しい じゅんに タップ！', [
    '空気調節ねじを しめる', 'ガス調節ねじを しめる', 'コックを しめる', '元せんを しめる',
  ], 'けすときは、つけるときと ぎゃくの じゅんばん。\n空気調節ねじ → ガス調節ねじ → コック → 元せん', 'burnerOff', 'けすときは、つけるときの ぎゃくだよ。'),
  () => order('けんび鏡（反射鏡の ついた もの）を つかう じゅんに タップ！', [
    '接眼レンズを のぞきながら 反射鏡を うごかして 明るくする', 'プレパラートを ステージに のせて クリップで とめる', '横から 見ながら 対物レンズを プレパラートに 近づける', 'のぞきながら 対物レンズを はなしていき、ピントを あわせる',
  ], '明るくする → のせる → 横から 見て 近づける → のぞきながら はなして ピント。\nのぞきながら 近づけると、レンズと プレパラートが ぶつかる ことが あるよ。', undefined, 'まず 明るく 見えるように するよ。レンズは「近づけてから はなす」。'),
  () => order('電子てんびんで 水よう液の 重さを はかる じゅんに タップ！', [
    '容器を のせる', '表示を 0に する', '容器に 水よう液を いれる', '表示の 数字を よむ',
  ], '先に 容器を のせてから 0に すると、容器の 重さが ひかれて、いれた 水よう液だけの 重さが わかる。', undefined, '容器の 重さを ひくには、いつ 0に すれば いいかな？'),
];

const CLOUD_Q = [
  { ok: 1, q: '「快晴」で いられる、いちばん 雲が 多い 空' }, { ok: 2, q: '「晴れ」で いられる、いちばん 雲が 少ない 空' },
  { ok: 8, q: '「晴れ」で いられる、いちばん 雲が 多い 空' }, { ok: 9, q: '「くもり」に なる、いちばん 雲が 少ない 空' },
] as const;
const tenki1: Maker[] = [
  () => { const c = pick(CLOUD_Q); return { t: 'cloud', ok: c.ok, answer: `雲の 量 ${c.ok}`, text: `${c.q}を つくろう！（雨や 雪は ふっていないよ）`,
    hint: '「晴れ」の はんいは とても 広いよ。雲が 半分より 多くても 晴れの ことが あるんだ。', explain: '空ぜんたいを 10と した ときの 雲の 量を「雲量」という。\n快晴＝0〜1／晴れ＝2〜8／くもり＝9〜10' }; },
  () => pair('気団の カードを えらんで、地図の ○を タップ！ 4つの 気団を 正しい 場所に おこう。', '大陸で できると かわいている、海で できると しめっている。北は 冷たい、南は 暖かい。', [
    ['シベリア', '冷たい・かわいている'], ['オホーツク海', '冷たい・しめっている'], ['揚子江', '暖かい・かわいている'], ['小笠原', '暖かい・しめっている'],
  ], 4, '気団の せいしつは、できた 場所で きまる。\n大陸＝かわいている／海＝しめっている\n北＝冷たい／南＝暖かい', 'kidan'),
  () => ({ t: 'airwall', answer: '冷たい 空気が 下に もぐりこむ', choices: shuffle(['冷たい 空気が 下に もぐりこむ', '暖かい 空気が 下に もぐりこむ', '2つは うごかない']),
    text: '冷たい 空気と 暖かい 空気を 板で わけたよ。板を はずすと、どうなるかな？', hint: '重いのは、冷たい 空気と 暖かい 空気の どちらかな？ じっけんして みよう。',
    explain: '冷たい 空気は 重く、暖かい 空気は 軽い。\nだから 冷たい 空気は 下に もぐりこみ、暖かい 空気は 上に おし上げられる。前線では これと おなじ ことが おきているよ。' }),
  () => order('冬、日本海側に 雪が ふるのは どうして？ おこる じゅんに タップ！', [
    '大陸から 冷たく かわいた 風が ふく', '日本海の 上で 水蒸気を たくさん ふくむ', '山に ぶつかって のぼり、雲が できる', '日本海側に 雪が ふる', 'かわいた 風が 山を こえ、太平洋側は 晴れる',
  ], '冬は 西高東低の 気圧配置で、北西の 季節風が ふく。\n日本海で 水蒸気を ふくむから 日本海側は 雪。雪を ふらせた あとの かわいた 風で、太平洋側は 晴れる。', 'winter', '風は 大陸から 日本海、山、太平洋側へ すすむよ。'),
  () => pair('ボス！ 天気の ことばを つなごう！', '「1年中 ふく 風」と「季節で むきが かわる 風」を 見わけよう。', [
    ['偏西風', '日本の 上空を 1年中、西から 東へ ふく 風'], ['季節風', '冬は 北西、夏は 南東から ふく 風'], ['ひまわり', '赤道の 上空から 雲の ようすを 見つづける 気象衛星'], ['アメダス', '全国 約1300か所で 雨や 気温を 自動で はかる しくみ'],
  ], 4, '偏西風が ふいているので、日本の 天気は 西から 東へ かわる ことが 多い。\n季節風は 冬と 夏で むきが 反対に なるよ。'),
];

const tenki2: Maker[] = [
  () => { const warm = pick([true, false]); return { t: 'front', ok: warm ? 'warm' : 'cold', answer: warm ? '温暖前線' : '寒冷前線',
    text: warm ? '「広い はんいに、長い 時間、おだやかな 雨」を ふらせる 前線を つくろう！' : '「せまい はんいに、短い 時間、強い 雨」を ふらせる 前線を つくろう！',
    hint: '2つの ボタンを ためして、雲の かたちと 雨の はんいを くらべよう。',
    explain: '温暖前線＝暖かい 空気が 冷たい 空気の 上に ゆるやかに のり上げる → 広い はんいに 長く おだやかな 雨\n寒冷前線＝冷たい 空気が 下に もぐりこみ、暖かい 空気を 急に おし上げる → せまい はんいに 短く 強い 雨' }; },
  () => ({ t: 'spin', answer: '反時計回りに ふきこむ', text: '日本に くる 台風の 風は、どう ふいているかな？ 上から 見た 風の うずを つくろう！',
    hint: '台風は 大きな「低気圧」。低気圧では、風は 中心に あつまるかな、出ていくかな？', explain: '台風は 大きな 低気圧。北半球では、中心に むかって 反時計回りに 風が ふきこむ。\n中心の「台風の目」は 雲が ほとんど なく、風も 弱いよ。' }),
  () => { const danger = pick([true, false]); return { t: 'side', head: pick([-90, -60, -45, -120]), ok: danger ? 'right' : 'left', flip: pick([true, false]), answer: danger ? 'すすむ むきの 右がわ' : 'すすむ むきの 左がわ',
    text: danger ? '台風が 赤い 矢印の むきに すすんでいるよ。風が とくに 強くなる「危険半円」は どちら？ タップ！' : '台風が 赤い 矢印の むきに すすんでいるよ。風が すこし 弱まる「可航半円」は どちら？ タップ！',
    hint: '台風の 風の むきと、すすむ むきが おなじに なる ほうが、風が 強くなるよ。', explain: '右がわ（危険半円）＝台風の 風と、台風を うごかす 風が おなじ むきで 強めあう。\n左がわ（可航半円）＝むきが ぎゃくで 弱めあう。でも「安全」と いう いみでは ないよ。' }; },
  () => pair('季節と 天気の とくちょうを つなごう！', '梅雨は 2つの 気団の「おしあい」。冬の 気圧配置は 西高東低だよ。', [
    ['冬', '西高東低。北西の 風で 日本海側に 雪が ふる'], ['梅雨', '2つの 気団の 間に 前線が とどまり、雨の 日が つづく'], ['夏', '南高北低。積乱雲が できて 夕立が ふる'], ['秋', '高気圧と 低気圧が かわるがわる 来る。台風も 近づきやすい'],
  ], 4, '冬＝シベリア気団、夏＝小笠原気団が 発達する。\n梅雨前線は、オホーツク海気団と 小笠原気団の 間に できるよ。'),
  () => order('ボス！ 台風は どんな 道を すすむ？ すすむ じゅんに タップ！', [
    '南の 海の 上で うまれる', '貿易風に ながされて 西へ すすむ', '太平洋高気圧の ふちに そって 北へ すすむ', '偏西風に のって 東（北東）へ すすむ',
  ], '南の 海で うまれる → 貿易風で 西へ → 太平洋高気圧の ふちに そって 北へ → 偏西風で 東（北東）へ。\n台風の 道が まがるのは、まわりの 風に ながされるからだよ。', 'taifu', '台風は はじめ 西へ、さいごは 東よりに すすむよ。'),
];

const suiryo: Maker[] = [
  () => {
    const rise = pick([2, 3, 4, 5]), t = pick([3, 4]); const rate = rise * 500;
    const tank: Tank = { kind: 'plain', wa: 25, wb: 0, depth: 20, wall: 0, h: rise * 6, rate, marks: [{ t, d: rise * t }] };
    return { t: 'tank', tank, value: nice(rate / 1000), unit: 'L', answer: `${nice(rate / 1000)}L`,
      text: `たて20cm・よこ25cmの 水そうに 水を いれるよ。グラフを 見て、毎分 何L ずつ 入っているか こたえよう。`,
      hint: `グラフの 点を よもう：${t}分で 深さ ${rise * t}cm。その ときの 水の 体積は？ 1000cm³＝1L`,
      explain: `${t}分間に 入った 水は 20×25×${rise * t}＝${500 * rise * t}(cm³)＝${nice(500 * rise * t / 1000)}(L)\n1分間では ${nice(500 * rise * t / 1000)}÷${t}＝${nice(rate / 1000)}(L)` };
  },
  () => {
    const [h1, t1] = pick([[8, 4], [6, 3], [6, 6], [10, 5], [9, 3]] as const); const rate = (200 * h1) / t1;
    const tank: Tank = { kind: 'step', wa: 20, wb: 20, depth: 10, wall: h1, h: h1 * 2, rate, marks: [{ t: t1, d: h1 }] };
    return { t: 'tank', tank, value: nice(rate / 100), unit: 'dL', answer: `${nice(rate / 100)}dL`,
      text: '下が せまい 水そうだよ（下の だんは たて10cm・よこ20cm）。グラフが まがる ところを 見て、毎分 何dL 入っているか こたえよう。',
      hint: `グラフが まがるのは 下の だんが いっぱいに なった とき。${t1}分で 深さ ${h1}cm。100cm³＝1dL`,
      explain: `${t1}分で 下の だんが いっぱいに なる。\n10×20×${h1}＝${200 * h1}(cm³)＝${2 * h1}(dL)\n1分間では ${2 * h1}÷${t1}＝${nice(rate / 100)}(dL)\nまがった あとは 底面積が 大きいので、深さの ふえかたが ゆるやかに なるよ。` };
  },
  () => {
    const wa = pick([20, 30, 40]), wb = pick([10, 15, 20, 25]);
    const ta = wa / 5, tb = (wa + wb) / 5;
    const tank: Tank = { kind: 'wall', wa, wb, depth: 20, wall: 15, h: 24, rate: 1500, marks: [{ t: ta, d: 15 }, { t: tb, d: 15 }] };
    return { t: 'tank', tank, value: nice(tb - ta), unit: '分間', answer: `${nice(tb - ta)}分間`,
      text: 'しきりの ある 水そうの A がわに 水を いれるよ。グラフは A の 深さ。B に 水が たまって いたのは 何分間かな？（しきりの 高さまで）',
      hint: 'A の 水が しきりを こえると、水は B に ながれる。その あいだ A の 深さは かわらないよ。',
      explain: `グラフが たいらなのは、あふれた 水が B に 入っている あいだ。\n${ta}分から ${tb}分まで だから ${tb}−${ta}＝${nice(tb - ta)}(分間)` };
  },
  () => {
    const wa = pick([20, 30, 40]), wb = pick([10, 15, 20, 25]);
    const ta = wa / 5, tb = (wa + wb) / 5;
    const tank: Tank = { kind: 'wall', wa, wb, depth: 20, wall: 15, h: 24, rate: 1500, marks: [{ t: ta, d: 15 }, { t: tb, d: 15 }] };
    return { t: 'tank', tank, value: wb, unit: 'cm', answer: `${wb}cm`,
      text: 'ボス！ 毎分 1.5L（1500cm³）ずつ A に いれる。おくゆき 20cm・しきりの 高さ 15cm の とき、B の よこの 長さは 何cm？',
      hint: 'グラフが たいらな あいだに B に 入った 水の 体積を もとめて、20×15 で わろう。',
      explain: `B に 水が 入ったのは ${tb}−${ta}＝${nice(tb - ta)}(分間)\n入った 水：1500×${nice(tb - ta)}＝${nice(1500 * (tb - ta))}(cm³)\nよこ：${nice(1500 * (tb - ta))}÷(20×15)＝${wb}(cm)` };
  },
];

const suitai: Maker[] = [
  () => {
    const [r, l] = pick([[3, 8], [2, 6], [3, 9], [4, 10], [3, 12], [5, 12], [2, 8], [4, 6], [3, 5]] as const); const v = (360 * r) / l;
    return { t: 'net', r, l, value: v, answer: `${v}度`,
      text: `母線 ${l}cm・底面の 半径 ${r}cm の 円すいを つくるよ。側面の おうぎ形の 中心角を ぴったりに あわせよう！`,
      hint: 'おうぎ形の 弧の 長さ ＝ 底面の 円周。だから 中心角は 360×（底面の半径÷母線）で もとめられるよ。',
      explain: `弧の 長さと 底面の 円周が おなじに なれば ぴったり とじる。\n中心角＝360×半径÷母線＝360×${r}÷${l}＝${v}(度)` };
  },
  () => ({ t: 'pour', answer: '3ばい', choices: ['2はい', '3ばい', '4はい', '6ぱい'],
    text: '底面と 高さが おなじ 円すいと 円柱。円すいで 水を はこぶと、何ばいで 円柱が いっぱいに なる？',
    hint: '「そそぐ」を おして じっけんして みよう！',
    explain: '円すいの 体積は、底面と 高さが おなじ 円柱の 3分の1。だから 3ばいで いっぱい。\n円すい・角すいの 体積＝底面積×高さ÷3' }),
  () => {
    const [a, h] = pick([[5, 6], [6, 4], [6, 7], [4, 6], [9, 4], [3, 5]] as const);
    return num(`底面が 1辺 ${a}cm の 正方形、高さ ${h}cm の 四角すい。体積は 何cm³？`, (a * a * h) / 3, 'cm³', '角すいの 体積＝底面積×高さ÷3。さいごの ÷3 を わすれないで！',
      `${a}×${a}×${h}÷3＝${(a * a * h) / 3}(cm³)`, { t: 'pyramid', a, h });
  },
  () => {
    const [r, h] = pick([[2, 3], [3, 4], [2, 6], [5, 6], [4, 6], [3, 7]] as const); const k = (r * r * h) / 3;
    return num(`底面の 半径 ${r}cm、高さ ${h}cm の 円すい。体積は 何cm³？（円周率 3.14）`, k * 3.14, 'cm³', '底面積＝半径×半径×3.14。÷3 を 先に すると けいさんが らくだよ。',
      `${r}×${r}×3.14×${h}÷3＝${k}×3.14＝${nice(k * 3.14)}(cm³)`, { t: 'cone', r, h });
  },
];

const level = (vals: readonly number[]): Task => {
  const s = vals.reduce((a, b) => a + b, 0), m = s / vals.length;
  return { t: 'level', vals: shuffle(vals), unit: 'こ', answer: `ぜんぶ ${m}こ`,
    text: 'ゆきの ブロックを 高い ところから 低い ところへ うごかして、ぜんぶ おなじ 高さに しよう！',
    hint: `ぜんぶで ${s}こ。${vals.length}つの れつに おなじ 数ずつ わけると？`,
    explain: `平均＝合計÷個数\n(${vals.join('＋')})÷${vals.length}＝${s}÷${vals.length}＝${m}(こ)\nたいらに ならした 高さが 平均だよ。` };
};
const heikin: Maker[] = [
  () => level(pick([[7, 3, 5, 1], [6, 2, 3, 5], [8, 4, 1, 3], [2, 7, 6, 5]])),
  () => level(pick([[8, 2, 5, 3, 7], [1, 6, 4, 7, 2], [7, 5, 6, 3, 4], [8, 6, 1, 4, 1]])),
  () => {
    const [f, m, b, avg] = pick([[50, 46, 10, 30], [56, 41, 13, 32], [45, 43, 8, 27], [48, 44, 12, 29]] as const); const x = avg * 4 - f - m - b;
    return num(`4人かぞくの 平均年令は ${avg}才。お父さん ${f}才・お母さん ${m}才・弟 ${b}才の とき、のこりの 1人は 何才？`, x, '才', '先に 4人の「合計」を もとめよう。合計＝平均×人数',
      `4人の 合計：${avg}×4＝${avg * 4}(才)\nのこりの 1人：${avg * 4}−(${f}＋${m}＋${b})＝${x}(才)`, { t: 'people', names: ['父', '母', '弟', '？'], vals: [f, m, b, null], avg, unit: '才' });
  },
  () => {
    const [n1, a1, n2, a2] = pick([[10, 84, 30, 80], [15, 72, 25, 80], [12, 90, 18, 80], [20, 78, 30, 83]] as const); const m = (n1 * a1 + n2 * a2) / (n1 + n2);
    return num(`ボス！ 男子 ${n1}人の 平均は ${a1}点、女子 ${n2}人の 平均は ${a2}点。クラス ${n1 + n2}人 ぜんたいの 平均は 何点？`, m, '点', '（男子の平均＋女子の平均）÷2 では ないよ！ ぜんぶの 点を たして、ぜんぶの 人数で わろう。',
      `男子の 合計：${a1}×${n1}＝${n1 * a1}(点)\n女子の 合計：${a2}×${n2}＝${n2 * a2}(点)\n(${n1 * a1}＋${n2 * a2})÷${n1 + n2}＝${m}(点)`, { t: 'area', n1, a1, n2, a2 });
  },
];

const kisoku: Maker[] = [
  () => {
    const n = pick([10, 12, 15, 20, 25, 30]);
    return num(`マッチぼうで 正方形を よこに ならべるよ。正方形を ${n}こ つくるには、マッチぼうは 何本 いる？`, 3 * n + 1, '本', '正方形を 1こ ふやすと、マッチぼうは 何本 ふえるかな？ ＋−を おして たしかめよう。',
      `さいしょの 1こは 4本。そのあと 1こ ふえるごとに 3本ずつ ふえる。\n4＋3×(${n}−1)＝${3 * n + 1}(本)`, { t: 'match' });
  },
  () => {
    const [a, d] = pick([[3, 4], [5, 6], [2, 5], [7, 3], [1, 8]] as const), n = pick([10, 15, 20, 31]); const v = a + d * (n - 1);
    return num(`きまりよく ならんだ 数。${n}番目の 数は いくつ？`, v, '', `となりとの 差は いつも おなじ。${n}番目までに 差は 何回 たされる？`,
      `差は ${d}。${n}番目までに 差は ${n}−1＝${n - 1}回 たされる。\n${a}＋${d}×${n - 1}＝${v}`, { t: 'seq', nums: Array.from({ length: 5 }, (_, i) => a + d * i) });
  },
  () => {
    const n = pick([10, 11, 12, 15, 20]);
    return num(`1＋3＋5＋7＋… と、奇数を 1から じゅんに ${n}こ たすと、いくつ？`, n * n, '', '＋を おして ずを 見て！ 奇数を たすと、いつも きれいな 正方形に なるよ。',
      `奇数を 1から □こ たした 和は □×□。\n${n}×${n}＝${n * n}`, { t: 'odd' });
  },
  () => {
    const [f, c] = pick([['3/7', '428571'], ['11/27', '407'], ['15/41', '36585']] as const), n = pick([20, 22, 42, 50, 100]); const rest = n % c.length; const v = Number(c[(n - 1) % c.length]);
    return num(`ボス！ ${f} を 小数に すると 0.${c}${c}… と くりかえす。小数第${n}位の 数字は？`, v, '', `「${c}」の ${c.length}この くりかえし。${n}÷${c.length} の あまりを 見よう。`,
      `${n}÷${c.length}＝${Math.floor(n / c.length)} あまり ${rest}\n${rest === 0 ? 'あまり 0 だから、くりかえしの さいごの 数字' : `くりかえしの ${rest}番目の 数字`}で、こたえは ${v}`, { t: 'beads', cycle: c });
  },
];

const hayasa: Maker[] = [
  () => {
    const [v, m] = pick([[240, 18], [264, 25], [180, 20], [150, 12], [270, 20], [210, 10]] as const); const d = (v * m) / 60;
    return { t: 'train', value: d, unit: 'km', dist: `？km`, sign: `時速${v}km・${m}分`, answer: `${d}km`,
      text: `時速${v}km の しんかんせんが、A駅から B駅まで ${m}分 かかる。A駅から B駅まで 何km？`,
      hint: `${m}分を「時間」に なおすと ${m}/60 時間。きょり＝速さ×時間`, explain: `${m}分＝${m}/60時間\n${v}×${m}/60＝${d}(km)` };
  },
  () => {
    const [d, v] = pick([[40, 50], [30, 50], [48, 36], [100, 60], [36, 45], [20, 40]] as const); const t = (d / v) * 60;
    return { t: 'train', value: nice(t), unit: '分', dist: `${d}km`, sign: `時速${v}km`, answer: `${nice(t)}分`,
      text: `${d}km はなれた 駅まで、時速${v}km で すすむと 何分 かかる？`,
      hint: '時間＝きょり÷速さ。こたえは「時間」で でるから、60を かけて「分」に しよう。', explain: `${d}÷${v}＝${d}/${v}(時間)\n${d}/${v}×60＝${nice(t)}(分)` };
  },
  () => {
    const [d, m] = pick([[4, 15], [6, 24], [80, 96], [40, 48], [20, 80], [9, 45]] as const); const v = (d / m) * 60;
    return { t: 'train', value: nice(v), unit: 'km', dist: `${d}km`, sign: `${m}分で とうちゃく`, answer: `時速${nice(v)}km`,
      text: `${d}km を ${m}分で すすむ 乗りもの。速さは 時速 何km？`,
      hint: '速さ＝きょり÷時間。「時速」だから、分を 時間に なおしてから わろう。', explain: `${m}分＝${m}/60時間\n${d}÷(${m}/60)＝${nice(v)} → 時速${nice(v)}km` };
  },
  () => {
    const s = pick([1.5, 4.5, 10, 20, 25, 35]);
    return { t: 'train', value: nice(s * 3.6), unit: 'km', dist: '1時間ぶん', sign: `秒速${s}m`, answer: `時速${nice(s * 3.6)}km`,
      text: `ボス！ 秒速${s}m は、時速 何km？`,
      hint: '1時間は 3600秒。1時間に すすむ mを もとめて、1000で わって kmに しよう。', explain: `${s}×3600＝${nice(s * 3600)}(m)\n${nice(s * 3600)}÷1000＝${nice(s * 3.6)}(km) → 時速${nice(s * 3.6)}km` };
  },
];

const denryoku: Maker[] = [
  () => pair('発電所の カードを えらんで、地図の ○を タップ！ 5つとも たてられたら、まちに あかりが つくよ。',
    '火力は 燃料を 船で はこぶ。原子力は 冷やすのに たくさんの 海水が いる。水力は ダムから 水を おとす。', [
      ['水力', '山おくの ダム'], ['火力', '大都市に 近い 海ぞい'], ['原子力', '大都市から はなれた 海ぞい'], ['地熱', '火山の 近く'], ['風力', '風の 強い 高い 土地'],
    ], 5, '水力＝山おくの ダム／火力＝燃料の 輸入に べんりな、大都市に 近い 海ぞい／原子力＝冷やす 海水が いるので、大都市から はなれた 海ぞい／地熱＝火山の 近く／風力＝風の 強い 高地や 海ぞい', 'plant'),
  () => pair('電気の つくりかたを つなごう！', 'タービンや 水車、風車を「何の 力で」まわすかな？', [
    ['火力発電', '燃料を もやした 蒸気で タービンを まわす'], ['水力発電', '水が おちる 力で 水車を まわす'], ['原子力発電', 'ウランなどの 核反応を つかう'], ['風力発電', '風の 力で 風車を まわす'], ['太陽光発電', '太陽電池で 光を 電気に かえる'], ['地熱発電', '火山の 地下の 蒸気や 熱水を つかう'],
  ], 4, 'もやして 蒸気＝火力、おちる 水＝水力、核反応＝原子力、風＝風力、太陽電池＝太陽光、火山の 地下の 蒸気＝地熱。'),
  () => pair('どの 発電にも こまった ところが あるよ。つなごう！', '二酸化炭素を たくさん だすのは、燃料を もやす 発電だね。', [
    ['火力発電', '二酸化炭素を 多く だす'], ['原子力発電', '2011年の 福島での 事故で 安全性が 問題に なった'], ['太陽光発電', 'くもりや 夜は 発電しにくい'], ['地熱発電', '井戸を 深く ほる 費用が かかる'],
  ], 4, '火力＝二酸化炭素（地球温暖化の 原因）／原子力＝事故の ときの 安全性／太陽光＝天候や 夜で 発電量が かわる／地熱＝井戸を 深く ほる 費用。'),
  () => ({ t: 'multi', items: shuffle(['火力', '太陽光', '風力', '地熱']), ok: ['火力', '地熱'], scene: 'night', answer: '火力・地熱',
    text: 'くもった 夜で、風も ふいていない…。こんな ときでも 発電できる ものを ぜんぶ えらんで、まちに あかりを つけよう！',
    hint: '太陽の 光も 風も つかえない。天候や 昼夜に 関係なく 発電できるのは？',
    explain: '太陽光は 光が、風力は 風が ないと 発電できない（天候に 左右される）。\n火力は 燃料が あれば、地熱は 天候や 昼夜に 関係なく 発電できる。' }),
];

const kosan: Maker[] = [
  () => pair('しげんの カードを つなごう！', 'セメントの 原料は、日本で 100％ じきゅうできる しげんだよ。', [
    ['石炭', '「黒いダイヤ」と よばれた'], ['原油', '精製して ガソリンや ナフサに する'], ['鉄鉱石', '鉄鋼の 原料'], ['石灰石', 'セメントの 原料・自給率 100％'], ['ウラン', '原子力発電の 燃料'], ['ボーキサイト', 'アルミニウムの 原料'],
  ], 4, '石炭＝黒いダイヤ／原油＝ガソリンや ナフサに なる／鉄鉱石＝鉄鋼／石灰石＝セメント（自給率100％）／ウラン＝原子力発電／ボーキサイト＝アルミニウム。'),
  () => pair('どこの 国から 多く 輸入している？ 1位と 2位の 国で 見わけよう！（2024年、鉄鉱石は 2023年）', '2位の 国が 手がかり。ブラジルが 入るのは どれ？ 中東の 国が ならぶのは？', [
    ['石炭', '1位 オーストラリア・2位 インドネシア'], ['鉄鉱石', '1位 オーストラリア・2位 ブラジル'], ['原油', '1位 アラブ首長国連邦・2位 サウジアラビア'], ['液化天然ガス', '1位 オーストラリア・2位 マレーシア'],
  ], 4, '石炭＝オーストラリア・インドネシア／鉄鉱石＝オーストラリア・ブラジル／原油＝アラブ首長国連邦・サウジアラビア（中東）／液化天然ガス＝オーストラリア・マレーシア。'),
  () => ({ t: 'multi', items: shuffle(['石炭', '鉄鉱石', '液化天然ガス', '原油']), ok: ['石炭', '鉄鉱石', '液化天然ガス'], answer: '石炭・鉄鉱石・液化天然ガス',
    text: '日本の 輸入先の 1位が「オーストラリア」の しげんを ぜんぶ えらぼう！', hint: '1つだけ、中東の 国からが 9割いじょうの しげんが あるよ。',
    explain: '石炭・鉄鉱石・液化天然ガスの 1位は オーストラリア。\n原油だけは アラブ首長国連邦・サウジアラビアなど 中東の 国から。' }),
  () => pick([
    () => choice('天然ガスは −162℃ まで ひやして 船で はこぶ。どうして？', '液体に なって 体積が 小さくなるから', ['もえなく なるから', '重さが へるから', '色が ついて 見やすいから'], '気体の ままだと、とても かさばるね。', '−162℃に ひやすと 液体に なり、体積が 600分の1に なる。これを 液化天然ガス（LNG）と いう。'),
    () => choice('つかわなく なった 小型家電から 金や レアメタルを とりだせる。都市に しげんが ねむっている ようすを 何という？', '都市鉱山', ['加工貿易', 'メガソーラー', 'シェールガス'], '「鉱山」という ことばを つかうよ。', '都市に 貴重な しげんが ねむっている ようすを、鉱山に たとえて「都市鉱山」という。東京オリンピックの メダルにも つかわれた。'),
  ])(),
];

const yen = ([goal, text]: readonly ['up' | 'down', string]): Task => ({
  t: 'yen', start: pick([110, 120, 130]), goal, text, answer: goal === 'up' ? '円高（1ドルの 円の 数字が 小さくなる）' : '円安（1ドルの 円の 数字が 大きくなる）',
  hint: 'ダイヤルを うごかして、車と 小麦の ねだんを 見くらべよう。円の 数字が 小さくなると 円高だよ。',
  explain: goal === 'up'
    ? '1ドルを 少ない 円で 手に 入れられる＝円の 価値が 上がった＝円高。\n外国の ものを 安く 買えるので 輸入に 有利（輸出には 不利）。'
    : '1ドルに 多くの 円が いる＝円の 価値が 下がった＝円安。\n日本の ものが 外国で 安く なって 売れやすいので 輸出に 有利（輸入には 不利）。' });
const boueki: Maker[] = [
  () => yen(pick([['up', 'ダイヤルを まわして「円高」に しよう！'], ['down', 'ダイヤルを まわして「円安」に しよう！']] as const)),
  () => yen(pick([['up', 'アメリカの 小麦を 安く 輸入したい！ 有利に なる ほうへ ダイヤルを まわそう。'], ['down', '日本の 車を アメリカで 安くして たくさん 輸出したい！ 有利に なる ほうへ ダイヤルを まわそう。']] as const)),
  () => pair('貿易の ことばを つなごう！', '「日本の 会社が 海外で つくった ものを、日本に 輸入」するのは？', [
    ['加工貿易', '原料を 輸入し、製品に して 輸出する'], ['逆輸入', '海外の 自分の 工場で つくった 製品を 輸入する'], ['貿易摩擦', '黒字の 国と 赤字の 国の 対立'], ['関税', '輸入品に かける 税金'], ['貿易の自由化', '関税や 輸入量の 制限を なくす'],
  ], 4, '加工貿易＝原料を 輸入→製品を 輸出／逆輸入＝海外の 工場の 製品を 日本へ／貿易摩擦＝黒字と 赤字の 対立／関税＝輸入品の 税金／自由化＝関税や 制限を なくす。'),
  () => {
    const [a, b, p] = pick([[140, 150, 10], [100, 110, 20], [120, 100, 10], [150, 130, 20]] as const); const v = b * p;
    return num(`ボス！ 1ドル＝${a}円が、1ドル＝${b}円に かわった。${p}ドルの 品物は 何円に なる？`, v, '円', `${p}ドルぶん だから、1ドルの ねだんの ${p}ばい。`,
      `${b}×${p}＝${v}(円)。前は ${a}×${p}＝${a * p}(円)。\n${b > a ? '高く なった＝円の 価値が 下がった（円安）' : '安く なった＝円の 価値が 上がった（円高）'}`, { t: 'dollar', from: a, to: b });
  },
];

const tsushin: Maker[] = [
  () => order('むかしの れんらくの しかたを、古い じゅんに ならべよう！', [
    '🐎 駅伝制（うまの リレー）', '🏃 飛脚（江戸時代）', '📮 郵便制度が はじまる', '☎️ 電話が 日本に しょうかいされる', '📻 ラジオ放送が はじまる',
  ], '駅伝制（江戸時代より 前から）→ 飛脚（江戸時代）→ 郵便（1871年）→ 電話（1877年に しょうかい）→ ラジオ（1925年）', undefined, '駅伝制は 江戸時代より 前から あった しくみ。明治時代に なると 郵便が はじまり、そのあと 電話が つたわるよ。'),
  () => order('こんどは 新しい 時代！ 古い じゅんに ならべよう。', [
    '📻 ラジオ放送が はじまる', '📺 テレビ放送が はじまる', '🌐 インターネットが 広まる', '📱 スマートフォンが 広まる',
  ], 'ラジオ＝1925年／テレビ＝1953年／インターネット＝1990年代／スマートフォン＝2000年代いこう。', undefined, '音だけの 放送が 先、映像は あと。'),
  () => pair('人や ことばを つなごう！', '1円切手に えがかれている 人は、だれでも 手紙を おくれる しくみを ととのえたよ。', [
    ['前島密', '郵便制度を ととのえた'], ['グラハム・ベル', '電話を 発明した'], ['かわら版', '江戸時代の 木版印刷の ニュース'], ['飛脚', '江戸と 京都・大阪の 間を 走った'], ['東京放送局', '1925年に ラジオ放送を はじめた'],
  ], 4, '前島密＝郵便制度／グラハム・ベル＝電話の 発明／かわら版＝江戸時代の 木版印刷／飛脚＝手紙や 荷物を はこんで 走った／東京放送局（いまの NHK）＝ラジオ放送。'),
  () => pair('いまの 放送や 通信の ことばを つなごう！', 'NHKは 税金ではなく、みている 人が はらう お金で 番組を つくるよ。', [
    ['民間放送局', 'CMを ながし、広告料で 番組を つくる'], ['NHK', '受信料で 番組を つくる 公共放送'], ['衛星放送', '宇宙の 人工衛星から 電波を おくる'], ['SNS', 'だれでも 画像や 動画を やりとりできる サービス'],
  ], 4, '民間放送局＝広告料／NHK＝受信料の 公共放送（国営では ない）／衛星放送＝人工衛星から／SNS＝ソーシャル・ネットワーキング・サービス。'),
];

const GRAPH_Q: { ok: GraphKind; q: string; why: string }[] = [
  { ok: 'line', q: '1年間の 気温が どう かわったかを 見たい！', why: '時間と ともに かわる ようす → 折れ線グラフ' },
  { ok: 'bar', q: '県ごとの りんごの とれた 量を くらべて、どこが 多いか 見たい！', why: '大きさ くらべ → 棒グラフ（棒の 高さで くらべる）' },
  { ok: 'pie', q: '1つの 年の、発電の わりあい（ぜんぶで 100％）を 見たい！', why: 'ぜんたいを 100％ とした わりあい → 円グラフ' },
  { ok: 'band', q: 'わりあいが 年ごとに どう かわったか、ならべて 見たい！', why: 'わりあいを いくつも ならべて くらべる → 帯グラフ' },
];
export const GRAPH_NAME: Record<GraphKind, string> = { line: '折れ線グラフ', bar: '棒グラフ', pie: '円グラフ', band: '帯グラフ' };
const graphTask = (k: typeof GRAPH_Q[number]): Task => ({ t: 'graph', ok: k.ok, text: `${k.q} いちばん むいている グラフは どれ？`, answer: GRAPH_NAME[k.ok],
  hint: '時間の へんか？ 大きさ くらべ？ それとも わりあい？', explain: `${k.why}\n折れ線＝へんか／棒＝大小／円＝わりあい／帯＝わりあいを ならべて くらべる` });
const toukei: Maker[] = [
  () => graphTask(pick(GRAPH_Q.slice(0, 2))),
  () => graphTask(pick(GRAPH_Q.slice(2))),
  () => {
    // ふえかたが いちばん 大きい 区間は 1つだけ（ほかは +1〜+2・へる 区間も 1つ）
    const ok = pick([0, 1, 2, 3]); const small = shuffle([1, 2, -4]);
    const pts = [6]; let j = 0;
    for (let i = 0; i < 4; i++) pts.push(pts[i] + (i === ok ? 6 : small[j++]));
    return { t: 'slope', pts, ok, answer: `${'アイウエ'[ok]}の 期間`, text: 'この 折れ線グラフで、いちばん 大きく「ふえた」 期間は どこ？ その 期間を タップ！',
      hint: '線の かたむきが 急な ほど、へんかが 大きいよ。右下がりは「へった」。', explain: `右上がりで かたむきが いちばん 急なのは「${'アイウエ'[ok]}」。\nかたむきが 急＝へんかが 大きい。右下がりは へった こと だから えらばないよ。` };
  },
  () => num('ボス！ 林業で はたらく 人は、1960年が 43.9万人、2020年が 6.4万人。2020年は 1960年の 約何倍？（小数第三位を 四捨五入）', 0.15, '倍', '「2020年は 1960年の 何倍」だから 6.4÷43.9。', '6.4÷43.9＝0.145… → 約0.15倍\nもとに する 1960年の 数で わるよ。', { t: 'forestry' }),
];

const MAKERS: Record<JanStageId, Maker[]> = { oto1, oto2, kigu, tenki1, tenki2, suiryo, suitai, heikin, kisoku, hayasa, denryoku, kosan, boueki, tsushin, toukei };
export const taskCount = (id: JanStageId) => MAKERS[id].length;
export const makeTask = (id: JanStageId, i: number): Task => MAKERS[id][i]();
