// ショップの商品と、バトルの報酬テーブル。データだけ置く。

import type { Item, ItemKind } from '../types';

// ── おうちの中（へやのかぐ・かべがみ・ゆか）──
export const ROOM_ITEMS: Item[] = [
  { id: 'in_bed',    kind: 'indoor', name: 'ベッド',           emoji: '🛏️', price: 15, desc: 'よるに タップすると おやすみ', once: true },
  { id: 'in_desk',   kind: 'indoor', name: 'べんきょうづくえ', emoji: '📚', price: 12, desc: 'きょうの がんばりが みられる', once: true },
  { id: 'in_shelf',  kind: 'indoor', name: 'ほんだな',         emoji: '📖', price: 10, desc: 'えほんが いっぱい',           once: true },
  { id: 'in_bear',   kind: 'indoor', name: 'ぬいぐるみ',       emoji: '🧸', price: 8,  desc: 'ふわふわの くま',             once: true },
  { id: 'in_plant',  kind: 'indoor', name: 'はちうえ',         emoji: '🪴', price: 6,  desc: 'へやに みどりを',             once: true },
  { id: 'in_carpet', kind: 'indoor', name: 'カーペット',       emoji: '🟪', price: 8,  desc: 'ゆかに しく',                 once: true },
  { id: 'wl_beige',  kind: 'wall',  name: 'ベージュの かべ',   emoji: '🟨', price: 0,  desc: 'はじめの かべがみ', once: true, builtin: true },
  { id: 'wl_star',   kind: 'wall',  name: 'ほしの かべがみ',   emoji: '🌟', price: 10, desc: 'よぞらの もよう',   once: true },
  { id: 'wl_flower', kind: 'wall',  name: 'はなの かべがみ',   emoji: '🌸', price: 10, desc: 'ピンクの はなもよう', once: true },
  { id: 'fl_wood',   kind: 'floor', name: 'もくめの ゆか',     emoji: '🟫', price: 0,  desc: 'はじめの ゆか', once: true, builtin: true },
  { id: 'fl_check',  kind: 'floor', name: 'チェックの ゆか',   emoji: '🏁', price: 8,  desc: 'しろと みずいろ', once: true },
  { id: 'fl_grass',  kind: 'floor', name: 'くさはらの ゆか',   emoji: '🌿', price: 8,  desc: 'へやの なかに くさはら', once: true },
  // ── がっこうの きょうしつ（🏫がっこうを たてると かえる）──
  { id: 'sc_globe',  kind: 'classroom', name: 'ちきゅうぎ',   emoji: '🌏', price: 10, desc: 'くるくる まわる ちきゅう', once: true },
  { id: 'sc_micro',  kind: 'classroom', name: 'けんびきょう', emoji: '🔬', price: 12, desc: 'タップで プランクトンが みえる（おうちにも おける）', once: true, alsoHouse: true },
  { id: 'sc_tank',   kind: 'classroom', name: 'すいそう',     emoji: '🐠', price: 12, desc: 'メダカが およいでいる', once: true },
  { id: 'sc_organ',  kind: 'classroom', name: 'オルガン',     emoji: '🎹', price: 15, desc: 'タップで きょくが ひける（おうちにも おける）', once: true, alsoHouse: true },
  { id: 'sc_map',    kind: 'classroom', name: 'にほんちず',   emoji: '🗾', price: 10, desc: 'かべに はる にほんの ちず', once: true },
];


/** 月の きねんしゃしん（主役の月が おわると もらえる。'fn_photo_202609' など）。2026年9月〜2028年3月ぶん */
export const PHOTO_PREFIX = 'fn_photo_';
export function photoMonthOf(id: string): string | null {
  return id.startsWith(PHOTO_PREFIX) ? id.slice(PHOTO_PREFIX.length) : null;
}
const PHOTO_ITEMS: Item[] = [];
for (let y = 2026, m = 9; y * 100 + m <= 202803; m === 12 ? (y++, m = 1) : m++) {
  PHOTO_ITEMS.push({
    id: `${PHOTO_PREFIX}${y}${String(m).padStart(2, '0')}`, kind: 'furniture', name: `${m}月の きねんしゃしん`, emoji: '🖼️',
    price: 0, desc: `${m}月の しゅやくと とった しゃしん`, once: true, reward: true, anywhere: true,
  });
}

export const ITEMS: Item[] = [
  // ── エサ・おやつ（満腹度と進化）──
  { id: 'fd_rice',   kind: 'food',  name: 'おにぎり',     emoji: '🍙', price: 3,  desc: 'まんぷく +30',            fullness: 30, exp: 10 },
  { id: 'fd_fish',   kind: 'food',  name: 'やきざかな',   emoji: '🐟', price: 5,  desc: 'まんぷく +45',            fullness: 45, exp: 16 },
  { id: 'fd_carrot', kind: 'food',  name: 'にんじん',     emoji: '🥕', price: 4,  desc: 'まんぷく +35',            fullness: 35, exp: 14 },
  { id: 'sn_cake',   kind: 'snack', name: 'ショートケーキ', emoji: '🍰', price: 8,  desc: 'まんぷく +15・ぐんぐん育つ', fullness: 15, exp: 45 },
  { id: 'sn_candy',  kind: 'snack', name: 'キャンディ',   emoji: '🍬', price: 6,  desc: 'まんぷく +10・よく育つ',    fullness: 10, exp: 32 },

  // ── 装備 ──
  { id: 'gun_bamboo', kind: 'gun',    name: 'たけのてっぽう', emoji: '🎋', price: 12, desc: 'こうげき 6',        power: 6,  once: true },
  { id: 'gun_silver', kind: 'gun',    name: 'ぎんのじゅう',   emoji: '🔫', price: 30, desc: 'こうげき 10',       power: 10, once: true },
  { id: 'sh_wood',    kind: 'shield', name: 'きのたて',       emoji: '🛡️', price: 10, desc: 'まもる +15%・かいふく +1', reduce: 0.15, heal: 1, once: true },
  { id: 'sh_star',    kind: 'shield', name: 'ほしのたて',     emoji: '✨', price: 26, desc: 'まもる +30%・かいふく +3', reduce: 0.30, heal: 3, once: true },

  // ── きせかえ ──
  { id: 'cs_ribbon', kind: 'costume', name: 'リボン',     emoji: '🎀', price: 9,  desc: 'あたまに リボン',   once: true },
  { id: 'ht_cap',    kind: 'hat',     name: 'ぼうし',     emoji: '🧢', price: 9,  desc: 'あたまに ぼうし',   once: true },
  { id: 'ht_crown',  kind: 'hat',     name: 'おうかん',   emoji: '👑', price: 28, desc: 'しまの おうさま',   once: true },

  // ── 家具（更地を埋めるのが主目的なので厚めに）──
  { id: 'fn_rug',    kind: 'furniture', name: 'ラグ',       emoji: '🟫', price: 6,  desc: 'しまに しく',         once: true },
  { id: 'fn_lamp',   kind: 'furniture', name: 'ランプ',     emoji: '🏮', price: 8,  desc: 'よるを てらす',       once: true },
  { id: 'fn_tree',   kind: 'furniture', name: 'ヤシのき',   emoji: '🌴', price: 10, desc: 'みなみの しまらしく', once: true },
  { id: 'fn_bench',  kind: 'furniture', name: 'ベンチ',     emoji: '🪑', price: 9,  desc: 'すわって ひとやすみ', once: true },
  { id: 'fn_flower', kind: 'furniture', name: 'かだん',     emoji: '🌷', price: 7,  desc: 'はなが さく',         once: true },
  { id: 'fn_tent',   kind: 'furniture', name: 'テント',     emoji: '⛺', price: 14, desc: 'キャンプの きち',     once: true },
  { id: 'fn_fire',   kind: 'furniture', name: 'たきび',     emoji: '🔥', price: 12, desc: 'あたたかい',          once: true },
  { id: 'fn_swing',  kind: 'furniture', name: 'ブランコ',   emoji: '🛝', price: 16, desc: 'ゆらゆら あそべる',   once: true },
  { id: 'fn_sign',   kind: 'furniture', name: 'かんばん',   emoji: '🪧', price: 5,  desc: 'しまの なまえ',       once: true },
  { id: 'fn_mill',   kind: 'furniture', name: 'ふうしゃ',   emoji: '🌬️', price: 22, desc: 'かぜで まわる',       once: true },

  // ── 教科キャラへの プレゼント（消耗品）──
  { id: 'gf_cookie', kind: 'gift', name: 'クッキー',   emoji: '🍪', price: 2, desc: 'なかよし +1', love: 1 },
  { id: 'gf_flower', kind: 'gift', name: 'おはな',     emoji: '🌸', price: 3, desc: 'なかよし +2', love: 2 },
  { id: 'gf_berry',  kind: 'gift', name: 'いちご',     emoji: '🍓', price: 4, desc: 'なかよし +2', love: 2 },
  { id: 'gf_apple',  kind: 'gift', name: 'りんご',     emoji: '🍎', price: 4, desc: 'なかよし +2', love: 2 },
  { id: 'gf_book',   kind: 'gift', name: 'えほん',     emoji: '📚', price: 5, desc: 'なかよし +3', love: 3 },
  { id: 'gf_dango',  kind: 'gift', name: 'おだんご',   emoji: '🍡', price: 5, desc: 'なかよし +3', love: 3 },

  // ── 教科キャラの きせかえ（1回かえば ずっと つかえる）──
  { id: 'fw_silk',   kind: 'fwear', name: 'シルクハット', emoji: '🎩', price: 12, desc: 'なかまや じぶんに かぶせる', once: true },
  { id: 'fw_glass',  kind: 'fwear', name: 'サングラス',   emoji: '🕶️', price: 10, desc: 'なかまや じぶんに かける',   once: true },
  { id: 'fw_scarf',  kind: 'fwear', name: 'マフラー',     emoji: '🧣', price: 10, desc: 'なかまや じぶんに まく',     once: true },
  { id: 'fw_flower', kind: 'fwear', name: 'はなかんむり', emoji: '🌼', price: 14, desc: 'なかまや じぶんに のせる',   once: true },

  // ── けんせつ（BUILD_ORDER の順に1つずつ）──
  { id: 'bd_house',  kind: 'building', name: 'みんなの おうち',     emoji: '🏠', price: 30,  desc: 'しまの おくに おうちが たつ', once: true },
  { id: 'bd_pier',   kind: 'building', name: 'さんばし と ボート', emoji: '🌉', price: 60,  desc: 'しまが ひとまわり ひろがる',  once: true },
  { id: 'bd_light',  kind: 'building', name: 'とうだい',           emoji: '🗼', price: 100, desc: 'ひかりが くるくる まわる',    once: true },
  { id: 'bd_school', kind: 'building', name: 'しまの がっこう',     emoji: '🏫', price: 150, desc: 'しまが もっと ひろがって こじまも できる', once: true },
  { id: 'bd_bridge', kind: 'building', name: 'となりの しまへの はし', emoji: '🌉', price: 200, desc: 'はなばたけの しまへ いけるように なる', once: true },
  { id: 'bd_wheel',  kind: 'building', name: 'かんらんしゃ',       emoji: '🎡', price: 250, desc: 'しょうごう「しまの おうさま」', once: true },
  // 10月：月の位置と見え方
  { id: 'bd_observ', kind: 'building', name: 'てんもんだい',       emoji: '🔭', price: 300, desc: 'よるの ほしぞらを しらべられる',  once: true },
  { id: 'bd_moon',   kind: 'building', name: 'おつきみだい',       emoji: '🎑', price: 400, desc: 'おだんごと すすきで お月見',  once: true },
  // 11月（となりの しまに たつ。単元が きまったら 名前・絵を さしかえる）
  { id: 'bd_imo',    kind: 'building', name: 'やきいも やたい',     emoji: '🍠', price: 500, desc: 'となりの しまに たつ。サツマイモを やいて おみせやさん', once: true },
  { id: 'bd_arbor',  kind: 'building', name: 'もみじの あずまや',   emoji: '🍁', price: 600, desc: 'となりの しまに たつ。みんなで ひとやすみ', once: true },
  { id: 'bd_zukei',  kind: 'building', name: 'ずけいこうぼう',     emoji: '📐', price: 650, desc: 'となりの しまに たつ。多角形と 円・おうぎ形の ゲームで れんしゅう', once: true },
  { id: 'bd_tane',    kind: 'building', name: 'たねの けんきゅうじょ', emoji: '🌱', price: 650, desc: 'となりの しまに たつ。種子のつくりと発芽の ゲームで れんしゅう', once: true },
  // うちゅうセット（となりの しまに たつ。10月 理科「月の位置と見え方」の つづき）
  { id: 'bd_base',   kind: 'building', name: 'うちゅうきち',       emoji: '🛰️', price: 700,  desc: 'となりの しまに たつ。🚀ロケットも ついてくる！ うちゅうずかんと うちゅうりょこう', once: true },
  // bd_planet は もと プラネタリウム（てんもんだいと かぶるので 2026-10-20 に としょかんへ。id は セーブの ため そのまま）
  { id: 'bd_planet', kind: 'building', name: 'としょかん',         emoji: '📚', price: 800,  desc: 'となりの しまに たつ。しまの ずかんが ぜんぶ ならぶ', once: true },
  { id: 'bd_rocket', kind: 'building', name: 'ロケット',           emoji: '🚀', price: 1000, desc: 'となりの しまに たつ。つきや わくせいへ うちゅうりょこう！', once: true },
  // 12月（となりの しまに たつ）
  { id: 'bd_xtree',   kind: 'building', name: 'クリスマスツリー ひろば', emoji: '🎄', price: 850, desc: 'となりの しまに たつ。おおきな ツリーが よるに ピカピカ ひかる', once: true },
  { id: 'bd_kotatsu', kind: 'building', name: 'ゆきの こや',         emoji: '⛄', price: 900, desc: 'となりの しまに たつ。なかまの なぞなぞで ゆきだるまづくり！', once: true },

  // 1月（本島の ひろげた土地に たつ。理科「天気の変化」）
  { id: 'bd_onsen', kind: 'building', name: 'ゆきみ おんせん', emoji: '♨️', price: 1000, desc: 'しまの にしに たつ。なかまと いっしょに ゆぶねで ほかほか', once: true },
  { id: 'bd_tenki', kind: 'building', name: 'おてんき タワー', emoji: '🌤️', price: 1100, desc: 'しまの ひがしに たつ。あしたの しまの 天気が わかる！', once: true },

  // ── 季節の品（その月のあいだだけ 並ぶ。かったものは ずっと つかえる）──
  { id: 'gf_pumpkin', kind: 'gift',  name: 'かぼちゃだんご', emoji: '🎃', price: 4, desc: '10月だけ・なかよし +3', love: 3, season: 10 },
  { id: 'fw_pumpkin', kind: 'fwear', name: 'かぼちゃの ぼうし', emoji: '🎃', price: 12, desc: '10月だけの きせかえ', once: true, season: 10 },
  { id: 'gf_imo',     kind: 'gift',  name: 'やきいも',       emoji: '🍠', price: 4, desc: '11月だけ・なかよし +3', love: 3, season: 11 },
  { id: 'fw_leaf',    kind: 'fwear', name: 'もみじの かみかざり', emoji: '🍁', price: 12, desc: '11月だけの きせかえ', once: true, season: 11 },
  { id: 'gf_xcake',    kind: 'gift',  name: 'クリスマスケーキ', emoji: '🎂', price: 4, desc: '12月だけ・なかよし +3', love: 3, season: 12 },
  { id: 'fw_xhat',     kind: 'fwear', name: 'トナカイの カチューシャ', emoji: '🦌', price: 12, desc: '12月だけの きせかえ（クリスマスの ごほうびでも もらえる）', once: true, season: 12 },
  { id: 'gf_ozouni',   kind: 'gift',  name: 'おぞうに',       emoji: '🍲', price: 4, desc: '1月だけ・なかよし +3', love: 3, season: 1 },
  { id: 'fw_kadomatsu', kind: 'fwear', name: 'かどまつの かみかざり', emoji: '🎍', price: 12, desc: '1月だけの きせかえ', once: true, season: 1 },

  // ── やきいも やたい（はたけの サツマイモを やく。ショップでは売らない）──
  { id: 'gf_rawimo',  kind: 'gift',      name: 'なまの サツマイモ', emoji: '🍠', price: 0, desc: 'やきいも やたいで やくと やきいもに なる・なかよし +1', love: 1, reward: true },
  { id: 'fn_imosign', kind: 'furniture', name: 'やきいもの かんばん', emoji: '🪧', price: 0, desc: 'やきいもを 3しゅるい やいた ごほうび', once: true, reward: true },
  { id: 'fn_imokama', kind: 'furniture', name: 'いしやきがま',     emoji: '🔥', price: 0, desc: 'やきいもを 5しゅるい ぜんぶ やいた ごほうび', once: true, reward: true },

  // ── もみじの あずまや（おちばひろいの ずかんの ごほうび。ショップでは売らない。lib/arbor.ts）──
  { id: 'fn_leafpile', kind: 'furniture', name: 'おちばの やま',   emoji: '🍂', price: 0, desc: 'おちばを 3しゅるい あつめた ごほうび', once: true, reward: true, anywhere: true },
  // ── クリスマスツリー ひろば（プレゼントずかんの ごほうび。ショップでは売らない。lib/xtree.ts）──
  { id: 'fn_giftpile', kind: 'furniture', name: 'プレゼントの やま', emoji: '🎁', price: 0, desc: 'プレゼントを 4しゅるい くばった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_snowdome', kind: 'furniture', name: 'スノードーム',     emoji: '🔮', price: 0, desc: 'プレゼントを 8しゅるい ぜんぶ くばった ごほうび', once: true, reward: true, anywhere: true },
  // ── ゆきの こや（ゆきだるまずかんの ごほうび。ショップでは売らない。lib/snowman.ts）──
  { id: 'fn_snowfamily', kind: 'furniture', name: 'ゆきだるまの かぞく', emoji: '⛄', price: 0, desc: 'ゆきだるまを 4しゅるい つくった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_kamakura',   kind: 'furniture', name: 'かまくら',         emoji: '🏔️', price: 0, desc: 'ゆきだるまを 8しゅるい ぜんぶ つくった ごほうび', once: true, reward: true, anywhere: true },
  // ── モクタの もりづくり（森を ひとつ クリアした ごほうび。ショップでは売らない。lib/forestry.ts）──
  { id: 'fn_wd_tar',   kind: 'furniture', name: 'すぎの たる',       emoji: '🛢️', price: 0, desc: '吉野すぎの 森を 育てあげた ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_bench', kind: 'furniture', name: 'すぎの ベンチ',     emoji: '🪑', price: 0, desc: '天竜すぎの 森を 育てあげた ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_tub',   kind: 'furniture', name: 'ひのきの おふろ',   emoji: '🛁', price: 0, desc: '尾鷲ひのきの 森を 育てあげた ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_shelf', kind: 'furniture', name: 'すぎの ほんだな',   emoji: '📚', price: 0, desc: '秋田すぎの 森を 守りきった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_board', kind: 'furniture', name: 'ひばの まないた',   emoji: '🍽️', price: 0, desc: '青森ひばの 森を 守りきった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_stool', kind: 'furniture', name: 'ぶなの こしかけ',   emoji: '🪑', price: 0, desc: '白神山地の ぶなの 森を 守りきった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_stump', kind: 'furniture', name: '屋久すぎの きりかぶ', emoji: '🪵', price: 0, desc: '屋久すぎの 森を 守りきった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_wd_box',   kind: 'furniture', name: 'ひのきの はこ',     emoji: '📦', price: 0, desc: '木曽ひのきの 森を 守りきった ごほうび', once: true, reward: true, anywhere: true },
  // ── モクタの ぎょこうづくり（ステージを ひとつ クリアした ごほうび。ショップでは売らない。lib/suisan.ts）──
  { id: 'fn_zk_hive',  kind: 'furniture', name: 'ハチの すばこ',     emoji: '🍯', price: 0, desc: '「かくどパズル」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_zk_pizza', kind: 'furniture', name: 'ピザの かんばん',   emoji: '🍕', price: 0, desc: '「ピザやさん」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_tn_bean',   kind: 'furniture', name: 'インゲンマメの はちうえ', emoji: '🫘', price: 0, desc: '「たねの きりくち」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_tn_iodine', kind: 'furniture', name: 'ヨウ素液の びん',   emoji: '🧪', price: 0, desc: '「ヨウ素液 たんてい」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_tn_cup',    kind: 'furniture', name: 'はっがの コップ',   emoji: '🥛', price: 0, desc: '「はっがの じっけん」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_tn_sprout', kind: 'furniture', name: 'ふたばの プランター', emoji: '🌱', price: 0, desc: '「めばえ はかせ」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_zk_donut', kind: 'furniture', name: 'ドーナツの クッション', emoji: '🍩', price: 0, desc: '「ドーナツこうぼう」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_buoy',   kind: 'furniture', name: 'ブイ',               emoji: '🛟', price: 0, desc: '「海の ちず」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_boat',   kind: 'furniture', name: 'こぶね',             emoji: '🛶', price: 0, desc: '沿岸漁業を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_net',    kind: 'furniture', name: 'おおきな あみ',      emoji: '🥅', price: 0, desc: '沖合漁業を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_anchor', kind: 'furniture', name: 'いかり',             emoji: '⚓', price: 0, desc: '遠洋漁業を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_ikesu',  kind: 'furniture', name: 'いけす',             emoji: '🐟', price: 0, desc: '養殖漁業を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_tank',   kind: 'furniture', name: 'ちぎょの すいそう',  emoji: '🐠', price: 0, desc: '栽培漁業を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_dexpanel', kind: 'furniture', name: 'さかなの ずかんボード', emoji: '📋', price: 0, desc: '養殖の さかなを ぜんぶ そだてた ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_gold',   kind: 'furniture', name: 'きんの さかな',      emoji: '🏆', price: 0, desc: 'さかなすくいで 40てん いじょう とった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_sui_flag',   kind: 'furniture', name: 'たいりょうばた',     emoji: '🎏', price: 0, desc: '「みらいの 漁港」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_teaset',   kind: 'furniture', name: 'おちゃの セット', emoji: '🍵', price: 0, desc: 'おちばを 6しゅるい ぜんぶ あつめた ごほうび', once: true, reward: true, anywhere: true },

  // ── うちゅうりょこうの おみやげ・ずかんの ごほうび（ショップでは売らない。lib/space.ts）──
  { id: 'gf_spacefood',  kind: 'gift',      name: 'うちゅうしょく',       emoji: '🥫', price: 0, desc: 'うちゅうりょこうの おみやげ・なかよし +2', love: 2, reward: true },
  { id: 'fn_moonrock',   kind: 'furniture', name: 'つきの いし',          emoji: '🌑', price: 0, desc: 'うちゅうの 3かしょに いった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fw_saturn',     kind: 'fwear',     name: 'どせいの かみかざり', emoji: '🪐', price: 0, desc: 'うちゅうの 5かしょに いった ごほうび', once: true, reward: true },
  { id: 'fn_rocketmini', kind: 'furniture', name: 'ミニロケット',         emoji: '🚀', price: 0, desc: 'うちゅうの 6かしょ ぜんぶに いった ごほうび', once: true, reward: true, anywhere: true },

  // ── サッカーの ごほうび（たいかいで はじめて ゆうしょう。ショップでは売らない。lib/soccer.ts）──
  { id: 'fn_soccer_trophy', kind: 'furniture', name: 'ゆうしょう トロフィー', emoji: '🏆', price: 0, desc: 'サッカーの たいかいで ゆうしょうした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_soccer_ball',   kind: 'furniture', name: 'サッカーボール',       emoji: '⚽', price: 0, desc: 'はじめて ゆうしょうした きねんの ボール', once: true, reward: true, anywhere: true },

  // ── まいにちスタンプの ごほうび（ショップでは売らない）──
  { id: 'fn_trophy',   kind: 'furniture', name: 'がんばりトロフィー', emoji: '🏆', price: 0, desc: 'スタンプ7日の ごほうび',  once: true, reward: true, anywhere: true },
  { id: 'fw_gold',     kind: 'fwear',     name: 'きんの かんむり',    emoji: '👑', price: 0, desc: 'スタンプ14日の ごほうび', once: true, reward: true },
  { id: 'fn_fountain', kind: 'furniture', name: 'ふんすい',           emoji: '⛲', price: 0, desc: 'スタンプ20日の ごほうび', once: true, reward: true },
  // 10月の スタンプ（かかし＝社会の 農業にちなんで）
  { id: 'fn_lantern',  kind: 'furniture', name: 'かぼちゃの ランタン', emoji: '🎃', price: 0, desc: '10月の スタンプ7日の ごほうび',  once: true, reward: true, anywhere: true },
  { id: 'fw_moon',     kind: 'fwear',     name: 'おつきさまの かんむり', emoji: '🌕', price: 0, desc: '10月の スタンプ14日の ごほうび', once: true, reward: true },
  { id: 'fn_scarecrow', kind: 'furniture', name: 'かかし',            emoji: '🌾', price: 0, desc: '10月の スタンプ20日の ごほうび', once: true, reward: true },
  // 11月の スタンプ
  { id: 'fn_maple',    kind: 'furniture', name: 'もみじの き',        emoji: '🍁', price: 0, desc: '11月の スタンプ7日の ごほうび',  once: true, reward: true },
  { id: 'fw_acorn',    kind: 'fwear',     name: 'どんぐり ぼうし',    emoji: '🌰', price: 0, desc: '11月の スタンプ14日の ごほうび', once: true, reward: true },
  { id: 'fn_mushroom', kind: 'furniture', name: 'きのこの いす',      emoji: '🍄', price: 0, desc: '11月の スタンプ20日の ごほうび', once: true, reward: true, anywhere: true },
  // 12月の スタンプ
  { id: 'fn_snowman',  kind: 'furniture', name: 'ゆきだるま',         emoji: '⛄', price: 0, desc: '12月の スタンプ7日の ごほうび',  once: true, reward: true },
  { id: 'fw_santa',    kind: 'fwear',     name: 'サンタの ぼうし',    emoji: '🎅', price: 0, desc: '12月の スタンプ14日の ごほうび', once: true, reward: true },
  { id: 'fn_xtree',    kind: 'furniture', name: 'クリスマスツリー',   emoji: '🎄', price: 0, desc: '12月の スタンプ20日の ごほうび', once: true, reward: true, anywhere: true },
  // 1月の スタンプ
  { id: 'fn_shishimai', kind: 'furniture', name: 'ししまい',          emoji: '🦁', price: 0, desc: '1月の スタンプ7日の ごほうび',  once: true, reward: true },
  { id: 'fw_hitsuji',  kind: 'fwear',     name: 'ひつじの かぶりもの', emoji: '🐏', price: 0, desc: '1月の スタンプ14日の ごほうび（2027年は ひつじどし）', once: true, reward: true },
  { id: 'fn_kagamimochi', kind: 'furniture', name: 'おおきな かがみもち', emoji: '🍊', price: 0, desc: '1月の スタンプ20日の ごほうび', once: true, reward: true, anywhere: true },
  // ── 1月の しまの ごほうび（たてものの ステージを ぜんぶ クリア。lib/jan.ts）──
  { id: 'fn_ja_mono',   kind: 'furniture', name: 'ミニ モノコード', emoji: '🎸', price: 0, desc: '1月の しま「おとの ホール」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_ja_burner', kind: 'furniture', name: 'じっけん づくえ', emoji: '⚗️', price: 0, desc: '1月の しま「じっけんしつ」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_ja_tank',   kind: 'furniture', name: 'かいだん 水そう', emoji: '🚰', price: 0, desc: '1月の しま「みずの とう」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_ja_train',  kind: 'furniture', name: 'しんかんせんの もけい', emoji: '🚄', price: 0, desc: '1月の しま「かずの ひろば」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_ja_wind',   kind: 'furniture', name: 'ふうしゃ', emoji: '🌀', price: 0, desc: '1月の しま「でんりょく センター」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_ja_ship',   kind: 'furniture', name: 'コンテナせんの もけい', emoji: '🚢', price: 0, desc: '1月の しま「ぼうえき みなと」を クリアした ごほうび', once: true, reward: true, anywhere: true },
  ...PHOTO_ITEMS,
  // ── ハロウィンの おかし・つりの ずかんの ごほうび（ショップでは売らない）──
  { id: 'gf_candy',    kind: 'gift',      name: 'ハロウィンの おかし', emoji: '🍬', price: 0, desc: 'ハロウィンの よるに もらえる・なかよし +2', love: 2, reward: true },
  { id: 'fn_fishsign', kind: 'furniture', name: 'さかなの かんばん',   emoji: '🐟', price: 0, desc: 'さかなを 5しゅるい つった ごほうび',  once: true, reward: true },
  { id: 'fn_castle',   kind: 'furniture', name: 'おしろの もけい',     emoji: '🏰', price: 0, desc: 'クエストで おしろを へいわに した ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_forest',   kind: 'furniture', name: 'もりの トロフィー',   emoji: '🌲', price: 0, desc: 'クエストの まよいの森で もりのぬしを たおした ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_aquarium', kind: 'furniture', name: 'すいそう',           emoji: '🐠', price: 0, desc: 'さかなを 10しゅるい つった ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_fishboat',   kind: 'furniture', name: 'つりぶね',             emoji: '⛵', price: 0, desc: 'さかなを 18しゅるい つった ごほうび', once: true, reward: true },
  { id: 'fn_whalefount', kind: 'furniture', name: 'くじらの ふんすい',     emoji: '🐳', price: 0, desc: 'さかなを 25しゅるい つった ごほうび', once: true, reward: true, anywhere: true },
  // ── けんびきょうの プランクトンずかんの ごほうび（ショップでは売らない）──
  { id: 'fn_medaka',   kind: 'furniture', name: 'メダカの いけ',       emoji: '🐟', price: 0, desc: 'プランクトンを 4しゅるい みつけた ごほうび', once: true, reward: true },
  // ── 星座ずかん・おだんごお供えの ごほうび（ショップでは売らない）──
  { id: 'fn_starsign',   kind: 'furniture', name: 'ほしざの かんばん',     emoji: '🌟', price: 0, desc: '星座を 5しゅるい みつけた ごほうび',  once: true, reward: true },
  { id: 'fn_stardome',   kind: 'furniture', name: 'プラネタリウムドーム', emoji: '🪐', price: 0, desc: '星座を 10しゅるい みつけた ごほうび', once: true, reward: true, anywhere: true },
  { id: 'fn_moonrabbit', kind: 'furniture', name: 'もちつき うさぎ',     emoji: '🐇', price: 0, desc: 'まんげつの よるに おだんごを おそなえした ごほうび', once: true, reward: true, anywhere: true },

  // ── はたけの たね（理科の しょくぶつ。くわしくは lib/plants.ts）──
  { id: 'sd_ingen',    kind: 'seed', name: 'インゲンマメの たね', emoji: '🫘', price: 3, desc: '子葉 2まい・はいにゅう なし', crop: 'gf_mame' },
  { id: 'sd_corn',     kind: 'seed', name: 'トウモロコシの たね', emoji: '🌽', price: 3, desc: '子葉 1まい・はいにゅう あり', crop: 'gf_corn' },
  { id: 'sd_ine',      kind: 'seed', name: 'イネの たね（もみ）', emoji: '🌾', price: 3, desc: '田んぼで そだつ。水の中でも はつが', crop: 'gf_onigiri' },
  { id: 'sd_asagao',   kind: 'seed', name: 'アサガオの たね',     emoji: '🌺', price: 3, desc: 'あさ さいて ひるに しぼむ', crop: 'gf_flower' },
  { id: 'sd_himawari', kind: 'seed', name: 'ヒマワリの たね',     emoji: '🌻', price: 3, desc: 'しぼうが おおい たね', crop: 'gf_sunseed' },
  { id: 'sd_berry',    kind: 'seed', name: 'イチゴの たね',       emoji: '🍓', price: 3, desc: 'はつがに 光が いる', crop: 'gf_berry' },
  { id: 'sd_potato',   kind: 'seed', name: 'ジャガイモの たねいも', emoji: '🥔', price: 4, desc: 'いもは くきが へんかした もの', crop: 'gf_potato' },
  { id: 'sd_soramame', kind: 'seed', name: 'ソラマメの たね',     emoji: '🫛', price: 4, desc: '10月だけ・子葉が 地上に でない', crop: 'gf_soramame', season: 10 },
  { id: 'sd_imo',      kind: 'seed', name: 'サツマイモの なえ',   emoji: '🍠', price: 4, desc: '10〜11月・いもは 根が へんかした もの', crop: 'gf_rawimo', season: 11, seasonAlso: [10] },
  { id: 'sd_tulip',    kind: 'seed', name: 'チューリップの きゅうこん', emoji: '🌷', price: 4, desc: '12月だけ・きゅうこんは 葉が へんかした もの', crop: 'gf_tulip', season: 12 },
  { id: 'sd_komatsuna', kind: 'seed', name: 'コマツナの たね',     emoji: '🥬', price: 4, desc: '1月だけ・さむさに つよい はっぱの やさい', crop: 'gf_komatsuna', season: 1 },
  // むかしの たね（もう うっていない。もっている分・うえた分は そのまま そだつ）
  { id: 'sd_flower',  kind: 'seed', name: 'おはなの たね',     emoji: '🌸', price: 3, desc: 'おはなが 2つ さく',     crop: 'gf_flower', reward: true },
  { id: 'sd_pumpkin', kind: 'seed', name: 'かぼちゃの たね',   emoji: '🎃', price: 4, desc: 'かぼちゃだんごが 2つ', crop: 'gf_pumpkin', reward: true },
  // ── ひりょう（はつがの あとに あげる。3ようそ）──
  { id: 'ft_n', kind: 'fert', name: 'ちっそ ひりょう',   emoji: '🍃', price: 1, desc: '葉が 大きく こい みどりに' },
  { id: 'ft_p', kind: 'fert', name: 'リンさん ひりょう', emoji: '🌸', price: 1, desc: 'はなや みが 1つ ふえる' },
  { id: 'ft_k', kind: 'fert', name: 'カリウム ひりょう', emoji: '🥕', price: 1, desc: '根や いもが じょうぶ（いもが 1つ ふえる）' },
  // ── はたけで とれる もの（ショップでは売らない）──
  { id: 'gf_mame',     kind: 'gift', name: 'いんげんまめ',   emoji: '🫘', price: 0, desc: 'はたけで とれた・なかよし +2', love: 2, reward: true },
  { id: 'gf_corn',     kind: 'gift', name: 'とうもろこし',   emoji: '🌽', price: 0, desc: 'はたけで とれた・なかよし +2', love: 2, reward: true },
  { id: 'gf_onigiri',  kind: 'gift', name: 'おにぎり',       emoji: '🍙', price: 0, desc: 'はたけの おこめで・なかよし +2', love: 2, reward: true },
  { id: 'gf_sunseed',  kind: 'gift', name: 'ひまわりの たね', emoji: '🌻', price: 0, desc: 'はたけで とれた・なかよし +2', love: 2, reward: true },
  { id: 'gf_potato',   kind: 'gift', name: 'じゃがバター',   emoji: '🥔', price: 0, desc: 'はたけで とれた・なかよし +2', love: 2, reward: true },
  { id: 'gf_soramame', kind: 'gift', name: 'そらまめ',       emoji: '🫛', price: 0, desc: 'はたけで とれた・なかよし +3', love: 3, reward: true },
  { id: 'gf_tulip',    kind: 'gift', name: 'チューリップ',   emoji: '🌷', price: 0, desc: 'はたけで さいた・なかよし +3', love: 3, reward: true },
  { id: 'gf_komatsuna', kind: 'gift', name: 'こまつな',      emoji: '🥬', price: 0, desc: 'はたけで とれた・なかよし +3', love: 3, reward: true },
  // ── 名探偵あんりの ごほうび（ショップでは売らない）──
  { id: 'cs_magnifier', kind: 'costume',   name: 'むしめがね',         emoji: '🔍', price: 0, desc: 'じけんを 3つ かいけつした ごほうび',  once: true, reward: true },
  { id: 'fn_detective', kind: 'furniture', name: 'たんてい じむしょ',   emoji: '🔎', price: 0, desc: 'じけんを 5つ かいけつした ごほうび',  once: true, reward: true, anywhere: true },
  { id: 'fn_birthday_yusei_2026', kind: 'furniture', name: 'おたんじょうび ケーキ', emoji: '🎂', price: 0, desc: '2026ねん 11がつ10にちの きねん', once: true, reward: true, anywhere: true },
  // あきの しゅうかくさい（2026-11）の ごほうび
  { id: 'fn_inamura', kind: 'furniture', name: 'いなむら',           emoji: '🌾', price: 0, desc: 'みのりを 10こ あつめた ごほうび',  once: true, reward: true },
  { id: 'fn_mikoshi', kind: 'furniture', name: 'しゅうかくの おみこし', emoji: '🏮', price: 0, desc: 'みのりを 20こ あつめた ごほうび',  once: true, reward: true },
  { id: 'fn_yagura',  kind: 'furniture', name: 'おまつりの やぐら',   emoji: '🥁', price: 0, desc: 'みのりを 30こ あつめた ごほうび',  once: true, reward: true },
  // ── サンタの おもちゃこうじょうの ごほうび ──
  { id: 'fn_toybox',     kind: 'furniture', name: 'おもちゃばこ',         emoji: '🧸', price: 0, desc: 'ぶひんを 10こ あつめた ごほうび', once: true, reward: true },
  { id: 'fn_toytrain',   kind: 'furniture', name: 'おもちゃの きしゃ',    emoji: '🚂', price: 0, desc: 'ぶひんを 20こ あつめた ごほうび', once: true, reward: true },
  { id: 'fn_toyfactory', kind: 'furniture', name: 'サンタの こうじょう',  emoji: '🏭', price: 0, desc: 'ぶひんを 30こ あつめた ごほうび', once: true, reward: true },
  // ── ねんがじょう だいさくせん（2027-01）の ごほうび ──
  { id: 'fw_postcap', kind: 'fwear',     name: 'ゆうびんやさんの ぼうし', emoji: '🧢', price: 0, desc: 'ねんがじょうを 10つう あつめた ごほうび', once: true, reward: true },
  { id: 'fn_redpost', kind: 'furniture', name: 'まるい あかポスト',       emoji: '📮', price: 0, desc: 'ねんがじょうを 25つう あつめた ごほうび', once: true, reward: true, anywhere: true },
  { id: 'ht_detective', kind: 'hat',       name: 'めいたんていの ぼうし', emoji: '🕵️', price: 0, desc: 'じけんを ぜんぶ かいけつした ごほうび', once: true, reward: true },
  // ── しょくぶつ ずかんの ごほうび ──
  { id: 'fn_planter',    kind: 'furniture', name: 'うえきばち だな', emoji: '🪴', price: 0, desc: 'しょくぶつを 5しゅるい しゅうかくした ごほうび',  once: true, reward: true, anywhere: true },
  { id: 'fn_greenhouse', kind: 'furniture', name: 'ミニ おんしつ',   emoji: '🏡', price: 0, desc: 'しょくぶつを 10しゅるい しゅうかくした ごほうび', once: true, reward: true },
  ...ROOM_ITEMS,
];

/** その場所に置ける家具か */
export function placeableIn(item: Item | undefined, area: 'main' | 'east' | 'nov' | 'jan' | 'house' | 'school' | 'moon' | 'mars' | 'sun'): boolean {
  if (!item || area === 'moon' || area === 'mars' || area === 'sun') return false;
  if (item.anywhere) return item.kind === 'furniture' || item.kind === 'indoor';
  if (area === 'school') return item.kind === 'classroom';
  if (area === 'house' && item.alsoHouse) return true;
  return area === 'house' ? item.kind === 'indoor' : item.kind === 'furniture';
}

/** まいにちスタンプの ごほうび（その月の日数）。item がないものは プレゼント3つ */
export interface StampReward { days: number; item?: string; label: string }
/** 月（1..12）ごとの 7・14・20日の品。表にない月は 9月と同じ（🏆👑⛲）。持っている品は プレゼント3つに かわる */
const STAMP_ITEMS_BY_MONTH: Record<number, [string, string, string]> = {
  9: ['fn_trophy', 'fw_gold', 'fn_fountain'],
  10: ['fn_lantern', 'fw_moon', 'fn_scarecrow'],
  11: ['fn_maple', 'fw_acorn', 'fn_mushroom'],
  12: ['fn_snowman', 'fw_santa', 'fn_xtree'],
  1: ['fn_shishimai', 'fw_hitsuji', 'fn_kagamimochi'],
};
export function stampRewardsFor(month: number): StampReward[] {
  const ids = STAMP_ITEMS_BY_MONTH[month] ?? STAMP_ITEMS_BY_MONTH[9];
  const lbl = (id: string) => `${ITEM_BY_ID[id].emoji} ${ITEM_BY_ID[id].name}`;
  return [
    { days: 3, label: '🎁 プレゼント 3つ' },
    { days: 7, item: ids[0], label: lbl(ids[0]) },
    { days: 14, item: ids[1], label: lbl(ids[1]) },
    { days: 20, item: ids[2], label: lbl(ids[2]) },
  ];
}
/** スタンプの月として 表があるか（点検スクリプト用に export） */
export const STAMP_MONTHS = Object.keys(STAMP_ITEMS_BY_MONTH).map(Number);
/** たからばこ・スタンプで もらえる プレゼント（季節の品は入れない） */
export const EVERYDAY_GIFTS = ['gf_cookie', 'gf_flower', 'gf_berry', 'gf_apple', 'gf_book', 'gf_dango'];

/** いまの月（1..12）。?season=10 で見た目の確認ができる */
export function seasonNow(): number {
  const q = Number(new URLSearchParams(location.search).get('season'));
  return q >= 1 && q <= 12 ? q : new Date().getMonth() + 1;
}
/** ショップに並べるか（季節の品は その月だけ。もう持っている きせかえは いつでも見える） */
export function onSale(item: Item, ownedIds: string[]): boolean {
  // ごほうびの ぼうし・きせかえは、もっていれば「きせかえ」に でる（そうびする ため）
  if (item.reward) return (item.kind === 'hat' || item.kind === 'costume' || item.kind === 'fwear') && ownedIds.includes(item.id);
  return !item.season || item.season === seasonNow() || !!item.seasonAlso?.includes(seasonNow()) || ownedIds.includes(item.id);
}

/** 建てる順番。前のを建てると次が出る */
export const BUILD_ORDER = ['bd_house', 'bd_pier', 'bd_light', 'bd_school', 'bd_bridge', 'bd_wheel', 'bd_observ', 'bd_moon', 'bd_imo', 'bd_arbor', 'bd_base', 'bd_planet', 'bd_xtree', 'bd_kotatsu', 'bd_onsen', 'bd_tenki'];
/** たてると いっしょに もらえる おまけの たてもの（BUILD_ORDER には いれない） */
export const BUILD_BONUS: Record<string, string[]> = { bd_base: ['bd_rocket'] };
/** けんすけの 端末は 建物が ぜんぶ たっている（おまけも ふくむ） */
export const ALL_BUILDINGS: string[] = [...BUILD_ORDER, ...Object.values(BUILD_BONUS).flat()];
/** 親が たっていれば おまけも たっている ことにする（まえの セーブにも つく） */
export function withBonus(buildings: string[]): string[] {
  const add = buildings.flatMap((id) => BUILD_BONUS[id] ?? []).filter((id) => !buildings.includes(id));
  return add.length ? [...buildings, ...add] : buildings;
}
/** つぎに建てるもの＝BUILD_ORDER の順で まだ建てていない最初の1つ（途中に足しても 今のセーブが こわれない） */
export function nextBuildId(buildings: string[]): string | undefined {
  return BUILD_ORDER.find((id) => !buildings.includes(id));
}
export const WHEEL_TITLE = 'しまの おうさま';

/** 建てた数 → 島の広がり段階（0..2）。さんばしで1段、がっこうでもう1段 */
export function expansionOf(buildings: string[]): number {
  return buildings.includes('bd_school') ? 2 : buildings.includes('bd_pier') ? 1 : 0;
}

/** 教科キャラの だいすきなもの（ポイント2倍） */
export const FAVORITE: Record<string, string> = {
  mochiusa: 'gf_dango',   // 🐰 もちつきうさぎ（月）
  tanuki: 'gf_dango', owl: 'gf_book', parrot: 'gf_berry', rabbit: 'gf_flower', bear: 'gf_cookie', cow: 'gf_apple', koala: 'gf_flower', giraffe: 'gf_book', chick: 'gf_berry', mouse: 'gf_cookie',
  dog: 'gf_book', cheetah: 'gf_berry', lion: 'gf_cookie', bee: 'gf_flower', pig: 'gf_apple',
  otter: 'gf_book', tiger: 'gf_cookie', peacock: 'gf_flower', beaver: 'gf_apple', mole: 'gf_berry', seal: 'gf_dango', armadillo: 'gf_cookie', kangaroo: 'gf_berry', pigeon: 'gf_book', bat: 'gf_apple', flamingo: 'gf_berry', goat: 'gf_book',
};
export const GIFTS_PER_DAY = 3;
/** ♥が1つ増える なかよしポイント */
export const LOVE_STEPS = [3, 8, 15, 25, 40];
export function heartsOf(pts: number): number {
  return LOVE_STEPS.filter((t) => pts >= t).length;
}
export const FOLLOW_HEARTS = 3;

export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export const KIND_TABS: { key: 'eat' | 'gear' | 'gift' | 'seed' | 'dress' | 'room' | 'home' | 'build'; label: string; kinds: ItemKind[] }[] = [
  { key: 'eat',   label: '🍙 エサ・おやつ', kinds: ['food', 'snack'] },
  { key: 'gift',  label: '🎁 プレゼント',   kinds: ['gift'] },
  { key: 'seed',  label: '🌱 たね',         kinds: ['seed', 'fert'] },
  // 'gear'（じゅう・たて）はミニバトル用だったので、バトル廃止とともに売り場から外した
  { key: 'dress', label: '🎀 きせかえ',     kinds: ['costume', 'hat', 'fwear'] },
  { key: 'room',  label: '🌴 かぐ',         kinds: ['furniture'] },
  { key: 'home',  label: '🛋️ へや',         kinds: ['indoor', 'wall', 'floor', 'classroom'] },
  { key: 'build', label: '🏗️ けんせつ',     kinds: ['building'] },
];

export function isConsumable(item: Item): boolean {
  return item.kind === 'food' || item.kind === 'snack' || item.kind === 'gift' || item.kind === 'seed' || item.kind === 'fert';
}

export function slotOf(item: Item): 'weapon' | 'shield' | 'costume' | 'hat' | null {
  if (item.kind === 'gun') return 'weapon';
  if (item.kind === 'shield') return 'shield';
  if (item.kind === 'costume') return 'costume';
  if (item.kind === 'hat') return 'hat';
  return null;
}

