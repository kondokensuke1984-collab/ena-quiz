// ============================================================
// 👾 まよいの森の モンスター（ドラクエ「ふう」の オリジナル。本物の モンスターは つかわない）
//   ・CHARS['fm_…'] に とうろくするので、rpg.html の たたかい・けっか画面が そのまま つかえる
//     （よびかた：CHARS[key](lv, fill, size, { silhouette })）
//   ・ドラクエの ように「色ちがいで つよい なかま」を 川の むこうに 出す
//   ・FOREST_MOBS.west / east：出る モンスター。FOREST_GUARD_KEY：どうくつ、FOREST_NUSHI_KEY：もりのぬし
// ============================================================
const FMON_INK = '#2a1b3d';
function fmonSvg(size, body, sil) {
  return '<svg class="fmon" width="' + size + '" height="' + size + '" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"' +
    (sil ? ' style="filter:brightness(0) opacity(.8)"' : '') + '>' +
    '<ellipse cx="100" cy="188" rx="62" ry="8" fill="rgba(0,0,0,.22)"/>' +
    '<g stroke="' + FMON_INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' + body + '</g></svg>';
}
// おこった 目（x,y：まんなか、r：大きさ、d：まゆの むき 1/-1）
function fmonEye(x, y, r, d, iris) {
  return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 1.2) + '" fill="#fff"/>' +
    '<circle cx="' + (x + d * r * 0.25) + '" cy="' + (y + r * 0.25) + '" r="' + (r * 0.55) + '" fill="' + (iris || '#111') + '" stroke="none"/>' +
    '<circle cx="' + (x + d * r * 0.25 - r * 0.2) + '" cy="' + (y + r * 0.05) + '" r="' + (r * 0.18) + '" fill="#fff" stroke="none"/>' +
    '<path d="M' + (x - d * r * 1.3) + ' ' + (y - r * 1.5) + ' L' + (x + d * r * 0.9) + ' ' + (y - r * 0.85) + '" fill="none" stroke-width="6"/>';
}
function fmonShine(d) { return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="8" opacity=".55"/>'; }

const FMON_DRAW = {
  // 🟢 ぷるぷる（まるい ゼリー。あたまに め）
  puru: (p) =>
    '<path d="M38 180 C30 118 60 72 100 72 C140 72 170 118 162 180 Q150 186 140 180 Q128 188 116 181 Q100 188 84 181 Q72 188 60 180 Q48 186 38 180 Z" fill="' + p[0] + '"/>' +
    fmonShine('M60 118 C64 98 76 86 92 82') +
    '<path d="M100 72 L100 50" fill="none"/><path d="M100 54 C86 40 70 46 66 54 C80 60 92 58 100 54 Z" fill="' + p[2] + '"/><path d="M100 50 C112 34 130 38 134 46 C122 54 108 54 100 50 Z" fill="' + p[2] + '"/>' +
    fmonEye(80, 128, 13, 1) + fmonEye(120, 128, 13, -1) +
    '<path d="M80 154 Q100 170 120 154" fill="' + p[1] + '"/><path d="M90 157 L94 166 L98 159" fill="#fff" stroke-width="3"/>',
  // 🍄 おばけキノコ
  kinoko: (p) =>
    '<path d="M78 172 Q70 186 58 184 Q60 172 74 168 Z" fill="#8b5a2b"/><path d="M122 172 Q130 186 142 184 Q140 172 126 168 Z" fill="#8b5a2b"/>' +
    '<path d="M64 106 L136 106 L142 166 Q100 182 58 166 Z" fill="#fde9c4"/>' +
    '<path d="M24 108 C22 46 178 46 176 108 C176 120 24 120 24 108 Z" fill="' + p[0] + '"/>' +
    '<circle cx="62" cy="80" r="11" fill="' + p[1] + '"/><circle cx="104" cy="64" r="13" fill="' + p[1] + '"/><circle cx="142" cy="86" r="10" fill="' + p[1] + '"/><circle cx="90" cy="96" r="6" fill="' + p[1] + '"/>' +
    fmonShine('M44 82 C50 66 62 56 76 52') +
    fmonEye(84, 134, 11, 1) + fmonEye(116, 134, 11, -1) +
    '<path d="M86 158 Q100 150 114 158" fill="none"/>',
  // 🦇 コウモリ
  koumori: (p) =>
    '<path d="M70 96 C46 60 18 66 8 86 C22 86 26 98 22 110 C36 104 44 112 44 124 C56 114 66 118 72 128 Z" fill="' + p[1] + '"/>' +
    '<path d="M130 96 C154 60 182 66 192 86 C178 86 174 98 178 110 C164 104 156 112 156 124 C144 114 134 118 128 128 Z" fill="' + p[1] + '"/>' +
    '<path d="M72 74 L66 38 L92 64 Z" fill="' + p[0] + '"/><path d="M128 74 L134 38 L108 64 Z" fill="' + p[0] + '"/>' +
    '<circle cx="100" cy="104" r="40" fill="' + p[0] + '"/>' +
    fmonShine('M74 92 C78 80 88 72 98 70') +
    fmonEye(84, 100, 10, 1, p[2]) + fmonEye(116, 100, 10, -1, p[2]) +
    '<path d="M84 124 Q100 134 116 124" fill="none"/><path d="M88 125 L92 136 L96 127 Z" fill="#fff" stroke-width="3"/><path d="M112 125 L108 136 L104 127 Z" fill="#fff" stroke-width="3"/>' +
    '<path d="M92 144 L96 158 M108 144 L104 158" fill="none"/>',
  // 🌰 どんぐりへい（やりを もつ）
  donguri: (p) =>
    '<path d="M150 40 L150 176" fill="none" stroke-width="6"/><path d="M150 40 L150 176" fill="none" stroke="#a16207" stroke-width="3"/>' +
    '<path d="M150 22 L162 48 L138 48 Z" fill="#cbd5e1"/>' +
    '<path d="M86 170 L80 184 M114 170 L120 184" fill="none" stroke-width="7"/>' +
    '<ellipse cx="100" cy="128" rx="46" ry="52" fill="' + p[0] + '"/>' +
    fmonShine('M68 116 C70 100 78 90 88 86') +
    '<path d="M48 98 C48 62 152 62 152 98 Q100 112 48 98 Z" fill="' + p[1] + '"/>' +
    '<path d="M62 82 L72 96 M80 74 L88 92 M100 70 L100 90 M120 74 L112 92 M138 82 L128 96" fill="none" stroke-width="3" opacity=".6"/>' +
    '<path d="M100 66 L100 52" fill="none" stroke-width="6"/>' +
    fmonEye(86, 128, 10, 1) + fmonEye(114, 128, 10, -1) +
    '<path d="M88 152 Q100 146 112 152" fill="none"/>' +
    '<path d="M146 130 C140 120 134 124 136 132" fill="' + p[0] + '"/>',
  // 🐝 どくバチ
  hachi: (p) =>
    '<ellipse cx="66" cy="70" rx="30" ry="18" fill="rgba(255,255,255,.75)" transform="rotate(-25 66 70)"/><ellipse cx="134" cy="70" rx="30" ry="18" fill="rgba(255,255,255,.75)" transform="rotate(25 134 70)"/>' +
    '<path d="M100 170 L108 192 L92 192 Z" fill="#334155" transform="translate(0,-10)"/>' +
    '<ellipse cx="100" cy="128" rx="44" ry="46" fill="' + p[0] + '"/>' +
    '<path d="M60 112 Q100 122 140 112 L144 126 Q100 136 56 126 Z M60 146 Q100 156 140 146 L134 160 Q100 168 66 160 Z" fill="' + p[1] + '"/>' +
    fmonShine('M70 104 C74 94 82 88 92 86') +
    '<path d="M86 84 C80 64 70 56 62 54 M114 84 C120 64 130 56 138 54" fill="none"/><circle cx="62" cy="54" r="5" fill="' + p[1] + '"/><circle cx="138" cy="54" r="5" fill="' + p[1] + '"/>' +
    fmonEye(84, 108, 11, 1, '#b91c1c') + fmonEye(116, 108, 11, -1, '#b91c1c'),
  // 🐺 かげオオカミ
  ookami: (p) =>
    '<path d="M40 186 C34 140 60 116 100 116 C140 116 166 140 160 186 Z" fill="' + p[1] + '"/>' +
    '<path d="M52 92 L46 30 L88 66 Z" fill="' + p[0] + '"/><path d="M148 92 L154 30 L112 66 Z" fill="' + p[0] + '"/>' +
    '<path d="M58 84 L56 50 L78 70 Z M142 84 L144 50 L122 70 Z" fill="#fca5a5" stroke-width="3"/>' +
    '<path d="M44 100 C44 60 156 60 156 100 C156 130 134 150 100 160 C66 150 44 130 44 100 Z" fill="' + p[0] + '"/>' +
    '<path d="M72 120 C80 108 120 108 128 120 C126 144 112 158 100 162 C88 158 74 144 72 120 Z" fill="' + p[2] + '"/>' +
    '<ellipse cx="100" cy="124" rx="11" ry="8" fill="#111"/>' +
    '<path d="M84 146 L88 154 L92 146 M108 146 L112 154 L116 146" fill="#fff" stroke-width="3"/>' +
    fmonEye(76, 96, 10, 1, '#facc15') + fmonEye(124, 96, 10, -1, '#facc15'),
  // 🪵 あばれウッド（きりかぶ）
  woody: (p) =>
    '<path d="M60 176 L44 188 M80 180 L76 192 M120 180 L124 192 M140 176 L156 188" fill="none" stroke-width="7"/>' +
    '<path d="M58 70 L54 176 Q100 190 146 176 L142 70 Z" fill="' + p[0] + '"/>' +
    '<path d="M70 100 L72 166 M128 96 L126 164 M98 110 L98 172" fill="none" stroke-width="3" opacity=".45"/>' +
    '<ellipse cx="100" cy="70" rx="42" ry="14" fill="#e8c98a"/><ellipse cx="100" cy="70" rx="24" ry="7" fill="none" stroke-width="3" opacity=".5"/>' +
    '<path d="M58 110 C36 104 26 88 22 72 M142 110 C164 104 174 88 178 72" fill="none" stroke-width="9"/>' +
    '<path d="M58 110 C36 104 26 88 22 72 M142 110 C164 104 174 88 178 72" fill="none" stroke="' + p[0] + '" stroke-width="4"/>' +
    '<circle cx="20" cy="66" r="14" fill="' + p[1] + '"/><circle cx="180" cy="66" r="14" fill="' + p[1] + '"/><circle cx="114" cy="54" r="12" fill="' + p[1] + '"/>' +
    fmonEye(82, 118, 11, 1, '#b45309') + fmonEye(118, 118, 11, -1, '#b45309') +
    '<path d="M78 148 Q100 136 122 148 Q100 160 78 148 Z" fill="#3b1d0f"/>',
  // 🛡 ガランドウ（からっぽの よろい）
  yoroi: (p) =>
    '<path d="M156 60 L156 160" fill="none" stroke-width="7"/><path d="M156 30 L164 60 L148 60 Z" fill="#e2e8f0"/><path d="M142 150 L170 150" fill="none" stroke-width="7"/>' +
    '<path d="M70 176 L66 190 L88 190 L88 176 Z M130 176 L134 190 L112 190 L112 176 Z" fill="' + p[1] + '"/>' +
    '<path d="M62 104 L138 104 L130 178 L70 178 Z" fill="' + p[0] + '"/>' +
    '<path d="M100 104 L100 178" fill="none" stroke-width="3" opacity=".5"/>' +
    '<ellipse cx="54" cy="110" rx="22" ry="16" fill="' + p[1] + '"/><ellipse cx="146" cy="110" rx="22" ry="16" fill="' + p[1] + '"/>' +
    '<path d="M64 98 C60 50 140 50 136 98 Z" fill="' + p[0] + '"/>' +
    '<path d="M100 46 C110 30 124 28 132 32 C122 40 112 46 100 50 Z" fill="' + p[2] + '"/>' +
    '<rect x="70" y="72" width="60" height="12" rx="4" fill="#111"/>' +
    '<circle cx="86" cy="78" r="4" fill="' + p[2] + '" stroke="none"/><circle cx="114" cy="78" r="4" fill="' + p[2] + '" stroke="none"/>' +
    fmonShine('M74 64 C78 56 86 52 94 50'),
  // 🪨 いわゴーレム（どうくつの ばんにん）
  // 🏰 おしろの なか（2026-10）
  // ⚔️ よろいナイト（かぶと・たて・けん）
  knight: (p) =>
    '<path d="M154 140 L154 52 L160 36 L166 52 L166 140 Z" fill="#e2e8f0"/><path d="M144 144 L176 144" fill="none" stroke-width="8"/><path d="M160 148 L160 170" fill="none" stroke-width="8"/>' +
    '<path d="M72 168 L68 190 L92 190 L92 168 Z M128 168 L132 190 L108 190 L108 168 Z" fill="' + p[1] + '"/>' +
    '<path d="M64 100 L136 100 L130 172 L70 172 Z" fill="' + p[0] + '"/>' +
    '<path d="M100 100 L100 172" fill="none" stroke-width="3" opacity=".45"/>' +
    '<path d="M136 112 C146 116 152 124 156 140" fill="none" stroke-width="12" stroke="' + p[1] + '"/>' +
    '<path d="M18 96 L66 96 L66 140 C66 160 42 174 42 174 C42 174 18 160 18 140 Z" fill="' + p[1] + '"/>' +
    '<path d="M42 108 L42 158 M26 128 L58 128" fill="none" stroke="' + p[2] + '" stroke-width="7"/>' +
    '<path d="M66 100 C60 42 140 42 134 100 Z" fill="' + p[0] + '"/>' +
    '<path d="M100 48 C96 22 122 14 140 22 C126 30 116 40 106 52 Z" fill="' + p[2] + '"/>' +
    '<rect x="72" y="68" width="56" height="15" rx="5" fill="#111"/>' +
    '<circle cx="88" cy="75.5" r="4.5" fill="#fde047" stroke="none"/><circle cx="112" cy="75.5" r="4.5" fill="#fde047" stroke="none"/>' +
    fmonShine('M76 92 C74 74 80 60 92 54'),
  // 🧙 まどうし（とんがりぼうし・ローブ・つえ）
  madou: (p) =>
    '<circle cx="152" cy="48" r="24" fill="' + p[2] + '" opacity=".3" stroke="none"/>' +
    '<path d="M100 92 C70 96 52 150 44 186 L156 186 C148 150 130 96 100 92 Z" fill="' + p[0] + '"/>' +
    '<path d="M70 150 Q100 162 130 150" fill="none" stroke="' + p[2] + '" stroke-width="5"/>' +
    '<ellipse cx="100" cy="104" rx="26" ry="20" fill="#1e1b2e"/>' +
    '<circle cx="90" cy="104" r="5" fill="#fde047" stroke="none"/><circle cx="110" cy="104" r="5" fill="#fde047" stroke="none"/>' +
    '<path d="M50 94 Q100 108 150 94 Q124 84 114 82 L98 14 Q88 30 84 44 L86 82 Q76 84 50 94 Z" fill="' + p[1] + '"/>' +
    '<path d="M86 80 Q100 88 114 80" fill="none" stroke="' + p[2] + '" stroke-width="6"/>' +
    '<path d="M100 40 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1 z" fill="#fde047" stroke-width="2"/>' +
    '<path d="M158 186 L150 62" fill="none" stroke-width="7"/>' +
    '<circle cx="150" cy="48" r="14" fill="' + p[2] + '"/>' +
    '<path d="M122 128 C136 124 144 122 150 118" fill="none" stroke-width="13" stroke="' + p[0] + '"/>' +
    '<circle cx="150" cy="118" r="8" fill="#fde4c4"/>' +
    fmonShine('M144 42 C146 38 150 36 154 36'),
  // 🕯 おばけキャンドル（ろうそくの かお・ゆれる ほのお）
  candle: (p) =>
    '<ellipse cx="100" cy="182" rx="54" ry="10" fill="#b45309"/>' +
    '<path d="M152 178 C176 176 176 152 154 156" fill="none" stroke-width="6"/>' +
    '<path d="M64 180 L64 84 Q100 72 136 84 L136 180 Z" fill="' + p[0] + '"/>' +
    '<path d="M64 86 L64 118 Q70 128 76 118 L76 88 Z M118 84 L118 108 Q124 118 130 108 L130 86 Z" fill="' + p[0] + '" stroke-width="3"/>' +
    '<path d="M100 78 L100 62" fill="none"/>' +
    '<path d="M100 66 C78 50 92 24 100 8 C108 24 124 48 100 66 Z" fill="' + p[1] + '"/>' +
    '<path d="M100 60 C92 50 96 40 100 32 C104 40 108 50 100 60 Z" fill="#fef9c3" stroke="none"/>' +
    fmonEye(84, 122, 10, 1, p[2]) + fmonEye(116, 122, 10, -1, p[2]) +
    '<path d="M84 148 Q100 164 116 148 Q100 154 84 148 Z" fill="#7f1d1d"/>' +
    fmonShine('M78 168 C74 140 74 112 78 94'),
  // 📦 ミミック（たからばこの ふりを した モンスター）
  mimic: (p) =>
    '<path d="M42 120 L158 120 L150 76 L50 76 Z" fill="#1e1b2e"/>' +
    '<circle cx="80" cy="98" r="7" fill="#fde047" stroke="none"/><circle cx="120" cy="98" r="7" fill="#fde047" stroke="none"/>' +
    '<path d="M100 114 C88 132 106 154 130 142 C122 134 116 120 100 114 Z" fill="' + p[2] + '"/>' +
    '<path d="M36 120 L164 120 L160 184 L40 184 Z" fill="' + p[0] + '"/>' +
    '<path d="M46 120 L54 106 L62 120 L70 106 L78 120 L86 106 L94 120 L102 106 L110 120 L118 106 L126 120 L134 106 L142 120 L150 106 L158 120 Z" fill="#fff" stroke-width="3"/>' +
    '<rect x="38" y="142" width="124" height="10" fill="' + p[1] + '"/>' +
    '<rect x="90" y="132" width="20" height="26" rx="3" fill="' + p[1] + '"/><circle cx="100" cy="144" r="3" fill="#111" stroke="none"/>' +
    '<path d="M32 76 L168 76 L174 40 Q100 12 26 40 Z" fill="' + p[0] + '"/>' +
    '<path d="M30 58 Q100 34 170 58" fill="none" stroke="' + p[1] + '" stroke-width="8"/>' +
    '<path d="M42 76 L50 92 L58 76 L66 92 L74 76 L82 92 L90 76 L98 92 L106 76 L114 92 L122 76 L130 92 L138 76 L146 92 L154 76 Z" fill="#fff" stroke-width="3"/>' +
    fmonShine('M44 168 C42 150 44 136 50 128'),
  // 🌊 うみべ・うみの どうくつ（2026-10）
  // 🦀 カニ（はさみを ふりあげる）
  kani: (p) =>
    '<path d="M58 150 L30 168 M62 160 L40 184 M142 150 L170 168 M138 160 L160 184" fill="none" stroke-width="8"/>' +
    '<path d="M58 118 C40 96 30 70 40 52" fill="none" stroke-width="10"/><path d="M142 118 C160 96 170 70 160 52" fill="none" stroke-width="10"/>' +
    '<path d="M40 52 C18 46 14 22 34 16 C40 30 48 32 56 30 C58 44 52 52 40 52 Z" fill="' + p[0] + '"/>' +
    '<path d="M160 52 C182 46 186 22 166 16 C160 30 152 32 144 30 C142 44 148 52 160 52 Z" fill="' + p[0] + '"/>' +
    '<ellipse cx="100" cy="140" rx="56" ry="38" fill="' + p[0] + '"/>' +
    '<path d="M60 150 Q100 168 140 150" fill="none" stroke="' + p[1] + '" stroke-width="5"/>' +
    '<path d="M84 104 L80 82 M116 104 L120 82" fill="none" stroke-width="6"/>' +
    fmonEye(80, 76, 10, 1) + fmonEye(120, 76, 10, -1) +
    '<path d="M88 132 Q100 140 112 132" fill="none"/>' +
    fmonShine('M62 124 C68 114 78 108 90 106'),
  // 🪼 クラゲ（ふわふわ うかぶ）
  kurage: (p) =>
    '<path d="M60 120 C56 140 66 152 58 172 M80 124 C76 146 88 160 80 186 M100 124 C104 146 94 162 102 184 M120 124 C124 146 112 160 120 186 M140 120 C144 140 134 152 142 172" fill="none" stroke="' + p[1] + '" stroke-width="7"/>' +
    '<path d="M36 118 C30 50 170 50 164 118 Q150 128 136 118 Q122 128 108 118 Q94 128 80 118 Q66 128 52 118 Q44 124 36 118 Z" fill="' + p[0] + '" opacity=".95"/>' +
    '<path d="M60 74 C70 62 84 58 96 58" fill="none" stroke="#fff" stroke-width="8" opacity=".6"/>' +
    fmonEye(82, 96, 10, 1, p[2]) + fmonEye(118, 96, 10, -1, p[2]) +
    '<path d="M90 110 Q100 116 110 110" fill="none"/>',
  // ⭐ ヒトデ
  hitode: (p) =>
    '<path d="M100 18 L122 74 L184 78 L136 116 L152 178 L100 144 L48 178 L64 116 L16 78 L78 74 Z" fill="' + p[0] + '"/>' +
    '<circle cx="100" cy="46" r="5" fill="' + p[1] + '" stroke="none"/><circle cx="160" cy="84" r="5" fill="' + p[1] + '" stroke="none"/><circle cx="40" cy="84" r="5" fill="' + p[1] + '" stroke="none"/>' +
    '<circle cx="136" cy="156" r="5" fill="' + p[1] + '" stroke="none"/><circle cx="64" cy="156" r="5" fill="' + p[1] + '" stroke="none"/>' +
    fmonEye(86, 100, 10, 1) + fmonEye(114, 100, 10, -1) +
    '<path d="M88 122 Q100 132 112 122" fill="' + p[1] + '"/>',
  // 🐍 ウツボ（いわの あなから にょろっと）
  utsubo: (p) =>
    '<path d="M20 190 C24 168 44 160 70 162 C110 166 140 150 148 120 C156 90 140 60 112 56" fill="none" stroke-width="40" stroke="' + FMON_INK + '"/>' +
    '<path d="M20 190 C24 168 44 160 70 162 C110 166 140 150 148 120 C156 90 140 60 112 56" fill="none" stroke-width="30" stroke="' + p[0] + '"/>' +
    '<path d="M30 180 C50 170 80 172 110 164 M140 134 C148 112 146 90 132 72" fill="none" stroke="' + p[1] + '" stroke-width="5" stroke-dasharray="6 9"/>' +
    '<path d="M116 34 C82 30 56 46 56 66 C56 84 80 92 112 82 C126 78 132 68 128 56 C126 46 124 38 116 34 Z" fill="' + p[0] + '"/>' +
    '<path d="M58 70 L104 72 L100 80 L92 72 L86 80 L80 72 L74 80 L68 72 L62 79 Z" fill="#fff" stroke-width="3"/>' +
    fmonEye(100, 50, 9, -1, p[2]) +
    '<path d="M18 186 L4 196 L26 198 Z" fill="' + p[0] + '"/>',
  // 🐙 うみのぬし オオダコ
  tako: (p) =>
    '<ellipse cx="100" cy="110" rx="96" ry="84" fill="rgba(14,165,233,.2)" stroke="none"/>' +
    '<path d="M40 128 C10 140 8 176 28 186 C34 168 46 156 62 150 M64 140 C46 168 52 190 70 194 C70 176 76 162 86 152 M136 140 C154 168 148 190 130 194 C130 176 124 162 114 152 M160 128 C190 140 192 176 172 186 C166 168 154 156 138 150" fill="' + p[0] + '"/>' +
    '<path d="M86 150 C84 176 92 192 104 196 C108 180 110 166 112 150" fill="' + p[0] + '"/>' +
    '<path d="M100 20 C150 20 168 60 160 100 C154 130 134 152 100 152 C66 152 46 130 40 100 C32 60 50 20 100 20 Z" fill="' + p[0] + '"/>' +
    '<circle cx="62" cy="62" r="7" fill="' + p[1] + '" stroke="none"/><circle cx="140" cy="54" r="9" fill="' + p[1] + '" stroke="none"/><circle cx="118" cy="34" r="5" fill="' + p[1] + '" stroke="none"/>' +
    '<path d="M70 4 L74 22 L86 10 L92 26 L100 6 L108 26 L114 10 L126 22 L130 4 L128 34 L72 34 Z" fill="#facc15"/>' +
    fmonEye(78, 98, 14, 1) + fmonEye(122, 98, 14, -1) +
    '<path d="M86 126 Q100 118 114 126 Q100 138 86 126 Z" fill="' + p[1] + '"/>' +
    '<circle cx="34" cy="178" r="4" fill="' + p[1] + '" stroke="none"/><circle cx="166" cy="178" r="4" fill="' + p[1] + '" stroke="none"/>' +
    fmonShine('M60 50 C70 36 84 30 98 28'),
  golem: (p) =>
    '<path d="M66 168 L60 190 L92 190 L90 168 Z M134 168 L140 190 L108 190 L110 168 Z" fill="' + p[1] + '"/>' +
    '<path d="M50 86 L150 82 L158 172 L42 174 Z" fill="' + p[0] + '"/>' +
    '<path d="M40 92 L14 104 L10 150 L40 158 L46 120 Z" fill="' + p[1] + '"/><path d="M160 92 L186 104 L190 150 L160 158 L154 120 Z" fill="' + p[1] + '"/>' +
    '<path d="M70 82 L74 40 L130 36 L134 82 Z" fill="' + p[0] + '"/>' +
    '<path d="M60 120 L80 132 L76 150 M130 112 L140 140 M98 150 L118 160" fill="none" stroke-width="3" opacity=".5"/>' +
    '<path d="M70 52 C84 40 104 44 112 38 C122 34 130 40 130 44" fill="none" stroke="' + p[3] + '" stroke-width="10"/>' +
    '<rect x="80" y="56" width="14" height="10" rx="2" fill="' + p[2] + '" stroke="none"/><rect x="108" y="56" width="14" height="10" rx="2" fill="' + p[2] + '" stroke="none"/>' +
    '<path d="M86 74 L116 74" fill="none"/>' +
    '<circle cx="100" cy="122" r="10" fill="' + p[2] + '" stroke-width="3"/>',
  // 👻 おばけ
  obake: (p) =>
    '<path d="M44 176 C40 110 54 50 100 50 C146 50 160 110 156 176 Q146 166 136 178 Q124 166 112 180 Q100 166 88 180 Q76 166 64 178 Q54 166 44 176 Z" fill="' + p[0] + '"/>' +
    '<path d="M48 120 C30 118 22 104 24 92 C36 98 44 100 52 100 Z M152 120 C170 118 178 104 176 92 C164 98 156 100 148 100 Z" fill="' + p[0] + '"/>' +
    fmonShine('M66 94 C70 76 80 64 92 60') +
    fmonEye(82, 104, 12, 1, p[2]) + fmonEye(118, 104, 12, -1, p[2]) +
    '<path d="M80 132 Q100 148 120 132 Q100 140 80 132 Z" fill="#3b0d2e"/><path d="M96 138 Q100 156 108 150 Q110 142 104 138 Z" fill="' + p[1] + '" stroke-width="3"/>',
  // 🐍 へび（とぐろ）
  hebi: (p) =>
    '<ellipse cx="100" cy="170" rx="56" ry="16" fill="' + p[0] + '"/><ellipse cx="100" cy="152" rx="44" ry="14" fill="' + p[0] + '"/><ellipse cx="100" cy="136" rx="32" ry="12" fill="' + p[0] + '"/>' +
    '<path d="M70 166 Q100 174 130 166 M76 150 Q100 156 124 150" fill="none" stroke="' + p[1] + '" stroke-width="4"/>' +
    '<path d="M108 132 C122 108 118 86 104 76" fill="none" stroke-width="26"/><path d="M108 132 C122 108 118 86 104 76" fill="none" stroke="' + p[0] + '" stroke-width="17"/>' +
    '<path d="M64 70 C64 44 130 40 136 66 C138 84 118 92 100 92 C80 92 64 86 64 70 Z" fill="' + p[0] + '"/>' +
    fmonShine('M74 62 C78 54 86 50 96 48') +
    fmonEye(86, 64, 9, 1, '#facc15') + fmonEye(116, 62, 9, -1, '#facc15') +
    '<path d="M100 90 L100 106 M100 106 L92 114 M100 106 L108 114" fill="none" stroke="#dc2626" stroke-width="4"/>' +
    '<path d="M88 84 Q100 90 112 84" fill="none"/>',
  // 🌺 パクパクフラワー
  hana: (p) =>
    '<path d="M100 122 L100 184" fill="none" stroke-width="12"/><path d="M100 122 L100 184" fill="none" stroke="#16a34a" stroke-width="6"/>' +
    '<path d="M100 166 C80 146 56 150 46 164 C64 172 84 172 100 166 Z M100 158 C120 138 144 142 154 156 C136 164 116 164 100 158 Z" fill="#22c55e"/>' +
    [0, 60, 120, 180, 240, 300].map(a => '<ellipse cx="100" cy="54" rx="22" ry="30" fill="' + p[0] + '" transform="rotate(' + a + ' 100 90)"/>').join('') +
    '<circle cx="100" cy="90" r="38" fill="' + p[1] + '"/>' +
    '<path d="M70 96 Q100 132 130 96 Q100 112 70 96 Z" fill="#3b0d2e"/>' +
    '<path d="M76 100 L82 110 L86 102 M94 104 L100 114 L104 104 M114 102 L118 110 L124 100" fill="#fff" stroke-width="2.5"/>' +
    fmonEye(86, 78, 9, 1) + fmonEye(114, 78, 9, -1),
  // 🐛 いもむし
  imomushi: (p) =>
    '<circle cx="40" cy="160" r="20" fill="' + p[0] + '"/><circle cx="66" cy="148" r="23" fill="' + p[1] + '"/><circle cx="94" cy="142" r="25" fill="' + p[0] + '"/><circle cx="122" cy="132" r="26" fill="' + p[1] + '"/>' +
    '<path d="M40 180 L40 188 M66 170 L66 186 M94 166 L94 186 M122 158 L122 186" fill="none" stroke-width="6"/>' +
    '<circle cx="146" cy="100" r="34" fill="' + p[0] + '"/>' +
    fmonShine('M126 86 C130 76 138 70 148 68') +
    '<path d="M134 70 C128 46 116 40 108 40 M160 68 C166 44 178 38 186 40" fill="none"/><circle cx="108" cy="40" r="6" fill="' + p[2] + '"/><circle cx="186" cy="40" r="6" fill="' + p[2] + '"/>' +
    fmonEye(134, 98, 9, 1) + fmonEye(160, 96, 9, -1) +
    '<path d="M134 118 Q148 126 162 116" fill="none"/>',
  // 🐲 ちびドラゴン
  chibidora: (p) =>
    '<path d="M136 160 C166 160 182 140 184 118 C172 132 160 138 144 140 Z" fill="' + p[0] + '"/><path d="M184 118 L194 110 L188 126 Z" fill="' + p[2] + '"/>' +
    '<path d="M60 96 C34 74 16 82 12 100 C26 98 30 108 28 118 C42 110 52 116 56 126 Z" fill="' + p[2] + '"/><path d="M140 96 C166 74 184 82 188 100 C174 98 170 108 172 118 C158 110 148 116 144 126 Z" fill="' + p[2] + '"/>' +
    '<path d="M76 168 L72 188 L92 188 L92 170 Z M124 168 L128 188 L108 188 L108 170 Z" fill="' + p[0] + '"/>' +
    '<ellipse cx="100" cy="138" rx="44" ry="44" fill="' + p[0] + '"/><ellipse cx="100" cy="148" rx="26" ry="28" fill="' + p[1] + '"/>' +
    '<path d="M86 146 L114 146 M88 160 L112 160" fill="none" stroke-width="3" opacity=".4"/>' +
    '<path d="M72 64 L64 36 L86 56 Z M128 64 L136 36 L114 56 Z" fill="' + p[1] + '"/>' +
    '<ellipse cx="100" cy="82" rx="40" ry="34" fill="' + p[0] + '"/>' +
    fmonShine('M72 74 C76 62 86 54 96 52') +
    fmonEye(86, 80, 10, 1) + fmonEye(114, 80, 10, -1) +
    '<path d="M86 102 Q100 110 114 102" fill="none"/><circle cx="92" cy="96" r="2" fill="#111" stroke="none"/><circle cx="108" cy="96" r="2" fill="#111" stroke="none"/>' +
    '<path d="M118 104 C130 98 140 104 146 96 C150 108 140 116 128 112 Z" fill="#fb923c" stroke-width="3"/>',
  // 👑 もりのぬし（つのの ある 大グマ。うでを あげて ほえる）
  nushi: (p) =>
    '<ellipse cx="100" cy="104" rx="96" ry="86" fill="rgba(239,68,68,.22)" stroke="none"/>' +
    // つの（えだわかれ＋もみじ）
    '<path d="M74 46 L60 14 M64 26 L44 18 M68 36 L50 40 M126 46 L140 14 M136 26 L156 18 M132 36 L150 40" fill="none" stroke-width="12"/>' +
    '<path d="M74 46 L60 14 M64 26 L44 18 M68 36 L50 40 M126 46 L140 14 M136 26 L156 18 M132 36 L150 40" fill="none" stroke="#e7cfa3" stroke-width="6"/>' +
    '<circle cx="44" cy="16" r="7" fill="#e07b2a"/><circle cx="60" cy="10" r="6" fill="#c0392b"/><circle cx="156" cy="16" r="7" fill="#d9a420"/><circle cx="142" cy="9" r="6" fill="#e07b2a"/>' +
    // うで（あげて つめ）
    '<path d="M50 128 C34 112 22 92 24 70 L44 66 C46 86 56 102 68 112 Z" fill="' + p[0] + '"/>' +
    '<path d="M150 128 C166 112 178 92 176 70 L156 66 C154 86 144 102 132 112 Z" fill="' + p[0] + '"/>' +
    '<circle cx="34" cy="62" r="17" fill="' + p[0] + '"/><circle cx="166" cy="62" r="17" fill="' + p[0] + '"/>' +
    '<path d="M20 52 Q14 38 22 30 Q24 42 30 48 Z M32 46 Q30 30 38 24 Q38 38 42 44 Z M44 50 Q48 36 56 34 Q52 44 50 52 Z" fill="#f8fafc" stroke-width="3"/>' +
    '<path d="M180 52 Q186 38 178 30 Q176 42 170 48 Z M168 46 Q170 30 162 24 Q162 38 158 44 Z M156 50 Q152 36 144 34 Q148 44 150 52 Z" fill="#f8fafc" stroke-width="3"/>' +
    // からだ・おなか・こけの マント
    '<path d="M28 192 C22 132 54 104 100 104 C146 104 178 132 172 192 Z" fill="' + p[0] + '"/>' +
    '<ellipse cx="100" cy="160" rx="38" ry="30" fill="' + p[1] + '"/>' +
    '<path d="M42 132 Q52 118 62 128 Q72 112 84 124 Q100 110 116 124 Q128 112 138 128 Q148 118 158 132 Q150 142 100 140 Q50 142 42 132 Z" fill="' + p[2] + '"/>' +
    // あたま
    '<circle cx="66" cy="50" r="13" fill="' + p[0] + '"/><circle cx="134" cy="50" r="13" fill="' + p[0] + '"/>' +
    '<path d="M54 80 C52 48 148 48 146 80 C146 108 126 122 100 122 C74 122 54 108 54 80 Z" fill="' + p[0] + '"/>' +
    '<path d="M76 94 C80 82 120 82 124 94 C124 112 112 120 100 120 C88 120 76 112 76 94 Z" fill="' + p[1] + '"/>' +
    '<ellipse cx="100" cy="90" rx="9" ry="6" fill="#111"/>' +
    // ほえる 口
    '<path d="M84 102 Q100 98 116 102 Q114 118 100 118 Q86 118 84 102 Z" fill="#7f1d1d"/>' +
    '<path d="M87 103 L91 111 L95 102 M105 102 L109 111 L113 103" fill="#fff" stroke-width="2.5"/>' +
    fmonEye(80, 72, 8, 1, '#dc2626') + fmonEye(120, 72, 8, -1, '#dc2626') +
    '<circle cx="80" cy="74" r="13" fill="rgba(253,224,71,.25)" stroke="none"/><circle cx="120" cy="74" r="13" fill="rgba(253,224,71,.25)" stroke="none"/>',
  // 🏜 さばくの アジト ──
  // 🪖 みはりへい（ヘルメットを かぶった まるい へいたい。そうがんきょうを もつ）
  soldier: (p) =>
    '<path d="M44 182 C36 130 62 96 100 96 C138 96 164 130 156 182 Q128 190 100 186 Q72 190 44 182 Z" fill="' + p[0] + '"/>' +
    fmonShine('M62 134 C64 118 72 108 84 102') +
    '<path d="M56 106 C54 52 146 52 144 106 Z" fill="' + p[1] + '"/>' +
    '<circle cx="78" cy="78" r="7" fill="rgba(0,0,0,.2)" stroke="none"/><circle cx="118" cy="70" r="9" fill="rgba(0,0,0,.2)" stroke="none"/><circle cx="128" cy="92" r="6" fill="rgba(0,0,0,.2)" stroke="none"/>' +
    '<path d="M42 104 L158 104 Q164 116 152 116 L48 116 Q36 116 42 104 Z" fill="' + p[1] + '"/>' +
    '<path d="M100 64 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 z" fill="' + p[2] + '" stroke-width="3"/>' +
    fmonEye(80, 138, 11, 1) + fmonEye(120, 138, 11, -1) +
    '<path d="M88 164 L112 164" fill="none"/>' +
    '<rect x="146" y="128" width="30" height="18" rx="6" fill="#334155"/><circle cx="154" cy="137" r="5" fill="#93c5fd" stroke-width="3"/><circle cx="168" cy="137" r="5" fill="#93c5fd" stroke-width="3"/>' +
    '<circle cx="146" cy="152" r="10" fill="' + p[0] + '"/><circle cx="46" cy="156" r="10" fill="' + p[0] + '"/>',
  // 🛸 ていさつドローン（プロペラ・コウモリの みみ・おおきな カメラの め）
  drone: (p) =>
    '<path d="M64 92 L30 64 M136 92 L170 64" fill="none" stroke-width="8"/>' +
    '<ellipse cx="30" cy="58" rx="28" ry="6" fill="' + p[2] + '" opacity=".75"/><ellipse cx="170" cy="58" rx="28" ry="6" fill="' + p[2] + '" opacity=".75"/>' +
    '<circle cx="30" cy="62" r="5" fill="' + p[1] + '"/><circle cx="170" cy="62" r="5" fill="' + p[1] + '"/>' +
    '<path d="M64 78 L56 44 L84 70 Z M136 78 L144 44 L116 70 Z" fill="' + p[1] + '"/>' +
    '<path d="M44 116 Q20 108 14 128 Q30 124 38 134 Q42 124 48 126 Z M156 116 Q180 108 186 128 Q170 124 162 134 Q158 124 152 126 Z" fill="' + p[1] + '"/>' +
    '<ellipse cx="100" cy="116" rx="58" ry="48" fill="' + p[0] + '"/>' +
    fmonShine('M58 102 C62 88 72 78 86 74') +
    '<circle cx="100" cy="118" r="27" fill="#1e293b"/><circle cx="100" cy="118" r="16" fill="' + p[2] + '"/><circle cx="100" cy="118" r="7" fill="#0f172a" stroke="none"/>' +
    '<circle cx="93" cy="111" r="5" fill="#fff" stroke="none"/>' +
    '<path d="M74 86 L94 96 M126 86 L106 96" fill="none" stroke-width="6"/>' +
    '<path d="M100 68 L100 50" fill="none"/><circle cx="100" cy="46" r="6" fill="#ef4444"/>' +
    '<path d="M78 160 L70 176 M122 160 L130 176" fill="none" stroke-width="6"/>',
  // 🔦 サーチライトロボ（あたまが おおきな ライト）
  light: (p) =>
    '<path d="M118 70 L198 34 L198 112 Z" fill="' + p[2] + '" opacity=".3" stroke="none"/>' +
    '<path d="M70 160 L64 188 L90 188 L88 160 Z M130 160 L136 188 L110 188 L112 160 Z" fill="' + p[1] + '"/>' +
    '<rect x="56" y="98" width="88" height="68" rx="14" fill="' + p[0] + '"/>' +
    '<rect x="72" y="114" width="56" height="30" rx="6" fill="#1e293b"/>' +
    '<circle cx="86" cy="129" r="5" fill="#4ade80" stroke="none"/><circle cx="100" cy="129" r="5" fill="#facc15" stroke="none"/><circle cx="114" cy="129" r="5" fill="#ef4444" stroke="none"/>' +
    '<path d="M56 116 L32 140 L40 150 M144 116 L168 140 L160 150" fill="none" stroke-width="9"/>' +
    '<path d="M100 98 L100 86" fill="none" stroke-width="8"/>' +
    '<circle cx="100" cy="62" r="36" fill="' + p[1] + '"/><circle cx="100" cy="62" r="25" fill="' + p[2] + '"/>' +
    '<circle cx="100" cy="64" r="11" fill="#111" stroke="none"/><circle cx="96" cy="60" r="4" fill="#fff" stroke="none"/>' +
    '<path d="M74 34 L96 44 M126 34 L104 44" fill="none" stroke-width="7"/>' +
    fmonShine('M78 52 C80 42 88 36 96 34'),
  // 🕶 かげの だんちょう（ぼうしと サングラスの おおきな かげ）
  kage: (p) =>
    '<ellipse cx="100" cy="110" rx="94" ry="86" fill="rgba(76,29,149,.2)" stroke="none"/>' +
    '<path d="M44 188 C46 126 64 92 100 92 C136 92 154 126 156 188 Z" fill="' + p[0] + '"/>' +
    '<path d="M100 96 L78 140 L100 188 L122 140 Z" fill="' + p[1] + '"/>' +
    '<path d="M76 98 L100 124 L124 98" fill="none" stroke-width="6"/>' +
    '<circle cx="128" cy="140" r="9" fill="' + p[2] + '"/><path d="M124 150 L122 164 L128 158 L134 164 L132 150" fill="#ef4444" stroke-width="3"/>' +
    '<ellipse cx="100" cy="68" rx="42" ry="38" fill="' + p[0] + '"/>' +
    '<path d="M44 46 Q100 30 156 46 Q148 56 100 56 Q52 56 44 46 Z" fill="' + p[1] + '"/>' +
    '<path d="M66 46 C64 10 136 10 134 46 Z" fill="' + p[1] + '"/>' +
    '<path d="M67 38 Q100 30 133 38 L134 46 Q100 40 66 46 Z" fill="' + p[2] + '" stroke-width="3"/>' +
    '<path d="M62 66 L96 66 L94 80 Q80 88 66 80 Z M104 66 L138 66 L134 80 Q120 88 106 80 Z" fill="#0f172a"/>' +
    '<path d="M96 70 L104 70" fill="none"/>' +
    '<path d="M70 70 L78 70 M110 70 L118 70" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>' +
    '<path d="M82 94 Q100 104 118 94" fill="none"/>' +
    '<path d="M30 150 C26 132 36 124 46 128 M170 150 C174 132 164 124 154 128" fill="none" stroke-width="12" stroke="' + p[0] + '"/>',
  // 🔐 ろうやの ロック（ずかんには のらない。ろうやを あける クイズの あいて）
  lock: (p) =>
    '<path d="M62 100 L62 66 C62 22 138 22 138 66 L138 100" fill="none" stroke-width="22"/>' +
    '<path d="M62 100 L62 66 C62 22 138 22 138 66 L138 100" fill="none" stroke="' + p[1] + '" stroke-width="12"/>' +
    '<rect x="38" y="92" width="124" height="94" rx="18" fill="' + p[0] + '"/>' +
    fmonShine('M54 116 C54 106 60 100 70 100') +
    '<circle cx="100" cy="146" r="11" fill="' + FMON_INK + '"/><path d="M95 152 L91 172 L109 172 L105 152 Z" fill="' + FMON_INK + '"/>' +
    fmonEye(70, 128, 9, 1) + fmonEye(130, 128, 9, -1),
  // 🌋 マグマの かざん ──
  // 🔥 マグマろん（あたまに かこうの ある ようがんモンスター）
  maguma: (p) =>
    '<path d="M100 48 C82 32 88 12 100 4 C112 12 118 32 100 48 Z" fill="' + p[2] + '"/>' +
    '<path d="M32 182 C22 142 38 106 60 94 C58 72 74 56 100 56 C126 56 142 72 140 94 C162 106 178 142 168 182 Q152 190 136 182 Q118 190 100 182 Q82 190 64 182 Q48 190 32 182 Z" fill="' + p[0] + '"/>' +
    '<path d="M76 58 Q100 68 124 58 L116 42 Q100 50 84 42 Z" fill="' + p[1] + '"/>' +
    '<path d="M48 142 Q74 156 96 142 M152 138 Q128 154 108 140 M66 168 Q100 178 134 168" fill="none" stroke="' + p[2] + '" stroke-width="5"/>' +
    '<circle cx="26" cy="112" r="14" fill="' + p[0] + '"/><circle cx="174" cy="112" r="14" fill="' + p[0] + '"/>' +
    '<circle cx="24" cy="82" r="6" fill="' + p[2] + '"/><circle cx="176" cy="80" r="7" fill="' + p[2] + '"/>' +
    fmonShine('M54 116 C58 98 68 84 82 76') +
    fmonEye(80, 108, 12, 1, p[1]) + fmonEye(120, 108, 12, -1, p[1]) +
    '<path d="M74 136 L86 128 L100 138 L114 128 L126 136 L118 154 L100 146 L82 154 Z" fill="' + p[2] + '"/>',
  // 🦎 ほのおトカゲ（エリマキと しっぽの ほのお）
  tokage: (p) =>
    '<path d="M132 164 C166 160 184 134 176 102 C164 124 150 138 128 146 Z" fill="' + p[0] + '"/>' +
    '<path d="M176 108 C156 92 164 62 180 46 C194 64 196 92 176 108 Z" fill="' + p[2] + '"/>' +
    '<path d="M176 102 C166 90 170 74 178 64 C186 74 186 90 176 102 Z" fill="' + p[1] + '" stroke="none"/>' +
    '<path d="M50 86 L28 68 L52 66 L38 42 L66 52 L70 28 L90 48 L104 26 L114 48 L136 34 L128 60 Z" fill="' + p[2] + '"/>' +
    '<path d="M66 164 L54 188 L80 188 L84 166 Z M126 164 L138 188 L112 188 L108 166 Z" fill="' + p[0] + '"/>' +
    '<ellipse cx="96" cy="140" rx="44" ry="38" fill="' + p[0] + '"/><ellipse cx="94" cy="146" rx="26" ry="24" fill="' + p[1] + '"/>' +
    '<path d="M78 142 L110 142 M80 156 L108 156" fill="none" stroke-width="3" opacity=".45"/>' +
    '<path d="M54 126 C34 122 26 134 34 144 C44 146 52 140 58 136" fill="' + p[0] + '"/>' +
    '<path d="M54 84 C54 52 132 52 132 84 C132 106 114 116 92 116 C66 116 54 104 54 84 Z" fill="' + p[0] + '"/>' +
    fmonShine('M66 76 C70 64 80 58 92 56') +
    fmonEye(76, 82, 10, 1) + fmonEye(108, 82, 10, -1) +
    '<path d="M68 102 Q92 110 116 102" fill="none"/><path d="M74 104 L78 114 L84 104 M102 104 L106 114 L112 104" fill="#fff" stroke-width="3"/>',
  // 🦅 ひのとり（もえる つばさと 3ぼんの おばね）
  hinotori: (p) =>
    '<path d="M88 148 C72 170 60 186 48 192 C70 188 86 176 96 154 Z M112 148 C128 170 140 186 152 192 C130 188 114 176 104 154 Z" fill="' + p[2] + '"/>' +
    '<path d="M96 150 L100 194 L104 150 Z" fill="' + p[1] + '"/>' +
    '<path d="M68 112 C36 74 12 76 6 102 C22 100 28 112 22 126 C38 118 48 126 48 140 C60 128 70 130 74 140 Z" fill="' + p[0] + '"/>' +
    '<path d="M132 112 C164 74 188 76 194 102 C178 100 172 112 178 126 C162 118 152 126 152 140 C140 128 130 130 126 140 Z" fill="' + p[0] + '"/>' +
    '<path d="M66 116 C46 94 28 96 22 110 C36 110 46 118 52 128 Z M134 116 C154 94 172 96 178 110 C164 110 154 118 148 128 Z" fill="' + p[1] + '" stroke-width="3"/>' +
    '<path d="M86 154 L78 176 M114 154 L122 176" fill="none" stroke="#f59e0b" stroke-width="6"/>' +
    '<ellipse cx="100" cy="122" rx="34" ry="36" fill="' + p[0] + '"/>' +
    '<path d="M82 116 Q100 132 118 116 Q110 144 100 148 Q90 144 82 116 Z" fill="' + p[1] + '"/>' +
    '<path d="M88 52 C80 28 92 14 100 6 C108 14 120 28 112 52 Z" fill="' + p[1] + '"/>' +
    '<circle cx="100" cy="76" r="28" fill="' + p[0] + '"/>' +
    fmonShine('M80 66 C84 56 92 52 100 52') +
    fmonEye(85, 72, 9, 1, p[2]) + fmonEye(115, 72, 9, -1, p[2]) +
    '<path d="M90 84 L100 100 L110 84 Q100 80 90 84 Z" fill="#facc15"/>',
  // 🐉 かざんのぬし フレイムドラゴン
  karyu: (p) =>
    '<ellipse cx="100" cy="106" rx="96" ry="86" fill="rgba(249,115,22,.24)" stroke="none"/>' +
    '<path d="M66 96 C30 44 6 52 4 88 C18 82 26 94 22 112 C38 102 48 110 48 128 C58 116 68 120 72 130 Z" fill="' + p[2] + '"/>' +
    '<path d="M134 96 C170 44 194 52 196 88 C182 82 174 94 178 112 C162 102 152 110 152 128 C142 116 132 120 128 130 Z" fill="' + p[2] + '"/>' +
    '<path d="M62 102 C38 66 20 72 16 94 C30 92 38 102 40 116 C50 108 58 112 64 120 Z M138 102 C162 66 180 72 184 94 C170 92 162 102 160 116 C150 108 142 112 136 120 Z" fill="' + p[1] + '" stroke-width="3"/>' +
    '<path d="M136 168 C172 168 190 142 184 112 C174 134 158 146 138 148 Z" fill="' + p[0] + '"/>' +
    '<path d="M184 114 C172 100 178 82 188 72 C196 84 196 102 184 114 Z" fill="#fde047"/>' +
    '<path d="M62 162 L50 190 L84 190 L86 166 Z M138 162 L150 190 L116 190 L114 166 Z" fill="' + p[0] + '"/>' +
    '<path d="M54 102 C46 140 54 176 100 176 C146 176 154 140 146 102 Z" fill="' + p[0] + '"/>' +
    '<ellipse cx="100" cy="144" rx="32" ry="30" fill="' + p[1] + '"/>' +
    '<path d="M74 134 L126 134 M72 148 L128 148 M78 162 L122 162" fill="none" stroke-width="3" opacity=".5"/>' +
    '<circle cx="100" cy="116" r="10" fill="#fef08a" stroke-width="4"/>' +
    '<path d="M70 48 L44 10 L84 36 Z M130 48 L156 10 L116 36 Z" fill="' + p[1] + '"/>' +
    '<path d="M90 40 L100 10 L110 40 Z" fill="#facc15"/>' +
    '<path d="M58 68 C56 34 144 34 142 68 C142 94 124 106 100 106 C76 106 58 94 58 68 Z" fill="' + p[0] + '"/>' +
    fmonShine('M68 58 C72 48 82 42 94 40') +
    '<path d="M76 86 Q100 80 124 86 Q120 102 100 102 Q80 102 76 86 Z" fill="#7f1d1d"/>' +
    '<path d="M82 86 L86 95 L90 85 M110 85 L114 95 L118 86" fill="#fff" stroke-width="2.5"/>' +
    fmonEye(80, 64, 11, 1, '#facc15') + fmonEye(120, 64, 11, -1, '#facc15'),
  // ☁️ そらの しろ ── くもの こ（もこもこの 雲。下に しずく）
  kumo: (p) =>
    [[70, 180], [100, 186], [130, 180]].map(([x, y]) => '<path d="M' + x + ' ' + (y - 14) + ' C' + (x + 8) + ' ' + (y - 4) + ' ' + (x + 8) + ' ' + (y + 4) + ' ' + x + ' ' + (y + 4) + ' C' + (x - 8) + ' ' + (y + 4) + ' ' + (x - 8) + ' ' + (y - 4) + ' ' + x + ' ' + (y - 14) + ' Z" fill="' + p[2] + '" stroke-width="3.5"/>').join('') +
    // p[3]：'tall' たてに もくもく（積雲）／'wide' よこに ぶあつい（高層雲）／'mist' もやの すじ（層雲）
    (p[3] === 'tall' ? '<path d="M70 96 C58 66 80 40 100 50 C108 22 146 26 144 58 C160 60 164 84 150 98 Z" fill="' + p[0] + '"/>' : '') +
    (p[3] === 'wide' ? '<path d="M30 150 C2 150 0 112 26 108 C24 84 52 76 66 88 L140 88 C152 74 180 82 176 108 C202 112 200 150 172 150 Z" fill="' + p[1] + '" opacity=".55"/>' : '') +
    '<path d="M42 160 C14 160 12 120 40 116 C34 84 70 70 88 88 C96 56 140 54 146 86 C170 76 192 102 178 124 C198 134 188 166 160 162 Q100 172 42 160 Z" fill="' + p[0] + '"/>' +
    (p[3] === 'wide' ? '<path d="M30 104 Q100 92 172 104 M24 128 Q100 116 178 128" fill="none" stroke="' + p[1] + '" stroke-width="5" opacity=".45"/>' : '') +
    '<path d="M48 150 Q100 162 158 150 Q166 154 156 158 Q100 168 46 158 Q40 154 48 150 Z" fill="' + p[1] + '" stroke="none" opacity=".55"/>' +
    fmonShine('M52 114 C56 100 66 92 80 92') + fmonShine('M100 78 C106 70 116 66 126 68') +
    '<ellipse cx="66" cy="138" rx="9" ry="6" fill="#f9a8d4" stroke="none" opacity=".7"/><ellipse cx="138" cy="138" rx="9" ry="6" fill="#f9a8d4" stroke="none" opacity=".7"/>' +
    fmonEye(86, 122, 12, 1) + fmonEye(118, 122, 12, -1) +
    '<path d="M90 146 Q102 156 114 146" fill="none"/>' +
    (p[3] === 'mist' ? '<path d="M4 96 Q40 88 70 98 M130 104 Q164 92 198 102 M0 150 Q30 142 56 152 M150 156 Q176 146 200 154" fill="none" stroke="#fff" stroke-width="9" opacity=".9"/>' +
      '<path d="M4 96 Q40 88 70 98 M130 104 Q164 92 198 102 M0 150 Q30 142 56 152 M150 156 Q176 146 200 154" fill="none" stroke="' + p[1] + '" stroke-width="2" opacity=".6"/>' : ''),
  // 🐑 ひつじぐもん（高積雲＝ひつじ雲。もこもこの けと まがった つの）
  hitsuji: (p) =>
    '<path d="M72 160 L70 186 L84 186 L86 160 Z M114 160 L116 186 L130 186 L128 160 Z" fill="' + p[1] + '"/>' +
    [[52, 128, 24], [64, 100, 24], [92, 84, 26], [124, 86, 26], [148, 108, 24], [152, 136, 22], [126, 158, 24], [96, 162, 24], [64, 152, 22]]
      .map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + p[0] + '"/>').join('') +
    '<ellipse cx="102" cy="126" rx="56" ry="42" fill="' + p[0] + '" stroke="none"/>' +
    '<circle cx="78" cy="142" r="9" fill="' + p[1] + '" stroke="none" opacity=".18"/><circle cx="132" cy="112" r="11" fill="' + p[1] + '" stroke="none" opacity=".18"/><circle cx="118" cy="150" r="8" fill="' + p[1] + '" stroke="none" opacity=".18"/>' +
    fmonShine('M58 98 C62 86 72 78 84 76') +
    '<path d="M74 104 C56 92 52 122 70 120" fill="none" stroke-width="12"/><path d="M74 104 C56 92 52 122 70 120" fill="none" stroke="' + p[2] + '" stroke-width="6"/>' +
    '<path d="M130 104 C148 92 152 122 134 120" fill="none" stroke-width="12"/><path d="M130 104 C148 92 152 122 134 120" fill="none" stroke="' + p[2] + '" stroke-width="6"/>' +
    '<ellipse cx="102" cy="120" rx="28" ry="26" fill="' + p[1] + '"/>' +
    '<circle cx="102" cy="92" r="13" fill="' + p[0] + '"/>' +
    fmonEye(91, 118, 8, 1) + fmonEye(113, 118, 8, -1) +
    '<path d="M94 136 Q102 142 110 136" fill="none" stroke="#fff" stroke-width="3"/>',
  // 〰️ すじぐもん（巻雲＝すじ雲。はけで こすった ような すじの しっぽ、さきが くるん）
  suji: (p) =>
    ['M92 92 C126 64 156 60 178 34 C186 26 196 30 190 40', 'M100 112 C140 100 164 96 186 78 C194 72 198 82 192 88', 'M96 134 C132 142 160 136 182 120 C190 114 196 124 188 128']
      .map(d => '<path d="' + d + '" fill="none" stroke-width="20"/><path d="' + d + '" fill="none" stroke="' + p[0] + '" stroke-width="12"/>').join('') +
    ['M150 66 C160 60 168 54 176 44', 'M156 96 C166 92 176 88 186 80', 'M152 134 C164 132 174 126 182 120'].map(d => '<path d="' + d + '" fill="none" stroke="' + p[2] + '" stroke-width="5"/>').join('') +
    '<path d="M70 176 C64 184 56 188 46 186 M86 176 C86 186 82 192 74 194" fill="none" stroke-width="6"/>' +
    '<circle cx="70" cy="122" r="44" fill="' + p[0] + '"/>' +
    '<path d="M34 138 Q70 160 106 138 Q100 162 70 166 Q40 162 34 138 Z" fill="' + p[1] + '" stroke="none" opacity=".5"/>' +
    fmonShine('M42 110 C46 96 56 88 68 86') +
    fmonEye(56, 118, 10, 1) + fmonEye(84, 118, 10, -1) +
    '<path d="M60 142 Q70 136 82 142" fill="none"/>',
  // 🐟 うろこぐもん（巻積雲＝うろこ雲・いわし雲。うろこが 雲の つぶ）
  uroko: (p) =>
    '<path d="M150 112 L188 76 C192 100 192 124 188 148 Z" fill="' + p[2] + '"/>' +
    '<path d="M98 72 C108 52 128 50 138 62 C126 66 116 72 112 80 Z M98 150 C108 168 124 172 134 162 C122 158 114 152 112 146 Z" fill="' + p[2] + '"/>' +
    '<path d="M16 112 C26 72 70 62 104 66 C136 70 156 92 158 112 C156 132 136 154 104 158 C70 162 26 152 16 112 Z" fill="' + p[0] + '"/>' +
    [[84, 92], [104, 90], [124, 96], [74, 112], [94, 112], [114, 112], [134, 112], [84, 132], [104, 134], [124, 128]]
      .map(([x, y]) => '<path d="M' + (x - 9) + ' ' + y + ' Q' + x + ' ' + (y + 14) + ' ' + (x + 9) + ' ' + y + '" fill="' + p[1] + '" stroke-width="3"/>').join('') +
    '<path d="M60 70 C54 92 54 132 60 154" fill="none" stroke-width="4" opacity=".55"/>' +
    fmonShine('M32 100 C38 86 50 78 62 74') +
    fmonEye(40, 104, 11, -1) +
    '<path d="M18 122 Q28 128 36 122" fill="none"/>' +
    '<path d="M70 178 L78 170 L86 178 M104 182 L112 174 L120 182" fill="none" stroke-width="4" opacity=".5"/>',
  // 💫 うすぐもん（巻層雲＝うす雲。うしろに 光の わ「かさ」）
  usu: (p) =>
    '<circle cx="100" cy="74" r="58" fill="none" stroke-width="13"/><circle cx="100" cy="74" r="58" fill="none" stroke="' + p[2] + '" stroke-width="7"/>' +
    '<circle cx="100" cy="74" r="58" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>' +
    '<circle cx="100" cy="16" r="9" fill="#fef08a"/>' +
    '<path d="M48 186 C42 130 54 72 100 70 C146 72 158 130 152 186 Q138 174 126 186 Q113 174 100 186 Q87 174 74 186 Q62 174 48 186 Z" fill="' + p[0] + '" opacity=".93"/>' +
    '<path d="M70 98 C64 130 64 156 68 178 M100 100 L100 176 M130 98 C136 130 136 156 132 178" fill="none" stroke="' + p[1] + '" stroke-width="4" opacity=".45"/>' +
    fmonShine('M62 100 C66 88 76 80 88 78') +
    '<path d="M76 110 Q86 104 96 110 M104 110 Q114 104 124 110" fill="none" stroke-width="5"/>' +
    '<circle cx="86" cy="118" r="5" fill="' + FMON_INK + '" stroke="none"/><circle cx="114" cy="118" r="5" fill="' + FMON_INK + '" stroke="none"/>' +
    '<path d="M92 138 Q100 144 108 138" fill="none"/>',
  // ⚡ そらのぬし かみなりグリフォン（うしろに 入道雲＝積乱雲。わしの あたま・つばさ、ライオンの からだ）
  nyudo: (p) =>
    '<path d="M18 186 C4 166 12 140 30 136 C22 110 40 92 56 98 C52 76 66 58 80 60 C70 40 50 36 22 34 C14 22 30 12 44 18 C54 6 76 6 84 16 C94 4 116 4 124 14 C134 4 156 6 160 18 C174 12 190 24 180 34 C152 36 132 42 120 60 C134 58 148 76 144 98 C160 92 178 110 170 136 C188 140 196 166 182 186 Z" fill="' + p[0] + '" opacity=".95"/>' +
    '<path d="M40 34 Q100 40 164 34 M44 160 Q100 176 156 160" fill="none" stroke-width="3" opacity=".35"/>' +
    '<path d="M22 70 L34 92 L26 94 L38 118 L18 92 L26 90 Z M178 70 L166 92 L174 94 L162 118 L182 92 L174 90 Z" fill="' + p[3] + '" stroke-width="3.5"/>' +
    '<path d="M74 110 C40 70 10 78 8 108 C24 104 30 116 26 132 C42 122 54 128 56 146 C64 134 72 136 78 146 Z" fill="' + p[1] + '"/>' +
    '<path d="M126 110 C160 70 190 78 192 108 C176 104 170 116 174 132 C158 122 146 128 144 146 C136 134 128 136 122 146 Z" fill="' + p[1] + '"/>' +
    '<path d="M70 114 C48 92 30 96 26 110 C40 110 48 118 52 128 Z M130 114 C152 92 170 96 174 110 C160 110 152 118 148 128 Z" fill="' + p[3] + '" stroke-width="3"/>' +
    '<path d="M62 162 L54 188 L84 188 L84 166 Z M138 162 L146 188 L116 188 L116 166 Z" fill="' + p[2] + '"/>' +
    '<path d="M60 186 L64 178 M70 188 L72 180 M130 188 L128 180 M140 186 L136 178" fill="none" stroke-width="3"/>' +
    '<path d="M58 118 C50 150 60 178 100 178 C140 178 150 150 142 118 Z" fill="' + p[2] + '"/>' +
    '<path d="M76 124 Q100 116 124 124 Q118 150 100 152 Q82 150 76 124 Z" fill="' + p[1] + '" stroke-width="3"/>' +
    '<path d="M70 66 L58 34 L82 54 Z M130 66 L142 34 L118 54 Z" fill="' + p[1] + '"/>' +
    '<path d="M64 84 C62 52 138 52 136 84 C136 106 120 118 100 118 C80 118 64 106 64 84 Z" fill="' + p[1] + '"/>' +
    fmonShine('M74 74 C78 64 88 58 98 58') +
    '<path d="M88 92 L112 92 L100 118 Z" fill="' + p[3] + '"/><path d="M92 100 L108 100" fill="none" stroke-width="3"/>' +
    fmonEye(84, 80, 10, 1, '#0ea5e9') + fmonEye(116, 80, 10, -1, '#0ea5e9') +
    '<path d="M96 30 L84 52 L96 52 L88 70 L112 44 L100 44 L108 30 Z" fill="' + p[3] + '" stroke-width="3.5"/>',
  // 💧 しずく（なかまの こ。たたかわない。にこにこ）
  shizuku: (p) =>
    '<path d="M100 20 C126 64 156 98 156 134 C156 166 132 186 100 186 C68 186 44 166 44 134 C44 98 74 64 100 20 Z" fill="' + p[0] + '"/>' +
    '<path d="M60 150 Q100 176 140 150 Q136 178 100 180 Q64 178 60 150 Z" fill="' + p[1] + '" stroke="none" opacity=".45"/>' +
    fmonShine('M66 116 C70 92 82 72 96 52') +
    '<ellipse cx="82" cy="128" rx="8" ry="11" fill="' + FMON_INK + '" stroke="none"/><ellipse cx="118" cy="128" rx="8" ry="11" fill="' + FMON_INK + '" stroke="none"/>' +
    '<circle cx="85" cy="123" r="3.5" fill="#fff" stroke="none"/><circle cx="121" cy="123" r="3.5" fill="#fff" stroke="none"/>' +
    '<ellipse cx="68" cy="146" rx="9" ry="6" fill="#f9a8d4" stroke="none" opacity=".8"/><ellipse cx="132" cy="146" rx="9" ry="6" fill="#f9a8d4" stroke="none" opacity=".8"/>' +
    '<path d="M90 148 Q100 158 110 148" fill="none" stroke-width="4"/>',
  // ── 🌊 しんかいの うみ ──
  // たつのこん（タツノオトシゴ。くるんと まいた しっぽ・おなかの しま）
  tatsu: (p) =>
    '<path d="M132 96 C158 90 168 108 164 128 C154 122 146 124 136 130 Z" fill="' + p[2] + '"/>' +
    '<path d="M96 84 C74 104 72 134 92 150 C108 164 106 178 92 180 C80 181 74 172 80 164 M92 150" fill="none" stroke-width="12"/>' +
    '<path d="M84 60 C66 92 66 128 88 146 C104 160 104 172 94 174 C88 175 84 170 87 166 C74 162 68 176 78 184 C96 194 124 182 122 160 C148 138 146 100 124 80 Z" fill="' + p[0] + '"/>' +
    '<path d="M86 98 C80 116 84 134 98 144 C112 134 116 114 108 96 Z" fill="' + p[1] + '" stroke-width="3"/>' +
    '<path d="M83 110 L111 110 M84 122 L110 122 M90 134 L105 134" fill="none" stroke-width="3" opacity=".6"/>' +
    '<path d="M78 28 L84 10 L94 24 L106 8 L112 26 L126 20 L122 40 Z" fill="' + p[2] + '"/>' +
    '<path d="M70 52 C70 28 132 24 134 58 C134 82 112 90 94 84 C84 82 76 78 72 72 L34 80 C26 82 24 66 32 64 L70 56 Z" fill="' + p[0] + '"/>' +
    fmonShine('M82 42 C88 34 98 32 106 34') +
    fmonEye(92, 56, 10, -1) + '<ellipse cx="112" cy="68" rx="8" ry="5" fill="#fb7185" stroke="none" opacity=".6"/>',
  // ハリプク（ハリセンボン。水を すって まんまる）
  hari: (p) =>
    Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), x = 100 + c * 58, y = 114 + s * 54;
      return '<path d="M' + (x - s * 8).toFixed(1) + ' ' + (y + c * 8).toFixed(1) + ' L' + (100 + c * 82).toFixed(1) + ' ' + (114 + s * 74).toFixed(1) + ' L' + (x + s * 8).toFixed(1) + ' ' + (y - c * 8).toFixed(1) + ' Z" fill="' + p[2] + '" stroke-width="4"/>'; }).join('') +
    '<path d="M44 108 C18 94 12 118 22 134 C32 138 42 130 46 122 Z M156 108 C182 94 188 118 178 134 C168 138 158 130 154 122 Z" fill="' + p[2] + '"/>' +
    '<circle cx="100" cy="114" r="60" fill="' + p[0] + '"/>' +
    '<path d="M44 130 Q100 112 156 130 C150 158 128 174 100 174 C72 174 50 158 44 130 Z" fill="' + p[1] + '" stroke="none"/><circle cx="100" cy="114" r="60" fill="none"/>' +
    [[70, 76], [92, 68], [116, 70], [134, 84]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + FMON_INK + '" stroke="none" opacity=".35"/>').join('') +
    fmonShine('M54 100 C58 84 68 74 80 68') +
    fmonEye(76, 104, 13, 1) + fmonEye(124, 104, 13, -1) +
    '<path d="M88 132 Q100 124 112 132 Q112 146 100 146 Q88 146 88 132 Z" fill="#fb7185"/><path d="M94 134 L106 134 L104 140 L96 140 Z" fill="#fff" stroke-width="2.5"/>' +
    '<ellipse cx="60" cy="126" rx="9" ry="6" fill="#fb7185" stroke="none" opacity=".55"/><ellipse cx="140" cy="126" rx="9" ry="6" fill="#fb7185" stroke="none" opacity=".55"/>',
  // カブトガニン（カブトガニ。かぶとの ような こうら・とがった しっぽ）
  kabuto: (p) =>
    '<path d="M150 150 L194 96 L164 160 Z" fill="' + p[1] + '"/>' +
    ['M52 160 L36 184', 'M74 168 L64 190', 'M98 170 L98 192', 'M122 168 L132 190'].map(d => '<path d="' + d + '" fill="none" stroke-width="13"/><path d="' + d + '" fill="none" stroke="' + p[2] + '" stroke-width="6"/>').join('') +
    '<path d="M118 92 C154 92 176 122 168 156 L154 148 L150 164 L134 154 L126 168 L108 158 Z" fill="' + p[1] + '"/>' +
    '<path d="M134 112 C146 120 152 132 150 144" fill="none" stroke-width="3" opacity=".6"/>' +
    '<path d="M18 156 C12 92 48 56 88 56 C128 56 146 96 138 160 C124 148 108 166 88 166 C62 168 40 150 18 156 Z" fill="' + p[0] + '"/>' +
    '<path d="M88 60 C80 84 80 100 84 118 M44 90 C40 104 40 116 42 128 M120 84 C126 98 128 110 128 126" fill="none" stroke-width="4" opacity=".4"/>' +
    fmonShine('M36 108 C42 88 54 76 68 70') +
    '<path d="M30 124 Q78 104 130 126 L126 148 Q80 130 32 148 Z" fill="' + FMON_INK + '"/>' +
    '<ellipse cx="58" cy="132" rx="10" ry="7" fill="' + p[2] + '" stroke="none"/><ellipse cx="102" cy="132" rx="10" ry="7" fill="' + p[2] + '" stroke="none"/><circle cx="60" cy="132" r="3.5" fill="#fff" stroke="none"/><circle cx="100" cy="132" r="3.5" fill="#fff" stroke="none"/>',
  // サメッチ（サメ。ギザギザの は・せびれ・かたに きず）
  same: (p) =>
    '<path d="M148 118 L194 74 C188 102 188 130 196 160 L150 138 Z" fill="' + p[0] + '"/>' +
    '<path d="M84 72 C92 42 108 24 130 18 C122 42 126 62 138 80 Z" fill="' + p[0] + '"/>' +
    '<path d="M78 150 C70 172 56 186 38 190 C40 172 42 158 50 142 Z M118 150 C126 172 138 184 154 188 C152 170 148 154 138 142 Z" fill="' + p[0] + '"/>' +
    '<path d="M8 104 C24 72 64 60 100 64 C136 68 160 92 164 122 C154 150 126 164 92 164 C52 164 20 142 8 104 Z" fill="' + p[0] + '"/>' +
    '<path d="M16 120 C40 126 54 124 76 122 C112 126 140 132 158 134 C146 154 122 164 92 164 C56 164 28 148 16 120 Z" fill="' + p[1] + '" stroke-width="3"/>' +
    '<path d="M22 120 C44 128 66 126 86 116 C84 140 66 152 48 150 C36 144 26 134 22 120 Z" fill="#7f1d1d"/>' +
    '<path d="M26 122 L34 134 L40 125 L48 138 L55 126 L63 136 L69 123 L77 130 L83 118 Z" fill="#fff" stroke-width="3"/><path d="M42 148 L48 139 L55 149 L62 139 L68 145 Z" fill="#fff" stroke-width="3"/>' +
    '<path d="M108 98 C102 106 102 118 108 126 M120 98 C114 106 114 118 120 126 M132 100 C127 108 127 118 132 126" fill="none" stroke-width="4"/>' +
    fmonShine('M36 90 C48 80 62 76 76 75') + fmonEye(66, 98, 11, -1, p[2]) +
    '<path d="M134 82 L148 94 M138 92 L146 82" fill="none" stroke-width="3.5" opacity=".7"/>',
  // めんだこん（メンダコ。みみの ような ひれ・スカートの ような あし）
  mendako: (p) =>
    '<path d="M52 74 C34 44 18 48 16 64 C16 80 34 92 54 94 Z M148 74 C166 44 182 48 184 64 C184 80 166 92 146 94 Z" fill="' + p[2] + '"/>' +
    '<path d="M14 160 C22 120 38 62 100 60 C162 62 178 120 186 160 C188 174 172 180 164 170 C158 184 142 186 134 174 C126 188 110 188 100 176 C90 188 74 188 66 174 C58 186 42 184 36 170 C28 180 12 174 14 160 Z" fill="' + p[0] + '"/>' +
    '<path d="M30 148 C64 166 136 166 170 148 C174 156 176 162 174 166 C168 162 164 160 162 160 C156 172 142 174 134 164 C124 176 110 176 100 166 C90 176 76 176 66 164 C58 174 44 172 38 160 C34 160 30 164 26 166 C24 160 26 154 30 148 Z" fill="' + p[1] + '" stroke="none" opacity=".75"/>' +
    [[50, 158], [74, 164], [126, 164], [150, 158]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#fff" stroke="none" opacity=".7"/>').join('') +
    fmonShine('M52 104 C60 86 72 76 88 73') +
    '<ellipse cx="74" cy="116" rx="15" ry="18" fill="#fff"/><ellipse cx="126" cy="116" rx="15" ry="18" fill="#fff"/><ellipse cx="77" cy="119" rx="10" ry="13" fill="' + FMON_INK + '" stroke="none"/><ellipse cx="123" cy="119" rx="10" ry="13" fill="' + FMON_INK + '" stroke="none"/><circle cx="73" cy="113" r="4.5" fill="#fff" stroke="none"/><circle cx="119" cy="113" r="4.5" fill="#fff" stroke="none"/>' +
    '<path d="M58 92 L84 98 M142 92 L116 98" fill="none"/><ellipse cx="54" cy="136" rx="10" ry="6" fill="#fb7185" stroke="none" opacity=".7"/><ellipse cx="146" cy="136" rx="10" ry="6" fill="#fb7185" stroke="none" opacity=".7"/>' +
    '<path d="M92 138 Q100 132 108 138" fill="none"/>',
  // よろいグソク（ダイオウグソクムシ。かさなった よろい・たくさんの あし）
  gusoku: (p) =>
    [0, 1, 2, 3].map(i => '<path d="M' + (44 - i * 3) + ' ' + (106 + i * 18) + ' L' + (16 + i * 3) + ' ' + (122 + i * 19) + ' M' + (156 + i * 3) + ' ' + (106 + i * 18) + ' L' + (184 - i * 3) + ' ' + (122 + i * 19) + '" fill="none" stroke-width="12"/><path d="M' + (44 - i * 3) + ' ' + (106 + i * 18) + ' L' + (16 + i * 3) + ' ' + (122 + i * 19) + ' M' + (156 + i * 3) + ' ' + (106 + i * 18) + ' L' + (184 - i * 3) + ' ' + (122 + i * 19) + '" fill="none" stroke="' + p[1] + '" stroke-width="5"/>').join('') +
    '<path d="M76 46 C64 22 46 14 28 20 M124 46 C136 22 154 14 172 20" fill="none" stroke-width="6"/>' +
    '<path d="M66 162 L56 190 L84 180 L100 192 L116 180 L144 190 L134 162 Z" fill="' + p[1] + '"/>' +
    [[152, 42], [132, 54], [112, 60], [92, 62]].map(([y, w], i) => '<path d="M' + (100 - w) + ' ' + (y + 8) + ' Q' + (100 - w) + ' ' + (y - 24) + ' 100 ' + (y - 28) + ' Q' + (100 + w) + ' ' + (y - 24) + ' ' + (100 + w) + ' ' + (y + 8) + ' Q100 ' + (y + 30) + ' ' + (100 - w) + ' ' + (y + 8) + ' Z" fill="' + (i % 2 ? p[0] : p[1]) + '"/>').join('') +
    '<path d="M46 88 C44 50 68 34 100 34 C132 34 156 50 154 88 Q100 112 46 88 Z" fill="' + p[0] + '"/>' + fmonShine('M60 70 C64 56 74 48 88 45') +
    '<path d="M54 80 L86 70 L88 88 Q68 92 54 80 Z M146 80 L114 70 L112 88 Q132 92 146 80 Z" fill="' + p[2] + '"/><path d="M62 80 L78 76 M138 80 L122 76" fill="none" stroke="#fff" stroke-width="4"/>' +
    '<path d="M90 96 L94 106 M110 96 L106 106" fill="none"/>',
  // 🏮 しんかいのぬし ちょうちんアンコウ（大きな くち・ひかる ちょうちん）
  ankou: (p) =>
    '<circle cx="42" cy="44" r="34" fill="' + p[3] + '" stroke="none" opacity=".28"/><circle cx="42" cy="44" r="24" fill="' + p[3] + '" stroke="none" opacity=".35"/>' +
    '<path d="M108 62 C104 16 66 4 46 28" fill="none" stroke-width="12"/><path d="M108 62 C104 16 66 4 46 28" fill="none" stroke="' + p[0] + '" stroke-width="5"/>' +
    '<circle cx="42" cy="44" r="15" fill="' + p[3] + '"/><path d="M34 40 Q36 34 42 33" fill="none" stroke="#fff" stroke-width="5"/>' +
    '<path d="M158 108 C176 84 190 82 196 92 C190 106 190 126 198 142 C188 152 172 146 158 130 Z" fill="' + p[2] + '"/>' +
    '<path d="M118 56 L128 32 L138 58 L152 42 L156 72 Z" fill="' + p[2] + '"/>' +
    '<path d="M70 168 C60 184 48 190 36 188 C38 174 44 164 54 156 Z M132 166 C140 184 154 190 166 186 C164 172 156 162 146 154 Z" fill="' + p[2] + '"/>' +
    '<path d="M12 120 C14 76 52 52 98 54 C144 56 170 84 168 120 C166 158 134 182 92 180 C44 180 12 158 12 120 Z" fill="' + p[0] + '"/>' +
    [[138, 92, 7], [150, 112, 5], [130, 76, 4], [146, 134, 6], [72, 68, 4]].map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + p[1] + '" stroke="none"/>').join('') +
    '<path d="M16 116 C40 102 98 102 130 118 C130 152 104 170 72 168 C40 168 16 148 16 116 Z" fill="#3b0764"/>' +
    '<path d="M34 156 Q72 138 110 158 Q94 168 72 168 Q48 168 34 156 Z" fill="#fb7185" stroke="none"/>' +
    '<path d="M18 114 L28 136 L38 108 L50 134 L60 106 L73 136 L84 106 L96 134 L106 110 L116 130 L126 116" fill="#fff" stroke-width="4"/>' +
    '<path d="M26 146 L36 130 L44 158 M54 164 L62 142 L72 168 M82 168 L92 144 L100 164 M108 158 L118 136 L124 144" fill="#fff" stroke-width="4"/>' +
    '<path d="M16 116 C40 102 98 102 130 118" fill="none" stroke-width="6"/>' + fmonShine('M36 82 C48 72 62 67 76 66') +
    fmonEye(60, 86, 12, 1, '#0ea5e9') + fmonEye(102, 86, 12, -1, '#0ea5e9') +
    '<path d="M136 116 C156 108 164 124 156 142 C148 140 140 134 134 128 Z" fill="' + p[2] + '"/>',
  // 🐋 ポン・おかあさんクジラ（なかま。たたかわない。p[3] が あれば リボン）
  kujira: (p) =>
    '<path d="M96 40 C96 22 84 14 72 20 M104 40 C104 22 116 14 128 20" fill="none" stroke="#7dd3fc" stroke-width="8"/>' +
    '<path d="M150 124 C168 112 168 94 160 78 C176 76 184 84 184 92 C188 84 196 80 198 84 C200 112 184 142 158 152 Z" fill="' + p[0] + '"/>' +
    '<path d="M16 124 C14 76 50 46 96 46 C142 46 166 82 164 122 C162 162 132 184 92 184 C46 184 18 164 16 124 Z" fill="' + p[0] + '"/>' +
    '<path d="M18 136 C46 146 76 142 104 136 C128 132 148 136 160 144 C150 170 126 184 92 184 C50 184 22 166 18 136 Z" fill="' + p[1] + '" stroke-width="3"/>' +
    '<path d="M44 150 C46 162 52 172 60 178 M66 150 C68 164 72 174 78 182 M90 146 C91 162 94 174 98 183" fill="none" stroke-width="3" opacity=".4"/>' +
    '<path d="M112 142 C124 158 126 176 116 186 C102 180 94 166 96 148 Z" fill="' + p[2] + '"/>' + fmonShine('M36 96 C44 78 58 66 76 62') +
    '<ellipse cx="50" cy="112" rx="9" ry="12" fill="' + FMON_INK + '" stroke="none"/><ellipse cx="98" cy="112" rx="9" ry="12" fill="' + FMON_INK + '" stroke="none"/><circle cx="53" cy="107" r="4" fill="#fff" stroke="none"/><circle cx="101" cy="107" r="4" fill="#fff" stroke="none"/>' +
    '<ellipse cx="34" cy="128" rx="9" ry="6" fill="#fb7185" stroke="none" opacity=".65"/><ellipse cx="116" cy="128" rx="9" ry="6" fill="#fb7185" stroke="none" opacity=".65"/><path d="M62 126 Q74 138 86 126" fill="none"/>' +
    (p[3] ? '<path d="M130 62 L108 46 L110 76 Z M130 62 L154 48 L150 78 Z" fill="' + p[3] + '"/><circle cx="130" cy="62" r="7" fill="' + p[3] + '"/>' : ''),
};

// key → [かたち, いろ（[からだ, こい色, アクセント, …]）, なまえ]
// ※ あおい まるい ゼリーは つくらない（本物の スライムに にてしまうので）
const FOREST_MONSTERS = {
  // 川の こちら（よわめ）
  fm_puru:      ['puru', ['#4ade80', '#14532d', '#16a34a'], 'ぷるぷる'],
  fm_kinoko:    ['kinoko', ['#ef4444', '#ffffff'], 'おばけキノコ'],
  fm_koumori:   ['koumori', ['#8b5cf6', '#6d28d9', '#fde047'], 'もりコウモリ'],
  fm_donguri:   ['donguri', ['#b45309', '#78350f'], 'どんぐりへい'],
  fm_hachi:     ['hachi', ['#facc15', '#1f2937'], 'どくバチ'],
  fm_obake:     ['obake', ['#f8fafc', '#f472b6', '#111'], 'もりおばけ'],
  fm_hebi:      ['hebi', ['#84cc16', '#3f6212'], 'くさへび'],
  fm_hana:      ['hana', ['#f472b6', '#fde047'], 'パクパクフラワー'],
  fm_imomushi:  ['imomushi', ['#a3e635', '#65a30d', '#facc15'], 'もぐもぐムシ'],
  // 川の むこう（色ちがいで つよい ＋ むこうだけの なかま）
  fm_puru2:     ['puru', ['#f97316', '#7c2d12', '#dc2626'], 'メラぷる'],
  fm_puru3:     ['puru', ['#c084fc', '#3b0764', '#7e22ce'], 'どくぷる'],
  fm_kinoko2:   ['kinoko', ['#a855f7', '#d9f99d'], 'どくどくキノコ'],
  fm_koumori2:  ['koumori', ['#334155', '#7f1d1d', '#f87171'], 'やみコウモリ'],
  fm_donguri2:  ['donguri', ['#facc15', '#a16207'], 'どんぐりたいちょう'],
  fm_hachi2:    ['hachi', ['#f87171', '#450a0a'], 'じょおうバチ'],
  fm_obake2:    ['obake', ['#a78bfa', '#22d3ee', '#fde047'], 'かげおばけ'],
  fm_hebi2:     ['hebi', ['#7c3aed', '#2e1065'], 'まどうへび'],
  fm_hana2:     ['hana', ['#991b1b', '#fb923c'], 'ひとくいフラワー'],
  fm_imomushi2: ['imomushi', ['#fb923c', '#dc2626', '#fde047'], 'ほのおムシ'],
  fm_ookami:    ['ookami', ['#94a3b8', '#475569', '#e2e8f0'], 'かげオオカミ'],
  fm_woody:     ['woody', ['#92400e', '#e07b2a'], 'あばれウッド'],
  fm_yoroi:     ['yoroi', ['#94a3b8', '#64748b', '#ef4444'], 'ガランドウ'],
  fm_chibidora: ['chibidora', ['#ef4444', '#fde68a', '#f97316'], 'ちびドラゴン'],
  // おしろの なか
  fm_knight:    ['knight', ['#cbd5e1', '#475569', '#ef4444'], 'よろいナイト'],
  fm_knight2:   ['knight', ['#334155', '#0f172a', '#a855f7'], 'くろきし'],
  fm_madou:     ['madou', ['#6d28d9', '#4c1d95', '#22d3ee'], 'まどうし'],
  fm_madou2:    ['madou', ['#b91c1c', '#7f1d1d', '#fb923c'], 'ほのおの まどうし'],
  fm_candle:    ['candle', ['#fef3c7', '#f97316', '#111'], 'おばけキャンドル'],
  fm_candle2:   ['candle', ['#e0e7ff', '#38bdf8', '#1e3a8a'], 'あおびキャンドル'],
  fm_mimic:     ['mimic', ['#92400e', '#facc15', '#f472b6'], 'ミミック'],
  // うみべ
  fm_kani:      ['kani', ['#f87171', '#991b1b'], 'すなはまガニ'],
  fm_kurage:    ['kurage', ['#a5f3fc', '#67e8f9', '#0e7490'], 'ふわふわクラゲ'],
  fm_hitode:    ['hitode', ['#fb923c', '#fde68a'], 'ほしヒトデ'],
  // うみの どうくつ
  fm_kani2:     ['kani', ['#78716c', '#292524'], 'いわガニ'],
  fm_kurage2:   ['kurage', ['#c4b5fd', '#f0abfc', '#4c1d95'], 'ひかりクラゲ'],
  fm_utsubo:    ['utsubo', ['#84cc16', '#365314', '#111'], 'ウツボン'],
  fm_utsubo2:   ['utsubo', ['#facc15', '#1e3a8a', '#111'], 'でんきウツボン'],
  fm_umi_nushi: ['tako', ['#e11d48', '#fda4af'], 'うみのぬし オオダコ'],
  // さばくの アジト（みはり）
  fm_heitai:    ['soldier', ['#a3e635', '#3f6212', '#facc15'], 'みはりへい'],
  fm_heitai2:   ['soldier', ['#fdba74', '#7c2d12', '#f87171'], 'へいたいちょう'],
  fm_drone:     ['drone', ['#cbd5e1', '#475569', '#22d3ee'], 'ていさつドローン'],
  fm_drone2:    ['drone', ['#fca5a5', '#7f1d1d', '#fde047'], 'レッドドローン'],
  fm_light:     ['light', ['#a8a29e', '#57534e', '#fef08a'], 'サーチライトロボ'],
  fm_kage:      ['kage', ['#3b2f5c', '#1e1b2e', '#facc15'], 'かげの だんちょう'],
  // マグマの かざん
  fm_maguma:    ['maguma', ['#f97316', '#dc2626', '#fef08a'], 'マグマろん'],
  fm_maguma2:   ['maguma', ['#7c3aed', '#3b0764', '#38bdf8'], 'あおびマグマ'],
  fm_tokage:    ['tokage', ['#ef4444', '#fde047', '#f97316'], 'ほのおトカゲ'],
  fm_tokage2:   ['tokage', ['#334155', '#f97316', '#facc15'], 'くろいわトカゲ'],
  fm_hinotori:  ['hinotori', ['#f97316', '#fde047', '#dc2626'], 'ひのとり'],
  fm_volcano_nushi: ['karyu', ['#dc2626', '#fde047', '#f97316'], 'かざんのぬし フレイムドラゴン'],
  // ☁️ そらの しろ（ほんものの 雲の なかま。下の だん・まんなか・うえ）
  fm_wata:      ['kumo', ['#ffffff', '#93c5fd', '#7dd3fc', 'tall'], 'わたぐもん'],
  fm_ame:       ['kumo', ['#94a3b8', '#334155', '#38bdf8'], 'あまぐもん'],
  fm_kiri:      ['kumo', ['#f1f5f9', '#94a3b8', '#e2e8f0', 'mist'], 'きりぐもん'],
  fm_hitsuji:   ['hitsuji', ['#ffffff', '#475569', '#fbbf24'], 'ひつじぐもん'],
  fm_kousou:    ['kumo', ['#cbd5e1', '#475569', '#94a3b8', 'wide'], 'ぶあつぐもん'],
  fm_suji:      ['suji', ['#ffffff', '#93c5fd', '#60a5fa'], 'すじぐもん'],
  fm_uroko:     ['uroko', ['#f8fafc', '#bfdbfe', '#a5b4fc'], 'うろこぐもん'],
  fm_usu:       ['usu', ['#f1f5f9', '#94a3b8', '#fde047'], 'うすぐもん'],
  fm_sky_nushi: ['nyudo', ['#e2e8f0', '#f8fafc', '#d97706', '#facc15'], 'そらのぬし かみなりグリフォン'],
  // 🌊 しんかいの うみ（あさい うみ・しずんだ ふね・しんかい）
  fm_tatsu:     ['tatsu', ['#fbbf24', '#fef3c7', '#f97316'], 'たつのこん'],
  fm_hari:      ['hari', ['#fcd34d', '#fffbeb', '#d97706'], 'ハリプク'],
  fm_kabuto:    ['kabuto', ['#a16207', '#713f12', '#fde047'], 'カブトガニン'],
  fm_same:      ['same', ['#64748b', '#f1f5f9', '#dc2626'], 'サメッチ'],
  fm_mendako:   ['mendako', ['#fb7185', '#fda4af', '#f43f5e'], 'めんだこん'],
  fm_gusoku:    ['gusoku', ['#c4b5fd', '#8b7bb8', '#1e1b4b'], 'よろいグソク'],
  fm_kaitei_nushi: ['ankou', ['#4c3f78', '#7c6bb0', '#8b5cf6', '#fde047'], 'しんかいのぬし ちょうちんアンコウ'],
  // どうくつ・ぬし
  fm_golem:     ['golem', ['#a8a29e', '#78716c', '#22d3ee', '#4d7c0f'], 'いわゴーレム'],
  fm_nushi:     ['nushi', ['#5b3a1f', '#c8a27a', '#4d7c0f'], 'もりのぬし グランベア'],
};
const FOREST_MOBS = {
  west: ['fm_puru', 'fm_kinoko', 'fm_koumori', 'fm_donguri', 'fm_hachi', 'fm_obake', 'fm_hebi', 'fm_hana', 'fm_imomushi'],
  east: ['fm_puru2', 'fm_puru3', 'fm_kinoko2', 'fm_koumori2', 'fm_donguri2', 'fm_hachi2', 'fm_obake2', 'fm_hebi2',
         'fm_hana2', 'fm_imomushi2', 'fm_ookami', 'fm_woody', 'fm_yoroi', 'fm_chibidora'],
  // おしろの なか（ミミックは たからばこに かくれているので ここには いれない）
  castle: ['fm_knight', 'fm_knight2', 'fm_madou', 'fm_madou2', 'fm_candle', 'fm_candle2'],
  // うみべ・うみの どうくつ（おしろが へいわに なると いける）
  beach: ['fm_kani', 'fm_kurage', 'fm_hitode'],
  seacave: ['fm_kani2', 'fm_kurage2', 'fm_utsubo', 'fm_utsubo2'],
  // さばくの アジト（みはり。ランダムには でない。js/forest_base.js の みはりに みつかると たたかう）
  base: ['fm_heitai', 'fm_heitai2', 'fm_drone', 'fm_drone2', 'fm_light'],
  // マグマの かざん（さばくの アジトが へいわに なると ヘリで いける）
  volcano: ['fm_maguma', 'fm_maguma2', 'fm_tokage', 'fm_tokage2', 'fm_hinotori'],  // そらの しろ（マグマの かざんが へいわに なると ききゅうで いける）。でる だんは SKY_ZONE_MOBS
  sky: ['fm_wata', 'fm_ame', 'fm_kiri', 'fm_hitsuji', 'fm_kousou', 'fm_suji', 'fm_uroko', 'fm_usu'],
  // しんかいの うみ（そらの しろが へいわに なると うみべの せんすいかんで いける）。でる ふかさは KAITEI_ZONE_MOBS
  kaitei: ['fm_tatsu', 'fm_hari', 'fm_kabuto', 'fm_same', 'fm_mendako', 'fm_gusoku'],
};
const KAITEI_ZONE_MOBS = { asai: ['fm_tatsu', 'fm_hari'], fune: ['fm_kabuto', 'fm_same'], fukai: ['fm_mendako', 'fm_gusoku'] };
// ☁️ そらの しろは 高さで 3だん。ほんとうの 雲と おなじ 高さの だんに でる（下層雲は 下・中層雲は まんなか・上層雲は うえ）
const SKY_ZONE_MOBS = { low: ['fm_wata', 'fm_ame', 'fm_kiri'], mid: ['fm_hitsuji', 'fm_kousou'], high: ['fm_suji', 'fm_uroko', 'fm_usu'] };
const FOREST_MIMIC_KEY = 'fm_mimic', FOREST_UMI_KEY = 'fm_umi_nushi';
const FOREST_GUARD_KEY = 'fm_golem', FOREST_NUSHI_KEY = 'fm_nushi';
const FOREST_KAGE_KEY = 'fm_kage', FOREST_LOCK_KEY = 'fm_lock';
const FOREST_VOLCANO_KEY = 'fm_volcano_nushi';
const FOREST_SKY_KEY = 'fm_sky_nushi', FOREST_SHIZUKU_KEY = 'fm_shizuku';
const FOREST_KAITEI_KEY = 'fm_kaitei_nushi', FOREST_PON_KEY = 'fm_pon', FOREST_MAMA_KEY = 'fm_mama';
Object.entries(FOREST_MONSTERS).forEach(([key, [shape, pal, name]]) => {
  CHARS[key] = (lv, fill, size, opts) => fmonSvg(size || 160, FMON_DRAW[shape](pal), opts && opts.silhouette);
  CHAR_NAME[key] = name;
});
// 🔐 ろうやの ロック（ずかんには のせない）
CHARS[FOREST_LOCK_KEY] = (lv, fill, size, opts) => fmonSvg(size || 160, FMON_DRAW.lock(['#facc15', '#94a3b8']), opts && opts.silhouette);
CHAR_NAME[FOREST_LOCK_KEY] = 'ろうやの ロック';
// 💧 しずく（そらの しろで ついてくる なかま。ずかんには のせない）
CHARS[FOREST_SHIZUKU_KEY] = (lv, fill, size, opts) => fmonSvg(size || 160, FMON_DRAW.shizuku(['#7dd3fc', '#0284c7']), opts && opts.silhouette);
CHAR_NAME[FOREST_SHIZUKU_KEY] = 'しずく';
// 🐋 ポンと おかあさんクジラ（しんかいの うみ。ずかんには のせない）
CHARS[FOREST_PON_KEY] = (lv, fill, size, opts) => fmonSvg(size || 160, FMON_DRAW.kujira(['#60a5fa', '#eff6ff', '#3b82f6']), opts && opts.silhouette);
CHAR_NAME[FOREST_PON_KEY] = 'ポン';
CHARS[FOREST_MAMA_KEY] = (lv, fill, size, opts) => fmonSvg(size || 160, FMON_DRAW.kujira(['#3b6fb5', '#e0f2fe', '#2b558f', '#f472b6']), opts && opts.silhouette);
CHAR_NAME[FOREST_MAMA_KEY] = 'おかあさんクジラ';

// 📖 ずかんの せつめい（たおすと 読める）
const FOREST_MONSTER_INFO = {
  fm_puru:      'くさの しずくが あつまって うまれた ゼリー。あたまの はっぱで ひなたぼっこ するのが すき。',
  fm_kinoko:    'よるに なると あるきだす キノコ。かさの もようは 1ぴき ずつ ちがう。',
  fm_koumori:   'もりの くらい ところに すむ コウモリ。ひかる ものを みると とびついてくる。',
  fm_donguri:   'どんぐりの へいたい。ちいさな やりで もりの みちを まもっている つもり。',
  fm_hachi:     'はなの みつを ねらって とびまわる。おしりの はりに ちゅうい！',
  fm_obake:     'もりで まいごに なった おばけ。おどかすのが すきだけど じつは さみしがりや。',
  fm_hebi:      'くさむらに かくれている へび。したを ぺろぺろ だして においを かぐ。',
  fm_hana:      'きれいな はなの ふりを して、ちかよると パクッと かみつく。',
  fm_imomushi:  'はっぱが だいすきな いもむし。たべすぎて ちょっと ふとりぎみ。',
  fm_puru2:     'ほのおの ちからを すいこんだ ぷるぷる。さわると あちちっ！',
  fm_puru3:     'どくの ぬまで そだった ぷるぷる。むらさきいろは きけんの あいず。',
  fm_kinoko2:   'どくの こなを まきちらす キノコ。くしゃみが とまらなく なるぞ。',
  fm_koumori2:  'やみに とけこむ コウモリ。あかい めだけが くらやみで ひかる。',
  fm_donguri2:  'どんぐりへいの たいちょう。きんいろの ぼうしは えらい しるし。',
  fm_hachi2:    'ハチたちの じょおう。おこらせると なかまを よんでくる。',
  fm_obake2:    'かげに すむ おばけ。ひかりが にがてで、ひるまは ねている。',
  fm_hebi2:     'ふしぎな まほうを つかう へび。ながい あいだ もりで しゅぎょう した らしい。',
  fm_hana2:     'ひとくいフラワーの こわい なかま。ちかづく ものは なんでも たべようと する。',
  fm_imomushi2: 'からだが ほのおの ように あつい いもむし。とおった あとの くさが こげている。',
  fm_ookami:    'かわの むこうを なわばりに する オオカミ。とおぼえが もりじゅうに ひびく。',
  fm_woody:     'きられた きりかぶが おこって うごきだした。えだの うでを ふりまわす。',
  fm_yoroi:     'なかみが からっぽの よろい。むかし おしろを まもっていた へいしの もの らしい。',
  fm_chibidora: 'ドラゴンの こども。まだ ちいさいけど ひを ふく ことが できる。',
  fm_knight:    'おしろを まもる きし。かぶとの すきまから きいろい めが ひかる。',
  fm_knight2:   'まっくろな よろいの きし。よなかの おしろを ひとりで みまわっている。',
  fm_madou:     'おしろの としょしつに すむ まほうつかい。つえの たまで ほんを よむ。',
  fm_madou2:    'ほのおの まほうが とくいな まどうし。くしゃみを すると ひのこが でる。',
  fm_candle:    'おしろの ろうかを てらす ろうそく。ときどき かってに あるきだす。',
  fm_candle2:   'あおい ほのおの ろうそく。ふしぎな ことに さわっても つめたい。',
  fm_mimic:     'たからばこの ふりを して まちぶせ する。あけた ひとを パクッと する きだ。',
  fm_kani:      'すなはまを よこあるき する カニ。はさみを ふって あいさつ する。',
  fm_kurage:    'なみに ゆられて ふわふわ ただよう クラゲ。ねむくなると すけて 見えなくなる。',
  fm_hitode:    'うみの ほしと よばれる ヒトデ。よるに なると そらの ほしと おしゃべり する。',
  fm_kani2:     'どうくつの いわに なりきる カニ。こうらは いしの ように かたい。',
  fm_kurage2:   'くらい どうくつで ひかる クラゲ。ひかりで ほかの いきものを まよわせる。',
  fm_utsubo:    'いわの すきまから にょろっと でてくる。はが するどいので ちゅうい！',
  fm_utsubo2:   'からだに でんきを ためた ウツボ。さわると ビリビリッ！',
  fm_umi_nushi: 'うみの どうくつの おくに すむ 大きな タコ。8ほんの あしで たからものを まもっている。',
  fm_golem:     'どうくつを まもる いわの ばんにん。おしろの かぎを ずっと もっている。',
  fm_nushi:     'もりで いちばん つよい ぬし。つのに もみじを かざった 大きな クマ。',
  fm_heitai:    'アジトを みまわる へいたい。ヘルメットが ちょっと おおきくて まえが みえにくい。',
  fm_heitai2:   'みはりへいの リーダー。そうがんきょうで とおくまで よく みている。',
  fm_drone:     'そらから アジトを みはる ドローン。プロペラの おとが ブーンと する。',
  fm_drone2:    'あかい ドローン。みつけると すぐに あかい ランプが ピカピカ ひかる。',
  fm_light:     'あたまの ライトで よるの アジトを てらす ロボ。くさむらの なかは てらせない。',
  fm_kage:      'さばくの アジトの だんちょう。サングラスの おくの めを みた ものは いない。',
  fm_maguma:    'ぐつぐつ にえる マグマから うまれた モンスター。おこると あたまの かこうから 火が でる。',
  fm_maguma2:   'あおい ほのおを もやす めずらしい マグマ。ふつうの マグマより ずっと あつい。',
  fm_tokage:    'かざんの いわばを ちょろちょろ はしる トカゲ。しっぽの ほのおが げんきの しるし。',
  fm_tokage2:   'かたい くろいわの ウロコを もつ トカゲ。マグマの なかも すいすい およげる。',
  fm_hinotori:  'ほのおの つばさで かざんの そらを とぶ とり。とおった あとに キラキラと ひのこが まう。',
  fm_volcano_nushi: 'マグマの かざんの おくに すむ 大きな ドラゴン。かざんの エネルギーを まもっている。',  // そらの しろ（中身は 11月の「雲と雨1」の まとめと おなじ）
  fm_wata:      'ほんとうの なまえは「積雲（せきうん）」。白い わたの かたまりの ような 雲で、「わた雲」とも いう。たてに のびる 雲の なかま。',
  fm_ame:       '「乱層雲（らんそううん）」。灰色の あつい 雲で、広い はんいに 長い じかん、しとしとと 雨や 雪を ふらせる（雨雲）。ひくい ところに できる 下層雲。',
  fm_kiri:      '「層雲（そううん）」。山の あいだ などに できる、きりに にた 白い 雲。いちばん ひくい ところに いる 下層雲。',
  fm_hitsuji:   '「高積雲（こうせきうん）」。まだらに なった 白い 雲で、灰色の かげが ある。「ひつじ雲」とも いう。やく 2000〜7000mの 中層雲。',
  fm_kousou:    '「高層雲（こうそううん）」。灰色がかった あつい 雲で、空の 広い はんいを おおう ことが 多い。やく 2000〜7000mの 中層雲。',
  fm_suji:      '「巻雲（けんうん）」。はけで かるく こすった ような、細かい すじの 白い 雲（すじ雲）。やく 7000mより 高い 上層雲。',
  fm_uroko:     '「巻積雲（けんせきうん）」。魚の うろこの ような 白い 雲で、「うろこ雲」「いわし雲」とも いう。やく 7000mより 高い 上層雲。',
  fm_usu:       '「巻層雲（けんそううん）」。うすい きぬの ような 雲（うす雲）。太陽や 月の まわりに できる 光の わ「かさ」の もとに なる。上層雲。',
  fm_sky_nushi: '入道雲（積乱雲）の てっぺんに すむ そらのぬし。積乱雲は 積雲が たてに 大きく のびた 雲で、てっぺんは 13000mを こえる ことも ある。はげしい 雨や かみなりを ふらせる。',
  // しんかいの うみ
  fm_tatsu:     'タツノオトシゴの なかま。しっぽを かいそうに まきつけて ながされないように している。たまごは おとうさんが おなかの ふくろで そだてる。',
  fm_hari:      'ハリセンボンの なかま。びっくりすると 水を すいこんで まんまるに ふくらむ。おこって いる わけでは ない らしい。',
  fm_kabuto:    'カブトガニの なかま。おおむかしから すがたが ほとんど かわらないので「生きた 化石」と よばれる。',
  fm_same:      'しずんだ ふねを なわばりに する サメ。とおくの においも かぎわける。じつは おばけが にがて。',
  fm_mendako:   'しんかいに すむ メンダコの なかま。みみの ような ひれを ぱたぱたさせて およぐ。',
  fm_gusoku:    'ダイオウグソクムシの なかま。ダンゴムシの しんせきで、よろいの ような からを きている。とても がまんづよい。',
  fm_kaitei_nushi: 'まっくらな しんかいの ぬし。あたまの さきの ひかりで えものを さそう。ひとりぼっちが さみしくて、ドンドン 音を たてて いた。',
};
// ずかんの ならび と ばしょ
const FOREST_DEX_ORDER = [
  ...FOREST_MOBS.west.map(k => [k, 'かわの こちら']),
  ...FOREST_MOBS.east.map(k => [k, 'かわの むこう']),
  ...FOREST_MOBS.castle.map(k => [k, 'おしろの なか']),
  [FOREST_MIMIC_KEY, 'おしろの なか'],
  ...FOREST_MOBS.beach.map(k => [k, 'うみべ']),
  ...FOREST_MOBS.seacave.map(k => [k, 'うみの どうくつ']),
  [FOREST_GUARD_KEY, 'どうくつ'],
  [FOREST_NUSHI_KEY, 'おしろ'],
  [FOREST_UMI_KEY, 'うみの どうくつ'],
  ...FOREST_MOBS.base.map(k => [k, 'さばくの アジト']),
  [FOREST_KAGE_KEY, 'さばくの アジト'],
  ...FOREST_MOBS.volcano.map(k => [k, 'マグマの かざん']),
  [FOREST_VOLCANO_KEY, 'マグマの かざん'],  ...FOREST_MOBS.sky.map(k => [k, 'そらの しろ']),
  [FOREST_SKY_KEY, 'そらの しろ'],
  ...FOREST_MOBS.kaitei.map(k => [k, 'しんかいの うみ']),
  [FOREST_KAITEI_KEY, 'しんかいの うみ'],
];

// ============================================================
// ✨ しんか：同じ モンスターを FOREST_EVO_NEED かい たおすと しんか して、ずかんに しんかした すがたが のる
//   ・key は <もとの key>_evo（森には 出てこない。ずかんと けっか画面だけ）
//   ・絵は もとの かたちを 色ちがいに して、金の かんむり＋オーラ＋キラキラを かさねる
// ============================================================
const FOREST_EVO_NEED = 5, FOREST_EVO_MEDAL = 3;
// かんむりを のせる ところ（もとの 絵の あたまの てっぺん x, y）
const FMON_CROWN_AT = {
  puru: [100, 74], kinoko: [100, 64], koumori: [100, 68], donguri: [100, 58], hachi: [100, 86], ookami: [100, 72],
  woody: [100, 58], yoroi: [100, 62], knight: [100, 50], madou: [100, 92], candle: [100, 84], mimic: [100, 24],
  soldier: [100, 62], drone: [100, 74], light: [100, 30], maguma: [100, 62], tokage: [92, 54], hinotori: [100, 48],
  kani: [100, 104], kurage: [100, 62], hitode: [100, 30], utsubo: [92, 38], obake: [100, 54], hebi: [100, 50], hana: [100, 26], imomushi: [146, 68], chibidora: [100, 50],
  kumo: [112, 64], hitsuji: [96, 64], suji: [70, 80], uroko: [88, 70], usu: [100, 18],
  tatsu: [104, 30], hari: [100, 58], kabuto: [88, 60], same: [74, 68], mendako: [100, 64], gusoku: [100, 38],
};
function fmonEvo(shape, pal) {
  const [x, y] = FMON_CROWN_AT[shape] || [100, 50];
  const star = (sx, sy, r) => '<path d="M' + sx + ' ' + (sy - r) + ' Q' + sx + ' ' + sy + ' ' + (sx + r) + ' ' + sy + ' Q' + sx + ' ' + sy + ' ' + sx + ' ' + (sy + r) +
    ' Q' + sx + ' ' + sy + ' ' + (sx - r) + ' ' + sy + ' Q' + sx + ' ' + sy + ' ' + sx + ' ' + (sy - r) + ' Z" fill="#fef08a" stroke="none"/>';
  return '<circle cx="100" cy="112" r="86" fill="rgba(250,204,21,.18)" stroke="none"/>' +
    '<circle cx="100" cy="112" r="70" fill="rgba(250,204,21,.16)" stroke="none"/>' +
    '<g transform="translate(15 28) scale(.85)">' + FMON_DRAW[shape](pal) +
    // 金の かんむり
    '<path d="M' + (x - 26) + ' ' + y + ' L' + (x - 30) + ' ' + (y - 26) + ' L' + (x - 13) + ' ' + (y - 13) + ' L' + x + ' ' + (y - 32) +
      ' L' + (x + 13) + ' ' + (y - 13) + ' L' + (x + 30) + ' ' + (y - 26) + ' L' + (x + 26) + ' ' + y + ' Z" fill="#facc15"/>' +
    '<path d="M' + (x - 24) + ' ' + (y - 6) + ' L' + (x + 24) + ' ' + (y - 6) + '" fill="none" stroke="#b45309" stroke-width="3"/>' +
    '<circle cx="' + x + '" cy="' + (y - 34) + '" r="5" fill="#ef4444" stroke-width="3"/>' +
    '<circle cx="' + (x - 30) + '" cy="' + (y - 28) + '" r="4" fill="#38bdf8" stroke-width="3"/><circle cx="' + (x + 30) + '" cy="' + (y - 28) + '" r="4" fill="#38bdf8" stroke-width="3"/>' +
    '</g>' +
    star(24, 40, 12) + star(178, 58, 9) + star(30, 150, 8) + star(172, 160, 11);
}

// もとの key → [かたち, いろ, なまえ]
const FOREST_EVOS = {
  fm_puru:      ['puru', ['#fde047', '#713f12', '#16a34a'], 'キングぷるぷる'],
  fm_kinoko:    ['kinoko', ['#f59e0b', '#fff7ed'], 'だいおうキノコ'],
  fm_koumori:   ['koumori', ['#1e3a8a', '#312e81', '#fde047'], 'ほしよコウモリ'],
  fm_donguri:   ['donguri', ['#7c2d12', '#fbbf24'], 'どんぐりしょうぐん'],
  fm_hachi:     ['hachi', ['#fbbf24', '#7c2d12'], 'キングバチ'],
  fm_obake:     ['obake', ['#e0f2fe', '#38bdf8', '#0c4a6e'], 'おおおばけ'],
  fm_hebi:      ['hebi', ['#15803d', '#fde047'], 'もりのおろち'],
  fm_hana:      ['hana', ['#e11d48', '#fef08a'], 'だいおうフラワー'],
  fm_imomushi:  ['imomushi', ['#22d3ee', '#a78bfa', '#f472b6'], 'にじいろムシ'],
  fm_puru2:     ['puru', ['#dc2626', '#450a0a', '#facc15'], 'メラキングぷる'],
  fm_puru3:     ['puru', ['#7e22ce', '#1e1b4b', '#a3e635'], 'どくキングぷる'],
  fm_kinoko2:   ['kinoko', ['#6b21a8', '#bef264'], 'もうどくキノコ'],
  fm_koumori2:  ['koumori', ['#0f172a', '#991b1b', '#ef4444'], 'やみコウモリおう'],
  fm_donguri2:  ['donguri', ['#fde047', '#ca8a04'], 'どんぐりだいおう'],
  fm_hachi2:    ['hachi', ['#ec4899', '#500724'], 'ハチのめがみ'],
  fm_obake2:    ['obake', ['#6d28d9', '#22d3ee', '#fde047'], 'やみのおおおばけ'],
  fm_hebi2:     ['hebi', ['#4c1d95', '#f0abfc'], 'だいまどうへび'],
  fm_hana2:     ['hana', ['#450a0a', '#f97316'], 'まおうフラワー'],
  fm_imomushi2: ['imomushi', ['#ef4444', '#7f1d1d', '#fde047'], 'マグマムシ'],
  fm_ookami:    ['ookami', ['#e2e8f0', '#94a3b8', '#ffffff'], 'ぎんろう'],
  fm_woody:     ['woody', ['#3f6212', '#a3e635'], 'いにしえウッド'],
  fm_yoroi:     ['yoroi', ['#fbbf24', '#b45309', '#22d3ee'], 'こがねのガランドウ'],
  fm_chibidora: ['chibidora', ['#7c3aed', '#fde68a', '#22d3ee'], 'わかドラゴン'],
  fm_knight:    ['knight', ['#fef3c7', '#ca8a04', '#22d3ee'], 'せいなる ナイト'],
  fm_knight2:   ['knight', ['#1e1b4b', '#020617', '#f43f5e'], 'やみの きしだんちょう'],
  fm_madou:     ['madou', ['#1e40af', '#172554', '#fde047'], 'だいまどうし'],
  fm_madou2:    ['madou', ['#7f1d1d', '#450a0a', '#fde047'], 'ほのおの だいまどうし'],
  fm_candle:    ['candle', ['#fde68a', '#ef4444', '#7c2d12'], 'シャンデリアおばけ'],
  fm_candle2:   ['candle', ['#c7d2fe', '#818cf8', '#312e81'], 'あおびの シャンデリア'],
  fm_mimic:     ['mimic', ['#facc15', '#f97316', '#e11d48'], 'キングミミック'],
  fm_kani:      ['kani', ['#ef4444', '#facc15'], 'キングガニ'],
  fm_kurage:    ['kurage', ['#f9a8d4', '#f472b6', '#831843'], 'さくらクラゲ'],
  fm_hitode:    ['hitode', ['#facc15', '#f97316'], 'きんの ヒトデ'],
  fm_kani2:     ['kani', ['#475569', '#22d3ee'], 'ダイヤガニ'],
  fm_kurage2:   ['kurage', ['#fde68a', '#facc15', '#713f12'], 'たいようクラゲ'],
  fm_utsubo:    ['utsubo', ['#15803d', '#fde047', '#111'], 'ウツボンだいおう'],
  fm_utsubo2:   ['utsubo', ['#a855f7', '#fde047', '#111'], 'かみなりウツボン'],
  fm_heitai:    ['soldier', ['#22c55e', '#14532d', '#fde047'], 'エリートみはりへい'],
  fm_heitai2:   ['soldier', ['#fb923c', '#431407', '#facc15'], 'へいたい だいしょう'],
  fm_drone:     ['drone', ['#e2e8f0', '#0ea5e9', '#a7f3d0'], 'ステルスドローン'],
  fm_drone2:    ['drone', ['#f87171', '#450a0a', '#fb923c'], 'ジェットドローン'],
  fm_light:     ['light', ['#fde68a', '#b45309', '#ffffff'], 'ゴールドライトロボ'],
  fm_maguma:    ['maguma', ['#ef4444', '#7f1d1d', '#fde047'], 'マグマだいおう'],
  fm_maguma2:   ['maguma', ['#2563eb', '#1e1b4b', '#a5f3fc'], 'プラズママグマ'],
  fm_tokage:    ['tokage', ['#f59e0b', '#fef08a', '#ef4444'], 'サラマンダー'],
  fm_tokage2:   ['tokage', ['#dc2626', '#fde047', '#38bdf8'], 'ダイヤサラマンダー'],
  fm_hinotori:  ['hinotori', ['#facc15', '#ffffff', '#f43f5e'], 'フェニックス'],  fm_wata:      ['kumo', ['#fef9c3', '#fbbf24', '#7dd3fc', 'tall'], 'もくもくキング'],
  fm_ame:       ['kumo', ['#475569', '#0f172a', '#22d3ee'], 'ざあざあだいおう'],
  fm_kiri:      ['kumo', ['#ede9fe', '#a78bfa', '#c4b5fd', 'mist'], 'まっしろ きりのおう'],
  fm_hitsuji:   ['hitsuji', ['#fef3c7', '#78350f', '#f59e0b'], 'ゴールデンひつじぐも'],
  fm_kousou:    ['kumo', ['#64748b', '#1e293b', '#cbd5e1', 'wide'], 'そらおおい だいおう'],
  fm_suji:      ['suji', ['#e0f2fe', '#a78bfa', '#f472b6'], 'ほうきぼし すじぐも'],
  fm_uroko:     ['uroko', ['#fef9c3', '#fde68a', '#f59e0b'], 'いわしぐも しょうぐん'],
  fm_usu:       ['usu', ['#fdf4ff', '#c084fc', '#f472b6'], 'にじの かさひめ'],
  fm_tatsu:     ['tatsu', ['#2dd4bf', '#ccfbf1', '#a855f7'], 'りゅうぐうの たつ'],
  fm_hari:      ['hari', ['#f472b6', '#fdf2f8', '#9333ea'], 'だいまんまる ハリプク'],
  fm_kabuto:    ['kabuto', ['#b91c1c', '#450a0a', '#fde047'], 'いにしえの しょうぐんガニン'],
  fm_same:      ['same', ['#1e3a8a', '#dbeafe', '#f59e0b'], 'キャプテン サメッチ'],
  fm_mendako:   ['mendako', ['#c084fc', '#f5d0fe', '#ec4899'], 'めんだこひめ'],
  fm_gusoku:    ['gusoku', ['#fde68a', '#d97706', '#7f1d1d'], 'おうごんグソク'],
};
Object.entries(FOREST_EVOS).forEach(([key, [shape, pal, name]]) => {
  CHARS[key + '_evo'] = (lv, fill, size, opts) => fmonSvg(size || 160, fmonEvo(shape, pal), opts && opts.silhouette);
  CHAR_NAME[key + '_evo'] = name;
});
Object.assign(FOREST_MONSTER_INFO, {
  fm_puru_evo:      'ぷるぷるが 5かい まけて、くやしくて しんかした。かんむりは じぶんで つくった らしい。',
  fm_kinoko_evo:    'キノコたちの おうさま。よるの もりで キノコの おまつりを ひらく。',
  fm_koumori_evo:   'つばさに よぞらの ほしを うつした コウモリ。とぶと キラキラ ひかる。',
  fm_donguri_evo:   'どんぐりへいを まとめる しょうぐん。ごうれいは「ころがれー！」。',
  fm_hachi_evo:     'ハチの むれの おうさま。はねの おとが ほかの ハチより ひくい。',
  fm_obake_evo:     'まいごの おばけが あつまって 大きく なった。いまは もう さみしくない。',
  fm_hebi_evo:      'くさへびが ながい としつきを かけて しんかした。もりの みちを ぜんぶ しっている。',
  fm_hana_evo:      'もりで いちばん 大きい はな。いい においで なかまを よびよせる。',
  fm_imomushi_evo:  'にじいろに かがやく いもむし。いつか きれいな ちょうに なる ゆめを みている。',
  fm_puru2_evo:     'メラぷるの おうさま。かんむりまで あつあつで さわれない。',
  fm_puru3_evo:     'どくの ぬまの ぬし。とおった あとには みどりの あわが のこる。',
  fm_kinoko2_evo:   'もりで いちばん どくの つよい キノコ。でも じぶんの どくで くしゃみを している。',
  fm_koumori2_evo:  'やみコウモリの おう。まっくらな どうくつでも すいすい とべる。',
  fm_donguri2_evo:  'どんぐりの くにの だいおう。きんいろの からだは ひかって まぶしい。',
  fm_hachi2_evo:    'じょおうバチが しんかした すがた。はなの みつを ひとりじめ したい。',
  fm_obake2_evo:    'かげおばけの おやぶん。よるに なると もりの かげを ぜんぶ あやつる。',
  fm_hebi2_evo:     'まほうを きわめた へび。しっぽで くうちゅうに まほうじんを かく。',
  fm_hana2_evo:     'ひとくいフラワーの おう。ねもとに たからものを かくしている という うわさ。',
  fm_imomushi2_evo: 'マグマの ように あつい いもむし。ねむると からだが ゆっくり ひかる。',
  fm_ookami_evo:    'ぎんいろの けなみの オオカミ。つきの よるに だけ すがたを みせる。',
  fm_woody_evo:     'なんびゃく ねんも いきた きりかぶ。あたまから また わかばが はえてきた。',
  fm_yoroi_evo:     'きんいろに みがかれた よろい。おしろの おうさまを まもっていた らしい。',
  fm_knight_evo:    'おしろの おうさまに みとめられた きし。たての もんしょうが きんいろに ひかる。',
  fm_knight2_evo:   'くろきしたちの だんちょう。こえを きいた ことが ある ものは いない。',
  fm_madou_evo:     'おしろの まほうを ぜんぶ おぼえた まどうし。ぼうしの ほしが よぞらに なる。',
  fm_madou2_evo:    'ほのおの まほうを きわめた まどうし。くしゃみ ひとつで だんろに 火が つく。',
  fm_candle_evo:    'おしろの ろうそくが あつまって シャンデリアに なった。おどるのが すき。',
  fm_candle2_evo:   'あおい ほのおの シャンデリア。おしろの おおひろまを しずかに てらす。',
  fm_mimic_evo:     'ミミックの おうさま。なかには ほんものの たからものが…ある かも しれない。',
  fm_kani_evo:      'カニの おうさま。はさみで すなの おしろを つくるのが じょうず。',
  fm_kurage_evo:    'さくらいろに そまった クラゲ。はるの うみが いちばん すき。',
  fm_hitode_evo:    'きんいろに かがやく ヒトデ。ねがいごとを かなえる という うわさ。',
  fm_kani2_evo:     'ダイヤの ように かたい こうらの カニ。どうくつの たからを ねらっている。',
  fm_kurage2_evo:   'たいようの ように まぶしい クラゲ。どうくつを ひるまの ように てらす。',
  fm_utsubo_evo:    'どうくつの ウツボたちの おうさま。いちど かみついたら はなさない。',
  fm_utsubo2_evo:   'かみなりの ちからを もつ ウツボ。あらしの よるに げんきに なる。',
  fm_chibidora_evo: 'ちびドラゴンが すこし おとなに なった。もう ほのおで まきに 火を つけられる。',
  fm_heitai_evo:    'くんれんを がんばった みはりへい。ヘルメットが やっと ぴったりに なった。',
  fm_heitai2_evo:   'みはりへいたちの だいしょう。ごうれいの こえは さばくの むこうまで ひびく。',
  fm_drone_evo:     'おとも なく とぶ ドローン。すがたが すけて みえにくい。',
  fm_drone2_evo:    'ジェットで びゅんと とぶ ドローン。はやすぎて じぶんでも とまれない。',
  fm_light_evo:     'きんいろに ひかる ライトロボ。よるの さばくを ひるまの ように てらす。',
  fm_maguma_evo:    'マグマろんの おうさま。おんせんの おゆを ちょうどいい あつさに してくれる。',
  fm_maguma2_evo:   'ほしの ちからを もつ あおい マグマ。くらい かざんを きれいに てらす。',
  fm_tokage_evo:    'ほのおを まとう サラマンダー。しっぽの 火で やきいもを つくるのが とくい。',
  fm_tokage2_evo:   'ウロコが 宝石の ように かがやく サラマンダー。かざんの たからものを しっている。',
  fm_hinotori_evo:  'でんせつの とり フェニックス。みた ひとには いい ことが あると いわれている。',  fm_wata_evo:      'わたぐもんが たてに ぐんぐん のびて しんかした。のびすぎると 積乱雲（入道雲）に なって しまうので ちゅうい。',
  fm_ame_evo:       'あまぐもんの おうさま。でも ふらせる 雨は やっぱり しとしと やさしい。',
  fm_kiri_evo:      'きりぐもんの おう。あさの 山を まっしろに つつんで、山を ねむらせる。',
  fm_hitsuji_evo:   'きんいろに ひかる ひつじ雲。ゆうやけの 空で いちばん きれいに みえる。',
  fm_kousou_evo:    '空を ぜんぶ おおって しまう ほど 大きく なった。太陽が ぼんやり すけて みえる。',
  fm_suji_evo:      'すじの しっぽが ほうきぼしの ように のびた。いちばん 高い 空を すいすい とぶ。',
  fm_uroko_evo:     'いわし雲の むれを ひきいる しょうぐん。うろこの かずは だれも かぞえきれない。',
  fm_usu_evo:       'うすい きぬを まとった おひめさま。うしろの「かさ」が にじいろに ひかる。',
  fm_tatsu_evo:     'りゅうぐうじょうへの みちを しっている と いわれる。せなかの ひれが むらさきに ひかる。',
  fm_hari_evo:      'いつもより もっと まんまるに ふくらんだ。ころがった ほうが およぐより はやい。',
  fm_kabuto_evo:    'なんおくねんも まえの うみの はなしを してくれる。ただし とても ながい。',
  fm_same_evo:      'しずんだ ふねの せんちょうに なった サメ。ふねの なかの そうじを まいにち かかさない。',
  fm_mendako_evo:   'しんかいの おひめさま。くるくる まわると スカートが ふわっと ひろがる。',
  fm_gusoku_evo:    'きんいろの よろいを まとった グソク。なにも たべなくても ずっと にこにこ している。',
});
FOREST_DEX_ORDER.push(...Object.keys(FOREST_EVOS).map(k => [k + '_evo', '✨ しんか']));
