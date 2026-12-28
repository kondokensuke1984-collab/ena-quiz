import React, {
  createContext, useCallback, useEffect, useMemo, useReducer, useRef, useState,
} from 'react';
import type { Area, Item, Letter, LetterMarks, Planet, PlayerKey, Pos, SaveV1, School, Screen, Slot } from '../types';
import { publishSchool, resolveSchool } from '../lib/school';
import { sfx, unlockAudio } from '../lib/sound';
import { freshSave, isSaveKey, lastRestored, loadSave, newerSaveFound, persist, storedRev } from '../lib/save';
import { earnedTotal, grantBonus, isMedalKey } from '../lib/medals';
import { findSecret } from '../lib/secret';
import { claimSoccerResults, SOCCER_REWARD_ITEMS, type SoccerClaim } from '../lib/soccer';
import { isSpentKey, loadSpent, spend, type SpendLedger, type SpendResult } from '../lib/spend';
import { feed, levelOf, stageOf as monsterStageOf, PET_EXP, PET_PER_DAY } from '../lib/monster';
import {
  isConsumable, ITEM_BY_ID, WHEEL_TITLE,
  FAVORITE, GIFTS_PER_DAY, heartsOf, stampRewardsFor, EVERYDAY_GIFTS, nextBuildId, withBonus, BUILD_BONUS, ALL_BUILDINGS,
} from '../lib/items';
import { FISH_PER_DAY, FISH_REWARDS, FISH_STUDY_BONUS } from '../lib/fish';
import { harvestOf, isRipe, plantOf, stageOf } from '../lib/farm';
import { FERT_OF, PLANT_BY_SEED, PLANT_REWARDS } from '../lib/plants';
import { dateKey } from '../lib/study';
import { makeRequest } from '../lib/talk';
import { type Constellation, STAR_REWARDS, tonightConstellation } from '../lib/stars';
import { isNearFull, moonAge, moonName } from '../lib/sky';
import { LUNA, mk as mkLetter } from '../lib/letters';
import { CASES, DETECTIVE_REWARDS, DETECTIVE_TITLE } from '../lib/detective';
import { HARVEST_GOAL, HARVEST_REWARDS, HARVEST_TITLE, OFFER_PER_DAY, QUIZ_PER_DAY } from '../lib/harvest';
import { KOJO_GOAL, KOJO_REWARDS, KOJO_TITLE, QUIZ_PER_DAY as KOJO_QUIZ, WORK_PER_DAY } from '../lib/kojo';
import { seasonNow } from '../lib/items';
import { drawKuji, EXPRESS_PER_DAY, inHand, KUJI_BONUS, NENGA_REWARDS, NENGA_TITLE, nengaOn, QUIZ_PER_DAY as NENGA_QUIZ, type NengaSave } from '../lib/nenga';
import { allDone, STREAK_BONUS_EVERY } from '../lib/wishes';
import { GIFT_PER_DAY, XMAS_GOAL, XMAS_REWARDS, XMAS_TITLE } from '../lib/xmas';
import { ORGAN_TITLE, SONGS } from '../lib/songs';
import { ENTRY } from '../lib/island';
import { spotInArea } from '../components/BuildingSVG';
import { IMO_BY_ID, IMO_PER_DAY, IMO_REWARDS } from '../lib/yakiimo';
import { FOREST_BY_ID } from '../lib/forestry';
import { STAGE_BY_ID as ZUKEI_STAGE_BY_ID, type StageId as ZukeiStageId } from '../lib/zukei';
import { STAGE_BY_ID as TANE_STAGE_BY_ID, type StageId as TaneStageId } from '../lib/tane';
import { JAN_STAGE_BY_ID, janGains, type JanStageId } from '../lib/jan';
import { STAGE_BY_ID } from '../lib/suisan';
import { ARBOR_REWARDS, GATHER_PER_DAY, TALK_PER_DAY, arborToday, rollLeaf, type Leaf } from '../lib/arbor';
import { GIVE_PER_DAY, XTREE_REWARDS, xtreeToday } from '../lib/xtree';
import { SNOW_PER_DAY, SNOW_REWARDS, snowToday } from '../lib/snowman';
import { USAGI_KEY } from '../lib/usagi';
import { DEST_BY_ID, DESTS, SPACE_REWARDS, SPACE_TITLE, STONE_FOOD, SUN_TITLE, TRIPS_PER_DAY, TRIPS_STUDY_BONUS, openDests } from '../lib/space';
import { MICRO_TITLE, PLANKTON, PLANKTON_PER_DAY, PLANKTON_REWARDS, PLANKTON_STUDY_BONUS } from '../lib/plankton';

/** プレゼントの結果。IslandScreen がハートとふきだしを出すのに使う */
export interface GiftResult {
  favorite: boolean;
  gained: number;
  heartsBefore: number;
  heartsAfter: number;
}

function todayStr(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

export interface Toast {
  id: number;
  text: string;
  tone: 'ok' | 'ng';
}

interface State {
  save: SaveV1;
  earned: number;
  spent: SpendLedger;
  screen: Screen;
  now: number;
  toast: Toast | null;
}

type Action =
  | { type: 'REFRESH_MEDALS' }
  | { type: 'SET_SAVE'; save: SaveV1 }
  | { type: 'UPDATE_SAVE'; fn: (s: SaveV1) => SaveV1 }
  | { type: 'GO'; screen: Screen }
  | { type: 'TICK'; now: number }
  | { type: 'TOAST'; text: string; tone?: 'ok' | 'ng' }
  | { type: 'CLEAR_TOAST' };

function initialState(): State {
  return {
    save: loadSave(),
    earned: earnedTotal(),
    spent: loadSpent(),
    screen: (location.hash.replace('#', '') as Screen) || 'island',
    now: Date.now(),
    toast: null,
  };
}

// ★reducer のなかで localStorage に書かないこと。
//   StrictMode では reducer が二重に呼ばれうるので、書き込むと二重消費になる。
function reducer(state: State, action: Action): State {
  switch (action.type) {
    // メダルの残高だけ読み直す。★セーブは読み直さない
    //   （保存前の変更を localStorage の古い内容で上書きしてしまうため）
    case 'REFRESH_MEDALS':
      return { ...state, earned: earnedTotal(), spent: loadSpent() };
    case 'SET_SAVE':
      return { ...state, save: action.save };
    // ★同じタイミングで2回以上セーブを更新しても打ち消し合わないよう、関数で渡して順に適用する
    case 'UPDATE_SAVE':
      return { ...state, save: action.fn(state.save) };
    case 'GO':
      return { ...state, screen: action.screen };
    case 'TICK':
      return { ...state, now: action.now };
    case 'TOAST':
      return { ...state, toast: { id: Date.now(), text: action.text, tone: action.tone ?? 'ok' } };
    case 'CLEAR_TOAST':
      return { ...state, toast: null };
    default:
      return state;
  }
}

export interface HarvestGot { got: number; pts: number; rewards: string[]; title: string | null }

/** みのりが before → after に なったときに もらえる ごほうびと しょうごう */
function harvestGains(s: SaveV1, before: number, after: number): { rewards: string[]; title: string | null } {
  const rewards = HARVEST_REWARDS.filter((r) => before < r.at && after >= r.at && !s.owned.includes(r.item)).map((r) => r.item);
  const title = before < HARVEST_GOAL && after >= HARVEST_GOAL && !s.titles.includes(HARVEST_TITLE) ? HARVEST_TITLE : null;
  return { rewards, title };
}
function withHarvest(s: SaveV1, r: { rewards: string[]; title: string | null }): SaveV1 {
  return {
    ...s,
    owned: [...s.owned, ...r.rewards.filter((x) => !s.owned.includes(x))],
    titles: r.title && !s.titles.includes(r.title) ? [...s.titles, r.title] : s.titles,
  };
}

export interface KojoGot { got: number; pts: number; rewards: string[]; title: string | null }
/** ぶひんが before → after に なったときに もらえる おもちゃと しょうごう */
function kojoGains(s: SaveV1, before: number, after: number): { rewards: string[]; title: string | null } {
  const rewards = KOJO_REWARDS.filter((r) => before < r.at && after >= r.at && !s.owned.includes(r.item)).map((r) => r.item);
  const title = before < KOJO_GOAL && after >= KOJO_GOAL && !s.titles.includes(KOJO_TITLE) ? KOJO_TITLE : null;
  return { rewards, title };
}

export interface NengaGot { got: number; rewards: string[]; title: string | null }
/** ねんがじょうの ようすが かわったときに もらえる ごほうび（あつめた かず）と しょうごう（ぜんいんに とどけた） */
function nengaGains(s: SaveV1, after: NengaSave, all: string[] = []): { rewards: string[]; title: string | null } {
  const rewards = NENGA_REWARDS.filter((r) => after.pts >= r.at && !s.owned.includes(r.item)).map((r) => r.item);
  const full = all.length > 0 && all.every((c) => after.sent.includes(c));
  return { rewards, title: full && !s.titles.includes(NENGA_TITLE) ? NENGA_TITLE : null };
}

export interface XmasGot { pts: number; rewards: string[]; title: string | null }

/** クリスマスの かざりが before → after に なったときに もらえる ごほうびと しょうごう */
function xmasGains(s: SaveV1, before: number, after: number): { rewards: string[]; title: string | null } {
  const rewards = XMAS_REWARDS.filter((r) => before < r.at && after >= r.at && !s.owned.includes(r.item)).map((r) => r.item);
  const title = before < XMAS_GOAL && after >= XMAS_GOAL && !s.titles.includes(XMAS_TITLE) ? XMAS_TITLE : null;
  return { rewards, title };
}

export interface GameApi {
  save: SaveV1;
  balance: number;
  earned: number;
  spentTotal: number;
  screen: Screen;
  now: number;
  toast: Toast | null;
  go(screen: Screen): void;
  /** school はけんすけ・みつきのときだけ使う（ほかはキャラで きまる） */
  pickPlayer(player: PlayerKey, school?: School): void;
  setSchool(school: School): void;
  setPos(pos: Pos): void;
  setMonsterPos(pos: Pos, wander?: Pos): void;
  buy(item: Item): void;
  feedMonster(itemId: string): void;
  /** ペットを なでる（1日 PET_PER_DAY かいまで）。のこり回数を かえす（-1＝たまご・もう なでられない） */
  petMonster(): { ok: boolean; left: number; leveledUp: boolean };
  equip(slot: Slot, itemId: string | null): void;
  /** しゅじんこうに きせかえ（fwear）を つける。null で はずす */
  dressPlayer(wearId: string | null): void;
  placeFurniture(itemId: string, x: number, y: number, area?: Area): void;
  /** 場所を移る。pos は移った先での立ち位置 */
  goArea(area: Area, pos: Pos): void;
  setRoom(part: 'wall' | 'floor', id: string): void;
  moveFurniture(uid: string, x: number, y: number): void;
  storeFurniture(uid: string): void;
  resetAll(): void;
  showToast(text: string, tone?: 'ok' | 'ng'): void;
  build(itemId: string): void;
  /** その日にあと何回プレゼントをあげられるか */
  giftsLeft(charKey: string): number;
  giveGift(charKey: string, friendName: string, itemId: string): GiftResult | null;
  dressFriend(charKey: string, wearId: string | null): void;
  /** ついてくる／ついてこないを切りかえる（♥3いじょうの子だけ意味がある） */
  toggleFollow(charKey: string): void;
  /** オープニングを 見おわった */
  markOpeningSeen(): void;
  /** としょかんの よみもの：しおりを はさむ（done＝クイズまで おわった話） */
  markNovel(id: string, m: { ep?: number; pos?: number; done?: number }): void;
  /** 名探偵あんり：しょうこを みつけた */
  detectiveFound(no: number, id: string): void;
  /** 名探偵あんり：ヒントを 1つ ひらく */
  detectiveHint(no: number): void;
  /** 名探偵あんり：じけん かいけつ。もらえた プレゼント・ごほうび・しょうごう */
  solveCase(no: number): { gift: string; reward: string | null; title: string | null } | null;
  /** しゅうかくさい：まめクイズに こたえた（day＝その日、gain＝せいかいの ときの みのり）。もう こたえた 問題なら null */
  harvestAnswer(day: string, qid: string, correct: boolean, gain: number): HarvestGot | null;
  /** クリスマス：かざりつけ（その日 1かい・かざり +1）。できないときは null */
  /** サンタさんに おくった おねがいを きろくする（さいごの 1つ） */
  saveSantaWish(text: string): void;
  xmasHang(day: string): XmasGot | null;
  /** クリスマス：プレゼントを サンタの ふくろに（1日2こまで・かざり +1）。できないときは null */
  xmasGift(day: string, itemId: string): XmasGot | null;
  /** しゅうかくさい：はたけの ものを 1こ おそなえ（みのり +1）。できないときは null */
  harvestOffer(day: string, itemId: string): HarvestGot | null;
  /** おもちゃこうじょう：まめクイズに こたえた。もう こたえた 問題なら null */
  kojoAnswer(day: string, qid: string, correct: boolean, gain: number): KojoGot | null;
  /** おもちゃこうじょう：きょうの しごと（単元クリアの 教科ぶん ぶひん。1日1かい） */
  kojoWork(day: string, n: number): KojoGot | null;
  /** ねんがじょう：まめクイズに こたえた。もう こたえた 問題なら null */
  nengaAnswer(day: string, qid: string, correct: boolean, gain: number): NengaGot | null;
  /** ねんがじょう：そくたつ（その日 クリアした 教科の かずまで。あとから ふえた ぶんも もらえる） */
  nengaExpress(day: string, n: number): NengaGot | null;
  /** ねんがじょう：なかまに 1つう とどける（all＝いま いる なかま ぜんいん） */
  nengaSend(char: string, all: string[]): NengaGot | null;
  /** おみくじを ひく（1日1かい） */
  nengaKuji(day: string): void;
  /** おみくじの ラッキー教科を クリアした ボーナス（1日1かい） */
  nengaKujiBonus(day: string): NengaGot | null;
  /** オルガンの れんしゅうで 1きょく ひけた。はじめての曲なら true、ぜんぶ そろったら title も */
  markSongPlayed(id: string): { first: boolean; title: string | null };
  /** けんびきょう：きょう あと何回 ずかんに のせられるか */
  microLeft(studied: boolean): number;
  /** けんびきょう：プランクトンを ずかんに のせる（はじめての ものだけ 回数を つかう）。null＝きょうは もう のせられない */
  markPlankton(id: string, studied: boolean): { isNew: boolean; reward: string | null; title: string | null } | null;
  /** けんびきょう：じゅんびの てじゅんを 1回 できた */
  setMicroReady(): void;
  /** まいにちスタンプの ごほうびを うけとる。うけとったものの説明を返す */
  claimStamp(ym: string, days: number): string | null;
  /** がっこうの けいじばんの ひみつの あいことば。ok＝もらえた（n枚）／already＝もう もらった／ng＝ちがう */
  claimSecret(input: string): Promise<{ r: 'ok' | 'already' | 'ng'; n: number }>;
  /** サッカーの しあいの ごほうびを うけとる（メダル・はじめての ゆうしょうの 品）。なにも なければ null */
  claimSoccer(): (SoccerClaim & { items: string[] }) | null;
  /** たからばこを あける（その日1回）。出たプレゼントのID */
  openChest(day: string): string | null;
  /** 🌕🔴 月・火星で いしを ひろう（ほしごとに 1日1回・うちゅうしょく STONE_FOOD）。ひろえたら true */
  pickPlanetStone(planet: Planet, day: string): boolean;
  /** ☀️ たいようで みつけた ものを きろく。ぜんぶ（total）そろったら しょうごう */
  seeSun(id: string, total: number): { isNew: boolean; done: boolean };
  /** 🐰 もちつきうさぎと はなす。その日 はじめてなら なかよし +1 して あたらしい ♥の かずを かえす（2かいめ いこうは null） */
  talkUsagi(day: string): { heartsBefore: number; heartsAfter: number } | null;
  /** 🐰 ちきゅうに つれていく（true）／月で まっててもらう（false） */
  setUsagiHome(home: boolean): void;
  /** gifts＝いっしょに とどく 家具（月の きねんしゃしん など） */
  deliverLetters(letters: Letter[], marks: LetterMarks, gifts?: string[]): void;
  readLetter(id: string): void;
  /** きょう あと何回 つれるか（studied＝きょう クイズを5もん やった） */
  fishLeft(studied: boolean): number;
  /** つれた さかなを きろくする。ずかんの ごほうびが あれば その家具ID */
  landFish(fishId: string, cm: number, studied: boolean): { isNew: boolean; best: boolean; reward: string | null } | null;
  plantSeed(plot: number, seedId: string): void;
  /** みずやり（1日1回）。はつがの スタートと 成長の 水の日数。あげられたら true */
  waterPlot(plot: number): boolean;
  /** ひりょうを あげる（はつがの あとだけ）。'early'＝まだ はつが していない */
  fertilize(plot: number, fertId: string): 'ok' | 'early' | 'same' | 'none';
  /** はこを かぶせる／はずす（日光の じっけん） */
  toggleBox(plot: number): void;
  /** はなを しらべた */
  markFlower(seedId: string): void;
  /** しゅうかく。quizOk＝まめクイズに せいかい（+1） */
  harvest(plot: number, quizOk?: boolean): HarvestResult | null;
  /** ハロウィンの おかし（その日 その子から1回）。もらえたら true */
  trickOrTreat(charKey: string): boolean;
  /** てんもんだいで 今夜の星座を見る。ずかんの ごほうびが あれば その家具ID */
  viewStars(): { constellation: Constellation; isNew: boolean; reward: string | null } | null;
  /** おつきみだいで おだんごを おそなえする（その日1回） */
  offerDango(): { age: number; name: string; isFull: boolean; got: string[]; reward: string | null } | null;
  /** やきいも やたい：なまの サツマイモを 1こ やく。gradeId＝できあがり（lib/yakiimo.ts） */
  bakeImo(gradeId: string): { count: number; isNew: boolean; reward: string | null } | null;
  /** やきいも やたい：きょう あと なん人 おきゃくさんが くるか */
  imoCustomersLeft(): number;
  /** やきいも やたい：おきゃくさんに やきいもを n こ わたす（なかよし +3・おれいの品 1つ） */
  serveImo(charKey: string, n: number): { thanks: string; heartsBefore: number; heartsAfter: number } | null;
  /** もみじの あずまや：おちばを 1まい ひろう（1日5まい）。ずかんの ごほうびが あれば その品ID */
  arborGather(): { leaf: Leaf; isNew: boolean; reward: string | null } | null;
  /** もみじの あずまや：ひとやすみ（1日1回）。もらった ごほうびの品ID */
  arborRest(studied: boolean): { gifts: string[] } | null;
  /** もみじの あずまや：おちゃの おてがみ（1日1回）。charKey の子と なかよし +2 */
  arborTea(charKey: string, fromName: string, title: string, body: string): boolean;
  /** もみじの あずまや：かいぎで おはなし（1日3回）。correct＝せいかいで なかよし +2、まちがいは +1 */
  arborTalk(charKey: string, correct: boolean): { heartsBefore: number; heartsAfter: number } | null;
  /** クリスマスツリー ひろば：プレゼントを くばる（1日3回）。correct＝ぴったりで なかよし +2・ずかんに のる、ちがうと +1 */
  xtreeGive(charKey: string, presentId: string, correct: boolean): { heartsBefore: number; heartsAfter: number; isNew: boolean; rewards: string[] } | null;
  snowMake(charKey: string, snowmanId: string, correct: boolean): { heartsBefore: number; heartsAfter: number; isNew: boolean; rewards: string[] } | null;
  /** モクタの もりづくり：あそびはじめ（あそんだ回数 +1） */
  forestryPlay(): void;
  zukeiPlay(): void;
  zukeiClear(stageId: ZukeiStageId, stars?: number): { isNew: boolean; reward: string | null } | null;
  /** 1月の しま：あそびはじめ／ステージを クリア（たてものが そろうと 家具、15こで しょうごう。メダルは ふやさない） */
  janPlay(): void;
  janClear(stageId: JanStageId): { isNew: boolean; rewards: string[]; title: string | null } | null;
  tanePlay(): void;
  taneClear(stageId: TaneStageId): { isNew: boolean; reward: string | null } | null;
  /** モクタの もりづくり：森を クリア。はじめてなら ごほうびの家具（その品ID）。メダルは ふやさない */
  forestryClear(forestId: string): { isNew: boolean; reward: string | null } | null;
  /** モクタの ぎょこうづくり：あそびはじめ（あそんだ回数 +1） */
  suisanPlay(): void;
  suisanUpdate(fn: (s: SaveV1['suisan']) => SaveV1['suisan']): void;
  suisanReward(itemId: string): boolean;
  /** モクタの ぎょこうづくり：ステージを クリア。はじめてなら ごほうびの家具（その品ID）。メダルは ふやさない */
  suisanClear(stageId: string): { isNew: boolean; reward: string | null } | null;
  /** うちゅうりょこう：きょう あと なんかい とべるか（studied＝クイズ5もんの日） */
  spaceTripsLeft(studied: boolean): number;
  /** うちゅうりょこう：とんだ（かいすうを つかう）。とべないときは null */
  spaceLaunch(destId: string, studied: boolean): { isNew: boolean } | null;
  /** うちゅうりょこう：クイズの あと おみやげを もらう（correct＝せいかいで +1、isNew＝はじめての いきさき） */
  spaceReturn(destId: string, correct: boolean, isNew: boolean): { got: number; reward: string | null; title: string | null };
  /** なかまと はなした：その日 はじめてなら なかよし +1。first＝きょう はじめて */
  talkDaily(charKey: string): { first: boolean; heartsBefore: number; heartsAfter: number };
  /** きょうの おねがいを きめる（もう きまっていれば そのまま）。chars＝おねがいできる子 */
  ensureRequest(chars: string[], opt: { giftItems: string[]; canWater: boolean; studied: boolean }): void;
  /** おねがいを かなえた：たのんだ子と なかよし +3、おれいの品を 1つ */
  /** おねがいボード：ぜんぶ かなっていたら ごほうびを 1かい だけ もらう。もらえたら gifts と streak を かえす */
  claimWishes(): { gifts: string[]; streak: number } | null;
  finishRequest(): { char: string; heartsBefore: number; heartsAfter: number; gift: string } | null;
}

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export const GameContext = createContext<GameApi | null>(null);

export interface HarvestResult { crop: string; count: number; seedBack: string | null; isNew: boolean; reward: string | null }

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [booted, setBooted] = useState(false);
  const saveRef = useRef(state.save);
  saveRef.current = state.save;

  // ── 保存は effect でだけ行う（reducer では書かない）──
  // ★古い画面（「もどる」で よみがえった ページ・止まっていた べつの タブ）が
  //   古いセーブで 上書きして、買った家が 消えたことがある（2026-09-26）。
  //   そこで 書くたびに rev を 1つ ふやし、localStorage の rev が 自分の知っている rev と ちがえば
  //   （＝ほかの画面が あとから書いた）上書きせずに 読み直す。
  const baseRev = useRef(state.save.rev);
  const fromDisk = useRef<SaveV1 | null>(state.save);
  const reloadSave = useCallback(() => {
    const s = loadSave();
    baseRev.current = s.rev;
    fromDisk.current = s;
    dispatch({ type: 'SET_SAVE', save: s });
  }, []);
  useEffect(() => {
    if (!booted) { setBooted(true); return; }
    if (fromDisk.current === state.save) return;   // 読んだ ばかりで かわっていない
    if (storedRev() !== baseRev.current) { reloadSave(); return; }
    const rev = baseRev.current + 1;
    if (persist({ ...state.save, rev })) baseRev.current = rev;
  }, [state.save, booted, reloadSave]);

  // クイズアプリが がっこう選びを とばせるように、しゅじんこうの がっこうを 共有キーへ写す
  useEffect(() => {
    publishSchool(state.save.player, state.save.school);
  }, [state.save.player, state.save.school]);

  // あたらしい 版の セーブが 入っていたら（古い画面の キャッシュ）、書きこまずに よみこみなおしを たのむ
  useEffect(() => {
    if (newerSaveFound) dispatch({ type: 'TOAST', text: 'アプリが あたらしく なったよ。さいよみこみしてね（きろくは だいじょうぶ）' });
  }, []);

  // メダルの記録から もどした品が あれば しらせる（はじめの1回）
  useEffect(() => {
    if (!lastRestored.length) return;
    const names = lastRestored.map((id) => ITEM_BY_ID[id]?.emoji ?? '').join('');
    lastRestored.length = 0;
    dispatch({ type: 'TOAST', text: `${names} きえていた ものを もどしたよ` });
  }, []);

  // ── 画面とURLのハッシュを同期。戻るボタンとリロードが効くようにする ──
  useEffect(() => {
    const want = `#${state.screen}`;
    if (location.hash !== want) history.replaceState(null, '', want);
  }, [state.screen]);

  useEffect(() => {
    const onHash = () => {
      const s = location.hash.replace('#', '') as Screen;
      if (s === 'island' || s === 'shop' || s === 'battle') dispatch({ type: 'GO', screen: s });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // ── クエストの まよいの森の ごほうびを とどける（rpg.html は しるしを書くだけ）──
  //   もりのぬしを たおした → もりの トロフィー／おしろを へいわに した → おしろの もけい
  const trophyDone = useRef<Record<string, boolean>>({});
  useEffect(() => {
    const QUEST_GIFTS: [string, string, string][] = [
      ['ena_forest_trophy', 'fn_forest', '🏆 もりの トロフィーが とどいたよ！「かぐ」から おけるよ'],
      ['ena_castle_peace', 'fn_castle', '🏰 おしろの もけいが とどいたよ！「かぐ」から おけるよ'],
    ];
    const check = () => {
      for (const [key, item, text] of QUEST_GIFTS) {
        if (trophyDone.current[item] || saveRef.current.owned.includes(item)) continue;
        let flag: string | null = null;
        try { flag = localStorage.getItem(key); } catch { /* 読めなければ なし */ }
        if (flag !== '1') continue;
        trophyDone.current[item] = true;
        dispatch({ type: 'UPDATE_SAVE', fn: (s) => (s.owned.includes(item) ? s : { ...s, owned: [...s.owned, item] }) });
        dispatch({ type: 'TOAST', text });
      }
    };
    check();
    window.addEventListener('focus', check);
    return () => window.removeEventListener('focus', check);
  }, []);

  // ── 音は最初のタップで起こす（iPhone はユーザー操作の中でしか鳴らせない）──
  useEffect(() => {
    const on = () => unlockAudio();
    document.addEventListener('pointerdown', on, { passive: true });
    return () => document.removeEventListener('pointerdown', on);
  }, []);

  // ── ほかのタブ（クイズアプリ）がメダルを増やしたら拾う ──
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (isMedalKey(e.key) || isSpentKey(e.key)) dispatch({ type: 'REFRESH_MEDALS' });
      if (isSaveKey(e.key) && storedRev() !== baseRev.current) reloadSave();
    };
    // 同じタブでクイズ→ゲームと移動した場合は storage が飛ばないので、戻ってきたときにも読み直す。
    // 止まっていた タブ・「もどる」で よみがえった ページ（pageshow persisted）では
    // storage が とどかないことがあるので、セーブも ここで 読み直す
    const onWake = () => {
      if (document.hidden) return;
      dispatch({ type: 'REFRESH_MEDALS' });
      if (storedRev() !== baseRev.current) reloadSave();
    };
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) onWake(); };

    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onWake);
    window.addEventListener('focus', onWake);
    window.addEventListener('pageshow', onShow);
    return () => {
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onWake);
      window.removeEventListener('focus', onWake);
      window.removeEventListener('pageshow', onShow);
    };
  }, [reloadSave]);

  // ── 開きっぱなしのタブでも空腹・ダウンが更新されるように1分ごとに時刻を進める ──
  useEffect(() => {
    const id = window.setInterval(() => dispatch({ type: 'TICK', now: Date.now() }), 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!state.toast) return;
    const id = window.setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 2600);
    return () => window.clearTimeout(id);
  }, [state.toast]);

  const setSave = useCallback((fn: (s: SaveV1) => SaveV1) => {
    dispatch({ type: 'UPDATE_SAVE', fn });
  }, []);

  const showToast = useCallback((text: string, tone: 'ok' | 'ng' = 'ok') => {
    dispatch({ type: 'TOAST', text, tone });
  }, []);

  /** ねんがじょうの 記録を 1つ すすめる（step が null＝できない）。ごほうび・しょうごうも いっしょに わたす */
  const nengaDo = useCallback((step: (n: NengaSave) => NengaSave | null, sound: Parameters<typeof sfx>[0], all?: string[]): NengaGot | null => {
    const cur = saveRef.current;
    const after = step(cur.nenga);
    if (!after) return null;
    const r = nengaGains(cur, after, all);
    setSave((s) => {
      const n = step(s.nenga);
      return n ? withHarvest({ ...s, nenga: n }, nengaGains(s, n, all)) : s;
    });
    sfx(r.rewards.length || r.title ? 'reveal' : sound);
    return { got: after.pts - cur.nenga.pts, ...r };
  }, [setSave]);

  const api: GameApi = useMemo(() => ({
    save: state.save,
    balance: Math.max(0, state.earned - state.spent.total),
    earned: state.earned,
    spentTotal: state.spent.total,
    screen: state.screen,
    now: state.now,
    toast: state.toast,

    go: (screen) => dispatch({ type: 'GO', screen }),

    pickPlayer: (player, school) => setSave((s) => ({
      ...s, player, school: resolveSchool(player, school ?? s.school ?? 'ena'),
      buildings: player === 'kensuke' ? [...s.buildings, ...ALL_BUILDINGS.filter((id) => !s.buildings.includes(id))] : s.buildings,
    })),

    setSchool: (school) => setSave((s) => ({ ...s, school: resolveSchool(s.player, school) })),


    setPos: (pos) => setSave((s) => ({ ...s, pos })),

    setMonsterPos: (pos, wander) =>
      setSave((s) => ({ ...s, monster: { ...s.monster, pos, wander: wander ?? s.monster.wander } })),

    // ★買い物は必ず spend() を先に通す。spend() は書き込む直前に残高を読み直す。
    buy: (item) => {
      if (item.once && saveRef.current.owned.includes(item.id)) {
        showToast('もう もっているよ', 'ng');
        return;
      }
      const res: SpendResult = spend(item.price, `buy:${item.id}`);
      if (!res.ok) {
        showToast(
          res.code === 'insufficient' ? 'メダルが たりないよ'
            : res.code === 'write_failed' ? 'ほぞんに しっぱいしたよ'
            : 'かえなかったよ',
          'ng',
        );
        dispatch({ type: 'REFRESH_MEDALS' });
        return;
      }
      setSave((s) => (isConsumable(item)
        ? { ...s, inventory: { ...s.inventory, [item.id]: (s.inventory[item.id] ?? 0) + 1 } }
        : { ...s, owned: s.owned.includes(item.id) ? s.owned : [...s.owned, item.id] }));
      dispatch({ type: 'REFRESH_MEDALS' });
      sfx('coin');
      showToast(`${item.emoji} ${item.name} を かった！`);
    },

    petMonster: () => {
      const cur = saveRef.current;
      const m = cur.monster;
      if (m.stage === 'egg' || !m.charKey) return { ok: false, left: -1, leveledUp: false };
      const day = dateKey();
      const used = m.petDay === day ? (m.pats ?? 0) : 0;
      if (used >= PET_PER_DAY) return { ok: false, left: 0, leveledUp: false };
      const exp = m.exp + PET_EXP;
      const leveledUp = levelOf(exp) > levelOf(m.exp);
      // lastFedAt・fullness は さわらない（なでても おなかは へったまま）
      setSave((s) => {
        const mm = s.monster;
        const u = mm.petDay === day ? (mm.pats ?? 0) : 0;
        if (u >= PET_PER_DAY) return s;
        const e = mm.exp + PET_EXP;
        return { ...s, monster: { ...mm, exp: e, stage: monsterStageOf(e), petDay: day, pats: u + 1 } };
      });
      return { ok: true, left: PET_PER_DAY - used - 1, leveledUp };
    },

    feedMonster: (itemId) => {
      const item = ITEM_BY_ID[itemId];
      if (!item) return;
      const cur = saveRef.current;
      if ((cur.inventory[itemId] ?? 0) <= 0) { showToast('もっていないよ', 'ng'); return; }

      const out = feed(cur, item);
      setSave((s) => {
        const left = (s.inventory[itemId] ?? 0) - 1;
        const inventory = { ...s.inventory };
        if (left > 0) inventory[itemId] = left; else delete inventory[itemId];
        return { ...s, inventory, monster: out.monster };
      });
      showToast(out.hatched ? '🎉 たまごが かえった！' : `${item.emoji} おいしそうに たべた！`);
    },

    equip: (slot, itemId) => setSave((s) => ({ ...s, equipped: { ...s.equipped, [slot]: itemId } })),
    dressPlayer: (wearId) => setSave((s) => ({ ...s, playerWear: wearId })),

    placeFurniture: (itemId, x, y, area = 'main') =>
      setSave((s) => ({
        ...s,
        placed: [...s.placed, { uid: `${itemId}-${Date.now().toString(36)}`, id: itemId, x, y, area }],
      })),

    goArea: (area, pos) => setSave((s) => ({ ...s, area, pos })),

    setRoom: (part, id) => setSave((s) => ({ ...s, room: { ...s.room, [part]: id } })),

    moveFurniture: (uid, x, y) =>
      setSave((s) => ({ ...s, placed: s.placed.map((p) => (p.uid === uid ? { ...p, x, y } : p)) })),

    storeFurniture: (uid) => setSave((s) => ({ ...s, placed: s.placed.filter((p) => p.uid !== uid) })),

    resetAll: () => {
      const f = freshSave();
      dispatch({ type: 'SET_SAVE', save: f });
      showToast('しまを さいしょから はじめたよ');
    },

    showToast,

    // ── けんせつ：順番どおりにしか建てられない。買い物と同じく spend() を先に通す ──
    build: (itemId) => {
      const item = ITEM_BY_ID[itemId];
      const cur = saveRef.current;
      if (!item || item.kind !== 'building') return;
      if (cur.buildings.includes(itemId)) { showToast('もう たてたよ', 'ng'); return; }
      if (nextBuildId(cur.buildings) !== itemId) { showToast('まえの たてものを さきに たてよう', 'ng'); return; }
      const res: SpendResult = spend(item.price, `build:${itemId}`);
      if (!res.ok) {
        showToast(res.code === 'insufficient' ? 'メダルが たりないよ' : 'たてられなかったよ', 'ng');
        dispatch({ type: 'REFRESH_MEDALS' });
        return;
      }
      // となりの島に建つものは、建てたら となりの島へ つれていく（もとの島に もどると「できた」のに 見えない。2026-11-06 あんり）
      const east = spotInArea(itemId, 'east');
      setSave((s) => ({
        ...s,
        buildings: withBonus(s.buildings.includes(itemId) ? s.buildings : [...s.buildings, itemId]),
        titles: itemId === 'bd_wheel' && !s.titles.includes(WHEEL_TITLE) ? [...s.titles, WHEEL_TITLE] : s.titles,
        ...(east ? { area: 'east' as Area, pos: { ...ENTRY.east } } : {}),
      }));
      dispatch({ type: 'REFRESH_MEDALS' });
      dispatch({ type: 'GO', screen: 'island' });
      sfx('build');
      const bonus = (BUILD_BONUS[itemId] ?? []).map((id) => ITEM_BY_ID[id]).filter(Boolean);
      showToast(`🎉 ${[item, ...bonus].map((b) => `${b.emoji} ${b.name}`).join(' と ')} が できた！`);
    },

    giftsLeft: (charKey) => {
      const p = saveRef.current.friendsPlay[charKey];
      if (!p || p.day !== todayStr()) return GIFTS_PER_DAY;
      return Math.max(0, GIFTS_PER_DAY - p.today);
    },

    // ── プレゼント：1体1日3回まで。だいすきなものは2倍 ──
    giveGift: (charKey, friendName, itemId) => {
      const item = ITEM_BY_ID[itemId];
      const cur = saveRef.current;
      if (!item || item.kind !== 'gift') return null;
      if ((cur.inventory[itemId] ?? 0) <= 0) { showToast('もっていないよ', 'ng'); return null; }
      const day = todayStr();
      const prev = cur.friendsPlay[charKey] ?? { pts: 0, day, today: 0, wear: null };
      const today = prev.day === day ? prev.today : 0;
      if (today >= GIFTS_PER_DAY) { showToast(`${friendName}は きょうは もう おなかいっぱい`, 'ng'); return null; }

      const favorite = FAVORITE[charKey] === itemId;
      const gained = (item.love ?? 1) * (favorite ? 2 : 1);
      const pts = prev.pts + gained;
      const heartsBefore = heartsOf(prev.pts);
      const heartsAfter = heartsOf(pts);
      const title = `${friendName}の なかよし`;

      setSave((s) => {
        const left = (s.inventory[itemId] ?? 0) - 1;
        const inventory = { ...s.inventory };
        if (left > 0) inventory[itemId] = left; else delete inventory[itemId];
        return {
          ...s,
          inventory,
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...prev, pts, day, today: today + 1 } },
          titles: heartsAfter >= 5 && !s.titles.includes(title) ? [...s.titles, title] : s.titles,
        };
      });
      sfx(heartsAfter > heartsBefore ? 'heart' : 'gift');
      return { favorite, gained, heartsBefore, heartsAfter };
    },

    // 1つの きせかえを 何人でも 同時に つけられる（2026-10 から。まえは 1体だけ）
    dressFriend: (charKey, wearId) =>
      setSave((s) => {
        const fp: typeof s.friendsPlay = { ...s.friendsPlay };
        const prev = fp[charKey] ?? { pts: 0, day: '', today: 0, wear: null };
        fp[charKey] = { ...prev, wear: wearId };
        return { ...s, friendsPlay: fp };
      }),

    markOpeningSeen: () => setSave((s) => (s.openingSeen ? s : { ...s, openingSeen: true })),

    markNovel: (id, m) =>
      setSave((s) => {
        const cur = s.novels[id] ?? { ep: 0, pos: 0, done: [] };
        const done = m.done === undefined || cur.done.includes(m.done) ? cur.done : [...cur.done, m.done];
        return { ...s, novels: { ...s.novels, [id]: { ep: m.ep ?? cur.ep, pos: m.pos ?? cur.pos, done } } };
      }),

    detectiveFound: (no, id) =>
      setSave((s) => {
        const cur = s.detective.found[no] ?? [];
        if (cur.includes(id)) return s;
        return { ...s, detective: { ...s.detective, found: { ...s.detective.found, [no]: [...cur, id] } } };
      }),

    detectiveHint: (no) =>
      setSave((s) => ({ ...s, detective: { ...s.detective, hint: { ...s.detective.hint, [no]: (s.detective.hint[no] ?? 0) + 1 } } })),

    solveCase: (no) => {
      const cur = saveRef.current;
      if (cur.detective.solved.includes(no)) return null;
      const n = cur.detective.solved.length + 1;
      const gift = pick(EVERYDAY_GIFTS);
      const reward = DETECTIVE_REWARDS.find((r) => r.solved === n && !cur.owned.includes(r.item))?.item ?? null;
      const title = n >= CASES.length && !cur.titles.includes(DETECTIVE_TITLE) ? DETECTIVE_TITLE : null;
      setSave((s) => {
        if (s.detective.solved.includes(no)) return s;
        return {
          ...s,
          detective: { ...s.detective, solved: [...s.detective.solved, no] },
          inventory: { ...s.inventory, [gift]: (s.inventory[gift] ?? 0) + 1 },
          owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
          titles: title && !s.titles.includes(title) ? [...s.titles, title] : s.titles,
        };
      });
      sfx('reveal');
      return { gift, reward, title };
    },

    harvestAnswer: (day, qid, correct, gain) => {
      const cur = saveRef.current;
      const h0 = cur.harvest.day === day ? cur.harvest : { ...cur.harvest, day, quiz: {}, offered: 0 };
      if (qid in h0.quiz || Object.keys(h0.quiz).length >= QUIZ_PER_DAY) return null;
      const got = correct ? gain : 0;
      const r = harvestGains(cur, h0.pts, h0.pts + got);
      setSave((s) => {
        const h = s.harvest.day === day ? s.harvest : { ...s.harvest, day, quiz: {}, offered: 0 };
        if (qid in h.quiz) return s;
        return withHarvest({ ...s, harvest: { ...h, pts: h.pts + got, quiz: { ...h.quiz, [qid]: correct } } }, r);
      });
      sfx(r.rewards.length || r.title ? 'reveal' : correct ? 'clue' : 'ng');
      return { got, pts: h0.pts + got, ...r };
    },

    kojoAnswer: (day, qid, correct, gain) => {
      const cur = saveRef.current;
      const k0 = cur.kojo.day === day ? cur.kojo : { ...cur.kojo, day, quiz: {}, worked: 0 };
      if (qid in k0.quiz || Object.keys(k0.quiz).length >= KOJO_QUIZ) return null;
      const got = correct ? gain : 0;
      const r = kojoGains(cur, k0.pts, k0.pts + got);
      setSave((s) => {
        const k = s.kojo.day === day ? s.kojo : { ...s.kojo, day, quiz: {}, worked: 0 };
        if (qid in k.quiz) return s;
        return withHarvest({ ...s, kojo: { ...k, pts: k.pts + got, quiz: { ...k.quiz, [qid]: correct } } }, r);
      });
      sfx(r.rewards.length || r.title ? 'reveal' : correct ? 'clue' : 'ng');
      return { got, pts: k0.pts + got, ...r };
    },

    kojoWork: (day, n) => {
      const cur = saveRef.current;
      const k0 = cur.kojo.day === day ? cur.kojo : { ...cur.kojo, day, quiz: {}, worked: 0 };
      const got = Math.min(WORK_PER_DAY, Math.max(0, n | 0));
      if (k0.worked > 0 || got < 1) return null;
      const r = kojoGains(cur, k0.pts, k0.pts + got);
      setSave((s) => {
        const k = s.kojo.day === day ? s.kojo : { ...s.kojo, day, quiz: {}, worked: 0 };
        if (k.worked > 0) return s;
        return withHarvest({ ...s, kojo: { ...k, pts: k.pts + got, worked: got } }, r);
      });
      sfx(r.rewards.length || r.title ? 'reveal' : 'gift');
      return { got, pts: k0.pts + got, ...r };
    },

    nengaAnswer: (day, qid, correct, gain) => nengaDo((n0) => {
      const n = nengaOn(n0, day);
      if (qid in n.quiz || Object.keys(n.quiz).length >= NENGA_QUIZ) return null;
      return { ...n, pts: n.pts + (correct ? gain : 0), quiz: { ...n.quiz, [qid]: correct } };
    }, correct ? 'clue' : 'ng'),

    nengaExpress: (day, count) => nengaDo((n0) => {
      const n = nengaOn(n0, day);
      const to = Math.min(EXPRESS_PER_DAY, Math.max(0, count | 0));
      return to > n.express ? { ...n, pts: n.pts + to - n.express, express: to } : null;
    }, 'gift'),

    nengaSend: (char, all) => nengaDo((n) => (
      n.sent.includes(char) || inHand(n) < 1 || !all.includes(char) ? null : { ...n, sent: [...n.sent, char] }
    ), 'letter', all),

    nengaKuji: (day) => {
      const cur = saveRef.current;
      nengaDo((n) => (n.kuji.day === day ? null
        : { ...n, kuji: { day, ...drawKuji(day, cur.player ?? '', resolveSchool(cur.player, cur.school)), bonus: false } }), 'reveal');
    },

    nengaKujiBonus: (day) => nengaDo((n) => (
      n.kuji.day !== day || n.kuji.bonus ? null : { ...n, pts: n.pts + KUJI_BONUS, kuji: { ...n.kuji, bonus: true } }
    ), 'chest'),

    harvestOffer: (day, itemId) => {
      const cur = saveRef.current;
      const h0 = cur.harvest.day === day ? cur.harvest : { ...cur.harvest, day, quiz: {}, offered: 0 };
      if (h0.offered >= OFFER_PER_DAY || (cur.inventory[itemId] ?? 0) < 1) return null;
      const r = harvestGains(cur, h0.pts, h0.pts + 1);
      setSave((s) => {
        const h = s.harvest.day === day ? s.harvest : { ...s.harvest, day, quiz: {}, offered: 0 };
        const have = s.inventory[itemId] ?? 0;
        if (h.offered >= OFFER_PER_DAY || have < 1) return s;
        const inv = { ...s.inventory };
        if (have <= 1) delete inv[itemId]; else inv[itemId] = have - 1;
        return withHarvest({ ...s, inventory: inv, harvest: { ...h, pts: h.pts + 1, offered: h.offered + 1 } }, r);
      });
      sfx(r.rewards.length || r.title ? 'reveal' : 'gift');
      return { got: 1, pts: h0.pts + 1, ...r };
    },

    saveSantaWish: (text) => {
      setSave((s) => ({ ...s, xmas: { ...s.xmas, wish: text, wishAt: Date.now() } }));
    },

    xmasHang: (day) => {
      const cur = saveRef.current;
      const x0 = cur.xmas.day === day ? cur.xmas : { ...cur.xmas, day, hung: false, gifted: 0 };
      if (x0.hung) return null;
      const r = xmasGains(cur, x0.pts, x0.pts + 1);
      setSave((s) => {
        const x = s.xmas.day === day ? s.xmas : { ...s.xmas, day, hung: false, gifted: 0 };
        if (x.hung) return s;
        return withHarvest({ ...s, xmas: { ...x, pts: x.pts + 1, hung: true } }, r);
      });
      sfx(r.rewards.length || r.title ? 'reveal' : 'gift');
      return { pts: x0.pts + 1, ...r };
    },

    xmasGift: (day, itemId) => {
      const cur = saveRef.current;
      const x0 = cur.xmas.day === day ? cur.xmas : { ...cur.xmas, day, hung: false, gifted: 0 };
      if (x0.gifted >= GIFT_PER_DAY || (cur.inventory[itemId] ?? 0) < 1) return null;
      const r = xmasGains(cur, x0.pts, x0.pts + 1);
      setSave((s) => {
        const x = s.xmas.day === day ? s.xmas : { ...s.xmas, day, hung: false, gifted: 0 };
        const have = s.inventory[itemId] ?? 0;
        if (x.gifted >= GIFT_PER_DAY || have < 1) return s;
        const inv = { ...s.inventory };
        if (have <= 1) delete inv[itemId]; else inv[itemId] = have - 1;
        return withHarvest({ ...s, inventory: inv, xmas: { ...x, pts: x.pts + 1, gifted: x.gifted + 1 } }, r);
      });
      sfx(r.rewards.length || r.title ? 'reveal' : 'gift');
      return { pts: x0.pts + 1, ...r };
    },

    markSongPlayed: (id) => {
      const cur = saveRef.current;
      if (cur.organ.played.includes(id)) return { first: false, title: null };
      const all = SONGS.every((x) => x.id === id || cur.organ.played.includes(x.id));
      const title = all && !cur.titles.includes(ORGAN_TITLE) ? ORGAN_TITLE : null;
      setSave((s) => {
        if (s.organ.played.includes(id)) return s;
        return {
          ...s,
          organ: { played: [...s.organ.played, id] },
          titles: title && !s.titles.includes(title) ? [...s.titles, title] : s.titles,
        };
      });
      return { first: true, title };
    },

    microLeft: (studied) => {
      const m = saveRef.current.micro;
      const max = PLANKTON_PER_DAY + (studied ? PLANKTON_STUDY_BONUS : 0);
      return Math.max(0, max - (m.day === dateKey() ? m.today : 0));
    },

    markPlankton: (id, studied) => {
      const cur = saveRef.current;
      if (cur.micro.dex.includes(id)) return { isNew: false, reward: null, title: null };
      const day = dateKey();
      const used = cur.micro.day === day ? cur.micro.today : 0;
      if (used >= PLANKTON_PER_DAY + (studied ? PLANKTON_STUDY_BONUS : 0)) return null;
      const kinds = cur.micro.dex.length + 1;
      const reward = PLANKTON_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null;
      const title = kinds >= PLANKTON.length && !cur.titles.includes(MICRO_TITLE) ? MICRO_TITLE : null;
      setSave((s) => {
        if (s.micro.dex.includes(id)) return s;
        const today = s.micro.day === day ? s.micro.today : 0;
        return {
          ...s,
          micro: { ...s.micro, dex: [...s.micro.dex, id], day, today: today + 1 },
          owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
          titles: title && !s.titles.includes(title) ? [...s.titles, title] : s.titles,
        };
      });
      sfx('catch');
      return { isNew: true, reward, title };
    },

    setMicroReady: () => setSave((s) => (s.micro.ready ? s : { ...s, micro: { ...s.micro, ready: true } })),

    toggleFollow: (charKey) =>
      setSave((s) => {
        const prev = s.friendsPlay[charKey] ?? { pts: 0, day: '', today: 0, wear: null };
        return { ...s, friendsPlay: { ...s.friendsPlay, [charKey]: { ...prev, followOff: !prev.followOff } } };
      }),

    claimSecret: async (input) => {
      const b = await findSecret(input);
      if (!b) return { r: 'ng', n: 0 };
      const r = grantBonus(b.id, b.month, b.n);
      dispatch({ type: 'REFRESH_MEDALS' });
      return { r: r === 'ok' ? 'ok' : r === 'already' ? 'already' : 'ng', n: b.n };
    },

    claimSoccer: () => {
      const r = claimSoccerResults();
      if (!r) return null;
      const items = r.cups ? SOCCER_REWARD_ITEMS.filter((id) => !saveRef.current.owned.includes(id)) : [];
      if (items.length) setSave((s) => ({ ...s, owned: [...s.owned, ...items.filter((id) => !s.owned.includes(id))] }));
      if (r.medals) dispatch({ type: 'REFRESH_MEDALS' });
      return { ...r, items };
    },

    claimStamp: (ym, days) => {
      const r = stampRewardsFor(Number(ym.split('-')[1])).find((x) => x.days === days);
      const key = `${ym}:${days}`;
      const cur = saveRef.current;
      if (!r || cur.stampClaims.includes(key)) return null;
      // 持っているごほうびは、かわりにプレゼント3つ
      const giveItem = r.item && !cur.owned.includes(r.item) ? r.item : null;
      const gifts = giveItem ? [] : [pick(EVERYDAY_GIFTS), pick(EVERYDAY_GIFTS), pick(EVERYDAY_GIFTS)];
      setSave((s) => {
        const inventory = { ...s.inventory };
        gifts.forEach((id) => { inventory[id] = (inventory[id] ?? 0) + 1; });
        return {
          ...s,
          inventory,
          owned: giveItem && !s.owned.includes(giveItem) ? [...s.owned, giveItem] : s.owned,
          stampClaims: s.stampClaims.includes(key) ? s.stampClaims : [...s.stampClaims, key],
        };
      });
      sfx('stamp');
      return giveItem
        ? `${ITEM_BY_ID[giveItem].emoji} ${ITEM_BY_ID[giveItem].name}`
        : gifts.map((id) => ITEM_BY_ID[id].emoji).join('') + ' プレゼント 3つ';
    },

    openChest: (day) => {
      if (saveRef.current.lastChest === day) return null;
      const id = pick(EVERYDAY_GIFTS);
      setSave((s) => (s.lastChest === day ? s : {
        ...s,
        lastChest: day,
        inventory: { ...s.inventory, [id]: (s.inventory[id] ?? 0) + 1 },
      }));
      sfx('chest');
      return id;
    },

    talkUsagi: (day) => {
      const cur = saveRef.current;
      if (cur.usagi.talked === day) return null;
      const prev = cur.friendsPlay[USAGI_KEY] ?? { pts: 0, day: '', today: 0, wear: null };
      const heartsBefore = heartsOf(prev.pts);
      const heartsAfter = heartsOf(prev.pts + 1);
      setSave((s) => (s.usagi.talked === day ? s : {
        ...s,
        usagi: { ...s.usagi, talked: day },
        friendsPlay: { ...s.friendsPlay, [USAGI_KEY]: { ...(s.friendsPlay[USAGI_KEY] ?? prev), pts: (s.friendsPlay[USAGI_KEY]?.pts ?? prev.pts) + 1 } },
      }));
      sfx(heartsAfter > heartsBefore ? 'heart' : 'gift');
      return { heartsBefore, heartsAfter };
    },

    setUsagiHome: (home) => setSave((s) => ({ ...s, usagi: { ...s.usagi, home } })),

    pickPlanetStone: (planet, day) => {
      const key = planet === 'moon' ? 'moonStone' : planet === 'mars' ? 'marsStone' : 'sunStone';
      if (saveRef.current.space[key] === day) return false;
      setSave((s) => (s.space[key] === day ? s : {
        ...s,
        space: { ...s.space, [key]: day },
        inventory: { ...s.inventory, gf_spacefood: (s.inventory.gf_spacefood ?? 0) + STONE_FOOD[planet] },
      }));
      sfx('chest');
      return true;
    },

    seeSun: (id, total) => {
      const seen = saveRef.current.space.sunSeen;
      if (seen.includes(id)) return { isNew: false, done: false };
      const done = seen.length + 1 >= total;
      setSave((s) => (s.space.sunSeen.includes(id) ? s : {
        ...s,
        space: { ...s.space, sunSeen: [...s.space.sunSeen, id] },
        titles: done && !s.titles.includes(SUN_TITLE) ? [...s.titles, SUN_TITLE] : s.titles,
      }));
      return { isNew: true, done };
    },

    deliverLetters: (letters, marks, gifts = []) => {
      setSave((s) => ({
        ...s,
        letters: [...letters, ...s.letters].slice(0, 30),
        letterMarks: marks,
        owned: [...s.owned, ...gifts.filter((id) => !s.owned.includes(id))],
      }));
      if (letters.length) sfx('letter');
    },

    fishLeft: (studied) => {
      const f = saveRef.current.fish;
      const max = FISH_PER_DAY + (studied ? FISH_STUDY_BONUS : 0);
      return Math.max(0, max - (f.day === dateKey() ? f.today : 0));
    },

    landFish: (fishId, cm, studied) => {
      const cur = saveRef.current;
      const day = dateKey();
      const used = cur.fish.day === day ? cur.fish.today : 0;
      if (used >= FISH_PER_DAY + (studied ? FISH_STUDY_BONUS : 0)) return null;
      const isNew = !cur.fish.caught[fishId];
      const best = !isNew && cm > (cur.fish.big[fishId] ?? 0);
      const kinds = Object.keys(cur.fish.caught).length + (isNew ? 1 : 0);
      const reward = FISH_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null;
      setSave((s) => {
        const today = s.fish.day === day ? s.fish.today : 0;
        return {
          ...s,
          fish: {
            day,
            today: today + 1,
            caught: { ...s.fish.caught, [fishId]: (s.fish.caught[fishId] ?? 0) + 1 },
            big: { ...s.fish.big, [fishId]: Math.max(s.fish.big[fishId] ?? 0, cm) },
          },
          owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
        };
      });
      sfx('catch');
      return { isNew, best, reward };
    },

    plantSeed: (plot, seedId) => {
      const cur = saveRef.current;
      if ((cur.inventory[seedId] ?? 0) <= 0 || cur.farm.plots[plot]) return;
      setSave((s) => {
        if (s.farm.plots[plot]) return s;
        const left = (s.inventory[seedId] ?? 0) - 1;
        const inventory = { ...s.inventory };
        if (left > 0) inventory[seedId] = left; else delete inventory[seedId];
        const plots = [...s.farm.plots];
        const day = dateKey();
        // イネは 田んぼ（はじめから 水の中）
        plots[plot] = PLANT_BY_SEED[seedId]?.paddy ? { seed: seedId, at: day, watered: day, wetAt: day, wetDays: 1 } : { seed: seedId, at: day, watered: '' };
        return { ...s, inventory, farm: { ...s.farm, plots } };
      });
      sfx('stamp');
    },

    waterPlot: (plot) => {
      const p = saveRef.current.farm.plots[plot];
      const day = dateKey();
      if (!p || p.watered === day) return false;
      setSave((s) => {
        const plots = [...s.farm.plots];
        const q = plots[plot];
        if (q) plots[plot] = { ...q, watered: day, wetAt: q.wetAt || day, wetDays: (q.wetDays ?? 0) + 1 };
        return { ...s, farm: { ...s.farm, plots } };
      });
      sfx('water');
      return true;
    },

    fertilize: (plot, fertId) => {
      const cur = saveRef.current;
      const p = cur.farm.plots[plot];
      const f = FERT_OF[fertId];
      if (!p || !f || (cur.inventory[fertId] ?? 0) <= 0) return 'none';
      if (stageOf(p) < 1) return 'early';
      if ((p.fert ?? []).includes(f)) return 'same';
      setSave((s) => {
        const q = s.farm.plots[plot];
        if (!q) return s;
        const left = (s.inventory[fertId] ?? 0) - 1;
        const inventory = { ...s.inventory };
        if (left > 0) inventory[fertId] = left; else delete inventory[fertId];
        const plots = [...s.farm.plots];
        plots[plot] = { ...q, fert: [...(q.fert ?? []), f] };
        return { ...s, inventory, farm: { ...s.farm, plots } };
      });
      sfx('water');
      return 'ok';
    },

    toggleBox: (plot) => {
      setSave((s) => {
        const q = s.farm.plots[plot];
        if (!q) return s;
        const plots = [...s.farm.plots];
        plots[plot] = { ...q, box: !q.box };
        return { ...s, farm: { ...s.farm, plots } };
      });
    },

    markFlower: (seedId) => {
      if (saveRef.current.farm.flowers.includes(seedId)) return;
      setSave((s) => (s.farm.flowers.includes(seedId) ? s : { ...s, farm: { ...s.farm, flowers: [...s.farm.flowers, seedId] } }));
    },

    harvest: (plot, quizOk) => {
      const cur = saveRef.current;
      const p = cur.farm.plots[plot];
      const crop = p ? ITEM_BY_ID[p.seed]?.crop : undefined;
      if (!p || !crop || !isRipe(p, stageOf(p))) return null;
      const { count: base, seedBack } = harvestOf(p);
      const count = base + (quizOk ? 1 : 0);
      const plant = plantOf(p);
      const isNew = !!plant && !cur.farm.dex.includes(p.seed);
      const kinds = cur.farm.dex.length + (isNew ? 1 : 0);
      const reward = plant ? PLANT_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null : null;
      setSave((s) => {
        if (!s.farm.plots[plot]) return s;
        const plots = [...s.farm.plots];
        plots[plot] = null;
        const inventory = { ...s.inventory, [crop]: (s.inventory[crop] ?? 0) + count };
        if (seedBack) inventory[p.seed] = (inventory[p.seed] ?? 0) + 1;
        return {
          ...s,
          farm: { ...s.farm, plots, dex: isNew && !s.farm.dex.includes(p.seed) ? [...s.farm.dex, p.seed] : s.farm.dex },
          inventory,
          owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
        };
      });
      sfx('chest');
      return { crop, count, seedBack: seedBack ? p.seed : null, isNew, reward };
    },

    trickOrTreat: (charKey) => {
      const day = dateKey();
      const t = saveRef.current.treats;
      if (t.day === day && t.got.includes(charKey)) return false;
      setSave((s) => {
        const got = s.treats.day === day ? s.treats.got : [];
        if (got.includes(charKey)) return s;
        return {
          ...s,
          treats: { day, got: [...got, charKey] },
          inventory: { ...s.inventory, gf_candy: (s.inventory.gf_candy ?? 0) + 1 },
        };
      });
      sfx('gift');
      return true;
    },

    readLetter: (id) =>
      setSave((s) => ({ ...s, letters: s.letters.map((l) => (l.id === id ? { ...l, read: true } : l)) })),

    viewStars: () => {
      const cur = saveRef.current;
      const c = tonightConstellation(dateKey(), seasonNow());
      const isNew = !cur.stars.dex.includes(c.id);
      const kinds = cur.stars.dex.length + (isNew ? 1 : 0);
      const reward = STAR_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null;
      const firstEver = isNew && cur.stars.dex.length === 0;
      setSave((s) => ({
        ...s,
        stars: { dex: s.stars.dex.includes(c.id) ? s.stars.dex : [...s.stars.dex, c.id] },
        owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
        letters: firstEver
          ? [mkLetter(LUNA.from, LUNA.fromName, '🔭 はじめての星座', 'てんもんだいで はじめて 星座を みつけたね！\nまいばん ちがう星座が みえるかもよ。ぜんぶ あつめてみてね。\n\nルナより'), ...s.letters].slice(0, 30)
          : s.letters,
      }));
      if (isNew) sfx('star');
      return { constellation: c, isNew, reward };
    },

    offerDango: () => {
      const cur = saveRef.current;
      if ((cur.inventory.gf_dango ?? 0) <= 0) { showToast('おだんごが ないよ', 'ng'); return null; }
      const day = dateKey();
      if (cur.moon.lastOffer === day) { showToast('きょうは もう おそなえしたよ', 'ng'); return null; }
      const age = moonAge();
      const isFull = isNearFull(age);
      const got = isFull ? [pick(EVERYDAY_GIFTS), pick(EVERYDAY_GIFTS)] : [pick(EVERYDAY_GIFTS)];
      const reward = isFull && !cur.owned.includes('fn_moonrabbit') ? 'fn_moonrabbit' : null;
      setSave((s) => {
        const left = (s.inventory.gf_dango ?? 0) - 1;
        const inventory = { ...s.inventory };
        if (left > 0) inventory.gf_dango = left; else delete inventory.gf_dango;
        got.forEach((id) => { inventory[id] = (inventory[id] ?? 0) + 1; });
        return {
          ...s,
          inventory,
          moon: { lastOffer: day },
          owned: reward ? [...s.owned, reward] : s.owned,
          letters: reward
            ? [mkLetter(LUNA.from, LUNA.fromName, '🎑 まんげつの おくりもの', 'こんやは まんげつだったね！\nおだんごを おそなえしてくれて ありがとう。\nすてきな ごほうびを とどけたよ。\n\nルナより'), ...s.letters].slice(0, 30)
            : s.letters,
        };
      });
      sfx('gift');
      return { age, name: moonName(age), isFull, got, reward };
    },

    bakeImo: (gradeId) => {
      const cur = saveRef.current;
      const grade = IMO_BY_ID[gradeId];
      if (!grade) return null;
      if ((cur.inventory.gf_rawimo ?? 0) <= 0) { showToast('なまの サツマイモが ないよ', 'ng'); return null; }
      const isNew = !cur.imo.dex.includes(gradeId);
      const kinds = cur.imo.dex.length + (isNew ? 1 : 0);
      const reward = IMO_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null;
      setSave((s) => {
        const inventory = { ...s.inventory };
        const left = (inventory.gf_rawimo ?? 0) - 1;
        if (left > 0) inventory.gf_rawimo = left; else delete inventory.gf_rawimo;
        if (grade.count > 0) inventory.gf_imo = (inventory.gf_imo ?? 0) + grade.count;
        const all = reward === 'fn_imokama';
        return {
          ...s,
          inventory,
          imo: { ...s.imo, dex: s.imo.dex.includes(gradeId) ? s.imo.dex : [...s.imo.dex, gradeId] },
          owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
          letters: all
            ? [mkLetter(LUNA.from, LUNA.fromName, '🍠 やきいも めいじん', 'やきいもを 5しゅるい ぜんぶ やけたね！\nこげいもも、きんいろも、ぜんぶ たいせつな きろくだよ。\nいしやきがまを とどけたから、しまに おいてね。\n\nルナより'), ...s.letters].slice(0, 30)
            : s.letters,
        };
      });
      sfx(grade.count > 0 ? (isNew ? 'star' : 'gift') : 'ng');
      return { count: grade.count, isNew, reward };
    },

    imoCustomersLeft: () => {
      const m = saveRef.current.imo;
      return Math.max(0, IMO_PER_DAY - (m.day === dateKey() ? m.served : 0));
    },

    serveImo: (charKey, n) => {
      const cur = saveRef.current;
      const day = dateKey();
      const served = cur.imo.day === day ? cur.imo.served : 0;
      if (served >= IMO_PER_DAY) { showToast('きょうの おみせは おしまい', 'ng'); return null; }
      if ((cur.inventory.gf_imo ?? 0) < n) { showToast('やきいもが たりないよ', 'ng'); return null; }
      const thanks = pick(EVERYDAY_GIFTS);
      const prev = cur.friendsPlay[charKey] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
      const pts = prev.pts + 3;
      setSave((s) => {
        const inventory = { ...s.inventory };
        const left = (inventory.gf_imo ?? 0) - n;
        if (left > 0) inventory.gf_imo = left; else delete inventory.gf_imo;
        inventory[thanks] = (inventory[thanks] ?? 0) + 1;
        const fp = s.friendsPlay[charKey] ?? prev;
        return {
          ...s,
          inventory,
          imo: { ...s.imo, day, served: (s.imo.day === day ? s.imo.served : 0) + 1 },
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...fp, pts: fp.pts + 3 } },
        };
      });
      const heartsBefore = heartsOf(prev.pts);
      const heartsAfter = heartsOf(pts);
      sfx(heartsAfter > heartsBefore ? 'heart' : 'gift');
      return { thanks, heartsBefore, heartsAfter };
    },

    arborGather: () => {
      const cur = saveRef.current;
      const day = dateKey();
      const t = arborToday(cur.arbor, day);
      if (t.gathered >= GATHER_PER_DAY) { showToast('きょうの おちばひろいは おしまい', 'ng'); return null; }
      const leaf = rollLeaf();
      const isNew = !cur.arbor.dex.includes(leaf.id);
      const kinds = cur.arbor.dex.length + (isNew ? 1 : 0);
      const reward = ARBOR_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null;
      setSave((s) => {
        const a = arborToday(s.arbor, day);
        return {
          ...s,
          arbor: { ...s.arbor, ...a, day, gathered: a.gathered + 1, dex: s.arbor.dex.includes(leaf.id) ? s.arbor.dex : [...s.arbor.dex, leaf.id] },
          owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
        };
      });
      sfx(isNew ? 'star' : 'gift');
      return { leaf, isNew, reward };
    },

    arborRest: (studied) => {
      const cur = saveRef.current;
      const day = dateKey();
      if (arborToday(cur.arbor, day).rested) { showToast('きょうの ひとやすみは おわったよ', 'ng'); return null; }
      const gifts = [pick(EVERYDAY_GIFTS), ...(studied ? [pick(EVERYDAY_GIFTS)] : [])];
      setSave((s) => {
        const a = arborToday(s.arbor, day);
        const inventory = { ...s.inventory };
        for (const gid of gifts) inventory[gid] = (inventory[gid] ?? 0) + 1;
        return { ...s, inventory, arbor: { ...s.arbor, ...a, day, rested: true } };
      });
      sfx('gift');
      return { gifts };
    },

    arborTea: (charKey, fromName, title, body) => {
      const cur = saveRef.current;
      const day = dateKey();
      if (arborToday(cur.arbor, day).tea) { showToast('きょうの おちゃかいは おわったよ', 'ng'); return false; }
      setSave((s) => {
        const a = arborToday(s.arbor, day);
        const fp = s.friendsPlay[charKey] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
        return {
          ...s,
          arbor: { ...s.arbor, ...a, day, tea: true },
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...fp, pts: fp.pts + 2 } },
          letters: [mkLetter(charKey, fromName, title, body), ...s.letters].slice(0, 30),
        };
      });
      sfx('letter');
      return true;
    },

    talkDaily: (charKey) => {
      const cur = saveRef.current;
      const day = dateKey();
      const t = cur.talk.day === day ? cur.talk : { day, talked: [] as string[], req: null, done: false };
      const prev = cur.friendsPlay[charKey] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
      const before = heartsOf(prev.pts);
      if (t.talked.includes(charKey)) return { first: false, heartsBefore: before, heartsAfter: before };
      setSave((s) => {
        const tt = s.talk.day === day ? s.talk : { day, talked: [], req: null, done: false };
        const fp = s.friendsPlay[charKey] ?? prev;
        return {
          ...s,
          talk: { ...tt, talked: [...tt.talked, charKey] },
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...fp, pts: fp.pts + 1 } },
        };
      });
      const after = heartsOf(prev.pts + 1);
      if (after > before) sfx('heart');
      return { first: true, heartsBefore: before, heartsAfter: after };
    },

    ensureRequest: (chars, opt) => {
      const day = dateKey();
      if (saveRef.current.talk.day === day && (saveRef.current.talk.req || saveRef.current.talk.done)) return;
      const req = makeRequest(chars, opt);
      if (!req) return;
      setSave((s) => {
        const tt = s.talk.day === day ? s.talk : { day, talked: [], req: null, done: false };
        if (tt.req || tt.done) return s;
        return { ...s, talk: { ...tt, req } };
      });
    },

    claimWishes: () => {
      const cur = saveRef.current;
      const day = dateKey();
      if (cur.wishes.day === day && cur.wishes.claimed) return null;
      if (!allDone(cur, day)) return null;
      const yest = dateKey(new Date(Date.now() - 86_400_000));
      const streak = cur.wishes.last === yest ? cur.wishes.streak + 1 : 1;
      const gifts = [pick(EVERYDAY_GIFTS)];
      if (streak % STREAK_BONUS_EVERY === 0) gifts.push(pick(EVERYDAY_GIFTS));
      setSave((s) => {
        if (s.wishes.day === day && s.wishes.claimed) return s;
        const inventory = { ...s.inventory };
        for (const id of gifts) inventory[id] = (inventory[id] ?? 0) + 1;
        return { ...s, inventory, wishes: { day, claimed: true, streak, last: day } };
      });
      sfx('chest');
      return { gifts, streak };
    },

    finishRequest: () => {
      const cur = saveRef.current;
      const day = dateKey();
      const r = cur.talk.req;
      if (cur.talk.day !== day || !r || cur.talk.done) return null;
      const prev = cur.friendsPlay[r.char] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
      const gift = pick(EVERYDAY_GIFTS);
      setSave((s) => {
        const fp = s.friendsPlay[r.char] ?? prev;
        const inventory = { ...s.inventory, [gift]: (s.inventory[gift] ?? 0) + 1 };
        return { ...s, inventory, talk: { ...s.talk, done: true }, friendsPlay: { ...s.friendsPlay, [r.char]: { ...fp, pts: fp.pts + 3 } } };
      });
      const heartsBefore = heartsOf(prev.pts), heartsAfter = heartsOf(prev.pts + 3);
      sfx(heartsAfter > heartsBefore ? 'heart' : 'gift');
      return { char: r.char, heartsBefore, heartsAfter, gift };
    },

    arborTalk: (charKey, correct) => {
      const cur = saveRef.current;
      const day = dateKey();
      if (arborToday(cur.arbor, day).talked >= TALK_PER_DAY) { showToast('きょうの かいぎは おしまい', 'ng'); return null; }
      const add = correct ? 2 : 1;
      const prev = cur.friendsPlay[charKey] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
      setSave((s) => {
        const a = arborToday(s.arbor, day);
        const fp = s.friendsPlay[charKey] ?? prev;
        return {
          ...s,
          arbor: { ...s.arbor, ...a, day, talked: a.talked + 1 },
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...fp, pts: fp.pts + add } },
        };
      });
      const heartsBefore = heartsOf(prev.pts);
      const heartsAfter = heartsOf(prev.pts + add);
      sfx(heartsAfter > heartsBefore ? 'heart' : correct ? 'star' : 'gift');
      return { heartsBefore, heartsAfter };
    },

    xtreeGive: (charKey, presentId, correct) => {
      const cur = saveRef.current;
      const day = dateKey();
      if (xtreeToday(cur.xtree, day).given >= GIVE_PER_DAY) { showToast('きょうの プレゼントくばりは おしまい', 'ng'); return null; }
      const add = correct ? 2 : 1;
      const isNew = correct && !cur.xtree.dex.includes(presentId);
      const kinds = cur.xtree.dex.length + (isNew ? 1 : 0);
      // とどいた ごほうびは ぜんぶ（ずかんが 一気に ふえても とりこぼさない）
      const rewards = XTREE_REWARDS.filter((r) => r.kinds <= kinds && !cur.owned.includes(r.item)).map((r) => r.item);
      const prev = cur.friendsPlay[charKey] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
      setSave((s) => {
        const x = xtreeToday(s.xtree, day);
        const fp = s.friendsPlay[charKey] ?? prev;
        return {
          ...s,
          xtree: { dex: isNew && !s.xtree.dex.includes(presentId) ? [...s.xtree.dex, presentId] : s.xtree.dex, day, given: x.given + 1 },
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...fp, pts: fp.pts + add } },
          owned: [...s.owned, ...rewards.filter((id) => !s.owned.includes(id))],
        };
      });
      const heartsBefore = heartsOf(prev.pts);
      const heartsAfter = heartsOf(prev.pts + add);
      sfx(heartsAfter > heartsBefore ? 'heart' : correct ? 'star' : 'gift');
      return { heartsBefore, heartsAfter, isNew, rewards };
    },

    snowMake: (charKey, snowmanId, correct) => {
      const cur = saveRef.current;
      const day = dateKey();
      if (snowToday(cur.snow, day).made >= SNOW_PER_DAY) { showToast('きょうの ゆきだるまづくりは おしまい', 'ng'); return null; }
      const add = correct ? 2 : 1;
      const isNew = correct && !cur.snow.dex.includes(snowmanId);
      const kinds = cur.snow.dex.length + (isNew ? 1 : 0);
      const rewards = SNOW_REWARDS.filter((r) => r.kinds <= kinds && !cur.owned.includes(r.item)).map((r) => r.item);
      const prev = cur.friendsPlay[charKey] ?? { pts: 0, day: todayStr(), today: 0, wear: null };
      setSave((s) => {
        const x = snowToday(s.snow, day);
        const fp = s.friendsPlay[charKey] ?? prev;
        return {
          ...s,
          snow: { dex: isNew && !s.snow.dex.includes(snowmanId) ? [...s.snow.dex, snowmanId] : s.snow.dex, day, made: x.made + 1 },
          friendsPlay: { ...s.friendsPlay, [charKey]: { ...fp, pts: fp.pts + add } },
          owned: [...s.owned, ...rewards.filter((id) => !s.owned.includes(id))],
        };
      });
      const heartsBefore = heartsOf(prev.pts);
      const heartsAfter = heartsOf(prev.pts + add);
      sfx(heartsAfter > heartsBefore ? 'heart' : correct ? 'star' : 'gift');
      return { heartsBefore, heartsAfter, isNew, rewards };
    },

    forestryPlay: () => {
      setSave((s) => ({ ...s, forestry: { ...s.forestry, plays: s.forestry.plays + 1 } }));
    },

    forestryClear: (forestId) => {
      const f = FOREST_BY_ID[forestId];
      if (!f) return null;
      const cur = saveRef.current;
      const isNew = !cur.forestry.cleared.includes(f.id);
      const reward = isNew && !cur.owned.includes(f.reward) ? f.reward : null;
      setSave((s) => ({
        ...s,
        forestry: { ...s.forestry, cleared: s.forestry.cleared.includes(f.id) ? s.forestry.cleared : [...s.forestry.cleared, f.id] },
        owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
      }));
      sfx(isNew ? 'star' : 'gift');
      return { isNew, reward };
    },

    zukeiPlay: () => {
      setSave((s) => ({ ...s, zukei: { ...s.zukei, plays: s.zukei.plays + 1 } }));
    },

    zukeiClear: (stageId, stars = 1) => {
      const st = ZUKEI_STAGE_BY_ID[stageId];
      if (!st) return null;
      const cur = saveRef.current;
      const isNew = !cur.zukei.cleared.includes(st.id);
      const reward = isNew && !cur.owned.includes(st.reward) ? st.reward : null;
      setSave((s) => ({
        ...s,
        zukei: { ...s.zukei, cleared: s.zukei.cleared.includes(st.id) ? s.zukei.cleared : [...s.zukei.cleared, st.id], stars: { ...s.zukei.stars, [st.id]: Math.max(s.zukei.stars?.[st.id] ?? 0, stars) } },
        owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
      }));
      sfx(isNew ? 'star' : 'gift');
      return { isNew, reward };
    },

    janPlay: () => {
      setSave((s) => ({ ...s, jan: { ...s.jan, plays: s.jan.plays + 1 } }));
    },

    janClear: (stageId) => {
      if (!JAN_STAGE_BY_ID[stageId]) return null;
      const cur = saveRef.current;
      const isNew = !cur.jan.cleared.includes(stageId);
      const r = janGains(isNew ? [...cur.jan.cleared, stageId] : cur.jan.cleared, cur.owned, cur.titles);
      setSave((s) => ({
        ...s,
        jan: { ...s.jan, cleared: s.jan.cleared.includes(stageId) ? s.jan.cleared : [...s.jan.cleared, stageId] },
        owned: [...s.owned, ...r.rewards.filter((x) => !s.owned.includes(x))],
        titles: r.title && !s.titles.includes(r.title) ? [...s.titles, r.title] : s.titles,
      }));
      sfx(isNew ? 'reveal' : 'gift');
      return { isNew, ...r };
    },

    tanePlay: () => {
      setSave((s) => ({ ...s, tane: { ...s.tane, plays: s.tane.plays + 1 } }));
    },

    taneClear: (stageId) => {
      const st = TANE_STAGE_BY_ID[stageId];
      if (!st) return null;
      const cur = saveRef.current;
      const isNew = !cur.tane.cleared.includes(st.id);
      const reward = isNew && !cur.owned.includes(st.reward) ? st.reward : null;
      setSave((s) => ({
        ...s,
        tane: { ...s.tane, cleared: s.tane.cleared.includes(st.id) ? s.tane.cleared : [...s.tane.cleared, st.id] },
        owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
      }));
      sfx(isNew ? 'star' : 'gift');
      return { isNew, reward };
    },

    suisanPlay: () => {
      setSave((s) => ({ ...s, suisan: { ...s.suisan, plays: s.suisan.plays + 1 } }));
    },

    suisanUpdate: (fn) => {
      setSave((s) => ({ ...s, suisan: fn(s.suisan) }));
    },

    suisanReward: (itemId) => {
      if (saveRef.current.owned.includes(itemId)) return false;
      setSave((s) => (s.owned.includes(itemId) ? s : { ...s, owned: [...s.owned, itemId] }));
      sfx('star');
      return true;
    },

    suisanClear: (stageId) => {
      const st = STAGE_BY_ID[stageId];
      if (!st) return null;
      const cur = saveRef.current;
      const isNew = !cur.suisan.cleared.includes(st.id);
      const reward = isNew && !cur.owned.includes(st.reward) ? st.reward : null;
      setSave((s) => ({
        ...s,
        suisan: { ...s.suisan, cleared: s.suisan.cleared.includes(st.id) ? s.suisan.cleared : [...s.suisan.cleared, st.id] },
        owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
      }));
      sfx(isNew ? 'star' : 'gift');
      return { isNew, reward };
    },

    spaceTripsLeft: (studied) => {
      const m = saveRef.current.space;
      return Math.max(0, TRIPS_PER_DAY + (studied ? TRIPS_STUDY_BONUS : 0) - (m.day === dateKey() ? m.trips : 0));
    },

    spaceLaunch: (destId, studied) => {
      const cur = saveRef.current;
      if (!cur.buildings.includes('bd_rocket') || !openDests(cur.space.dex, cur.player === 'kensuke').some((d) => d.id === destId)) return null;
      const day = dateKey();
      const used = cur.space.day === day ? cur.space.trips : 0;
      if (used >= TRIPS_PER_DAY + (studied ? TRIPS_STUDY_BONUS : 0)) { showToast('きょうの うちゅうりょこうは おしまい', 'ng'); return null; }
      const isNew = !cur.space.dex.includes(destId);
      setSave((s) => ({
        ...s,
        space: {
          ...s.space,
          dex: s.space.dex.includes(destId) ? s.space.dex : [...s.space.dex, destId],
          day,
          trips: (s.space.day === day ? s.space.trips : 0) + 1,
        },
      }));
      return { isNew };
    },

    spaceReturn: (destId, correct, isNew) => {
      const cur = saveRef.current;
      const got = correct ? 2 : 1;
      const kinds = cur.space.dex.length;
      const reward = SPACE_REWARDS.find((r) => r.kinds <= kinds && !cur.owned.includes(r.item))?.item ?? null;
      const title = kinds >= DESTS.length && !cur.titles.includes(SPACE_TITLE) ? SPACE_TITLE : null;
      const first = isNew && kinds === 1;
      setSave((s) => ({
        ...s,
        inventory: { ...s.inventory, gf_spacefood: (s.inventory.gf_spacefood ?? 0) + got },
        owned: reward && !s.owned.includes(reward) ? [...s.owned, reward] : s.owned,
        titles: title && !s.titles.includes(title) ? [...s.titles, title] : s.titles,
        letters: first
          ? [mkLetter(LUNA.from, LUNA.fromName, '🚀 はじめての うちゅうりょこう', `${DEST_BY_ID[destId].name}まで いってきたんだね！\nそらに うかぶ 月を みあげたら、こんどは あそこに たって いたんだって おもいだしてね。\nつぎは どの ほしへ いこうか。\n\nルナより`), ...s.letters].slice(0, 30)
          : s.letters,
      }));
      sfx(reward || title ? 'star' : 'gift');
      return { got, reward, title };
    },
  }), [state, setSave, showToast]);

  return <GameContext.Provider value={api}>{children}</GameContext.Provider>;
}
