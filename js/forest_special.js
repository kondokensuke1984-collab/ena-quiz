// ❄️ まよいの森 スペシャルステージ「ゆきの しれん」（2026-12-15 ケンさん「範囲は 12月の 学力判定テストのみ」）
//   出る 問題は data/tests.json の gakuryoku12 の covers（算数 角柱と円柱・速さ１・２・毎日の計算／理科 雲と雨１・２／社会 工業１・２・鉱産資源）だけ。
//   こおりの もん 6つ（1つ 5もん・単元ごと）→ いちばん おくの ふゆのぬし アイスドラゴン（10もん・ぜんぶの 単元から）。
//   その日の しんこうは save.forest.spg（あけた もんの かず。1日ごとに もどる）。クリアの きろくは save.special12。
//   入口：クエストの 森の パネル「❄️ スペシャルステージ」と 森の 🧭 いどう（SPECIAL_FROM〜SPECIAL_TO の あいだ・あんり だけ）。
//   forest.js から よばれる：forestSpecialMap / Interact / Goal / Hud / Foe / Queue / AfterBattle / Build3D / Key

const SPECIAL_TEST_KEY = 'gakuryoku12', SPECIAL_MONTH = '202612';
const SPECIAL_FROM = '2026-12-15', SPECIAL_TO = '2026-12-31';
const SPECIAL_COVERS_DEFAULT = ['kumo1', 'kumo2', 'kogyo1', 'kogyo2', 'kosan', 'kakuchu12', 'hayasa12a', 'hayasa12b', 'mainichi12'];
// 9 こおりの かべ・5 ゆきの みち（でない）・7 ゆきの はら（でる）・1 こおりの もん・0 ふゆのぬし・% でぐち・& もみの き
const SPECIAL_ROWS = [
  '99999999999999999',
  '9&7777770777777&9',
  '97777755555777779',
  '99999999199999999',
  '9$777777577777779',
  '977777775555557&9',
  '99999999999991999',
  '9&777777777775779',
  '97755555555555779',
  '99919999999999999',
  '977577777777777$9',
  '9W755555555555779',
  '99999999999991999',
  '977777777777757&9',
  '97755555555555779',
  '99919999999999999',
  '9$757777777777779',
  '97755555555555779',
  '99999999999991999',
  '9&77P777777775779',
  '977777775555557W9',
  '99999999%99999999',
];
const SPECIAL_SPOTS = { start: [8, 20], boss: [8, 1], exit: [8, 21] };
// もんの ばんにん（下から じゅんに）。units＝その もんで 出す 単元
const SPECIAL_GATES = [
  { at: [13, 18], units: ['hayasa12a'], label: '算数 速さ１', key: 'fm_sp_knight' },
  { at: [3, 15], units: ['hayasa12b'], label: '算数 速さ２', key: 'fm_sp_obake' },
  { at: [13, 12], units: ['kakuchu12'], label: '算数 角柱と円柱', key: 'fm_sp_golem' },
  { at: [3, 9], units: ['mainichi12'], label: '算数 毎日の計算', key: 'fm_sp_puru' },
  { at: [13, 6], units: ['kumo1', 'kumo2'], label: '理科 雲と雨', key: 'fm_sp_kumo' },
  { at: [8, 3], units: ['kogyo1', 'kogyo2', 'kosan'], label: '社会 工業・鉱産資源', key: 'fm_sp_drone' },
];
const SPECIAL_GATE_Q = 5, SPECIAL_BOSS_Q = 10, SPECIAL_MOB_Q = 3;
const SPECIAL_BOSS_KEY = 'fm_sp_nushi';
const SPECIAL_MOBS = ['fm_sp_mob1', 'fm_sp_mob2', 'fm_sp_mob3'];
// 🪙 その日 はじめて もんを あけると 1まい・ぬしは その日 5まい・はじめて クリアで 20まい
const SPECIAL_GATE_MEDAL = 1, SPECIAL_BOSS_DAILY = 5, SPECIAL_BOSS_FIRST = 20;

// ── ゆきと こおりの モンスター（いまの かたちの 色ちがい。ずかんには のせない）──
const SPECIAL_MONSTERS = {
  fm_sp_knight: ['knight', ['#e0f2fe', '#0369a1', '#38bdf8'], 'こおりの きし'],
  fm_sp_obake:  ['obake', ['#f0f9ff', '#38bdf8', '#0c4a6e'], 'ゆきおばけ'],
  fm_sp_golem:  ['golem', ['#bae6fd', '#7dd3fc', '#f0f9ff', '#0284c7'], 'こおりゴーレム'],
  fm_sp_puru:   ['puru', ['#e0f2fe', '#0c4a6e', '#7dd3fc'], 'ゆきぷるキング'],
  fm_sp_kumo:   ['kumo', ['#f8fafc', '#64748b', '#93c5fd', 'wide'], 'ゆきぐもん'],
  fm_sp_drone:  ['drone', ['#e2e8f0', '#1e3a8a', '#7dd3fc'], 'こおりドローン'],
  fm_sp_nushi:  ['karyu', ['#38bdf8', '#e0f2fe', '#1d4ed8'], 'ふゆのぬし アイスドラゴン'],
  fm_sp_mob1:   ['puru', ['#f8fafc', '#334155', '#bae6fd'], 'ゆきぷる'],
  fm_sp_mob2:   ['koumori', ['#7dd3fc', '#0c4a6e', '#f0f9ff'], 'つららコウモリ'],
  fm_sp_mob3:   ['hitsuji', ['#ffffff', '#334155', '#7dd3fc'], 'ゆきひつじ'],
};
Object.entries(SPECIAL_MONSTERS).forEach(([key, [shape, pal, name]]) => {
  CHARS[key] = (lv, fill, size, opts) => fmonSvg(size || 160, FMON_DRAW[shape](pal), opts && opts.silhouette);
  CHAR_NAME[key] = name;
});

// ── 問題（12月の 問題を じぶんで よむ。クエストの 月や しぼりこみに かかわらず 同じ はんい）──
let specialQs = null, specialSubs = {}, specialCovers = SPECIAL_COVERS_DEFAULT.slice();
Promise.all([
  fetch('data/questions_' + SPECIAL_MONTH + '.json').then(r => r.json()),
  fetch('data/subjects_' + SPECIAL_MONTH + '.json').then(r => r.json()),
  fetch('data/tests.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => null),
  // 速さ２・鉱産資源は 1月へ うつした（2026-12-27）ので 1月の ファイルからも よむ
  fetch('data/questions_202701.json').then(r => r.json()).catch(() => []),
  fetch('data/subjects_202701.json').then(r => r.json()).catch(() => ({})),
]).then(([qs, ss, tj, qs1, ss1]) => {
  const t = tj && (tj.tests || []).find(x => x.key === SPECIAL_TEST_KEY);
  if (t && Array.isArray(t.covers) && t.covers.length) specialCovers = t.covers;
  specialSubs = Object.assign({}, ss1, ss);
  specialQs = (qs || []).concat(qs1 || []);
}).catch(() => { specialQs = []; });
function specialUnitOf(q) { const s = specialSubs[q.subject] || {}; return s.parent || q.subject; }
function specialPool(units) {
  const want = units || specialCovers;
  return (specialQs || []).filter(q => want.includes(specialUnitOf(q)) && specialCovers.includes(specialUnitOf(q)));
}

// ── ひらいて いるか ──
function forestSpecialToday() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function forestSpecialOpen() {
  if (typeof questSchool === 'function' && questSchool()) return false;   // りの（栄光）・ゆうせい（2年生）は べつの 問題
  const t = forestSpecialToday();
  return t >= SPECIAL_FROM && t <= SPECIAL_TO;
}
function forestInSpecial() { return forestArea() === 'special'; }
function forestSpecialGates() { const f = save.forest; return Math.max(0, Math.min(SPECIAL_GATES.length, f.spg | 0)); }
function forestSpecialBossDone() { return save.forest.spDay === todayKey(); }
function forestSpecialMap() {
  const m = forestFixedMap(SPECIAL_ROWS, 'special', SPECIAL_SPOTS.start, '9');
  const n = forestSpecialGates();
  SPECIAL_GATES.forEach((g, i) => { if (i < n) m.t[g.at[1] * m.W + g.at[0]] = '5'; });   // あけた もんは みちに なる
  return m;
}
const SPECIAL_SNOWMEN = [[15, 13], [1, 7], [15, 5]];
function specialSnowman(x, y) { return SPECIAL_SNOWMEN.some(([a, b]) => a === x && b === y); }
function forestSpecialKey() { return ':sp' + forestSpecialGates() + (forestSpecialBossDone() ? 'b' : ''); }

// ── 森の パネル・入口 ──
function forestSpecialPanel() {
  if (!forestSpecialOpen()) return '';
  const rec = save && save.special12 || {};
  return '<button class="btn" onclick="enterForestSpecial()" style="text-align:center; margin-top:8px; background:linear-gradient(135deg,#e0f2fe,#f0f9ff); border:2px solid #7dd3fc;">' +
    '❄️ スペシャルステージ「ゆきの しれん」' +
    '<div style="font-size:11px; color:#0369a1; font-weight:700; margin-top:2px;">12/18 学力判定テストの はんい だけ' + (rec.clear ? '　👑 クリア ' + rec.clear + 'かい' : '') + '</div>' +
  '</button>';
}
function enterForestSpecial() {
  if (!forestSpecialOpen()) return;
  enterForest();
  forestWarpClose();
  forestSpecialGo();
}
function forestSpecialGo() {
  const n = forestSpecialGates();
  forestGoArea('special', SPECIAL_SPOTS.start, 'up', n
    ? '❄️ ゆきの しれんに もどってきた。（もん ' + n + ' / ' + SPECIAL_GATES.length + '）'
    : '❄️ ゆきの しれんへ ようこそ！ 6つの こおりの もんを あけて、おくの ふゆのぬしを たおそう。出るのは 12/18 学力判定テストの はんいだけ！');
}

// ── めざす ところ・HUD ──
function forestSpecialGoal() {
  const n = forestSpecialGates();
  if (forestSpecialBossDone()) return { at: SPECIAL_SPOTS.exit, h: 1.6, text: '👑 きょうの ゆきの しれんは クリア！ したの 🚪 から もりへ もどろう' };
  if (n < SPECIAL_GATES.length) { const g = SPECIAL_GATES[n]; return { at: g.at, h: 2.4, text: '🧊 ' + (n + 1) + 'ばんめの もん（' + g.label + '・' + SPECIAL_GATE_Q + 'もん）の ばんにんに はなしかけよう' }; }
  return { at: SPECIAL_SPOTS.boss, h: 2.9, text: '🐉 おくの ふゆのぬし アイスドラゴン（' + SPECIAL_BOSS_Q + 'もん・ぜんぶの はんい）を たおそう！' };
}
function forestSpecialHud() {
  return '❄️ ゆきの しれん　🧊 もん ' + forestSpecialGates() + ' / ' + SPECIAL_GATES.length + (forestSpecialBossDone() ? '　👑 クリア' : '') + '　';
}

// ── しらべる ──
function forestSpecialInteract(x, y, t) {
  if (!forestInSpecial()) return false;
  const f = save.forest;
  if (t === '%') { forestGoArea('field', FOREST_SPOTS.start, 'down', '🌲 ゆきの しれんから もりの キャンプに もどった。'); return true; }
  if (t === '1') {
    const i = SPECIAL_GATES.findIndex(g => g.at[0] === x && g.at[1] === y);
    if (i < 0) return false;
    if (i > forestSpecialGates()) { forestSay('🧊 こおりの もんは かたく とじている。てまえの もんから じゅんに あけよう。'); return true; }
    if (!specialPool(SPECIAL_GATES[i].units).length) { forestSay('❄️ もんだいを よみこみちゅう…。すこし まってから もう いちど はなしかけてね。'); return true; }
    persist();
    forestSay('🧊 ' + CHAR_NAME[SPECIAL_GATES[i].key] + '「ここを とおりたければ、' + SPECIAL_GATES[i].label + 'の もんだいに こたえよ！」');
    forestEncounter(() => startForestBattle('spgate'));
    return true;
  }
  if (t === '0') {
    if (forestSpecialGates() < SPECIAL_GATES.length) { forestSay('🐉 …まだ ちかづけない。こおりの もんを ぜんぶ あけよう。'); return true; }
    if (forestSpecialBossDone()) { forestSay('🐉 アイスドラゴン「きょうは まいった！ テスト がんばってね。また あした しょうぶだ」'); return true; }
    if (!specialPool().length) { forestSay('❄️ もんだいを よみこみちゅう…。'); return true; }
    persist();
    forestSay('🐉 ふゆのぬし アイスドラゴンが こおりの いきを ふきかけてきた！');
    forestEncounter(() => startForestBattle('spboss'));
    return true;
  }
  if (t === '&' && specialSnowman(x, y)) { forestSay('⛄ ゆきだるまが にっこり。「テストまで あと すこし。ファイト！」'); return true; }
  if (t === '&') { forestSay('🎄 ゆきを かぶった もみの き。かざりが きらきら ひかっている。'); return true; }
  if (t === '9') { forestSay('🧊 つめたい こおりの かべだ。'); return true; }
  if (t === 'W') {
    save.hp = maxHp(); persist(); forestHud(); forestFx('heal');
    if (typeof fmJingle === 'function') fmJingle('heal');
    forestSay('☕ あったかい ココアを のんだ。HP が ぜんかいふく した！');
    return true;
  }
  if (t === 'P') { forestSay('🪧 たてふだ「⬆ こおりの もん 6つ → ふゆのぬし。もんは 単元ごと（速さ１・速さ２・角柱と円柱・毎日の計算・雲と雨・工業と鉱産資源）／⬇ もりへ もどる」'); return true; }
  return false;
}

// ── たたかい（forest.js の startForestBattle から）──
function forestSpecialFoe(kind) {
  if (kind === 'spgate') {
    const i = Math.min(forestSpecialGates(), SPECIAL_GATES.length - 1), g = SPECIAL_GATES[i];
    return { char: g.key, n: SPECIAL_GATE_Q, units: g.units, label: '🧊 ' + (i + 1) + 'ばんめの もん（' + g.label + '）' };
  }
  if (kind === 'spboss') return { char: SPECIAL_BOSS_KEY, n: SPECIAL_BOSS_Q, units: null, label: '🐉 ふゆのぬし（12/18 学力判定の はんい）' };
  return { char: forestPick(SPECIAL_MOBS), n: SPECIAL_MOB_Q, units: null, label: '❄️ ゆきの しれん' };
}
function forestSpecialQueue(foe) {
  const pool = specialPool(foe.units);
  return pool.length ? freshPick(pool, foe.n) : null;
}
function forestSpecialAfterBattle(kind, win, wiped) {
  const f = save.forest;
  if (wiped) { f.x = SPECIAL_SPOTS.start[0]; f.y = SPECIAL_SPOTS.start[1]; f.dir = 'up'; }
  if (kind === 'spgate') {
    const i = forestSpecialGates(), g = SPECIAL_GATES[Math.min(i, SPECIAL_GATES.length - 1)];
    if (!win) return { title: CHAR_NAME[g.key] + '「まだまだ！ もう いちど ちょうせん しておいで」', html: '', msg: '🧊 もんは あかなかった…。' + g.label + 'を もう いちど ちょうせん しよう！' };
    f.spg = i + 1;
    const m = medalForest('special:g' + i + ':' + todayKey(), SPECIAL_GATE_MEDAL);
    bt.medals += m;
    const last = f.spg >= SPECIAL_GATES.length;
    return {
      title: '🧊 ' + (i + 1) + 'ばんめの もんが ひらいた！',
      html: '<div style="margin-top:6px; font-size:14px; font-weight:800; color:#0369a1;">' + g.label + ' クリア！（もん ' + f.spg + ' / ' + SPECIAL_GATES.length + '）' + (m ? '　🪙+' + m : '') + '</div>',
      msg: last ? '🐉 さいごの もんが ひらいた！ おくに ふゆのぬしが いる…！' : '🧊 もんが ひらいた！ つぎは ' + SPECIAL_GATES[f.spg].label + 'の もん。',
    };
  }
  if (kind === 'spboss') {
    if (!win) return { title: '🐉 アイスドラゴンは まだ げんきだ…', html: '', msg: '🐉 ふゆのぬしは つよい！ ☕ ココアで かいふく してから もう いちど！' };
    let bonus = 0, firstEver = false;
    if (f.spDay !== todayKey()) {
      f.spDay = todayKey();
      bonus += medalForest('special:boss:' + todayKey(), SPECIAL_BOSS_DAILY);
    }
    const rec = save.special12 = save.special12 || {};
    if (!rec.clear) { firstEver = true; bonus += medalForest('special:first', SPECIAL_BOSS_FIRST); }
    rec.clear = (rec.clear || 0) + 1;
    rec.best = Math.max(rec.best || 0, bt.correct);
    bt.medals += bonus;
    return {
      title: '👑 ふゆのぬし アイスドラゴンを たおした！',
      html: '<div style="margin-top:8px; padding:10px; border-radius:14px; background:#e0f2fe; font-size:15px; font-weight:800; color:#0369a1; line-height:1.6;">' +
        '❄️ ゆきの しれん クリア！' + (firstEver ? '<br>はじめての クリア！' : '') +
        '<br><span style="font-size:13px;">12/18 学力判定テストの はんいを ぜんぶ とおったよ。テスト がんばってね！</span>' +
        (bonus ? '<br>🪙 しれん ボーナス +' + bonus : '') + '</div>',
      msg: '👑 ゆきの しれん クリア！ したの 🚪 から もりへ もどれるよ',
    };
  }
  return null;
}

// ── 3D（forest.js の build から）──
function forestSpecialBuild3D(c) {
  const { THREE, scene, world, hemi, sun, water, inst, M, col, mat } = c;
  const skyC = 0xdbeafe;
  scene.background = new THREE.Color(skyC); scene.fog = new THREE.Fog(skyC, 15, 30);
  hemi.intensity = 1.35; hemi.color.set(0xffffff); hemi.groundColor.set(0x93c5fd);
  sun.intensity = 1.25;
  water.visible = false;
  const rnd = forestRand(forestSeed('special'));
  const snow = [], path = [], bank = [], ice = [], trunks = [], cones = [], caps = [], orn = [];
  const R = 6;
  const n = forestSpecialGates();
  for (let y = -R; y < fz.H + R; y++) for (let x = -R; x < fz.W + R; x++) {
    const t = fz.get(x, y);
    if (t === '9' || t === '1') {
      // こおりの かべ：みなみに ゆかが ある ところは ひくく（ルナが かくれないように）
      const low = '57&$WP0%'.includes(fz.get(x, y - 1)) || y >= fz.H - 1;
      const h = low ? 0.45 : 0.9 + rnd() * 0.25;
      snow.push([M(x, -0.15, y, 1, 0.3, 1), col('#f8fafc', rnd, 0.03)]);
      if (t === '9') {
        bank.push([M(x, h / 2, y, 1, h, 1), col(['#7dd3fc', '#93c5fd', '#a5d8ff'][Math.floor(rnd() * 3)], rnd, 0.05)]);
        ice.push([M(x, h + 0.05, y, 1.02, 0.1, 1.02), col('#ffffff', rnd, 0.015)]);   // かべの 上の ゆき
        if (rnd() < 0.3) caps.push([M(x + (rnd() - 0.5) * 0.5, h + 0.1, y + (rnd() - 0.5) * 0.5, 0.42, 0.22, 0.42), col('#ffffff', rnd, 0.02)]);
        if (low && '57'.includes(fz.get(x, y + 1)) && rnd() < 0.5) {   // つらら（みなみがわ）
          const ic = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 5), new THREE.MeshLambertMaterial({ color: 0xe0f2fe, emissive: 0x7dd3fc, emissiveIntensity: 0.3 }));
          ic.rotation.x = Math.PI; ic.position.set(x + (rnd() - 0.5) * 0.7, h - 0.12, y + 0.5); world.add(ic);
        }
      }
      continue;
    }
    if (t === '5') path.push([M(x, -0.15, y, 1, 0.3, 1), col((x + y) % 2 ? '#d6d3d1' : '#e7e5e4', rnd, 0.03)]);
    else snow.push([M(x, -0.15, y, 1, 0.3, 1), col('#ffffff', rnd, 0.025)]);
    if (t === '7' && rnd() < 0.12) caps.push([M(x + (rnd() - 0.5) * 0.6, 0.02, y + (rnd() - 0.5) * 0.6, 0.35, 0.16, 0.35), col('#ffffff', rnd, 0.02)]);
    if (t === '&' && specialSnowman(x, y)) {   // ⛄ ゆきだるま
      const sm = new THREE.Group(); sm.position.set(x, 0, y);
      const wm = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0xe0f2fe, emissiveIntensity: 0.2 });
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), wm); b1.position.y = 0.26; b1.castShadow = true; sm.add(b1);
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), wm); b2.position.y = 0.66; sm.add(b2);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 6), mat({ color: 0xf97316 })); nose.rotation.x = Math.PI / 2; nose.position.set(0, 0.66, 0.22); sm.add(nose);
      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 10), mat({ color: 0xdc2626 })); hat.position.y = 0.88; sm.add(hat);
      world.add(sm);
    } else if (t === '&') {
      trunks.push([M(x, 0.2, y, 0.18, 0.4, 0.18), col('#7c4a2a', rnd)]);
      [[0.75, 1.0, 0.9], [1.25, 0.78, 0.75], [1.65, 0.55, 0.6]].forEach(([yy, s, h]) => {
        cones.push([M(x, yy, y, s, h, s), col('#166534', rnd, 0.05)]);
        caps.push([M(x, yy + h * 0.28, y, s * 0.62, h * 0.2, s * 0.62), col('#ffffff', rnd, 0.02)]);
      });
      for (let k = 0; k < 5; k++) {
        const a = rnd() * Math.PI * 2, yy = 0.6 + rnd() * 1.1, r = 0.42 * (1.9 - yy) / 1.3 + 0.08;
        orn.push([M(x + Math.cos(a) * r, yy, y + Math.sin(a) * r, 0.11, 0.11, 0.11), col(['#ef4444', '#facc15', '#3b82f6', '#f472b6'][k % 4])]);
      }
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.15), new THREE.MeshLambertMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.7 }));
      star.position.set(x, 2.05, y); world.add(star);
      (world.userData.stars = world.userData.stars || []).push(star);
    }
    if (t === '$') c.chestAt(x, y);
    if (t === 'W') {   // ☕ ココアの ポット
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.42, 14), mat({ color: 0xb91c1c })); pot.position.set(x, 0.21, y); pot.castShadow = true; world.add(pot);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.1, 14), mat({ color: 0xfacc15 })); lid.position.set(x, 0.47, y); world.add(lid);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.14, 10), mat({ color: 0xffffff })); cup.position.set(x - 0.32, 0.07, y + 0.12); world.add(cup);
      for (let k = 0; k < 3; k++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }));
        s.userData = { x, y, p: k / 3 }; world.add(s); (world.userData.steam = world.userData.steam || []).push(s);
      }
    }
    if (t === 'P') {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.75, 0.1), mat({ color: 0x78350f })); post.position.set(x, 0.37, y); world.add(post);
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.36, 0.06), mat({ color: 0xd6a35c })); board.position.set(x, 0.66, y + 0.04); world.add(board);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.12), mat({ color: 0xffffff })); cap.position.set(x, 0.86, y + 0.04); world.add(cap);
    }
    if (t === '%') {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 6, 16, Math.PI), mat({ color: 0x92400e })); arch.position.set(x, 0.05, y); world.add(arch);
    }
    if (t === '0' && !forestSpecialBossDone()) c.standSprite(SPECIAL_BOSS_KEY, x, y, 2.1);
  }
  // 🧊 こおりの もん（まだ あいて いない もんに ばんにん）
  const iceMat = new THREE.MeshLambertMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.25, transparent: true, opacity: 0.55, depthWrite: false });
  SPECIAL_GATES.forEach((g, i) => {
    const [x, y] = g.at;
    [-0.42, 0.42].forEach(dx => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.3), mat({ color: 0xbae6fd })); p.position.set(x + dx, 0.55, y); p.castShadow = true; world.add(p); });
    if (i >= n) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.12), iceMat); slab.position.set(x, 0.4, y - 0.12); world.add(slab);
      c.standSprite(g.key, x, y, i === n ? 1.35 : 1.1);
    } else {
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.3), mat({ color: 0xfacc15 })); top.position.set(x, 1.14, y); world.add(top);
    }
  });
  inst(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ emissive: 0xe0f2fe, emissiveIntensity: 0.12 }), snow);
  inst(new THREE.BoxGeometry(1, 1, 1), mat(), path);
  inst(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ emissive: 0x38bdf8, emissiveIntensity: 0.12, flatShading: true }), bank, true);
  inst(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ emissive: 0xffffff, emissiveIntensity: 0.25 }), ice);
  inst(new THREE.CylinderGeometry(0.5, 0.5, 1, 8), mat(), trunks, true);
  inst(new THREE.ConeGeometry(0.5, 1, 8), mat(), cones, true);
  inst(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshLambertMaterial({ emissive: 0xffffff, emissiveIntensity: 0.3 }), caps);
  inst(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshLambertMaterial({ emissive: 0x334155, emissiveIntensity: 0.4 }), orn);
  // ❄️ ふる ゆき（ルナの まわりに）
  const flakes = [];
  const fg = new THREE.SphereGeometry(0.035, 5, 4), fm = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (let k = 0; k < 70; k++) { const s = new THREE.Mesh(fg, fm); s.userData = { ox: (rnd() - 0.5) * 16, oz: (rnd() - 0.5) * 12, p: rnd(), sp: 0.25 + rnd() * 0.25 }; world.add(s); flakes.push(s); }
  world.userData.skyTick = (dt, t) => {
    const f = save.forest;
    flakes.forEach(s => {
      const u = s.userData, p = (u.p + t * u.sp * 0.25) % 1;
      s.position.set(f.x + u.ox + Math.sin(t + u.p * 9) * 0.3, 4.2 - p * 4.4, f.y + u.oz - 2);
    });
    (world.userData.stars || []).forEach((st, i) => { st.rotation.y = t * 1.6 + i; });
    (world.userData.steam || []).forEach(s => { const u = s.userData, p = (t * 0.5 + u.p) % 1; s.position.set(u.x + Math.sin(p * 6) * 0.05, 0.55 + p * 0.6, u.y); s.material.opacity = 0.7 * (1 - p); });
  };
}
