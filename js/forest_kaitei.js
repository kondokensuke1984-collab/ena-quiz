// ============================================================
// 🌊 しんかいの うみ（まよいの森の 8つめの ステージ。js/forest.js から よぶ。2027-01）
//   ・そらの しろが へいわに なると、うみべに せんすいかんが でて もぐれる
//   ・ちずは 深さで 3つ（あさい うみ → しずんだ ふね → しんかい）。下へ いくほど くらい
//   ・📡 ソナー「ピーン」：まわりの かくれた みち・たからばこ・しんじゅを 見つける（その日だけ save.forest.kt.found）
//     ポンが「どっちから 音が はねかえってきたか」を おしえる。ちずを つくりなおさず、見た目だけ きりかえる
//   ・⚪ ひかる しんじゅ 3つ（save.forest.kt.pearls）→「音１・音２」の おはなし（問題は ださない）→ ぬしの もんが ひらく
//   ・しんかいのぬし ちょうちんアンコウ（8問・kind 'kaitei'）。はじめて たおすと save.kaiteiPeace（ずっと）
//   ・🐋 ポンの ものがたり：まいごの こクジラ。ぬしが さわいで おかあさんの 声が きこえない → 勝つと うたが とどいて 再会
//   学びの 中身は 1月の「音１」「音２」まとめ（/oto1.html・/oto2.html）と おなじ ことだけ。
// ============================================================
// 記号：( いわの かべ　+ あさい うみの すな　_ ふねの まわりの すな・ふねの ゆか　- しんかいの どろ
//       * サンゴ　< かいそう・いわ（かくれた ものも これに 見える）　[ しずんだ ふねの かべ　! ぬしの もん
//       @ しんじゅの かい　| しんかいのぬし　/ せんすいかん　: ほんだい　W ふしぎな あわ　$ たからばこ　P たてふだ　V まちの ひと
const KAITEI_ROWS = [
  '(((((((((((((((((((',
  '(((++/++++*+++(((((',
  '((+++++++*+++++++((',
  '((*+++P+++++*++++((',
  '(++++++++++++++<++(',
  '(+$*++<++*+++++++@(',
  '(((*++((((((+++<(((',
  '(((((((((((((+(((((',
  '((_____________W(((',
  '((_[[[[[[[[[[[__(((',
  '(__[$_____@__[___((',
  '(__[_________[_P_((',
  '((_[[[[_[[[[[[___((',
  '((_______________((',
  '(((((((((((((((_(((',
  '((---(-----(-----((',
  '(------<-$---<----(',
  '(@<--((------((--((',
  '(----(((:---(((((((',
  '(((!(((((((((((((((',
  '((---((((|(((W(((((',
  '((---------------((',
  '(((-------------(((',
  '(((((((((((((((((((',
];
const KAITEI_SPOTS = { start: [5, 2], boss: [9, 20], exit: [5, 1], gate: [3, 19] };
const KAITEI_PEARLS = [[17, 5], [10, 10], [1, 17]];     // あさい うみ・ふねの なか・しんかい（おはなしの じゅん）
// ソナーで 見つかる もの（見つかる までは「<」に 見えて とおれない）
const KAITEI_HIDDEN = [
  { at: [17, 5], what: 'pearl', name: 'ひかる しんじゅ' },
  { at: [13, 7], what: 'path', name: 'ふねへ つづく みち' },
  { at: [7, 12], what: 'door', name: 'ふねの いりぐち' },
  { at: [15, 14], what: 'path', name: 'しんかいへ つづく みち' },
  { at: [1, 17], what: 'pearl', name: 'ひかる しんじゅ' },
  { at: [9, 16], what: 'chest', name: 'たからばこ' },
];
const KAITEI_SUB = [4, 5], KAITEI_BEACH_BACK = [5, 5];   // うみべの せんすいかん（そらの しろが へいわに なってから）と おりる ところ
const KAITEI_PING_R2 = 20;                               // ソナーが とどく ひろさ（マスの 2じょう）
const KAITEI_SIGNS = {
  '6,3': '🪧 たてふだ「ここは あさい うみ。太陽の 光が とどいて あかるい。📡 ピーンを おすと、かくれた ものが みつかるよ」',
  '15,11': '🪧 たてふだ「しずんだ ふね。いりぐちは ふさがって みえない。ふねの ちかくで 📡 ピーン！」',
};
const KAITEI_VILLAGERS = [
  [8, 4, 'fm_tatsu', 'たつのこん「音を 出している ものを 音源と いうんだ。音源は こまかく ふるえて いるよ」'],
  [12, 2, 'fm_hari', 'ハリプク「スポンジや カーテンの ような やわらかい ものは、音を すいとって しまうんだ。吸収と いうよ」'],
  [2, 13, 'fm_kabuto', 'カブトガニン「音は 固体が いちばん はやい。鉄の なかは 1秒間に 約6000mも すすむのじゃ」'],
  [14, 10, 'fm_same', 'サメッチ「音を 出す ものが 近づく ときは 高く、遠ざかる ときは ひくく きこえる。ドップラー効果だぜ」'],
  [3, 16, 'fm_mendako', 'めんだこん「弦は、みじかく・ほそく・つよく はる ほど 高い 音に なるの」'],
  [16, 15, 'fm_gusoku', 'よろいグソク「おなじ 振動数の 音さを むかいあわせに すると、ならして いない ほうも なりだす。共鳴で ござる」'],
];

function forestKaiteiPeace() { return !!save.kaiteiPeace; }   // 🕊 しんかいのぬしを たおして へいわに なった（ずっと）
function forestKaiteiState() {
  const f = save.forest;
  if (!f.kt || !Array.isArray(f.kt.pearls) || !Array.isArray(f.kt.found)) f.kt = { pearls: [], found: [], talk: [] };
  if (!Array.isArray(f.kt.talk)) f.kt.talk = [];
  return f.kt;
}
function forestKaiteiGateOn() { return forestKaiteiPeace() || forestKaiteiState().pearls.length >= KAITEI_PEARLS.length; }
function forestKaiteiFound(i) { return forestKaiteiPeace() || forestKaiteiState().found.includes(i); }
function forestKaiteiHiddenAt(x, y) { return KAITEI_HIDDEN.findIndex(h => h.at[0] === x && h.at[1] === y); }
// 深さ：あさい うみ・しずんだ ふね・しんかい
function forestKaiteiZone(y) { return y <= 7 ? 'asai' : y <= 14 ? 'fune' : 'fukai'; }
const KAITEI_ZONE_NAME = { asai: 'あさい うみ', fune: 'しずんだ ふね', fukai: 'しんかい' };
function forestKaiteiFloor(y) { return { asai: '+', fune: '_', fukai: '-' }[forestKaiteiZone(y)]; }
function forestKaiteiMobs() { return KAITEI_ZONE_MOBS[forestKaiteiZone(save.forest.y)]; }
function forestKaiteiPonOn() { return forestArea() === 'kaitei' && !forestKaiteiPeace(); }

// いまの じょうたい（見つけた もの・もん）を ちずに うつす。ちずを よみなおさずに よべる
function forestKaiteiSync(m) {
  KAITEI_HIDDEN.forEach((h, i) => {
    const [x, y] = h.at;
    m.t[y * m.W + x] = forestKaiteiFound(i) ? KAITEI_ROWS[y][x] : '<';
  });
  const [gx, gy] = KAITEI_SPOTS.gate;
  m.t[gy * m.W + gx] = forestKaiteiGateOn() ? '-' : '!';
  return m;
}
function forestKaiteiMap() {
  return forestVillagers(forestKaiteiSync(forestFixedMap(KAITEI_ROWS, 'kaitei', KAITEI_SPOTS.start, '(')), KAITEI_VILLAGERS, forestKaiteiPeace());
}
// うみべに せんすいかんを うかべる
function forestKaiteiBeach(m) {
  if (forestSkyPeace()) m.t[KAITEI_SUB[1] * m.W + KAITEI_SUB[0]] = '/';
  return m;
}

// ── めざす ところ ──
// つぎに さがす もの（じゅんばん）。{ at, seen：もう 見えているか, name, zone }
function forestKaiteiNext() {
  const kt = forestKaiteiState();
  const hid = i => ({ at: KAITEI_HIDDEN[i].at, seen: false, name: KAITEI_HIDDEN[i].name });
  const pearl = (p, h) => h >= 0 && !forestKaiteiFound(h) ? hid(h) : { at: KAITEI_PEARLS[p], seen: true, name: 'ひかる しんじゅ' };
  const z = forestKaiteiZone(save.forest.y);
  let n = null;
  if (!kt.pearls.includes(0)) n = pearl(0, 0);
  else if (!kt.pearls.includes(1)) n = !forestKaiteiFound(1) ? hid(1) : !forestKaiteiFound(2) ? hid(2) : pearl(1, -1);
  else if (!kt.pearls.includes(2)) n = !forestKaiteiFound(3) ? hid(3) : pearl(2, 4);
  if (!n) return null;
  n.zone = forestKaiteiZone(n.at[1]);
  n.here = n.zone === z;
  return n;
}
function forestKaiteiGoal() {
  const f = save.forest, today = todayKey(), kt = forestKaiteiState();
  if (forestKaiteiPeace() && f.kaiteiDay !== today) return { at: KAITEI_SPOTS.boss, h: 3.1, text: '🕊 へいわな しんかい。おくの アンコウに 2かい はなしかけると しょうぶ！' };
  if (f.kaiteiDay === today) return { at: KAITEI_SPOTS.exit, h: 1.8, text: '🌊 きょうの うみは クリア！ せんすいかんで うみべへ もどろう' };
  const n = forestKaiteiNext();
  if (!n) return { at: f.y >= 19 ? KAITEI_SPOTS.boss : KAITEI_SPOTS.gate, h: f.y >= 19 ? 3.1 : 1.7, text: '🎯 ⚪ 3つの しんじゅで もんが ひらいた！ おくの しんかいのぬしの ところへ！' };
  const c = '（⚪ ' + kt.pearls.length + ' / ' + KAITEI_PEARLS.length + '）';
  if (n.seen) return { at: n.at, h: 1.8, text: '🎯 ' + KAITEI_ZONE_NAME[n.zone] + 'の ⚪ ' + n.name + 'を しらべよう！' + c };
  return { at: null, text: '📡 ' + (n.zone === 'fukai' || n.here ? '' : KAITEI_ZONE_NAME[n.zone] + 'で ') + '「ピーン」を おして、' + (n.name === 'ひかる しんじゅ' ? '⚪ ' : '') + n.name + 'を さがそう！' + c };
}
function forestKaiteiHud() {
  return forestKaiteiPeace() ? '🕊 へいわな しんかい　'
    : '🌊 ' + KAITEI_ZONE_NAME[forestKaiteiZone(save.forest.y)] + '　⚪ しんじゅ ' + forestKaiteiState().pearls.length + ' / ' + KAITEI_PEARLS.length + '　';
}
function forestKaiteiHudButtons() {
  const b = document.getElementById('fz-pingbtn');
  if (b) b.style.display = forestArea() === 'kaitei' ? '' : 'none';
}
// 深さが かわったら ポンが ひとこと（その日 1かいずつ）
let forestKaiteiLastZone = '';
function forestKaiteiZoneTalk() {
  if (forestArea() !== 'kaitei') return;
  const z = forestKaiteiZone(save.forest.y);
  if (z !== forestKaiteiLastZone) { forestKaiteiLastZone = z; forestHud(); }
  if (!forestKaiteiPonOn()) return;
  const talk = forestKaiteiState().talk;
  if (talk.includes(z)) return;
  talk.push(z);
  if (z === 'fune') forestSay('🐋 ポン「わあ、おおきな ふねが しずんでる…。なかに なにか ひかって いるよ！」');
  if (z === 'fukai') forestSay('🐋 ポン「まっくらだね…。でも 音なら とどくよ。📡 ピーンで さがそう！」');
}

// ── 📡 ソナー ──
let forestKaiteiPingFx = null;      // { x, y, t }（t：はじめてからの 秒。3D・2D の 光の わ）
let forestKaiteiPingAt = 0;
function forestKaiteiDirName(dx, dy) {
  const a = Math.abs(dx), b = Math.abs(dy);
  const h = dx > 0 ? 'みぎ' : 'ひだり', v = dy > 0 ? 'した' : 'うえ';
  return a > b * 2 ? h : b > a * 2 ? v : h + ' ' + v;
}
function forestKaiteiPing() {
  if (forestArea() !== 'kaitei' || !forestOn() || forestBusy) return;
  const now = performance.now();
  if (now - forestKaiteiPingAt < 900) return;      // れんだ しても 1かいずつ
  forestKaiteiPingAt = now;
  const f = save.forest, kt = forestKaiteiState();
  forestKaiteiPingFx = { x: f.x, y: f.y, t: 0 };
  const got = [];
  if (!forestKaiteiPeace()) KAITEI_HIDDEN.forEach((h, i) => {
    const dx = h.at[0] - f.x, dy = h.at[1] - f.y;
    if (!kt.found.includes(i) && dx * dx + dy * dy <= KAITEI_PING_R2 && forestKaiteiReach(h.at, f)) { kt.found.push(i); got.push(h); }
  });
  if (typeof fmSonar === 'function') fmSonar(got.length > 0);
  if (got.length) {
    forestLastBump = '';
    persist(); forestKaiteiSync(fz); forestHud(); forestDrawMap();
    return forestSay('📡 ピーン…… コーン！ ✨ ' + got.map(h => h.name).join('と ') + 'を みつけた！');
  }
  if (forestKaiteiPeace()) return forestSay('📡 ピーン…… しずかな うみに 音が ひろがって いく。');
  const n = forestKaiteiNext();
  if (!n) return forestSay('📡 ピーン…… 🐋 ポン「もんの むこうから、おおきな なにかの 音が する…！」');
  const dir = forestKaiteiDirName(n.at[0] - f.x, n.at[1] - f.y);
  forestSay('📡 ピーン…… 🐋 ポン「' + dir + 'の ほうから 音が はねかえって きたよ！' + (n.seen ? '' : ' もっと ちかくで ならして みよう') + '」');
}
// まだ いけない ふかさの ものは 見つけない（かべの むこうの しんじゅが さきに 見えないように）
function forestKaiteiReach(at, f) {
  const order = { asai: 0, fune: 1, fukai: 2 }, a = order[forestKaiteiZone(at[1])], b = order[forestKaiteiZone(f.y)];
  return a <= b;
}

// ── はなしの 画面 ──
const KAITEI_PEARL_SVG = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g stroke="' + FMON_INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
  '<path d="M24 108 C24 54 62 22 100 22 C138 22 176 54 176 108 Q138 126 100 126 Q62 126 24 108 Z" fill="#f9a8d4"/>' +
  '<path d="M100 24 L100 122 M68 32 L56 116 M132 32 L144 116" fill="none" stroke-width="4" opacity=".45"/>' +
  '<path d="M24 128 Q62 112 100 112 Q138 112 176 128 C172 164 138 182 100 182 C62 182 28 164 24 128 Z" fill="#fbcfe8"/>' +
  '<circle cx="100" cy="112" r="36" fill="#fefce8"/><path d="M78 104 C82 92 90 86 100 84" fill="none" stroke="#fff" stroke-width="8"/>' +
  '<circle cx="88" cy="112" r="5" fill="' + FMON_INK + '" stroke="none"/><circle cx="112" cy="112" r="5" fill="' + FMON_INK + '" stroke="none"/>' +
  '<path d="M92 126 Q100 133 108 126" fill="none" stroke-width="4"/></g></svg>';
const KAITEI_SUB_SVG = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g stroke="' + FMON_INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
  '<path d="M104 62 L104 30 L128 30" fill="none" stroke-width="10"/><path d="M76 78 L82 58 L124 58 L130 78 Z" fill="#f59e0b"/>' +
  '<path d="M20 118 C20 90 52 76 96 76 C146 76 172 94 172 118 C172 144 146 160 96 160 C52 160 20 146 20 118 Z" fill="#facc15"/>' +
  '<path d="M170 104 L190 88 L190 148 L170 132 Z" fill="#f59e0b"/><circle cx="60" cy="114" r="18" fill="#bae6fd"/><circle cx="106" cy="114" r="14" fill="#bae6fd"/><circle cx="142" cy="114" r="10" fill="#bae6fd"/>' +
  '<path d="M52 108 Q56 102 62 102" fill="none" stroke="#fff"/></g></svg>';
function forestKaiteiFace(who) {
  if (who === 'pearl') return KAITEI_PEARL_SVG + '<span>ひかる しんじゅ</span>';
  if (who === 'sub') return KAITEI_SUB_SVG + '<span>せんすいかん</span>';
  if (who === 'ankou') return CHARS[FOREST_KAITEI_KEY](6, 100, 88, {}) + '<span>ちょうちん<br>アンコウ</span>';
  if (who === 'mama') return CHARS[FOREST_MAMA_KEY](6, 100, 88, {}) + '<span>おかあさん<br>クジラ</span>';
  return CHARS[FOREST_PON_KEY](6, 100, 88, {}) + '<span>ポン</span>';
}
function forestKaiteiTalk(lines, done, head) { forestSkyTalk(lines, done, head || '🌊 しんかいの うみ', { face: forestKaiteiFace, cls: 'sky kaitei' }); }

// ── 📚 しんじゅの おはなし（1月の「音１」「音２」と おなじ 中身）──
const KAITEI_FIG_SPEED = '<div class="fz-kt-bars">' +
  [['鉄（固体）', '約6000m', 100, '#94a3b8'], ['水（液体）', '約1500m', 25, '#38bdf8'], ['空気（気体）', '約340m', 5.7, '#fbbf24']]
    .map(([n, v, w, c]) => '<div><span>' + n + '</span><i><u style="width:' + w + '%; background:' + c + '"></u></i><em>' + v + '</em></div>').join('') +
  '<small>1秒間に すすむ きょり</small></div>';
const KAITEI_FIG_ECHO = '<svg class="fz-kt-fig" viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">' +
  '<rect width="320" height="150" rx="10" fill="#0c4a6e"/><path d="M0 128 Q60 116 120 126 T240 124 T320 128 L320 150 L0 150 Z" fill="#a16207"/>' +
  '<ellipse cx="86" cy="26" rx="34" ry="13" fill="#facc15" stroke="#1e1b4b" stroke-width="2.5"/><rect x="76" y="8" width="20" height="9" rx="3" fill="#f59e0b" stroke="#1e1b4b" stroke-width="2.5"/><circle cx="70" cy="26" r="5" fill="#bae6fd"/><circle cx="88" cy="26" r="5" fill="#bae6fd"/>' +
  '<path d="M72 46 L72 112 M66 103 L72 113 L78 103" fill="none" stroke="#fde047" stroke-width="4"/><path d="M104 114 L104 48 M98 57 L104 47 L110 57" fill="none" stroke="#f9a8d4" stroke-width="4"/>' +
  '<text x="28" y="86" font-size="13" font-weight="800" fill="#fde047">いき</text><text x="116" y="86" font-size="13" font-weight="800" fill="#f9a8d4">かえり</text>' +
  '<text x="174" y="40" font-size="13" font-weight="800" fill="#fff">2秒で もどってきた</text><text x="174" y="64" font-size="13" font-weight="800" fill="#fff">1500×2＝3000m</text>' +
  '<text x="174" y="84" font-size="11.5" font-weight="800" fill="#bae6fd">（いきと かえり）</text><text x="174" y="108" font-size="14" font-weight="800" fill="#fde047">÷2 → 1500m</text></svg>';
const KAITEI_FIG_WAVE = (() => {
  const wave = (x0, y0, w, amp, n) => {
    let d = 'M' + x0 + ' ' + y0;
    for (let i = 1; i <= 60; i++) d += ' L' + (x0 + w * i / 60).toFixed(1) + ' ' + (y0 - Math.sin(i / 60 * Math.PI * 2 * n) * amp).toFixed(1);
    return '<path d="' + d + '" fill="none" stroke="#4ade80" stroke-width="2.5"/>';
  };
  const box = (x, y, t, amp, n) => '<rect x="' + x + '" y="' + y + '" width="146" height="50" rx="6" fill="#052e16"/>' + wave(x + 8, y + 25, 130, amp, n) +
    '<text x="' + (x + 73) + '" y="' + (y + 65) + '" font-size="12.5" font-weight="800" fill="#0c4a6e" text-anchor="middle">' + t + '</text>';
  return '<svg class="fz-kt-fig" viewBox="0 0 320 146" xmlns="http://www.w3.org/2000/svg">' +
    box(8, 2, '大きい 音（振幅が 大きい）', 20, 3) + box(166, 2, '小さい 音（振幅が 小さい）', 7, 3) +
    box(8, 76, '高い 音（振動数が 多い）', 14, 7) + box(166, 76, 'ひくい 音（振動数が 少ない）', 14, 2) + '</svg>';
})();
const KAITEI_LESSONS = [
  // 1 あさい うみ：音の しょうたいと はやさ
  [['pearl', 'コーン…♪ わたしは ひかる しんじゅ。<br>音の しょうたいを おしえて あげよう。'],
   ['pearl', '音を 出している もの（<b>音源</b>）は、こまかく ふるえている。この ふるえを <b>振動（しんどう）</b> と いう。振動が まわりに つたわって、音に なるんだよ。'],
   ['pearl', '音は 空気だけで なく、水や 鉄の なかも つたわる。はやい じゅんに <b>固体 ＞ 液体 ＞ 気体</b>。' + KAITEI_FIG_SPEED],
   ['pon', 'うみの なかだと、空気の なかより ずっと はやく 音が とどくんだ！ だから クジラは 声で おはなし するんだよ。']],
  // 2 しずんだ ふね：はんしゃと ソナー
  [['pearl', 'コーン…♪ ここは しずんだ ふね。<br>はねかえる 音の おはなしだ。'],
   ['pearl', '音は、かたい ものに あたると はねかえる。これを <b>反射（はんしゃ）</b> と いう。スポンジの ような やわらかい ものには すいとられる（<b>吸収</b>）。'],
   ['pearl', '「📡 ピーン」も 反射の しくみ。音を 出して、はねかえって くるまでの 時間で、ものまでの きょりが わかる。'],
   ['pearl', 'はねかえって きた 音は <b>往復</b>しているから、<b>2で わる</b> のを わすれないでね。' + KAITEI_FIG_ECHO],
   ['pon', 'いきと かえりが あるから、はんぶんに するんだね！']],
  // 3 しんかい：音の 大きさ・高さ・超音波
  [['pearl', 'コーン…♪ ここは しんかい。<br>音の 大きさと 高さの おはなしだ。'],
   ['pearl', '音の 大きさは 振動の はば＝<b>振幅（しんぷく）</b>、音の 高さは 1秒間に 振動する 回数＝<b>振動数</b> で きまる。振動数の 単位は <b>Hz（ヘルツ）</b>。' + KAITEI_FIG_WAVE],
   ['pearl', 'ヒトに きこえるのは 約20Hz〜20000Hz。それより 振動数が 多くて きこえない 音を <b>超音波（ちょうおんぱ）</b> と いう。'],
   ['pearl', '超音波の 反射を つかうと、おなかの なかの ように 目で 見えない ところも しらべられるんだよ。'],
   ['pon', 'しんじゅが 3つ そろった！ ぬしの もんが ひらくよ。ルナ、いこう！']],
];

// ── しらべる（forestInteract から。あつかったら true）──
function forestKaiteiInteract(x, y, t) {
  const a = forestArea(), f = save.forest;
  // 🌊 うみべの せんすいかん
  if (a === 'beach' && t === '/') {
    if (forestKaiteiPeace()) { forestGoArea('kaitei', KAITEI_SPOTS.start, 'down', '🌊 せんすいかんで へいわな しんかいの うみに もぐった！'); return true; }
    const go = () => forestGoArea('kaitei', KAITEI_SPOTS.start, 'down', '🌊 うみの なかに ついた！ 🐋 ポンが ついてくる。📡「ピーン」で かくれた ものを さがそう');
    if (save.ponMet) { go(); return true; }
    forestKaiteiTalk([
      ['sub', 'きいろい せんすいかんだ。のると、うみの そこまで もぐれるみたい。…あれ？ なみの あいだから、ちいさな こえが する。'],
      ['pon', 'えーん… ぼく、こクジラの ポン。おかあさんと はぐれちゃったの。'],
      ['pon', 'クジラは 声で よびあうの。でも しんかいのぬしが ドンドン さわいで、おかあさんの 声が きこえないんだ…。'],
      ['pon', 'この せんすいかんには「📡 ソナー」が ついてるよ。「ピーン」と 音を 出して、はねかえって きた 音で かくれた ものを さがせるの。'],
      ['pon', 'ひかる しんじゅを 3つ あつめると、ぬしの ところの もんが ひらくんだって。おねがい、いっしょに きて！'],
    ], () => { save.ponMet = true; persist(); go(); }, '🌊 うみべの せんすいかん');
    return true;
  }
  if (a !== 'kaitei') return false;
  if (t === '/') { forestGoArea('beach', KAITEI_BEACH_BACK, 'right', '🌊 せんすいかんで うみべに もどってきた。'); return true; }
  if (t === '@') {
    const idx = KAITEI_PEARLS.findIndex(([px, py]) => px === x && py === y), kt = forestKaiteiState();
    if (idx < 0) return false;
    if (typeof fmJingle === 'function') fmJingle('heal');
    if (kt.pearls.includes(idx) || forestKaiteiPeace()) { forestKaiteiTalk(KAITEI_LESSONS[idx].slice(0, forestKaiteiPeace() ? -1 : undefined), null, '⚪ もういちど きく'); return true; }
    kt.pearls.push(idx);
    persist(); forestKaiteiSync(fz); forestHud(); forestDrawMap(); forestFx('heal');
    forestKaiteiTalk(KAITEI_LESSONS[idx], () => forestSay(forestKaiteiGateOn()
      ? '⚪ 3つの しんじゅが ひかって… すぐ ちかくで、ぬしの もんが ひらく 音が した！'
      : '⚪ ひかる しんじゅを てに いれた！（' + kt.pearls.length + ' / ' + KAITEI_PEARLS.length + '）あと ' + (KAITEI_PEARLS.length - kt.pearls.length) + 'こ！'), '⚪ ひかる しんじゅ ' + kt.pearls.length + ' / ' + KAITEI_PEARLS.length);
    return true;
  }
  if (t === '|') {
    if (f.kaiteiDay === todayKey()) { forestSay(forestKaiteiPeace() ? '🏮 アンコウ「きょうは ありがとう。うみが しずかだと、みんなの 声が よく きこえるね」' : '🏮 しんかいのぬしは もう たおしたよ。また あした あおう！'); return true; }
    if (forestKaiteiPeace()) {
      if (!forestNushiAsk) { forestNushiAsk = true; forestSay('🏮 アンコウ「また あそびに きてくれたの？ うでだめしを するかい？（もう いちど はなしかけると しょうぶ）」'); return true; }
      forestNushiAsk = false; persist();
      forestSay('🏮 ちょうちんアンコウの あかりが ピカッと ひかった！');
      forestEncounter(() => startForestBattle('kaitei'));
      return true;
    }
    persist();
    forestKaiteiTalk([
      ['ankou', 'ドンドンドン！ だれだ、ぼくの まっくらな うみに きたのは！'],
      ['pon', 'おねがい、しずかに して！ おかあさんの 声が きこえないの！'],
      ['ankou', 'しずかに したら、ひとりぼっちなのが わかっちゃうじゃないか！ ドンドンドン…！'],
    ], () => forestEncounter(() => startForestBattle('kaitei')), '🏮 しんかいのぬし');
    return true;
  }
  if (t === ':') {
    forestKaiteiTalk([
      ['pearl', '📖 うみの ほんだい。3つの しんじゅの おはなしが まとめて あるよ。<br>音は 振動。<b>固体 ＞ 液体 ＞ 気体</b> の じゅんに はやい。' + KAITEI_FIG_SPEED],
      ['pearl', 'はねかえった 音は <b>往復</b>。きょりは <b>2で わる</b>。' + KAITEI_FIG_ECHO],
      ['pearl', '大きさは <b>振幅</b>、高さは <b>振動数（Hz）</b>。' + KAITEI_FIG_WAVE +
        '<button class="fz-sky-link" onclick="event.stopPropagation(); window.open(\'/oto1.html\', \'_blank\')">📖「音１」の まとめページを ひらく</button>' +
        '<button class="fz-sky-link" onclick="event.stopPropagation(); window.open(\'/oto2.html\', \'_blank\')">📖「音２」の まとめページを ひらく</button>'],
    ], null, '📖 うみの ほんだい');
    return true;
  }
  if (t === 'W') {
    save.hp = maxHp(); persist(); forestHud(); forestFx('heal');
    if (typeof fmJingle === 'function') fmJingle('heal');
    forestSay('🫧 ふしぎな あわに つつまれた。HP が ぜんかいふく した！');
    return true;
  }
  if (t === 'P') { forestSay(KAITEI_SIGNS[x + ',' + y] || '🪧 たてふだ'); return true; }
  if (t === '!') { forestSay('🚪 おおきな かいの もんだ。⚪ ひかる しんじゅを 3つ あつめると ひらくらしい。（いま ' + forestKaiteiState().pearls.length + 'こ）'); return true; }
  if (t === '<') {
    if (forestKaiteiHiddenAt(x, y) >= 0) { forestSay('🐋 ポン「ここ、なにか かくれて いそう…。📡 ピーンを つかって みよう！」'); return true; }
    forestSay(forestKaiteiZone(y) === 'asai' ? '🌿 かいそうが ゆらゆら ゆれている。' : 'ごろんと した いわだ。'); return true;
  }
  if (t === '*') { forestSay('🪸 きれいな サンゴだ。ちいさな さかなが かくれている。'); return true; }
  if (t === '[') { forestSay('⚓ しずんだ ふねの かべだ。ふるい 木で できている。'); return true; }
  if (t === '(') { forestSay('ごつごつした うみの いわかべだ。'); return true; }
  return false;
}

// ── たたかいの あと ──
function forestKaiteiWinHtml(peaceNew) {
  if (!peaceNew) return '';
  return '<div class="fz-sky-story">' +
    '<div style="display:flex; justify-content:center; gap:6px; align-items:flex-end;">' + CHARS[FOREST_KAITEI_KEY](6, 100, 86, {}) + CHARS[FOREST_PON_KEY](6, 100, 66, {}) + '</div>' +
    '🏮 アンコウ「…まけたよ。こんなに にぎやかだったの、はじめてだ」<br>' +
    '<span style="font-size:13px;">🕊 しんかいの うみが へいわに なった！ うみの モンスターが まちの ひとに なったよ</span></div>';
}
function forestKaiteiPending() {   // はじめて 勝った あと、うみに もどったら
  const f = save.forest;
  if (!f || f.ktTalk !== 'reunion' || forestArea() !== 'kaitei') return;
  delete f.ktTalk; persist();
  forestKaiteiTalk([
    ['ankou', 'ここは まっくらで、だれも こない。さみしくて、音を たてて いたんだ…。'],
    ['pon', 'そうだったんだ…。じゃあ、ぼくが ともだちに なるよ！'],
    ['ankou', '…ほんとう？ うれしいな。もう さわがないよ。ほら、みみを すまして ごらん。'],
    ['mama', '♪ ウォーーン…… ウォーーン……'],
    ['pon', 'おかあさんの 声だ！！ おかあさーん！ ぼく、ここだよー！'],
    ['mama', 'ポン！ よかった、やっと 声が とどいた。ルナさん、この子を たすけて くれて ほんとうに ありがとう。'],
    ['ankou', 'ぼくの あかりで、かえりみちを てらして あげるね。'],
    ['pon', 'ルナ、いっしょに さがしてくれて ありがとう！ また うみで あおうね。🐋'],
  ], () => { forestPalReset(); forestSay('🐋 ポンは おかあさんと いっしょに およいで いった。うみに やさしい うたが ひびいている…'); }, '🐋 ポンの ものがたり　おわり');
}

// ── 2D（ちず・WebGL が ない 端末）──
function forestKaiteiDraw2D(g, ox, oy, k, mini) {
  if (fz.area !== 'kaitei' || mini) return;
  const f = save.forest, p = forestKaiteiPingFx;
  const [px, py] = forestPos(), cx = (px - ox) * k + k / 2, cy = (py - oy) * k + k / 2;
  if (!forestKaiteiPeace() && forestKaiteiZone(f.y) === 'fukai') {   // しんかいは ルナの まわりだけ あかるい
    const gr = g.createRadialGradient(cx, cy, k * 1.5, cx, cy, k * 5);
    gr.addColorStop(0, 'rgba(2,6,23,0)'); gr.addColorStop(1, 'rgba(2,6,23,.82)');
    g.fillStyle = gr; g.fillRect(cx - k * 20, cy - k * 20, k * 40, k * 40);
  }
  if (p) {
    const s = (performance.now() - forestKaiteiPingAt) / 1000;
    if (s > 1.3) { forestKaiteiPingFx = null; return; }
    g.strokeStyle = 'rgba(103,232,249,' + Math.max(0, 1 - s / 1.3) + ')'; g.lineWidth = 5;
    g.beginPath(); g.arc((p.x - ox) * k + k / 2, (p.y - oy) * k + k / 2, k * s * 4.2, 0, Math.PI * 2); g.stroke();
  }
}

// ── 3D ──
// 🟡 せんすいかん（うみべ・うみの なか）
function forestKaiteiSub3D(c, x, y, h) {
  const { THREE, world } = c, g = new THREE.Group(); g.position.set(x, h || 0, y);
  const yel = new THREE.MeshLambertMaterial({ color: 0xfacc15 }), org = new THREE.MeshLambertMaterial({ color: 0xf59e0b });
  const glass = new THREE.MeshLambertMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.5 });
  const add = (geo, m, px, py, pz, rx, ry, rz) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true; g.add(o); return o; };
  add(new THREE.CapsuleGeometry(0.3, 0.55, 8, 18), yel, 0, 0.34, 0, 0, 0, Math.PI / 2);
  add(new THREE.CylinderGeometry(0.15, 0.18, 0.24, 14), org, 0.02, 0.7, 0);
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 8), org, 0.06, 0.92, 0);
  add(new THREE.BoxGeometry(0.14, 0.05, 0.05), org, 0.11, 1.03, 0);
  [-0.26, 0, 0.26].forEach(dx => { add(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), org, dx, 0.38, 0.28, Math.PI / 2); add(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16), glass, dx, 0.38, 0.29, Math.PI / 2); });
  add(new THREE.BoxGeometry(0.14, 0.44, 0.05), org, -0.56, 0.34, 0); add(new THREE.BoxGeometry(0.14, 0.05, 0.44), org, -0.56, 0.34, 0);
  const pr = new THREE.Group(); pr.position.set(-0.68, 0.34, 0); g.add(pr);
  [0, Math.PI / 2].forEach(r => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.34, 0.07), new THREE.MeshLambertMaterial({ color: 0x94a3b8 })); b.rotation.x = r; pr.add(b); });
  g.userData.prop = pr; world.add(g);
  (world.userData.balloons = world.userData.balloons || []).push(g);   // ぷかぷか（forest.js の draw）
  return g;
}
const KAITEI_LOOK = {   // 深さごとの 色（はいけい・きり・あかるさ）
  asai: { bg: 0x1f9fd8, near: 6, far: 30, hemi: 1.75, sun: 1.0, lamp: 0, caustic: 0.3 },
  fune: { bg: 0x0f5a8c, near: 7, far: 27, hemi: 1.25, sun: 0.6, lamp: 3.5, caustic: 0.2 },
  fukai: { bg: 0x04101f, near: 11, far: 21, hemi: 0.42, sun: 0.1, lamp: 9, caustic: 0 },
};
const KAITEI_LOOK_CALM = {
  asai: { bg: 0x38bdf8, near: 8, far: 34, hemi: 1.95, sun: 1.2, lamp: 0, caustic: 0.36 },
  fune: { bg: 0x2a92cc, near: 8, far: 31, hemi: 1.6, sun: 0.9, lamp: 0, caustic: 0.28 },
  fukai: { bg: 0x1f6fa8, near: 9, far: 30, hemi: 1.9, sun: 0.9, lamp: 2, caustic: 0.2 },
};
function forestKaiteiBuild3D(c) {
  const { THREE, scene, world, hemi, sun, water, inst, M, col, mat } = c;
  const calm = forestKaiteiPeace(), LOOK = calm ? KAITEI_LOOK_CALM : KAITEI_LOOK;
  const st = LOOK[forestKaiteiZone(save.forest.y)];
  scene.background = new THREE.Color(st.bg); scene.fog = new THREE.Fog(st.bg, st.near, st.far);
  hemi.color.set(0xb5ecff); hemi.groundColor.set(0x2b7fae); hemi.intensity = st.hemi; sun.intensity = st.sun;
  water.visible = false;
  const rnd = forestRand(forestSeed('kaitei'));
  const smooth = (o) => new THREE.MeshLambertMaterial(o);
  const floor = [], rocks = [], farRocks = [], pebbles = [], planks = [], hull = [], branches = [], tips = [], brains = [], shells = [];
  const WALL = '(', walk = (x, y) => { const t = y >= 0 && y < KAITEI_ROWS.length ? KAITEI_ROWS[y][x] : undefined; return t !== undefined && t !== WALL && t !== '['; };
  const inShip = (x, y) => x >= 4 && x <= 12 && y >= 10 && y <= 11 || x === 7 && y === 12;
  const FLOORC = { asai: '#efe6c4', fune: '#a3bdb8', fukai: '#566579' }, ROCKC = { asai: ['#5f9bb0', '#6fa8b0', '#528aa6'], fune: ['#3f6f86', '#4a7b8e', '#37627a'], fukai: ['#2c3b50', '#35455c', '#253348'] };
  if (calm) { FLOORC.fukai = '#8fb3bd'; ROCKC.fukai = ['#3d7390', '#487f99', '#356884']; }   // 🕊 へいわな しんかいは 青く あかるい
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const coral = (x, y0, y, k) => {
    const cl = ['#ff6b8a', '#ff9a4d', '#c77dff', '#ff7ac6'][Math.floor(rnd() * 4)];
    if (rnd() < 0.3) { brains.push([M(x, y0 + 0.14 * k, y, 0.66 * k, 0.5 * k, 0.62 * k, rnd()), col(cl)]); brains.push([M(x + 0.3 * k, y0 + 0.08, y + 0.2 * k, 0.36 * k, 0.3 * k, 0.34 * k, rnd()), col('#ffe38a')]); return; }
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * 6.28 + rnd(), lean = i ? 0.25 + rnd() * 0.55 : 0, h = (0.42 + rnd() * 0.4) * k, bx = Math.cos(a) * 0.1 * k, bz = Math.sin(a) * 0.1 * k;
      const dir = V3(Math.cos(a) * Math.sin(lean), Math.cos(lean), Math.sin(a) * Math.sin(lean)), q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), dir);
      branches.push([new THREE.Matrix4().compose(V3(x + bx, y0, y + bz).addScaledVector(dir, h / 2), q, V3(0.085 * k, h, 0.085 * k)), col(cl, rnd, 0.08)]);
      tips.push([M(x + bx + dir.x * h, y0 + dir.y * h, y + bz + dir.z * h, 0.12 * k, 0.12 * k, 0.12 * k), col('#fff1f2')]);
    }
  };
  const sway = [];
  const R = 6;
  // 🌿 ゆれる かいそう
  const kelpGeo = new THREE.PlaneGeometry(0.26, 1, 1, 5); kelpGeo.translate(0, 0.5, 0);
  { const p = kelpGeo.attributes.position; for (let i = 0; i < p.count; i++) { const h = p.getY(i); p.setX(i, p.getX(i) * (1 - h * h * 0.75) + Math.sin(h * 7) * 0.05); } kelpGeo.computeVertexNormals(); }
  const kelpMats = [0x4fc05a, 0x93c93f, 0x2fa67c].map(cl => new THREE.MeshLambertMaterial({ color: cl, emissive: cl, emissiveIntensity: 0.22, side: THREE.DoubleSide }));
  const kelpAt = (x, y, parent) => {
    const g = new THREE.Group(); g.position.set(x, 0, y);
    for (let i = 0; i < 6; i++) {
      const k = new THREE.Mesh(kelpGeo, kelpMats[i % 3]); k.position.set((rnd() - 0.5) * 0.6, 0, (rnd() - 0.5) * 0.5);
      k.scale.set(1, 0.65 + rnd() * 0.55, 1); k.rotation.y = rnd() * 3; k.userData.p = rnd() * 6; g.add(k); sway.push(k);
    }
    (parent || world).add(g); return g;
  };
  const boulderGeo = new THREE.DodecahedronGeometry(0.5, 1);
  { const p = boulderGeo.attributes.position; for (let i = 0; i < p.count; i++) { const s = 1 + Math.sin(p.getX(i) * 9 + p.getZ(i) * 7) * 0.07; p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); } boulderGeo.computeVertexNormals(); }
  const boulderAt = (x, y) => {
    const z = forestKaiteiZone(y), g = new THREE.Group(); g.position.set(x, 0, y);
    [[0, 0.28, 0, 0.98, 0.78], [-0.27, 0.13, 0.25, 0.5, 0.42], [0.3, 0.1, 0.2, 0.4, 0.35]].forEach(([dx, h, dz, s, sy]) => { const b = new THREE.Mesh(boulderGeo, mat({ color: ROCKC[z][1] })); b.position.set(dx, h, dz); b.scale.set(s, sy, s); b.rotation.y = rnd() * 3; b.castShadow = true; g.add(b); });
    world.add(g); return g;
  };
  // ⚪ しんじゅの かい
  const shellGeo = new THREE.SphereGeometry(0.42, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  { const p = shellGeo.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), s = 1 + Math.cos(a * 9) * 0.06; p.setX(i, p.getX(i) * s); p.setZ(i, p.getZ(i) * s * 0.82); p.setY(i, p.getY(i) * 0.55); } shellGeo.computeVertexNormals(); }
  const pearls = [];
  const clamAt = (x, y, idx) => {
    const g = new THREE.Group(); g.position.set(x, 0, y);
    const pink = smooth({ color: 0xf9a8d4, side: THREE.DoubleSide, emissive: 0x9d174d, emissiveIntensity: 0.25 });
    const low = new THREE.Mesh(shellGeo, pink); low.rotation.x = Math.PI; low.position.y = 0.22; g.add(low);
    const top = new THREE.Group(); top.position.set(0, 0.24, -0.3); g.add(top);
    const lid = new THREE.Mesh(shellGeo, pink); lid.position.z = 0.3; top.add(lid); top.rotation.x = -1.05;
    const pm = new THREE.MeshLambertMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 0.9 });
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), pm); pearl.position.set(0, 0.34, 0.04); g.add(pearl);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xfef9c3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); halo.scale.set(1.5, 1.5, 1); halo.position.copy(pearl.position); g.add(halo);
    world.add(g); pearls.push({ idx, pm, halo, pearl }); return g;
  };
  // ひかりの にじみ
  const gc = document.createElement('canvas'); gc.width = gc.height = 64;
  { const g = gc.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(0.35, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
  const glowTex = new THREE.CanvasTexture(gc);
  const covers = [];   // かくれた もの：{ i, cover, thing }

  for (let y = -R; y < fz.H + R; y++) for (let x = -R; x < fz.W + R; x++) {
    const inMap = x >= 0 && y >= 0 && x < fz.W && y < fz.H, zone = forestKaiteiZone(y);
    const t = inMap ? KAITEI_ROWS[y][x] : WALL, hi = forestKaiteiHiddenAt(x, y);
    if (t === WALL) {
      const low = walk(x, y - 1), back = !low && walk(x, y + 1), near = low || back || walk(x - 1, y) || walk(x + 1, y);
      const edge = near || walk(x + 1, y + 1) || walk(x - 1, y + 1) || walk(x + 1, y - 1) || walk(x - 1, y - 1);
      const h = low ? 0.42 + rnd() * 0.12 : edge ? 0.75 + rnd() * 0.5 : 0.5 + rnd() * 0.9;
      (edge ? rocks : farRocks).push([M(x + (rnd() - 0.5) * 0.12, h * 0.36, y + (low ? 0.08 : back ? -0.42 : 0), 1.34 + rnd() * 0.18, h * 1.45, back ? 1.1 : 1.34, back ? 0 : rnd() * 6), col(ROCKC[zone][Math.floor(rnd() * 3)], rnd, 0.06)]);
      if (!low && zone === 'asai' && y > -4 && rnd() < (edge ? 0.36 : 0.06)) kelpAt(x + (rnd() - 0.5) * 0.5, y + 0.2).position.y = h * 0.75;
      else if (zone === 'asai' && rnd() < 0.34) coral(x, h * (low ? 0.85 : 0.95), y, 0.75);
      floor.push([M(x, -0.2, y, 1, 0.3, 1), col(FLOORC[zone], rnd, 0.03)]);
      continue;
    }
    if (inShip(x, y) || t === '[') planks.push([M(x, -0.13, y, 0.98, 0.3, 0.3), col('#7a5233', rnd, 0.06)], [M(x, -0.13, y - 0.33, 0.98, 0.3, 0.3), col('#855a38', rnd, 0.06)], [M(x, -0.13, y + 0.33, 0.98, 0.3, 0.3), col('#6f4a2e', rnd, 0.06)]);
    else floor.push([M(x, -0.15, y, 1, 0.3, 1), col(FLOORC[zone], rnd, 0.035)]);
    if (t === '[') {
      const low = walk(x, y - 1), h = low ? 0.42 : 1.15 + rnd() * 0.2;
      for (let i = 0; i < Math.ceil(h / 0.24); i++) hull.push([M(x, 0.12 + i * 0.23, y, 1.02, 0.2, 0.4), col(['#6b4226', '#7c4f2e', '#5d3a22'][i % 3], rnd, 0.05)]);
      if (x === 3 || x === 13) for (let i = 0; i < Math.ceil(h / 0.24); i++) hull.push([M(x, 0.12 + i * 0.23, y, 0.4, 0.2, 1.02), col(['#6b4226', '#7c4f2e', '#5d3a22'][i % 3], rnd, 0.05)]);
      continue;
    }
    if ('+_-'.includes(t) && !inShip(x, y)) {
      if (rnd() < 0.3) pebbles.push([M(x + (rnd() - 0.5) * 0.8, 0.02, y + (rnd() - 0.5) * 0.8, 0.12 + rnd() * 0.12, 0.08, 0.12 + rnd() * 0.1, rnd() * 3), col(ROCKC[zone][2], rnd, 0.12)]);
      if (zone === 'asai' && rnd() < 0.12) shells.push([M(x + (rnd() - 0.5) * 0.7, 0.03, y + (rnd() - 0.5) * 0.7, 0.16, 0.09, 0.13, rnd() * 3), col(['#fda4af', '#fef3c7', '#c4b5fd'][Math.floor(rnd() * 3)])]);
    }
    if (t === '*') coral(x, 0, y, 1);   // 🪸 えだの サンゴ・まるい サンゴ
    if (t === '<') { if (zone === 'asai') kelpAt(x, y); else boulderAt(x, y); }
    if (t === '/') forestKaiteiSub3D(c, x, y, 0.05);
    let thing = null;
    if (t === '@') thing = clamAt(x, y, KAITEI_PEARLS.findIndex(([px, py]) => px === x && py === y));
    if (t === '$') { const n = world.children.length; c.chestAt(x, y); thing = world.children[n]; }
    if (hi >= 0) {
      let cover;
      if (KAITEI_HIDDEN[hi].what === 'door') {   // ふねの いりぐちを ふさぐ いた
        cover = new THREE.Group(); cover.position.set(x, 0, y);
        [[0.14, 0.05], [0.34, -0.06]].forEach(([h, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.2, 0.36), mat({ color: 0x6b4226 })); b.position.y = h; b.rotation.z = r; cover.add(b); });
        world.add(cover);
      } else cover = zone === 'asai' && KAITEI_HIDDEN[hi].what !== 'path' ? kelpAt(x, y) : boulderAt(x, y);
      const on = forestKaiteiFound(hi); cover.scale.setScalar(on ? 0.001 : 1); if (thing) thing.scale.setScalar(on ? 1 : 0.001);
      covers.push({ i: hi, cover, thing });
    }
    if (t === 'W') {   // 🫧 ふしぎな あわ
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 8, 20), mat({ color: 0xf9a8d4 })); ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.07, y); world.add(ring);
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), new THREE.MeshBasicMaterial({ color: 0x67e8f9 })); core.rotation.x = -Math.PI / 2; core.position.set(x, 0.06, y); world.add(core);
      (world.userData.vents = world.userData.vents || []).push([x, y]);
    }
    if (t === ':') {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.62, 10), mat({ color: 0xfb7185 })); post.position.set(x, 0.31, y); world.add(post);
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.44), mat({ color: 0x0e7490 })); top.position.set(x, 0.66, y); top.rotation.x = 0.35; world.add(top);
      [-0.13, 0.13].forEach(dx => { const pg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.03, 0.34), new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0xbae6fd, emissiveIntensity: 0.5 })); pg.position.set(x + dx, 0.71, y); pg.rotation.x = 0.35; world.add(pg); });
    }
    if (t === 'P') {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.75, 0.1), mat({ color: 0x78350f })); post.position.set(x, 0.37, y); world.add(post);
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.36, 0.06), mat({ color: 0xd6a35c })); board.position.set(x, 0.66, y + 0.04); world.add(board);
    }
  }
  (fz.villagers || []).forEach(v => c.standSprite(v[2], v[0], v[1], 1.2));
  inst(new THREE.BoxGeometry(1, 1, 1), mat(), floor);
  inst(boulderGeo, mat(), rocks, true);
  inst(new THREE.DodecahedronGeometry(0.5, 0), mat(), farRocks);
  inst(new THREE.DodecahedronGeometry(0.5, 0), mat(), pebbles);
  inst(new THREE.SphereGeometry(0.5, 10, 6), smooth(), shells);
  inst(new THREE.BoxGeometry(1, 1, 1), mat(), planks);
  inst(new THREE.BoxGeometry(1, 1, 1), mat(), hull, true);
  inst(new THREE.CylinderGeometry(0.6, 1, 1, 7), smooth(), branches, true);
  inst(new THREE.SphereGeometry(0.5, 8, 6), smooth(), tips);
  inst(new THREE.SphereGeometry(0.5, 16, 10), smooth(), brains, true);
  // ⚓ ふねの マスト（おれて たおれかけ）・ほ・いかり
  {
    const wood = mat({ color: 0x5d3a22 });
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 2.3, 9), wood); mast.position.set(12.3, 1.0, 9.3); mast.rotation.z = -0.42; mast.castShadow = true; world.add(mast);
    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 7), wood); yard.position.set(12.65, 1.65, 9.3); yard.rotation.z = Math.PI / 2 - 0.42; world.add(yard);
    const sg = new THREE.PlaneGeometry(1.2, 0.85, 8, 6), p = sg.attributes.position;
    for (let i = 0; i < p.count; i++) { const sx = p.getX(i), sy = p.getY(i); p.setZ(i, Math.sin(sx * 4) * 0.09); if (sy < -0.2) p.setY(i, sy + Math.abs(Math.sin(sx * 11)) * 0.2); } sg.computeVertexNormals();
    const sail = new THREE.Mesh(sg, new THREE.MeshLambertMaterial({ color: 0xd6cfb8, side: THREE.DoubleSide })); sail.position.set(12.45, 1.2, 9.36); sail.rotation.z = -0.42; world.add(sail);
    const iron = mat({ color: 0x64748b }), an = new THREE.Group(); an.position.set(15.6, 0.1, 13.1); an.rotation.set(-1.15, 0, 0.5);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), iron); an.add(sh);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.055, 8, 16, Math.PI), iron); arc.rotation.z = Math.PI; arc.position.y = -0.12; an.add(arc);
    const rg = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 6, 14), iron); rg.position.y = 0.52; an.add(rg); world.add(an);
  }
  // 🚪 かいの もん
  const gate = new THREE.Group(); gate.position.set(KAITEI_SPOTS.gate[0], 0, KAITEI_SPOTS.gate[1]); world.add(gate);
  const gm = smooth({ color: 0xa78bfa, emissive: 0x6d28d9, emissiveIntensity: 0.4, side: THREE.DoubleSide });
  [-1, 1].forEach(s => { const d = new THREE.Mesh(shellGeo, gm); d.rotation.x = Math.PI / 2; d.scale.set(0.75, 0.6, 1.5); d.position.set(s * 0.26, 0.42, 0); d.userData.s = s; gate.add(d); });
  let gateK = forestKaiteiGateOn() ? 1 : 0;
  // ☀️ 水めんから さす ひかり・ゆらゆらの もよう（あさい うみ）
  const cc = document.createElement('canvas'); cc.width = cc.height = 256;
  { const g = cc.getContext('2d'); g.strokeStyle = '#fff'; g.lineCap = 'round';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let ax = -1; ax <= 1; ax++) for (let ay = -1; ay <= 1; ay++) {
      const px = i * 64 + 32 + Math.sin(i * 5 + j * 3) * 12 + ax * 256, py = j * 64 + 32 + Math.cos(i * 3 + j * 7) * 12 + ay * 256;
      g.globalAlpha = 0.6; g.lineWidth = 1.5 + (i + j) % 3; g.beginPath();
      for (let k = 0; k <= 12; k++) { const a = k / 12 * 6.283, r = 33 + Math.sin(a * 3 + i * 2 + j) * 7; g[k ? 'lineTo' : 'moveTo'](px + Math.cos(a) * r, py + Math.sin(a) * r); } g.stroke(); } }
  const cauT = new THREE.CanvasTexture(cc); cauT.wrapS = cauT.wrapT = THREE.RepeatWrapping; cauT.repeat.set(5, 6);
  const cauM = new THREE.MeshBasicMaterial({ map: cauT, transparent: true, opacity: st.caustic, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, vertexColors: true });
  const cauG = new THREE.PlaneGeometry(fz.W, 24, 1, 24), cn = cauG.attributes.position, cv = [];
  for (let i = 0; i < cn.count; i++) { const gy = 12 - cn.getY(i), v = gy < 6 ? 1 : Math.max(0, 1 - (gy - 6) / 8); cv.push(v, v, v); }
  cauG.setAttribute('color', new THREE.Float32BufferAttribute(cv, 3));
  const cau = new THREE.Mesh(cauG, cauM); cau.rotation.x = -Math.PI / 2; cau.position.set(fz.W / 2 - 0.5, 0.025, fz.H / 2 - 0.5); world.add(cau);
  const rayC = document.createElement('canvas'); rayC.width = 32; rayC.height = 128;
  { const g = rayC.getContext('2d'), a = g.createLinearGradient(0, 0, 0, 128); a.addColorStop(0, 'rgba(255,255,255,.85)'); a.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = a; g.fillRect(0, 0, 32, 128);
    g.globalCompositeOperation = 'destination-in'; const b = g.createLinearGradient(0, 0, 32, 0); b.addColorStop(0, 'rgba(0,0,0,0)'); b.addColorStop(0.5, '#000'); b.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = b; g.fillRect(0, 0, 32, 128); }
  const rayT = new THREE.CanvasTexture(rayC), rays = [];
  for (let i = 0; i < 7; i++) {
    const r = new THREE.Mesh(new THREE.PlaneGeometry(0.9 + rnd(), 5.5), new THREE.MeshBasicMaterial({ map: rayT, color: 0xe0faff, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    r.position.set(1.5 + i * 2.6, 2.2, 1 + rnd() * 5); r.rotation.set(-0.5, 0, 0.3); world.add(r); rays.push(r);
  }
  // 🫧 あわ・🐟 さかな
  const N = 46, bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xd7f6ff, transparent: true, opacity: 0.6, depthWrite: false }), N);
  bubbles.frustumCulled = false; world.add(bubbles);
  const vents = (world.userData.vents || []), bub = [];
  for (let i = 0; i < N; i++) { const v = i < 16 && vents.length ? vents[i % vents.length] : null; bub.push({ x: v ? v[0] + (rnd() - 0.5) * 0.4 : rnd() * fz.W, z: v ? v[1] + (rnd() - 0.5) * 0.4 : rnd() * fz.H, p: rnd(), s: 0.5 + rnd() * 0.9 }); }
  const fishGeo = new THREE.BufferGeometry();
  fishGeo.setAttribute('position', new THREE.Float32BufferAttribute([0.2, 0, 0, 0, 0.09, 0, 0, 0, 0.05, 0.2, 0, 0, 0, 0, 0.05, 0, -0.09, 0, 0.2, 0, 0, 0, 0, -0.05, 0, 0.09, 0, 0.2, 0, 0, 0, -0.09, 0, 0, 0, -0.05,
    -0.14, 0, 0, 0, 0, 0.05, 0, 0.09, 0, -0.14, 0, 0, 0, -0.09, 0, 0, 0, 0.05, -0.14, 0, 0, 0, 0.09, 0, 0, 0, -0.05, -0.14, 0, 0, 0, 0, -0.05, 0, -0.09, 0, -0.12, 0, 0, -0.26, 0.09, 0, -0.26, -0.09, 0], 3));
  fishGeo.computeVertexNormals();
  const FN = 27, fish = new THREE.InstancedMesh(fishGeo, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, flatShading: true }), FN); fish.frustumCulled = false;
  const fc = new THREE.Color(); for (let i = 0; i < FN; i++) fish.setColorAt(i, fc.set(i < 9 ? 0xfb923c : i < 18 ? 0x60a5fa : 0xfde047)); world.add(fish);
  // 🔦 ルナの まわり・📡 ソナー・🏮 ぬしの ひかり
  const lamp = new THREE.PointLight(0xbfefff, st.lamp, 7.5, 1.3), ping = new THREE.PointLight(0x67e8f9, 0, 11, 1), lure = new THREE.PointLight(0xfde68a, 5, 7, 1.3);
  lure.position.set(KAITEI_SPOTS.boss[0], 1.9, KAITEI_SPOTS.boss[1] + 1); world.add(lamp, ping, lure);
  const ringM = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false });
  const rings = [0, 0.22].map(d => { const r = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 56), ringM.clone()); r.rotation.x = -Math.PI / 2; r.position.y = 0.12; r.renderOrder = 3; r.visible = false; r.userData.d = d; world.add(r); return r; });
  const mx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pv = V3(0, 0, 0), sv = V3(1, 1, 1), bgT = new THREE.Color();
  world.userData.skyTick = (dt, t) => {
    const [px, py] = forestPos(), L = LOOK[forestKaiteiZone(Math.round(py))], a = 1 - Math.exp(-dt * 2.2), mix = (o, k, v) => { o[k] += (v - o[k]) * a; };
    scene.background.lerp(bgT.set(L.bg), a); scene.fog.color.copy(scene.background); mix(scene.fog, 'near', L.near); mix(scene.fog, 'far', L.far);
    mix(hemi, 'intensity', L.hemi); mix(sun, 'intensity', L.sun); mix(lamp, 'intensity', L.lamp); mix(cauM, 'opacity', L.caustic);
    lamp.position.set(px, 1.7, py + 0.5);
    cauT.offset.set(t * 0.018 + Math.sin(t * 0.5) * 0.02, t * 0.012);
    rays.forEach((r, i) => { r.material.opacity = (0.11 + Math.sin(t * 0.7 + i * 1.9) * 0.06) * Math.min(1, L.caustic * 3); });
    sway.forEach(k => { k.rotation.z = Math.sin(t * 1.5 + k.userData.p) * 0.16; k.rotation.x = Math.cos(t * 1.1 + k.userData.p) * 0.08; });
    bub.forEach((b, i) => { const p = (t * 0.16 * (0.7 + b.s * 0.4) + b.p) % 1; pv.set(b.x + Math.sin(t * 2 + i) * 0.1, p * 3.4, b.z); sv.setScalar(b.s * (0.5 + p * 0.7)); bubbles.setMatrixAt(i, mx.compose(pv, q.identity(), sv)); });
    bubbles.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < FN; i++) { const s = Math.floor(i / 9), w = t * (0.28 + s * 0.05) + s * 2.1 - (i % 9) * 0.075, rx = 6.5 - s, rz = 2.1, k = i % 3;
      pv.set(9 + Math.cos(w) * rx, 0.9 + s * 0.2 + Math.sin(t * 2 + i) * 0.06 + k * 0.1, [3.4, 3.8, 11.5][s] + Math.sin(w) * rz + k * 0.22); e.set(0, Math.atan2(-Math.cos(w) * rz, -Math.sin(w) * rx) + Math.sin(t * 9 + i) * 0.14, 0); sv.setScalar(1); fish.setMatrixAt(i, mx.compose(pv, q.setFromEuler(e), sv)); }
    fish.instanceMatrix.needsUpdate = true;
    covers.forEach(o => { const on = forestKaiteiFound(o.i), g = v => Math.max(0.001, Math.min(1, v)); o.cover.scale.setScalar(g(o.cover.scale.x + (on ? -1 : 1) * dt * 1.6)); o.cover.visible = o.cover.scale.x > 0.01;
      if (o.thing) { o.thing.scale.setScalar(g(o.thing.scale.x + (on ? 1 : -1) * dt * 1.6)); o.thing.visible = o.thing.scale.x > 0.01; } });
    const kt = forestKaiteiState();
    pearls.forEach(o => { const got = kt.pearls.includes(o.idx) && !calm; o.pm.emissiveIntensity = got ? 0.1 : 0.8 + Math.sin(t * 2.5) * 0.2; o.halo.material.opacity = got ? 0 : 0.75 + Math.sin(t * 2.5) * 0.2; o.pearl.visible = !got; });
    gateK += ((forestKaiteiGateOn() ? 1 : 0) - gateK) * (1 - Math.exp(-dt * 2)); gate.children.forEach(d => { d.position.x = d.userData.s * (0.26 + gateK * 0.5); d.scale.x = 0.75 * (1 - gateK * 0.75); });
    lure.intensity = (calm ? 3 : 5) + Math.sin(t * 3) * 1.2;
    const p = forestKaiteiPingFx;
    if (p) p.t += dt;
    rings.forEach(r => { const s = p ? p.t - r.userData.d : -1, k = s / 1.15; r.visible = k > 0 && k < 1; if (r.visible) { r.position.x = p.x; r.position.z = p.y; r.scale.setScalar(0.3 + k * 4.6); r.material.opacity = (1 - k) * 0.85; } });
    if (p) { ping.position.set(p.x, 1.6, p.y); ping.intensity = Math.max(0, Math.sin(Math.min(1, p.t / 1.8) * Math.PI)) * 16; if (p.t > 1.8) { forestKaiteiPingFx = null; ping.intensity = 0; } }
  };
}
document.addEventListener('keydown', ev => { if (ev.key === 'p' && forestArea() === 'kaitei' && !ev.repeat) forestKaiteiPing(); });
