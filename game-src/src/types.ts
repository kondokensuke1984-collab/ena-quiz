import type { Request } from './lib/talk';
import type { CharKey } from './lib/chars';
import type { NengaSave } from './lib/nenga';

export type PlayerKey = 'anri' | 'rino' | 'mitsuki' | 'kensuke' | 'yusei';
/** クイズアプリの がっこう（ena／栄光／2年生） */
export type School = 'ena' | 'eikoh' | 'g2' | 'kenchiku';
export type Stage = 'egg' | 'baby' | 'teen' | 'adult';
export type Slot = 'weapon' | 'shield' | 'costume' | 'hat';
export type Mood = 'egg' | 'happy' | 'hungry' | 'down';
export type Screen = 'island' | 'shop' | 'battle';

/** 島のなかの位置。0..1 の割合で持つので、あとで島を広げても壊れない */
export interface Pos {
  x: number;
  y: number;
}

export interface MonsterState {
  charKey: CharKey | null; // 孵化した瞬間に決まる。null＝まだたまご
  stage: Stage;
  exp: number;
  fullness: number;        // ★lastFedAt 時点の満腹度。現在値は displayFullness() で導出する
  lastFedAt: number;       // epoch ms。0 ＝ まだ一度もあげていない
  hatchFeeds: number;      // 孵化までのごはん回数
  pos: Pos;
  wander: Pos;             // うろうろ移動の目的地
  petDay?: string;         // なでた日（dateKey）。日がかわれば pats は 0 とみなす
  pats?: number;           // その日になでた回数
}

/** 島の場所。main＝いまの島、east＝となりの島、house＝おうちの中、school＝がっこうの きょうしつ */
export type Area = 'main' | 'east' | 'nov' | 'jan' | 'house' | 'school' | 'moon' | 'mars' | 'sun';
/** ロケットで おりて あるける ほし */
export type Planet = 'moon' | 'mars' | 'sun';

export interface PlacedFurniture {
  uid: string;
  id: string;
  x: number;
  y: number;
  area?: Area;   // ないものは main（エリアを作る前に置いた家具）
}

/** 教科キャラと あそんだ記録（char キーごと。月をまたいで引きつぐ） */
export interface FriendPlay {
  pts: number;          // なかよしポイント（♥の元）
  day: string;          // today を数えている日（YYYY-MM-DD）
  today: number;        // その日に あげたプレゼントの数
  wear: string | null;  // つけている きせかえ（fwear のID）
  followOff?: boolean;  // true＝なかよし♥3いじょうでも ついてこない（プレイヤーが選んだ）
}

/** キャラからの おてがみ */
export interface Letter {
  id: string;
  from: string;       // CharKey（ルナは 'luna'）
  fromName: string;
  title: string;
  body: string;
  at: number;
  read: boolean;
}

/** 手紙を出すかどうかを決めるための「前回の記録」 */
export interface LetterMarks {
  init: boolean;                    // はじめての記録（ここでは手紙を出さずに覚えるだけ）
  lv: Record<string, number>;       // friend.id → 前回のLv
  full: Record<string, boolean>;    // friend.id → ぜんぶ⭐のお祝いずみ
  stamp: string[];                  // 'YYYY-M:7' スタンプのお祝いずみ
  weekly: string;                   // 最後に週のまとめを出した日（YYYY-M-D）
  halloween?: string;               // ハロウィンの手紙を出した年
  birthday?: string;                // おたんじょうびの手紙を出した年
  month?: string;                   // 最後に見た「しゅやくの 月」（YYYYMM）。かわったら ひっこしの手紙
  detective?: number[];             // 名探偵あんり：ひらいたと 手紙で しらせた じけん
  harvest?: string;                 // しゅうかくさい：はじまりの 手紙を 出した 年
  kojo?: string;                    // おもちゃこうじょう：はじまりの 手紙を 出した 年
  nenga?: string;                   // ねんがじょう：はじまりの 手紙を 出した 年
  moshi?: string[];                 // もしの しま：うかんだと 手紙で しらせた テスト（TEST_KEYS の key）
  news?: string[];                  // 1かいだけの おしらせ（NEWS の id）
}

export interface SaveV1 {
  v: 1;
  rev: number;               // 書いた回数。ほかの画面が あとから書いていたら 上書きしないための しるし
  createdAt: number;
  player: PlayerKey | null;   // null＝まだ主人公を選んでいない
  school: School | null;   // クイズアプリの がっこう（lib/school.ts）。あんり・りの・ゆうせいは きまり
  pos: Pos;                   // 主人公の立ち位置
  monster: MonsterState;
  inventory: Record<string, number>;  // 消費アイテム（エサ・おやつ）
  owned: string[];                    // 一度きりの持ち物（装備・きせかえ・家具）
  equipped: Record<Slot, string | null>;
  playerWear: string | null;          // しゅじんこうが つけている きせかえ（fwear のID。なかまと おなじ 品を 同時に つけられる）
  placed: PlacedFurniture[];          // 島に置いた家具
  titles: string[];
  battle: { wins: number; losses: number; lastAt: number };
  buildings: string[];                        // 建てた建物（BUILD_ORDER の順）
  friendsPlay: Record<string, FriendPlay>;    // キー＝CharKey
  stampClaims: string[];                      // 'YYYY-M:日数' うけとった スタンプのごほうび
  letters: Letter[];                          // 新しい順。最大30通
  letterMarks: LetterMarks;
  lastChest: string;                          // たからばこを あけた日（YYYY-M-D）
  area: Area;                                 // いま いる場所（pos はこの場所での立ち位置）
  room: { wall: string; floor: string };      // おうちの かべがみ・ゆか
  fish: FishLog;                              // つりの きろく
  farm: { plots: (FarmPlot | null)[]; dex: string[]; flowers: string[] };  // はたけ 9まい（よこ3×たて3）・しゅうかくした たね・はなを しらべた たね
  treats: { day: string; got: string[] };     // ハロウィンで おかしを くれた子（その日）
  stars: { dex: string[] };                   // てんもんだいで みつけた星座ID
  moon: { lastOffer: string };                // おだんごを おそなえした日（YYYY-M-D）
  openingSeen: boolean;                       // はじまりの ものがたり（オープニング）を 見た
  detective: { solved: number[]; found: Record<string, string[]>; hint: Record<string, number> };  // 名探偵あんり：とけた じけん・みつけた しょうこ・つかった ヒント
  organ: { played: string[] };                // オルガンの れんしゅうで さいごまで ひけた曲ID
  micro: { dex: string[]; day: string; today: number; ready: boolean };
  imo: { dex: string[]; day: string; served: number };  // やきいも やたい：やけた しゅるい・きょう きた おきゃくさんの数  // けんびきょう：みつけた プランクトンID・きょう とうろくした数・じゅんびの てじゅんを 1回 できた
  suisan: SuisanSave;  // モクタの ぎょこうづくり：クリアしたステージID・あそんだ回数・水あげ(万円)・いけす・放流・ずかん・さかなすくいの best
  forestry: { cleared: string[]; plays: number };  // モクタの もりづくり：クリアした森ID・あそんだ回数
  zukei: { cleared: string[]; plays: number; stars: Record<string, number> };     // ずけいこうぼう：クリアしたステージID・あそんだ回数
  jan: { cleared: string[]; plays: number };       // 1月の しま：クリアした ステージID・あそんだ回数
  tane: { cleared: string[]; plays: number };      // たねの けんきゅうじょ：クリアしたステージID・あそんだ回数
  arbor: { dex: string[]; day: string; gathered: number; rested: boolean; tea: boolean; talked: number };
  snow: { dex: string[]; day: string; made: number };  // ゆきの こや：つくれた ゆきだるまID・きょう つくった かず
  xtree: { dex: string[]; day: string; given: number };  // クリスマスツリー ひろば：くばった プレゼントID・きょう くばった かず  // もみじの あずまや：あつめた おちばID・きょうの おちばひろい／ひとやすみ／おちゃ／かいぎの かいすう
  space: { dex: string[]; day: string; trips: number; moonStone: string; marsStone: string; sunStone: string; sunSeen: string[] };  // sun＝たいようの せいれいで ひろった ひかりの たまの日・みつけた ものID
  usagi: { talked: string; home: boolean };   // 🐰 もちつきうさぎ：さいごに はなした日・ちきゅうに きたか（なかよし度は friendsPlay.mochiusa）  // うちゅうりょこう：いった いきさきID・きょう とんだ かいすう・月／火星で いしを ひろった日
  talk: { day: string; talked: string[]; req: Request | null; done: boolean };
  xmas: { pts: number; day: string; hung: boolean; gifted: number; wish?: string; wishAt?: number };  // クリスマス：ツリーの かざりの かず・その日 かざりつけした か・その日 サンタに わたした プレゼントの数
  wishes: { day: string; claimed: boolean; streak: number; last: string };  // 毎日の おねがいボード：きょうの ごほうびを もらった日・つづけた日数・さいごに もらった日
  novels: Record<string, { ep: number; pos: number; done: number[] }>;  // としょかんの よみもの：本ID → しおり（話・スクロール）・クイズまで おわった話
  nenga: NengaSave;  // ねんがじょう だいさくせん（2027年1月・lib/nenga.ts）
  kojo: { pts: number; day: string; quiz: Record<string, boolean>; worked: number };  // おもちゃこうじょう：あつめた ぶひん・その日の まめクイズ・その日 しごとで もらった ぶひん
  harvest: { pts: number; day: string; quiz: Record<string, boolean>; offered: number };  // しゅうかくさい：あつめた みのり・その日の まめクイズ（問題ID→せいかい）・その日 おそなえした数  // なかまの おしゃべり：その日 はなした子（なかよし+1は 1日1回）・きょうの おねがい・かなえたか
}

export interface FishLog {
  day: string;                    // today を数えている日（YYYY-M-D）
  today: number;                  // その日に つりをした回数
  caught: Record<string, number>; // 魚ID → つった数
  big: Record<string, number>;    // 魚ID → いちばん大きい cm
}

export interface FarmPlot {
  seed: string;     // たねの ID
  at: string;       // うえた日（YYYY-M-D）
  watered: string;  // さいごに みずをあげた日
  wetAt?: string;   // はじめて みずをあげた日（はつがは ここから数える）
  wetDays?: number; // みずを あげた日の数
  fert?: ('n' | 'p' | 'k')[]; // あげた ひりょう
  box?: boolean;    // はこを かぶせて 日光を さえぎる じっけん
}

export type ItemKind =
  | 'food' | 'snack' | 'gun' | 'shield' | 'costume' | 'hat' | 'furniture'
  | 'building' | 'gift' | 'fwear'
  | 'indoor' | 'wall' | 'floor' | 'seed' | 'fert' | 'classroom';

export interface Item {
  id: string;
  kind: ItemKind;
  name: string;
  emoji: string;
  price: number;
  desc: string;
  once?: boolean;     // 一度買えば十分なもの（装備・きせかえ・家具）
  fullness?: number;  // エサ：満腹度の回復量
  exp?: number;       // エサ・おやつ：経験値
  power?: number;     // 銃：攻撃力
  reduce?: number;    // 盾：追加の軽減率
  heal?: number;      // 盾：守ったときの追加回復
  love?: number;      // プレゼント：なかよしポイント
  season?: number;    // 季節の品：この月（1..12）のあいだだけ ショップに並ぶ
  seasonAlso?: number[]; // 季節の品：season のほかにも 並ぶ月（サツマイモの なえは 10月から）
  reward?: boolean;   // スタンプのごほうび（ショップでは売らない）
  anywhere?: boolean; // そとにも おうちの中にも 置ける家具
  alsoHouse?: boolean; // きょうしつの かぐだけど おうちの中にも 置ける（オルガン）
  builtin?: boolean;  // はじめから もっている（かべがみ・ゆかの さいしょの1つ）
  crop?: string;      // たね：とれる プレゼントの ID（2つ）
}

/** いけすの さかな：g＝せいちょう(0〜100)を t の時点で 記録。sick＝赤潮に なった時刻(0＝げんき)、fed＝さいごに えさを あげた時刻 */
export interface SuisanFish { sp: string; g: number; t: number; sick: number; fed: number; md?: 'farm' | 'stock'; pl?: string }
export interface SuisanSave {
  cleared: string[]; plays: number;
  coin: number;                              // 水あげ（万円）。メダルとは べつ
  pond: SuisanFish[];                        // 養殖：いけすで そだてている さかな
  sea: { sp: string; t: number; pl?: string }[];          // 栽培：海に 放流して まっている さかな（t＝放流した時刻）
  dex: string[];                             // そだてて うれた しゅるい
  scoopBest: number;                         // さかなすくいの さいこう てん
  portDex: string[];                         // しゅっこうで つった「港:さかな」（例 choshi:saba）。どの港で なにが とれるかの ずかん
}
