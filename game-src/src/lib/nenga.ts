// イベント「でんしょばとの ねんがじょう だいさくせん」：2027-01-01〜01-31。
// クルル（でんしょばと）を てつだって、ねんがじょう（✉️）を あつめ、なかまに とどける。1月の 社会「通信・貿易・電力」を おさらい。
//   ・その日 クイズを 5もん やると「きょうの まめクイズ」3もん。せいかい 1もん＝✉️+1（1/1〜1/3 は 2ばい）
//   ・その日 クイズで 単元を クリア（80%いじょう）した 教科の かず ぶん「そくたつ」で ✉️+1（1日2つうまで）
//   ・✉️1つう で なかま 1ぴきに とどける（1ぴき 1かい）→ おへんじが アルバムに のこる
//   ・おみくじ（1/1〜1/7）：クイズ5もんの 日に 1日1かい。「ラッキー教科」の 単元を その日に クリアすると ✉️+2
//   ・あつめた かず（pts）で ごほうび、ぜんいんに とどけたら しょうごう。メダルは ふやさない
// まめクイズの 中身は 1月の 問題データ（data/questions_202701.json の tsn/bek/drk）の 答えだけを 使う。
// 問題を ふやすときも、問題データで 確かめた ことだけに する。

import { answeredByDate, dateKey, STAMP_MIN, todayUnits } from './study';
import { eventToday } from './detective';
import type { Friend } from './friends';
import type { School } from '../types';

export const NENGA_START = '2027-1-1';
export const NENGA_END = '2027-1-31';
export const DOUBLE_END = '2027-1-3';   // この日まで まめクイズの ✉️が 2ばい
export const KUJI_END = '2027-1-7';     // この日まで おみくじ
export const NENGA_TITLE = 'でんせつの はいたついん';

export const QUIZ_PER_DAY = 3;
export const EXPRESS_PER_DAY = 2;
export const KUJI_BONUS = 2;

/** ごほうび（これまでに あつめた ✉️ → もらえる もの） */
export const NENGA_REWARDS: { at: number; item: string }[] = [
  { at: 10, item: 'fw_postcap' },
  { at: 25, item: 'fn_redpost' },
];

export interface NengaSave {
  pts: number;                      // これまでに あつめた ✉️（とどけても へらない）
  day: string;                      // quiz・express を 数えている日
  quiz: Record<string, boolean>;    // その日の まめクイズ（問題ID→せいかい）
  express: number;                  // その日 そくたつで もらった かず
  sent: string[];                   // とどけた なかま（CharKey・とどけた じゅん）
  kuji: { day: string; id: string; cat: string; bonus: boolean };   // さいごに ひいた おみくじ
}

export function emptyNenga(): NengaSave {
  return { pts: 0, day: '', quiz: {}, express: 0, sent: [], kuji: { day: '', id: '', cat: '', bonus: false } };
}

/** ほぞんデータを よむ（こわれていたら その ぶぶんだけ さいしょから） */
export function readNenga(x: Partial<NengaSave> | undefined): NengaSave {
  const f = emptyNenga();
  if (!x || typeof x !== 'object') return f;
  const k = x.kuji;
  return {
    pts: typeof x.pts === 'number' ? x.pts : 0,
    day: typeof x.day === 'string' ? x.day : '',
    quiz: x.quiz && typeof x.quiz === 'object' && !Array.isArray(x.quiz) ? x.quiz : {},
    express: typeof x.express === 'number' ? x.express : 0,
    sent: Array.isArray(x.sent) ? x.sent.filter((c) => typeof c === 'string') : [],
    kuji: k && typeof k === 'object' && typeof k.day === 'string'
      ? { day: k.day, id: String(k.id ?? ''), cat: String(k.cat ?? ''), bonus: k.bonus === true } : f.kuji,
  };
}

/** 日が かわっていたら その日の ぶんを さいしょから */
export function nengaOn(n: NengaSave, day: string): NengaSave {
  return n.day === day ? n : { ...n, day, quiz: {}, express: 0 };
}

/** てもとに ある ✉️ */
export function inHand(n: NengaSave): number {
  return Math.max(0, n.pts - n.sent.length);
}

// ── 日づけ ──
function parse(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
}
function dayOnly(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
const between = (now: Date, a: string, b: string) => dayOnly(now) >= parse(a) && dayOnly(now) <= parse(b);

export const nengaActive = (now = eventToday()) => between(now, NENGA_START, NENGA_END);
export const nengaDouble = (now = eventToday()) => between(now, NENGA_START, DOUBLE_END);
export const kujiActive = (now = eventToday()) => between(now, NENGA_START, KUJI_END);
export const nengaDaysLeft = (now = eventToday()) => Math.round((parse(NENGA_END) - dayOnly(now)) / 86400000);

export function studiedOnDay(now = eventToday(), by = answeredByDate()): boolean {
  return (by[dateKey(now)] || 0) >= STAMP_MIN;
}
/** きょう 単元を クリアした 教科 */
export const clearedCats = (now = eventToday()) => todayUnits(now, null, null).cats;
export const expressToday = (now = eventToday()) => Math.min(EXPRESS_PER_DAY, clearedCats(now).length);

function hash(s: string): number {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
}
function shuffled<T>(list: T[], seed: string): T[] {
  return list.map((v, i) => ({ v, h: hash(`${seed}#${i}`) })).sort((a, b) => a.h - b.h).map((x) => x.v);
}

// ── おみくじ（わるい くじは いれない） ──
export const KUJI: { id: string; name: string; text: string }[] = [
  { id: 'daikichi', name: '大吉', text: 'さいこうの うんせい！ はじめての ことに ちょうせんしてみよう。' },
  { id: 'chukichi', name: '中吉', text: 'こつこつ つづけると、いいことが ありそう。' },
  { id: 'shokichi', name: '小吉', text: 'ちいさな「できた！」が たくさん みつかる 日。' },
  { id: 'kichi',    name: '吉',   text: 'まちがえた 問題を もういちど とくと、うんが ひらけるよ。' },
  { id: 'suekichi', name: '末吉', text: 'これから どんどん よくなるよ。あせらず いこう。' },
];

/** ラッキー教科の こうほ（その がっこうの 問題に ある 教科だけ。1月の enaには 国語が ない） */
function kujiCats(school: School | null): string[] {
  return school === 'g2' ? ['sansu', 'kokugo'] : ['sansu', 'rika', 'shakai'];
}

/** その日の おみくじ（日づけと 子で きまる。ひきなおしても おなじ） */
export function drawKuji(day: string, who: string, school: School | null): { id: string; cat: string } {
  const cats = kujiCats(school);
  return {
    id: KUJI[hash(`kuji:${day}:${who}`) % KUJI.length].id,
    cat: cats[hash(`cat:${day}:${who}`) % cats.length],
  };
}

// ── なかまからの おへんじ ──
const REPLY: Record<string, string[]> = {
  sansu: [
    'また いっしょに けいさんしよう！',
    'むずかしい 問題は、図を かくと みえてくるよ。',
    'とちゅうの 式も たいせつに しようね。',
    'みなおしの 名人に なろう！',
    'わからないときは 小さい数で ためしてみよう。',
  ],
  rika: [
    'ふしぎを いっぱい みつけようね！',
    'なんでだろう？と おもったら、しらべてみてね。',
    'さむい 朝は、しもばしらを さがしてみて。',
    'こんど いっしょに 夜空を みようね。',
    'じっけんの つづき、たのしみに してるよ。',
  ],
  shakai: [
    'こんど りょこうするなら、どこへ いきたい？',
    'ちずちょうを ひらくと、ぼうけんの はじまりだよ。',
    'ニュースで きいた まちを、ちずで さがしてみてね。',
    'おぞうには、ちほうで ちがうんだって。きみの うちは？',
    'しりたいことを 1つ、いっしょに みつけよう。',
  ],
  kokugo: [
    'つぎは どんな 本を よむ？ おしえてね。',
    'かきぞめ、もう かいた？',
    'すきな ことばを 1つ、こころに いれておこう。',
    'おもったことを ことばに すると、つたわるよ。',
    'こんど おはなしを きかせてね。',
  ],
  eigo: [
    'Happy New Year! ことしも よろしくね！',
    'こえに だして よむと、おぼえやすいよ。',
    'Thank you! おてがみ うれしかったよ。',
  ],
};
const GREET = [
  'あけまして おめでとう！', 'ことしも よろしくね！', 'ねんがじょう ありがとう！', 'とどけてくれて うれしいな！',
];

export function replyOf(f: Pick<Friend, 'char' | 'cat'>): string {
  if (f.char === 'pigeon') return 'えっ、ぼくにも！？ はこぶのは とくいだけど、もらうのは はじめて！ だいじに するね。';
  const pool = REPLY[f.cat] ?? REPLY.kokugo;
  const a = GREET[hash(`g:${f.char}`) % GREET.length];
  const b = pool[hash(`r:${f.char}`) % pool.length];
  return f.cat === 'eigo' ? b : `${a} ${b}`;
}

/** とどけさき：島に いる なかま ぜんいん（おなじ子は 1かいだけ） */
export function recipients(friends: Friend[]): Friend[] {
  const seen = new Set<string>();
  return friends.filter((f) => !seen.has(f.char) && !!seen.add(f.char));
}

// ── まめクイズ ──
export interface MameQ {
  id: string;     // もとの 問題ID
  unit: string;
  q: string;
  choices: string[];  // [0] が せいかい（出すときに まぜる）
  note: string;
}

export const MAME_QS: MameQ[] = [
  // ── 通信 ──
  { id: 'tsn_b01', unit: '通信', q: '駅家（うまや）を おき、馬で リレーのように 情報を はこんだ しくみは？', choices: ['駅伝制', '飛脚', 'のろし'], note: '江戸時代より まえからの しくみ。人が 走るのは 飛脚。' },
  { id: 'tsn_b02', unit: '通信', q: '江戸時代に、江戸と 京都・大阪の あいだを 走って 手紙や 荷物を はこんだ 人は？', choices: ['飛脚', '駅家', 'かわら版'], note: '江戸から 大阪まで 4日ほどで いったよ。' },
  { id: 'tsn_b03', unit: '通信', q: '江戸時代に 広まった、地震や 火事などを つたえる 木版の 印刷物は？', choices: ['かわら版', '新聞', '切手'], note: 'いまの 新聞の ような もの。' },
  { id: 'tsn_b04', unit: '通信', q: '1871年に はじまった 郵便制度を ととのえた 人は？', choices: ['前島密', 'グラハム・ベル', '福沢諭吉'], note: '1円切手に えがかれているよ。「密」の 字に ちゅうい。' },
  { id: 'tsn_b04y', unit: '通信', q: '日本で 郵便制度が はじまったのは 何年？', choices: ['1871年', '1925年', '1953年'], note: '1925年は ラジオ、1953年は テレビの はじまり。' },
  { id: 'tsn_b05', unit: '通信', q: 'グラハム・ベルが 発明して、1877年に 日本に 紹介された ものは？', choices: ['電話', 'ラジオ', 'テレビ'], note: '1890年に 東京と 横浜の あいだで つかわれはじめたよ。' },
  { id: 'tsn_b06', unit: '通信', q: '1925年に 東京放送局（いまの NHK）が はじめた 放送は？', choices: ['ラジオ', 'テレビ', 'インターネット'], note: '音声だけで つたえるよ。' },
  { id: 'tsn_b07', unit: '通信', q: '日本で テレビ放送が はじまったのは 何年？', choices: ['1953年', '1925年', '1871年'], note: 'はじめは 白黒。1960年代から カラーが 広まったよ。' },
  { id: 'tsn_b08', unit: '通信', q: '1990年代から 日本で 急速に 広まった、オンラインの 通信の しくみは？', choices: ['インターネット', 'ラジオ', '固定電話'], note: '情報の 検索や 送信が とくい。' },
  { id: 'tsn_b10', unit: '通信', q: '画像や 音声、映像を インターネットで やりとりする サービスを アルファベット3文字で？', choices: ['SNS', 'ATM', 'NHK'], note: 'ソーシャル・ネットワーキング・サービス の りゃく。' },
  { id: 'tsn_r05', unit: '通信', q: '日本放送協会を アルファベット3文字で あらわすと？', choices: ['NHK', 'SNS', 'TPP'], note: '1925年に 放送を はじめた 東京放送局が もと。' },
  // ── 貿易 ──
  { id: 'bek_b01', unit: '貿易', q: '原料や 燃料を 輸入して 工業製品を つくり、輸出する 貿易を 何という？', choices: ['加工貿易', '逆輸入', '貿易摩擦'], note: '資源の 少ない 日本は これで 発展したよ。' },
  { id: 'bek_b02', unit: '貿易', q: '日本の 会社が 海外の 工場で つくった 製品を、日本に 輸入することは？', choices: ['逆輸入', '加工貿易', '現地生産'], note: '海外の 工場で つくること 自体が「現地生産」。' },
  { id: 'bek_b03', unit: '貿易', q: 'いまの 日本の 貿易相手国で、輸出入の 総額が 1位の 国は？', choices: ['中国', 'アメリカ合衆国', '韓国'], note: 'まえは 長い間 アメリカ合衆国が 1位だったよ。' },
  { id: 'bek_b04', unit: '貿易', q: '輸出入の バランスが わるく、黒字の国と 赤字の国で 対立が おきることを 何という？', choices: ['貿易摩擦', '貿易の自由化', '加工貿易'], note: 'アメリカとは 自動車などで おきたよ。' },
  { id: 'bek_b05', unit: '貿易', q: '1ドルが 100円から 110円に なる うごきは？', choices: ['円安', '円高', '関税'], note: '円の 数字が 大きくなる＝円の 価値が さがる。' },
  { id: 'bek_b06', unit: '貿易', q: '1ドルが 100円から 90円に なる うごきは？', choices: ['円高', '円安', '関税'], note: '円の 数字が 小さくなる＝円の 価値が あがる。' },
  { id: 'bek_b07', unit: '貿易', q: '円高の とき、日本に とって 有利なのは？', choices: ['輸入', '輸出', 'どちらも かわらない'], note: '外国の 品物を 安く かえるよ。' },
  { id: 'bek_b08', unit: '貿易', q: '関税や 輸入量の 制限を なくすことを 何という？', choices: ['貿易の自由化', '貿易摩擦', '逆輸入'], note: '1991年から 牛肉と オレンジの 輸入が 自由化されたよ。' },
  { id: 'bek_b09', unit: '貿易', q: '太平洋を とりまく 国々が むすんだ、自由な 貿易を めざす 協定は？', choices: ['TPP', 'SNS', 'ATM'], note: '環太平洋パートナーシップ協定 の こと。' },
  // ── 電力 ──
  { id: 'drk_b01', unit: '電力', q: '燃料を もやして、蒸気の 力で タービンを 回す 発電は？', choices: ['火力発電', '水力発電', '風力発電'], note: 'いまの 日本の 発電の 中心。' },
  { id: 'drk_b03', unit: '電力', q: 'ウランや プルトニウムを 燃料に する 発電は？', choices: ['原子力発電', '火力発電', '地熱発電'], note: '日本では 茨城県の 東海村で はじまったよ。' },
  { id: 'drk_b05', unit: '電力', q: '太陽電池で 電気を つくる、タービンを 回さない 発電は？', choices: ['太陽光発電', '地熱発電', '原子力発電'], note: '「太陽熱」では なく「太陽光」。' },
  { id: 'drk_b06', unit: '電力', q: '火山の 地下の 蒸気や 熱水を つかう 発電は？', choices: ['地熱発電', '火力発電', '水力発電'], note: '天候や 昼夜に かんけいなく 発電できるよ。' },
  { id: 'drk_b08', unit: '電力', q: '火力発電で たくさん 出る、地球温暖化の 原因に なる 気体は？', choices: ['二酸化炭素', '酸素', 'ちっ素'], note: 'なかでも 石炭が 多く 出すよ。' },
  { id: 'drk_b10', unit: '電力', q: '火力発電所や 原子力発電所は、おもに どこに つくられる？', choices: ['海ぞい', '内陸の 山地', '火山の 近く'], note: '火力は 燃料の 輸入に、原子力は 冷やす 海水に べんり。' },
  { id: 'drk_b14', unit: '電力', q: '火力発電所が 海ぞいに 多いのは なぜ？', choices: ['燃料を 船で 輸入するのに べんりだから', '風が 強いから', '火山が 近いから'], note: '石炭・石油・天然ガスは ほとんど 輸入。' },
  { id: 'drk_b15', unit: '電力', q: '水力・太陽光・風力発電に きょうつうする 問題点は？', choices: ['発電量が 天候に 左右される', '二酸化炭素を いちばん 多く 出す', '燃料を ぜんぶ 輸入する'], note: '雨の りょう、日照、風で かわるよ。' },
  { id: 'drk_r04', unit: '電力', q: '出力が 1000kW いじょうの 大きな 太陽光発電の しせつは？', choices: ['メガソーラー', 'コンビナート', 'タービン'], note: '1000kW＝1メガワット だから「メガ」。' },
];

/** その日の まめクイズ 3もん（日づけで きまる。通信・貿易・電力から 1もんずつ） */
export function dailyQuestions(day: string): MameQ[] {
  return ['通信', '貿易', '電力'].map((u) => {
    const pool = shuffled(MAME_QS.filter((q) => q.unit === u), 'nenga:' + u);
    const n = Math.round((parse(day) - parse(NENGA_START)) / 86400000);
    return pool[((n % pool.length) + pool.length) % pool.length];
  });
}

export function shuffledChoices(q: MameQ, day: string): string[] {
  return shuffled(q.choices, day + q.id);
}
