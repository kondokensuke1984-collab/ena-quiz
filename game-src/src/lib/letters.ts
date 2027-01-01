// キャラからの おてがみ。島を開いたときに「前回からの変化」を見て作る。
// 文面は子ども向けに ひらがな多め。

import { NOVELS, novelPlainTitle, type Novel } from './novels';
import type { Letter, LetterMarks, PlayerKey } from '../types';
import { PALETTES } from '../components/KidSVG';
import type { Friend } from './friends';
import { dateKey } from './study';
import { CASES } from './detective';

export const LUNA = { from: 'luna', fromName: 'ルナ' };

/** てがみの 1ぎょうめ「○○へ」は とどいた ときの しゅじんこうの なまえ。しゅじんこうを かえても いまの なまえで よめるように、見せるときだけ かきかえる（ほぞんは そのまま） */
export function addressToNow(body: string, player: PlayerKey | null): string {
  if (!player) return body;
  const names = (Object.keys(PALETTES) as PlayerKey[]).map((k) => PALETTES[k].name);
  const m = /^(.+?)へ\n/.exec(body);
  return m && names.includes(m[1]) ? `${PALETTES[player].name}へ\n` + body.slice(m[0].length) : body;
}

export function mk(from: string, fromName: string, title: string, body: string): Letter {
  return { id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`, from, fromName, title, body, at: Date.now(), read: false };
}

export interface LetterInput {
  friends: Friend[];
  playerName: string;
  stampCount: number;       // 今月のスタンプ数
  ym: string;               // 'YYYY-M'
  weekDays: number;         // 今週 勉強した日数
  halloween?: boolean;      // ハロウィンの きかん
  birthday?: boolean;       // おたんじょうびの 日
  birthdayGift?: string;    // おたんじょうびの 子に とどける 家具（その子のときだけ）
  harvest?: boolean;        // しゅうかくさいの きかん
  kojo?: boolean;           // おもちゃこうじょうの きかん
  nenga?: boolean;          // ねんがじょう だいさくせんの きかん
  detectiveOpen?: number[]; // 名探偵あんり：いま ひらいている じけん
  moshiOpen?: { key: string; name: string; diff: number; extra?: boolean; rewards?: number[] }[]; // もしの しま：いま うかんでいる もし（近い順）
  currentMonth?: string;    // いまの しゅやくの 月（YYYYMM）
  hasLibrary?: boolean;     // としょかん（bd_planet）を たてた
  /** その月（YYYYMM）の スタンプの日数。きねんしゃしんを わたすか決める */
  stampDaysOf?: (month: string) => number;
  now?: Date;
}

/** きねんしゃしんを もらえる スタンプの日数（その月に これだけ クイズを がんばったら） */
export const PHOTO_STAMP_DAYS = 3;

export interface LetterResult {
  letters: Letter[];
  marks: LetterMarks;
  gifts: string[];          // いっしょに とどく 家具
  newMonth?: string;        // 月が かわった（バナーを出す）ときの 新しい月
  newNovel?: Novel;         // としょかんに とどいた 新作（バナーを出す）
}

const monthNum = (ym: string) => Number(ym.slice(4));

/** 1かいだけ とどける おしらせ（あたらしい しくみが できたとき）。id は かえない。ルナから とどく */
const NEWS: { id: string; title: string; body: string }[] = [
  {
    id: 'kensetsu-2027-01',
    title: '🏗️ たてものが ぜんぶ きれいに なったよ！',
    body: `しまの たてものを、ぜんぶ つくりなおしたよ！
やねの かわら、まどの 花、えんとつの けむり…ちかくで みてみてね。
「けんせつ」には あたらしい たてものが 2つ。
♨️ ゆきみ おんせん と、🌤️ おてんき タワー だよ。タワーに のぼると、あしたの しまの 天気が わかるんだって！
ルナより`,
  },
  {
    id: 'jan-shima-2027-01',
    title: '🎍 「1月の しま」が できたよ！',
    body: `うみの むこうに、ゆきの つもった あたらしい しま「1月の しま」が できたよ！
音の じっけん、天気、水そう、しんかんせん、発電所…。1月に ならう ことを、手を うごかして たしかめられるんだ。
たてものは 6つ、ゲームは 15こ。たてものごとに ごほうびの 家具も あるよ。
ぜんぶ クリアすると、とくべつな しょうごうも もらえるんだって！
「1月の しまへ」の ボタンか、さんばしから いけるよ。
ルナより`,
  },
  {
    id: 'iken-2026-10',
    title: '🗳️ いけんばこが できたよ！',
    body: `しまの ポストの となりに、みずいろの「いけんばこ」を おいたよ。
「こうしてほしい」「これ たのしい！」を かいて いれると、しまに くる みんなが よめるよ。
みんなの いけんも よめるから、のぞいてみてね。
なまえや がっこう、すんでいる ところは かかないでね。
ルナより`,
  },
  {
    id: 'sora-no-shiro-2026-11',
    title: '☁️ まよいの森に「そらの しろ」が できたよ！',
    body: `まよいの森に、あたらしい ステージ「そらの しろ」が できたよ！
マグマの かざんを へいわに すると、🎈 ききゅうで 雲の 上まで のぼれるんだ。
⬆ かぜに のって 上へ、上へ。3つの 🔔 そらの かねを ならすと、🌈 にじの はしが かかるよ。
雲の モンスターも 8しゅるい ふえたよ。わたぐもん・ひつじぐもん・うろこぐもん… ほんものの 雲の なかまなんだって。
それから、かざんの おんせんで ちいさな 💧 しずくの 子が まっているみたい。いっしょに そらへ つれていって あげてね。
ルナより`,
  },
];

export function buildLetters(marks: LetterMarks, x: LetterInput): LetterResult {
  const now = x.now ?? new Date();
  const to = x.playerName ? `${x.playerName}へ\n` : '';
  const next: LetterMarks = {
    init: true,
    lv: { ...marks.lv },
    full: { ...marks.full },
    stamp: [...marks.stamp],
    weekly: marks.weekly,
    halloween: marks.halloween,
    birthday: marks.birthday,
    harvest: marks.harvest,
    kojo: marks.kojo,
    nenga: marks.nenga,
    month: marks.month,
    detective: marks.detective,
    moshi: marks.moshi,
    news: marks.news,
  };
  const out: Letter[] = [];
  const gifts: string[] = [];
  let newMonth: string | undefined;

  // おたんじょうび：その日に はじめて島を ひらいたとき 1回（はじめての 子にも とどく）
  const birthdayLetter = () => {
    const y = String(now.getFullYear());
    if (!x.birthday || next.birthday === y) return;
    next.birthday = y;
    if (x.birthdayGift) {
      gifts.push(x.birthdayGift);
      out.push(mk(LUNA.from, LUNA.fromName, '🎂 おたんじょうび おめでとう！',
        `${to}きょうは ゆうせいの おたんじょうび！ おめでとう！
しまの みんなで かざりつけを したよ。
「かぐ」に 🎂 とくべつな ケーキを いれたよ。すきな ところに かざってね。
ルナより`));
    } else {
      out.push(mk(LUNA.from, LUNA.fromName, '🎂 きょうは ゆうせいの おたんじょうび！',
        `${to}11がつ10にちは ゆうせいの おたんじょうびだよ。
しまじゅう おまつりに したよ！
ゆうせいに「おめでとう」って いってあげてね。
ルナより`));
    }
  };

  // はじめて：いまの様子を覚えるだけ（前からの成長で手紙がどっと届かないように）。ようこその1通だけ
  if (!marks.init) {
    x.friends.forEach((f) => {
      next.lv[f.id] = f.level;
      if (f.total > 0 && f.n >= f.total) next.full[f.id] = true;
    });
    [3, 7, 14, 20].forEach((d) => { if (x.stampCount >= d) next.stamp.push(`${x.ym}:${d}`); });
    next.weekly = dateKey(now);
    if (x.currentMonth) next.month = x.currentMonth;
    out.push(mk(LUNA.from, LUNA.fromName, 'しまへ ようこそ！',
      `${to}しまの ポストだよ。\nクイズを がんばると、しまの なかまから おてがみが とどくよ。\nたのしみに まっててね！\nルナより`));
    birthdayLetter();
    return { letters: out, marks: next, gifts };
  }

  birthdayLetter();

  // ── 月がわり：しゅやくが かわったら、あたらしい子と まえの子から 1つうずつ ──
  if (x.currentMonth && !marks.month) {
    next.month = x.currentMonth;   // この しくみが できる前からの セーブは 覚えるだけ
  } else if (x.currentMonth && marks.month && x.currentMonth > marks.month) {
    const prev = marks.month;
    const cur = x.currentMonth;
    next.month = cur;
    newMonth = cur;
    const news = x.friends.filter((f) => f.month === cur);
    const olds = x.friends.filter((f) => f.month === prev);
    const names = (fs: Friend[]) => fs.map((f) => f.name).join('と ');
    if (news.length) {
      const f = news[0];
      out.push(mk(f.char, f.name, `🎉 ${monthNum(cur)}月の なかまが きたよ！`,
        `${to}きょうから この しまで くらす ${names(news)}だよ。
` +
        `${f.monthLabel || `${monthNum(cur)}月`}の クイズを とくと、ぼくたちが そだつよ。
` +
        `いっしょに がんばろうね！
${f.name}より`));
    }
    if (olds.length) {
      const f = olds[0];
      out.push(mk(f.char, f.name, `${monthNum(prev)}月は ありがとう`,
        `${to}${monthNum(prev)}月は いっしょに がんばってくれて ありがとう！
` +
        `これからは ${names(olds)}も しまの じゅうにんだよ。
` +
        `ときどき あそびに いくから、みつけたら こえを かけてね。
${f.name}より`));
    }
    const photo = `fn_photo_${prev}`;
    if (olds.length && (x.stampDaysOf?.(prev) ?? 0) >= PHOTO_STAMP_DAYS) {
      gifts.push(photo);
      out.push(mk(LUNA.from, LUNA.fromName, `🖼️ ${monthNum(prev)}月の きねんしゃしん`,
        `${to}${monthNum(prev)}月も よく がんばったね！
${names(olds)}と とった しゃしんを おくるよ。
` +
        `「かぐ」から しまにも おうちにも かざれるよ。
ルナより`));
    }
  }

  for (const f of x.friends) {
    const before = marks.lv[f.id];
    if (before !== undefined && f.level > before) {
      out.push(mk(f.char, f.name, `${f.name}から おてがみ`,
        `${to}${f.monthLabel}の ${f.catLabel}の もんだい、がんばってくれて ありがとう！\n` +
        `${f.name}は Lv.${f.level}${f.levelName ? `「${f.levelName}」` : ''}に なれたよ。\n` +
        `つぎも いっしょに がんばろうね。\n${f.name}より`));
    }
    next.lv[f.id] = Math.max(before ?? 0, f.level);
    if (f.total > 0 && f.n >= f.total && !marks.full[f.id]) {
      out.push(mk(f.char, f.name, '🎉 ぜんぶ ⭐ おめでとう！',
        `${to}${f.monthLabel}の ${f.catLabel}の もんだいを ぜんぶ ⭐かんぺきに したんだね！\n` +
        `ほんとうに すごいよ。${f.name}は とっても うれしい！\nしまで いっしょに おいわいしよう。\n${f.name}より`));
      next.full[f.id] = true;
    }
  }

  for (const d of [7, 14, 20]) {
    const key = `${x.ym}:${d}`;
    if (x.stampCount >= d && !next.stamp.includes(key)) {
      out.push(mk(LUNA.from, LUNA.fromName, `スタンプ ${d}こ！`,
        `${to}こんげつ ${d}にちも クイズを がんばったね！\nしまの 🗓️ から ごほうびを うけとってね。\nルナより`));
      next.stamp.push(key);
    }
  }
  if (x.stampCount >= 3 && !next.stamp.includes(`${x.ym}:3`)) next.stamp.push(`${x.ym}:3`);

  // ハロウィン：きかんに はじめて島を ひらいたとき（1年に1回）
  const year = String(now.getFullYear());
  if (x.halloween && next.halloween !== year) {
    out.push(mk(LUNA.from, LUNA.fromName, '🎃 ハロウィンが はじまったよ！',
      `${to}10がつ31にちまで、しまは ハロウィンだよ。\nゆうがたと よるに みんなを タップしてみてね。\n「トリック・オア・トリート！」で おかしが もらえるかも？\nルナより`));
    next.halloween = year;
  }

  // しゅうかくさい：きかんに はじめて島を ひらいたとき（1年に1回）
  if (x.harvest && next.harvest !== year) {
    out.push(mk(LUNA.from, LUNA.fromName, '🌾 あきの しゅうかくさいが はじまったよ！',
      `${to}11がつ30にちまで、しまは しゅうかくさい！
クイズを 5もん やった日は「まめクイズ」に ちょうせんして みのり🌾を あつめよう。
はたけで とれた ものを おそなえしても 🌾が ふえるよ。
🌾30で しょうごう「しゅうかく めいじん」！ 11がつ23にちは 🌾が 2ばいだよ。
ルナより`));
    next.harvest = year;
  }

  // おもちゃこうじょう：きかんに はじめて島を ひらいたとき（1年に1回）
  if (x.kojo && next.kojo !== year) {
    out.push(mk(LUNA.from, LUNA.fromName, '🎅 サンタの おもちゃこうじょうが ひらいたよ！',
      `${to}12がつ24にちまで、サンタさんの おもちゃづくりを てつだってね。
クイズを 5もん やった日は「まめクイズ」（雲と雨・工業・鉱産資源）で ぶひん⚙️を あつめよう。
クイズで 単元を クリアした日は「こうじょうの しごと」で ⚙️が もっと ふえるよ。
⚙️10で おもちゃばこ、20で きしゃ、30で しょうごう「おもちゃ しょくにん」！
テストの まえの日（12がつ13にち・17にち）は ⚙️が 2ばいだよ。
ルナより`));
    next.kojo = year;
  }

  // ねんがじょう だいさくせん：きかんに はじめて島を ひらいたとき（1年に1回）
  if (x.nenga && next.nenga !== year) {
    out.push(mk('pigeon', 'クルル', '🎍 あけまして おめでとう！ てつだって！',
      `${to}ねんがじょうが 山のように とどいて、ぼくだけじゃ くばりきれないよ〜！
クイズを 5もん やった日は「まめクイズ」（通信・貿易・電力）で ✉️を あつめてね。
単元を クリアした日は「そくたつ」で もっと ふえるよ。
あつめた ✉️を なかまに とどけると、おへんじが もらえるんだ。
1がつ7にちまでは おみくじも ひけるよ。1がつ3にちまでは まめクイズの ✉️が 2ばい！
1がつ31にちまで、よろしくね！
クルルより`));
    next.nenga = year;
  }

  // 名探偵あんり：あたらしい じけんが ひらいたら（1じけん 1かい）
  const told = next.detective ?? [];
  const fresh = (x.detectiveOpen ?? []).filter((n) => !told.includes(n));
  if (fresh.length) {
    const c = CASES.find((k) => k.no === Math.max(...fresh));
    if (c) {
      out.push(mk(LUNA.from, LUNA.fromName, `🚨 じけんです！「${c.title}」`,
        `${to}たいへん！ ${c.headline}
めいたんていの でばん だよ。
しまの「🔍 名探偵あんりの じけんぼ」から そうさしてね。
（その日 クイズを 5もん やると そうさ できるよ）
ルナより`));
    }
    next.detective = [...told, ...fresh];
  }

  // もしの しま：テストの 3日まえに うかんだら（1テスト 1かい）
  for (const mo of x.moshiOpen ?? []) {
    if ((next.moshi ?? []).includes(mo.key)) continue;
    out.push(mk(LUNA.from, LUNA.fromName, mo.extra ? `🎯 もしの しまに「${mo.name}」が とどいたよ！` : '📝 もしの しまが うかんできたよ！',
      mo.extra
        ? `${to}まちがえやすい ところを あつめた とくべつな もしだよ。
しまの 左下の うみの「もしの しま」で ちょうせんできるよ（あと ${mo.diff}にち）。
8わり こえるたびに 🪙${mo.rewards?.[0] ?? 40}まい！ にがてを やっつけよう。
ルナより`
        : `${to}${mo.name}まで ${mo.diff === 0 ? 'きょうが ほんばん' : `あと ${mo.diff}にち`}！
しまの 左下の うみに「もしの しま」が うかんだよ。
テストの はんいの もんだいに ちょうせんして、8わり こえるたびに メダル！\nふつうは 🪙80まい、かこもん いりの チャレンジは 🪙120まい だよ。
ルナより`));
    next.moshi = [...(next.moshi ?? []), mo.key].slice(-12);
  }

  // おしらせ：まだ とどけていない ものを 1かいずつ
  for (const n of NEWS) {
    if ((next.news ?? []).includes(n.id)) continue;
    out.push(mk(LUNA.from, LUNA.fromName, n.title, to + n.body));
    next.news = [...(next.news ?? []), n.id];
  }

  // としょかんの 新作：NOVELS に 本を たすと 1かいだけ おしらせが とどく
  let newNovel: Novel | undefined;
  for (const n of NOVELS) {
    const id = `novel-${n.id}`;
    if ((next.news ?? []).includes(id)) continue;
    out.push(mk(LUNA.from, LUNA.fromName, '📚 としょかんに しんさくが とどいたよ！',
      `${to}あたらしい おはなし『${novelPlainTitle(n)}』が、としょかんの「よみもの」の たなに ならんだよ。\n${x.hasLibrary ? 'となりの しまの としょかんで よんでみてね。' : 'としょかんを たてると よめるよ。'}\nルナより`));
    next.news = [...(next.news ?? []), id];
    newNovel = newNovel ?? n;
  }

  // 日曜日：その週の まとめ（1週間に1回）
  const today = dateKey(now);
  if (now.getDay() === 0 && next.weekly !== today) {
    const k = x.weekDays;
    const msg = k >= 7 ? 'まいにち がんばったね！ ほんとうに すごい！'
      : k >= 4 ? 'たくさん がんばったね！ そのちょうし！'
      : k >= 1 ? 'がんばったね！ らいしゅうは もう1にち ふやしてみよう。'
      : 'らいしゅうは いっしょに がんばろうね。まってるよ。';
    out.push(mk(LUNA.from, LUNA.fromName, 'こんしゅうの がんばり',
      `${to}こんしゅうは ${k}にち クイズを がんばったよ（スタンプ ${k}こ）。\n${msg}\nルナより`));
    next.weekly = today;
  }

  return { letters: out, marks: next, gifts, newMonth, newNovel };
}
