// クイズアプリの「きょう何問といたか」の記録を読むだけのモジュール（書き込まない）。
// クイズ側は ena_daily_<月>_<YYYY-M-D> に { answered, correct } を保存している。

import { readJSON } from './storage';
import type { PlayerKey } from '../types';

export const STAMP_MIN = 5;   // この問題数いじょう答えた日が スタンプ1つ

/** クイズと同じ形の日付キー（ゼロうめなし）。例 2026-9-21 */
export function dateKey(d = new Date()): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** 日付ごとの答えた数（ぜんぶの月を合計） */
export function answeredByDate(): Record<string, number> {
  const out: Record<string, number> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      const m = /^ena_daily_.+_(\d{4}-\d{1,2}-\d{1,2})$/.exec(k);
      if (!m) continue;
      const n = Number(readJSON<{ answered?: number }>(k, {}).answered) || 0;
      if (n > 0) out[m[1]] = (out[m[1]] || 0) + n;
    }
  } catch { /* 読めなければ 0 日 */ }
  return out;
}

/** その月の、スタンプがもらえた日（1..31） */
export function stampDays(year: number, month1: number, by = answeredByDate()): number[] {
  const days: number[] = [];
  for (let d = 1; d <= 31; d++) {
    if ((by[`${year}-${month1}-${d}`] || 0) >= STAMP_MIN) days.push(d);
  }
  return days;
}

export function studiedToday(by = answeredByDate()): boolean {
  return (by[dateKey()] || 0) >= STAMP_MIN;
}

/** その週（月曜はじまり）に勉強した日数 */
export function daysThisWeek(now = new Date(), by = answeredByDate()): number {
  const start = new Date(now);
  start.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  let n = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    if (d > now) break;
    if ((by[dateKey(d)] || 0) >= STAMP_MIN) n++;
  }
  return n;
}

/** 島の入口：その日に この数の教科で、単元を1つずつ 最後まで といたら ひらく（クイズの ISLAND_UNLOCK_CATS と おなじ） */
export const UNLOCK_CATS = 2;
/** 🔴 火星を あるく ノルマ：その日に この数の教科で 単元クリア（島の入口の 一段上） */
export const MARS_CATS = 3;
export const CAT_LABEL: Record<string, string> = {
  shakai: '🗾 しゃかい', rika: '🔬 りか', kokugo: '✍️ こくご', sansu: '🔢 さんすう', eigo: '🔤 えいご',
};

/** 🔒 あんり だけの とくべつルール：until の日まで、毎日 この単元を ぜんぶ といたら ひらく（教科の数や 建築の日では ひらかない） */
export const ANRI_MUST = {
  until: '2026-11-04',
  units: [
    { label: '🕵️ すいり', re: /^suiri10/ },
    { label: '🚜 日本の のうぎょう５', re: /^nougyou5/ },
  ],
};

export interface MustUnit { label: string; done: boolean }

/** あんりの しばりが きいている日か（localhost は ?unlock=all で はずせる） */
export function anriMustActive(player: PlayerKey | null | undefined, now = new Date()): boolean {
  if (player !== 'anri') return false;
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('unlock') === 'all') return false;
  const [y, m, d] = ANRI_MUST.until.split('-').map(Number);
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() <= new Date(y, m - 1, d).getTime();
}

/** 🔒 あんりの 島の入口（くわえる条件）：この月の 苦手・超苦手が あるなら、クイズの「苦手問題を復習」を ぜんぶ やって 8わり いじょう。
 *  できた日は クイズが ena_weak_gate_v1 に { day, month, pct } を書く（島は 読むだけ）。クイズの ANRI_WEAK_MONTH と おなじ月にする */
// 12/1 からは 12月の はんい（クイズ index.html の ANRI_WEAK_MONTH と そろえる）
export const ANRI_WEAK_MONTH = (Date.now() >= new Date(2026, 11, 1).getTime()) ? '202612' : '202611';
export const WEAK_PCT = 80;

export interface WeakGate { locked: boolean; weak: number; wrong?: number; superWrong?: number; record?: string }

export function weakGate(player: PlayerKey | null | undefined, now = new Date()): WeakGate {
  if (player !== 'anri') return { locked: false, weak: 0 };
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('unlock') === 'all') return { locked: false, weak: 0 };
  const g = readJSON<{ day?: string; month?: string; pct?: number }>('ena_weak_gate_v1', {});
  if (g.day === dateKey(now) && g.month === ANRI_WEAK_MONTH && Number(g.pct) >= WEAK_PCT) return { locked: false, weak: 0 };
  const ids = new Set<string>();
  for (const k of ['ena_wrong_', 'ena_super_wrong_']) {
    const arr = readJSON<unknown>(k + ANRI_WEAK_MONTH, []);
    if (Array.isArray(arr)) arr.forEach((id) => typeof id === 'string' && ids.add(id));
  }
  const cnt = (k: string) => { const a = readJSON<unknown>(k + ANRI_WEAK_MONTH, []); return Array.isArray(a) ? a.length : 0; };
  const record = g.day ? `${g.day} / ${g.month} / ${g.pct}%` : 'なし';
  return { locked: ids.size > 0, weak: ids.size, wrong: cnt('ena_wrong_'), superWrong: cnt('ena_super_wrong_'), record };
}

/** あんりの 島の かぎに かぞえる月：いまの月か それより 新しい月（月の 5日までは 前の月も）。クイズ index.html の anriMonthCounts と おなじ。変えるときは 両方 直す */
export function anriMonthCounts(key: string, now = new Date()): boolean {
  const m = /^ena_daily_(\d{6})_/.exec(key);
  if (!m) return false;
  const d = new Date(now.getFullYear(), now.getMonth() - (now.getDate() < 6 ? 1 : 0), 1);
  return m[1] >= `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** 🔒 島の かぎに かぞえる 月の きまり：あんり＝いまの月か それより 新しい月、りの＝栄光の はんい だけ（ena_daily_<月>_<日付> の <月> で みる） */
function monthCounts(key: string, player?: PlayerKey | null): boolean {
  if (player === 'anri') return anriMonthCounts(key);
  if (player === 'rino') return key.startsWith('ena_daily_eikoh_');
  return true;
}

/** 今日 単元を最後まで といた教科（クイズが ena_daily_*_<今日> の units に書く） */
export function todayUnits(now = new Date(), player?: PlayerKey | null, scope?: PlayerKey | null): { cats: string[]; unlocked: boolean; must: MustUnit[] | null } {
  const day = dateKey(now);
  const cats = new Set<string>();
  const doneKeys: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      if (!k.startsWith('ena_daily_') || !k.endsWith('_' + day)) continue;
      const units = readJSON<{ units?: Record<string, string> }>(k, {}).units;
      if (units && typeof units === 'object') {
        doneKeys.push(...Object.keys(units));
        if (!monthCounts(k, scope)) continue;
        Object.values(units).forEach((c) => typeof c === 'string' && cats.add(c));
      }
    }
  } catch { /* 読めなければ 0 教科 */ }
  // 確認用：localhost だけ ?unlock=1 で ひらく
  const dev = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('unlock') === '1';
  // 一級建築士アプリで メダルを うけとった日も ひらく（クイズが ena_kenchiku_day に 今日の日付を書く）
  let kenchiku = false;
  try { kenchiku = localStorage.getItem('ena_kenchiku_day') === day; } catch { /* 読めなければ とじたまま */ }
  if (anriMustActive(player, now)) {
    const must = ANRI_MUST.units.map((u) => ({ label: u.label, done: doneKeys.some((k) => u.re.test(k)) }));
    return { cats: [...cats], unlocked: dev || must.every((u) => u.done), must };
  }
  return { cats: [...cats], unlocked: dev || kenchiku || cats.size >= UNLOCK_CATS, must: null };
}

/** 🔴 きょう 火星に いけるか（3教科クリア）。島の ?unlock=1 や 一級アプリの日は かぞえない。確認用に localhost だけ ?mars=1 */
export function marsQuota(now = new Date()): { cats: string[]; open: boolean } {
  const { cats } = todayUnits(now);
  const dev = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get('mars') === '1';
  return { cats, open: dev || cats.length >= MARS_CATS };
}
