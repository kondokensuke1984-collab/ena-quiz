import React from 'react';

// けんせつで建つ建物。原点＝建物の足もと中央（Yソートの基準点）。
// 家具（FurnitureSVG）と同じ線の太さ・色づかいにそろえてある。

const S = { stroke: '#4c1d95', strokeWidth: 2.6, strokeLinejoin: 'round' as const };
const shadow = (rx: number) => <ellipse cx="0" cy="3" rx={rx} ry={rx * 0.22} fill="rgba(0,0,0,0.18)" />;

function House() {
  return (
    <g>
      {shadow(62)}
      <rect x="-50" y="-70" width="100" height="70" rx="4" fill="#fef3c7" {...S} />
      <path d="M-62 -66 L0 -118 L62 -66 Z" fill="#f87171" {...S} />
      <rect x="-14" y="-38" width="28" height="38" rx="3" fill="#a16207" {...S} />
      <circle cx="8" cy="-19" r="2.4" fill="#fde68a" />
      <rect x="-42" y="-58" width="22" height="18" rx="2" fill="#bae6fd" {...S} />
      <rect x="20" y="-58" width="22" height="18" rx="2" fill="#bae6fd" {...S} />
      <rect x="26" y="-112" width="14" height="26" fill="#fca5a5" {...S} />
    </g>
  );
}

function Lighthouse() {
  return (
    <g>
      {shadow(40)}
      <path d="M-30 0 L-18 -140 L18 -140 L30 0 Z" fill="#fff" {...S} />
      <path d="M-27 -35 L27 -35 L25 -60 L-25 -60 Z" fill="#ef4444" />
      <path d="M-22 -90 L22 -90 L20 -112 L-20 -112 Z" fill="#ef4444" />
      <path d="M-30 0 L-18 -140 L18 -140 L30 0 Z" fill="none" {...S} />
      <rect x="-22" y="-162" width="44" height="22" rx="3" fill="#fde68a" {...S} />
      <path d="M-26 -162 L0 -184 L26 -162 Z" fill="#ef4444" {...S} />
      {/* くるくる回る光 */}
      <g transform="translate(0 -151)">
        <path d="M0 0 L160 -26 L160 26 Z" fill="rgba(253,230,138,0.45)">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />
        </path>
      </g>
      <rect x="-8" y="-24" width="16" height="24" rx="2" fill="#a16207" {...S} />
    </g>
  );
}

function School() {
  return (
    <g>
      {shadow(86)}
      <rect x="-80" y="-72" width="160" height="72" rx="4" fill="#fde68a" {...S} />
      <rect x="-26" y="-112" width="52" height="46" fill="#fcd34d" {...S} />
      <path d="M-34 -110 L0 -138 L34 -110 Z" fill="#60a5fa" {...S} />
      <circle cx="0" cy="-90" r="12" fill="#fff" {...S} />
      <path d="M0 -90 L0 -98 M0 -90 L6 -87" stroke="#4c1d95" strokeWidth="2.2" strokeLinecap="round" />
      {[-62, -38, 26, 50].map((x) => (
        <rect key={x} x={x} y="-58" width="18" height="18" rx="2" fill="#bae6fd" {...S} />
      ))}
      <rect x="-13" y="-36" width="26" height="36" rx="2" fill="#a16207" {...S} />
      <path d="M40 -140 L40 -112" stroke="#4c1d95" strokeWidth="2.4" />
      <path d="M40 -140 L62 -133 L40 -126 Z" fill="#f87171" {...S} />
    </g>
  );
}

function Wheel() {
  const R = 74;
  const cars = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);
  const colors = ['#f87171', '#fbbf24', '#34d399', '#60a5fa'];
  return (
    <g>
      {shadow(56)}
      <path d="M-46 0 L0 -96 L46 0" fill="none" {...S} strokeWidth={5} />
      <g transform="translate(0 -96)">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="24s" repeatCount="indefinite" />
          <circle cx="0" cy="0" r={R} fill="none" stroke="#a78bfa" strokeWidth="6" />
          {cars.map((a, i) => (
            <line key={i} x1="0" y1="0" x2={Math.cos(a) * R} y2={Math.sin(a) * R} stroke="#c4b5fd" strokeWidth="3" />
          ))}
          {cars.map((a, i) => (
            <circle key={'c' + i} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r="11" fill={colors[i % 4]} {...S} />
          ))}
        </g>
        <circle cx="0" cy="0" r="9" fill="#fde68a" {...S} />
      </g>
    </g>
  );
}

function Observatory() {
  return (
    <g>
      {shadow(58)}
      <rect x="-48" y="-56" width="96" height="56" rx="4" fill="#e0e7ff" {...S} />
      <path d="M-54 -56 A54 54 0 0 1 54 -56 Z" fill="#c7d2fe" {...S} />
      <path d="M-8 -108 L8 -108 L8 -58 L-8 -58 Z" fill="#312e81" />
      <g transform="rotate(-28 0 -86)">
        <rect x="-7" y="-128" width="14" height="44" rx="4" fill="#6366f1" {...S} />
      </g>
      <rect x="-12" y="-32" width="24" height="32" rx="3" fill="#a16207" {...S} />
      <circle cx="-30" cy="-30" r="7" fill="#fde68a" {...S} />
      <circle cx="30" cy="-30" r="7" fill="#fde68a" {...S} />
    </g>
  );
}

function MoonStand() {
  return (
    <g>
      {shadow(46)}
      <rect x="-40" y="-26" width="80" height="12" rx="3" fill="#b45309" {...S} />
      <path d="M-32 -14 L-32 0 M32 -14 L32 0" stroke="#4c1d95" strokeWidth="5" strokeLinecap="round" />
      <path d="M-18 -26 L18 -26 L12 -36 L-12 -36 Z" fill="#fef3c7" {...S} />
      {[[-8, -42], [8, -42], [0, -54], [-16, -30], [16, -30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="#fff" {...S} strokeWidth={1.8} />
      ))}
      {[-44, -52, -36].map((x, i) => (
        <path key={i} d={`M${x} -12 Q ${x - 6} -60 ${x + 6 - i * 4} -96`} fill="none" stroke="#ca8a04" strokeWidth="3" strokeLinecap="round" />
      ))}
      <circle cx="46" cy="-110" r="20" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
    </g>
  );
}

// ── 11月（となりの しまに たつ。単元が きまったら 名前と絵を さしかえる）──
function ImoCart() {
  return (
    <g>
      {shadow(48)}
      <rect x="-40" y="-40" width="80" height="34" rx="4" fill="#b45309" {...S} />
      <circle cx="-24" cy="-4" r="10" fill="#78350f" {...S} />
      <circle cx="24" cy="-4" r="10" fill="#78350f" {...S} />
      <rect x="-34" y="-52" width="68" height="14" rx="3" fill="#57534e" {...S} />
      {[-20, -4, 12].map((x) => <ellipse key={x} cx={x} cy="-54" rx="7" ry="4" fill="#9f1239" {...S} strokeWidth={1.6} />)}
      <path d="M-44 -66 L44 -66 L38 -86 L-38 -86 Z" fill="#f97316" {...S} />
      <path d="M-30 -86 L-30 -66 M-10 -86 L-10 -66 M10 -86 L10 -66 M30 -86 L30 -66" stroke="#fff7ed" strokeWidth="5" />
      <path d="M-34 -66 L-34 -40 M34 -66 L34 -40" stroke="#4c1d95" strokeWidth="3" />
      <circle cx="40" cy="-58" r="7" fill="#fde047" {...S} strokeWidth={1.6} />
      <text x="0" y="-18" fontSize="14" fontWeight="900" textAnchor="middle" fill="#fff7ed">やきいも</text>
      <path d="M-6 -66 q-4 -10 2 -18 M6 -66 q4 -12 -2 -20" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function Arbor() {
  return (
    <g>
      {shadow(60)}
      <rect x="-46" y="-14" width="92" height="12" rx="3" fill="#d6d3d1" {...S} />
      <path d="M-38 -14 L-38 -70 M38 -14 L38 -70" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
      <path d="M-30 -30 L30 -30" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
      <path d="M-62 -68 L0 -108 L62 -68 Z" fill="#b91c1c" {...S} />
      <path d="M-62 -68 Q0 -60 62 -68" fill="none" {...S} />
      {[[-66, -100, '#ef4444'], [66, -94, '#f97316'], [-54, -40, '#f59e0b'], [58, -36, '#dc2626']].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="16" fill={c as string} {...S} strokeWidth={1.8} />
          <circle cx="-8" cy="6" r="10" fill={c as string} />
        </g>
      ))}
    </g>
  );
}

/** ずけいこうぼう（bd_zukei）。三角やねの こうぼうに コンパスと ものさしの かんばん */
function ZukeiShop() {
  return (
    <g>
      {shadow(60)}
      <rect x="-50" y="-44" width="100" height="44" rx="3" fill="#fef3c7" {...S} />
      <path d="M-58 -44 L0 -88 L58 -44 Z" fill="#6366f1" {...S} />
      <rect x="-36" y="-34" width="20" height="16" rx="2" fill="#7dd3fc" {...S} />
      <rect x="16" y="-34" width="20" height="16" rx="2" fill="#7dd3fc" {...S} />
      <rect x="-8" y="-30" width="16" height="30" rx="2" fill="#92400e" {...S} />
      {/* かんばん：さんかく・まる・おうぎ */}
      <rect x="-22" y="-76" width="44" height="22" rx="4" fill="#fff" {...S} strokeWidth={2} />
      <path d="M-16 -58 L-10 -72 L-4 -58 Z" fill="#fb923c" stroke="#4c1d95" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="4" cy="-65" r="6" fill="#34d399" stroke="#4c1d95" strokeWidth="1.6" />
      <path d="M12 -58 L12 -72 A14 14 0 0 1 20 -60 Z" fill="#f472b6" stroke="#4c1d95" strokeWidth="1.6" strokeLinejoin="round" />
    </g>
  );
}

/** たねの けんきゅうじょ（bd_tane）。みどりの やねの ちいさな けんきゅうじょに ふたばの かんばん */
function TaneLab() {
  return (
    <g>
      {shadow(58)}
      <rect x="-48" y="-42" width="96" height="42" rx="3" fill="#ecfccb" {...S} />
      <path d="M-56 -42 L0 -82 L56 -42 Z" fill="#16a34a" {...S} />
      <rect x="-34" y="-32" width="20" height="16" rx="2" fill="#7dd3fc" {...S} />
      <rect x="14" y="-32" width="20" height="16" rx="2" fill="#7dd3fc" {...S} />
      <rect x="-8" y="-28" width="16" height="28" rx="2" fill="#92400e" {...S} />
      {/* かんばん：ふたばと たね */}
      <rect x="-20" y="-72" width="40" height="22" rx="4" fill="#fff" {...S} strokeWidth={2} />
      <ellipse cx="-8" cy="-56" rx="5" ry="4" fill="#92400e" stroke="#4c1d95" strokeWidth="1.4" />
      <path d="M6 -52 L6 -62" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 -62 q-9 -2 -9 -9 q8 0 9 9 M6 -62 q9 -2 9 -9 q-8 0 -9 9" fill="#4ade80" stroke="#4c1d95" strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  );
}

/** もりづくりの いりぐち（bd_forest）。丸太の こやと ならんだ 木 */
function ForestHut() {
  const tree = (x: number, h: number, c: string) => (
    <g transform={`translate(${x} 0)`}>
      <rect x="-3" y={-12} width="6" height="12" fill="#7c4a1d" {...S} strokeWidth={1.8} />
      <path d={`M-16 -10 L0 ${-10 - h} L16 -10 Z`} fill={c} {...S} strokeWidth={2} />
      <path d={`M-12 ${-10 - h * 0.45} L0 ${-10 - h * 1.25} L12 ${-10 - h * 0.45} Z`} fill={c} {...S} strokeWidth={2} />
    </g>
  );
  return (
    <g>
      {shadow(62)}
      {tree(-46, 34, '#2f6f3e')}
      {tree(46, 40, '#43914f')}
      <rect x="-30" y="-36" width="60" height="36" rx="3" fill="#d6a85f" {...S} />
      {[-26, -18, -10, -2, 6, 14, 22].map((y) => <line key={y} x1="-30" x2="30" y1={y - 10} y2={y - 10} stroke="#92400e" strokeWidth="1.6" />)}
      <path d="M-38 -36 L0 -66 L38 -36 Z" fill="#65a30d" {...S} />
      <rect x="-7" y="-26" width="14" height="26" rx="2" fill="#7c4a1d" {...S} />
      <text x="0" y="-72" fontSize="12" fontWeight="900" textAnchor="middle" fill="#14532d">もりづくり</text>
    </g>
  );
}

/** ぎょこう（bd_port）。さかなの かんばんの そうこと クレーン、小さな ふね */
function FishPort() {
  return (
    <g>
      {shadow(66)}
      <rect x="-54" y="-40" width="70" height="40" rx="3" fill="#bae6fd" {...S} />
      <path d="M-58 -40 L-19 -64 L20 -40 Z" fill="#0369a1" {...S} />
      <rect x="-40" y="-26" width="20" height="26" rx="2" fill="#475569" {...S} />
      <ellipse cx="-19" cy="-49" rx="11" ry="5" fill="#fff" stroke="#4c1d95" strokeWidth="1.6" />
      <text x="-19" y="-46" fontSize="8" fontWeight="900" textAnchor="middle" fill="#0369a1">ぎょこう</text>
      {/* クレーン */}
      <path d="M30 0 L30 -50 L56 -50" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 -50 L56 -34" stroke="#475569" strokeWidth="2" />
      <rect x="51" y="-34" width="10" height="7" fill="#ef4444" {...S} strokeWidth={1.6} />
      {/* ふね */}
      <path d="M26 12 L74 12 L66 26 L34 26 Z" fill="#fff" {...S} />
      <path d="M50 12 L50 -4 L66 12 Z" fill="#fde68a" {...S} strokeWidth={1.8} />
    </g>
  );
}

/** 名探偵じむしょ（bd_detective）。むらさきの やねに 虫めがねの かんばん */
function DetectiveOffice() {
  return (
    <g>
      {shadow(58)}
      <rect x="-46" y="-42" width="92" height="42" rx="3" fill="#e9d5ff" {...S} />
      <path d="M-54 -42 L0 -82 L54 -42 Z" fill="#4c1d95" {...S} />
      <rect x="-34" y="-30" width="20" height="16" rx="2" fill="#fde68a" {...S} />
      <rect x="14" y="-30" width="20" height="16" rx="2" fill="#fde68a" {...S} />
      <rect x="-8" y="-28" width="16" height="28" rx="2" fill="#7c3aed" {...S} />
      <circle cx="0" cy="-60" r="9" fill="#fff" {...S} strokeWidth={2} />
      <circle cx="0" cy="-60" r="5" fill="#bae6fd" stroke="#4c1d95" strokeWidth="1.6" />
      <path d="M4 -56 L10 -50" stroke="#4c1d95" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function SpaceBase() {
  return (
    <g>
      {shadow(64)}
      <rect x="-56" y="-46" width="76" height="46" rx="4" fill="#e2e8f0" {...S} />
      <path d="M-56 -46 a38 30 0 0 1 76 0 Z" fill="#cbd5e1" {...S} />
      <rect x="-44" y="-30" width="18" height="14" rx="2" fill="#7dd3fc" {...S} />
      <rect x="-18" y="-30" width="18" height="14" rx="2" fill="#7dd3fc" {...S} />
      <rect x="-30" y="-14" width="16" height="14" rx="2" fill="#475569" {...S} />
      <text x="-18" y="-54" fontSize="13" fontWeight="900" textAnchor="middle" fill="#4c1d95">うちゅうきち</text>
      {/* パラボラアンテナ */}
      <path d="M40 0 L40 -40" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(40 -46) rotate(-30)">
        <path d="M-22 0 Q0 22 22 0 Z" fill="#f8fafc" {...S} />
        <path d="M0 6 L0 -14" stroke="#4c1d95" strokeWidth="2.4" />
        <circle cx="0" cy="-16" r="3.5" fill="#ef4444" {...S} strokeWidth={1.6} />
      </g>
    </g>
  );
}

/** としょかん（bd_planet）。レンガの かべ・はしら・三角やね・ひらいた本の かんばん */
function Library() {
  return (
    <g>
      {shadow(62)}
      {/* かいだん */}
      <rect x="-30" y="-6" width="60" height="6" fill="#d6d3d1" {...S} strokeWidth={1.8} />
      {/* かべ */}
      <rect x="-54" y="-58" width="108" height="52" rx="2" fill="#c2410c" {...S} />
      {[-46, -34, -22].map((y) => <path key={y} d={`M-54 ${y} H54`} stroke="#9a3412" strokeWidth="1.2" opacity="0.5" />)}
      {/* はしら */}
      {[-40, 40].map((x) => <rect key={x} x={x - 5} y="-58" width="10" height="52" fill="#fef3c7" {...S} strokeWidth={1.8} />)}
      {/* やね */}
      <path d="M-62 -58 L0 -92 L62 -58 Z" fill="#1e3a8a" {...S} />
      <path d="M-46 -62 L0 -86 L46 -62" fill="none" stroke="#3b82f6" strokeWidth="2" />
      {/* まど（本だなが みえる） */}
      {[-24, 14].map((x) => (
        <g key={x}>
          <rect x={x} y="-50" width="10" height="16" rx="2" fill="#fde68a" {...S} strokeWidth={1.8} />
          <path d={`M${x} -42 H${x + 10}`} stroke="#92400e" strokeWidth="1.2" />
        </g>
      ))}
      {/* とびら */}
      <path d="M-11 -6 V-28 a11 11 0 0 1 22 0 V-6 Z" fill="#7c2d12" {...S} />
      <circle cx="6" cy="-16" r="1.6" fill="#fde047" />
      {/* ひらいた 本の かんばん */}
      <g transform="translate(0 -106)">
        <path d="M0 -2 Q-10 -9 -22 -6 V10 Q-10 7 0 13 Z" fill="#f8fafc" {...S} strokeWidth={2} />
        <path d="M0 -2 Q10 -9 22 -6 V10 Q10 7 0 13 Z" fill="#f8fafc" {...S} strokeWidth={2} />
        <path d="M-17 0 Q-10 -2 -5 1 M-17 5 Q-10 3 -5 6 M5 1 Q10 -2 17 0 M5 6 Q10 3 17 5" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
      </g>
    </g>
  );
}

function Rocket() {
  return (
    <g>
      {shadow(52)}
      {/* はっしゃだい */}
      <rect x="-44" y="-10" width="88" height="10" rx="2" fill="#64748b" {...S} />
      <path d="M30 -10 L30 -150 M44 -10 L44 -150" stroke="#f59e0b" strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M30 ${-20 - i * 22} L44 ${-34 - i * 22}`} stroke="#f59e0b" strokeWidth="3" />)}
      <path d="M44 -120 L18 -120" stroke="#f59e0b" strokeWidth="4" />
      {/* はね */}
      <path d="M-14 -20 L-34 -4 L-34 -34 L-14 -56 Z" fill="#ef4444" {...S} />
      <path d="M14 -20 L34 -4 L34 -34 L14 -56 Z" fill="#ef4444" {...S} />
      {/* どう */}
      <path d="M-16 -14 L-16 -120 Q0 -176 16 -120 L16 -14 Z" fill="#f8fafc" {...S} />
      <path d="M-15 -128 Q0 -176 15 -128 Z" fill="#ef4444" {...S} />
      <circle cx="0" cy="-96" r="9" fill="#7dd3fc" {...S} />
      <circle cx="-3" cy="-99" r="3" fill="#e0f2fe" />
      <rect x="-16" y="-58" width="32" height="8" fill="#1d4ed8" />
      <path d="M-10 -14 L-12 -4 L12 -4 L10 -14 Z" fill="#475569" {...S} />
    </g>
  );
}

/** クリスマスツリー ひろば（bd_xtree）。大きなツリー・星・かざり・プレゼント */
function XmasTree() {
  return (
    <g>
      {shadow(50)}
      <rect x="-7" y="-14" width="14" height="14" fill="#92400e" {...S} strokeWidth={2} />
      <path d="M-40 -12 L0 -62 L40 -12 Z" fill="#15803d" {...S} />
      <path d="M-32 -48 L0 -92 L32 -48 Z" fill="#16a34a" {...S} />
      <path d="M-22 -80 L0 -118 L22 -80 Z" fill="#22c55e" {...S} />
      <path d="M0 -134 L4 -124 L15 -123 L7 -116 L10 -105 L0 -111 L-10 -105 L-7 -116 L-15 -123 L-4 -124 Z" fill="#fde047" {...S} strokeWidth={2} />
      {[[-14, -30, '#ef4444'], [16, -34, '#3b82f6'], [-4, -62, '#f59e0b'], [10, -74, '#ef4444'], [-10, -92, '#3b82f6']].map(([x, y, c]) => (
        <circle key={`${x}${y}`} cx={x as number} cy={y as number} r="4.5" fill={c as string} stroke="#4c1d95" strokeWidth="1.4" />
      ))}
      <rect x="-52" y="-14" width="18" height="14" rx="2" fill="#ef4444" {...S} strokeWidth={2} />
      <path d="M-43 -14 V0 M-52 -7 H-34" stroke="#fde047" strokeWidth="2.4" />
      <rect x="32" y="-11" width="16" height="11" rx="2" fill="#3b82f6" {...S} strokeWidth={2} />
      <path d="M40 -11 V0 M32 -5 H48" stroke="#fef3c7" strokeWidth="2.2" />
    </g>
  );
}

/** ゆきの こや（bd_kotatsu）。ゆきを かぶった やね・えんとつ・あかるい まど */
function SnowHut() {
  return (
    <g>
      {shadow(56)}
      <rect x="-40" y="-40" width="80" height="40" rx="3" fill="#fde68a" {...S} />
      <path d="M-50 -38 L0 -78 L50 -38 Z" fill="#92400e" {...S} />
      <path d="M-50 -38 L0 -78 L50 -38 Q38 -48 24 -44 Q12 -54 0 -50 Q-12 -54 -24 -44 Q-38 -48 -50 -38 Z" fill="#f8fafc" {...S} />
      <rect x="22" y="-86" width="12" height="22" fill="#b45309" {...S} strokeWidth={2} />
      <rect x="19" y="-92" width="18" height="8" rx="3" fill="#f8fafc" {...S} strokeWidth={2} />
      <rect x="-32" y="-30" width="22" height="18" rx="2" fill="#fbbf24" {...S} />
      <path d="M-21 -30 V-12 M-32 -21 H-10" stroke="#92400e" strokeWidth="1.6" />
      <path d="M8 0 V-26 a9 9 0 0 1 18 0 V0 Z" fill="#7c2d12" {...S} />
      <circle cx="21" cy="-14" r="1.6" fill="#fde047" />
      <circle cx="-54" cy="-10" r="10" fill="#f8fafc" {...S} strokeWidth={2} />
      <circle cx="-54" cy="-26" r="7" fill="#f8fafc" {...S} strokeWidth={2} />
      <path d="M-56 -27 h1 M-52 -27 h1" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      <path d="M-53 -24 L-47 -23" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

// ───────── 1月の しま（ゆきの やね） ─────────
function JanHut({ wall, roof, children }: { wall: string; roof: string; children: React.ReactNode }) {
  return (
    <g>
      {shadow(60)}
      <rect x="-50" y="-44" width="100" height="44" rx="3" fill={wall} {...S} />
      <path d="M-58 -44 L0 -88 L58 -44 Z" fill={roof} {...S} />
      <path d="M-46 -53 L0 -88 L46 -53 Q38 -48 31 -58 Q22 -52 15 -64 Q6 -58 0 -68 Q-6 -58 -15 -64 Q-22 -52 -31 -58 Q-38 -48 -46 -53 Z" fill="#fff" stroke="#4c1d95" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="-38" y="-36" width="20" height="16" rx="2" fill="#fde68a" {...S} />
      <rect x="18" y="-36" width="20" height="16" rx="2" fill="#fde68a" {...S} />
      <rect x="-8" y="-28" width="16" height="28" rx="2" fill="#92400e" {...S} />
      <circle cx="0" cy="-48" r="14" fill="#fff" {...S} strokeWidth={2} />
      {children}
    </g>
  );
}
const OtoHall = () => (
  <JanHut wall="#ede9fe" roof="#7c3aed">
    <path d="M-5 -42 V-55 L6 -58 V-45" fill="none" stroke="#4c1d95" strokeWidth="2.6" /><circle cx="-7" cy="-42" r="3.6" fill="#4c1d95" /><circle cx="4" cy="-45" r="3.6" fill="#4c1d95" />
  </JanHut>
);
const JikkenLab = () => (
  <JanHut wall="#ecfdf5" roof="#0d9488">
    <path d="M-3 -58 H3 V-51 L9 -39 H-9 L-3 -51 Z" fill="#e0f2fe" stroke="#4c1d95" strokeWidth="1.8" strokeLinejoin="round" /><path d="M-6 -45 H6 L9 -39 H-9 Z" fill="#f472b6" />
  </JanHut>
);
const KazuHall = () => (
  <JanHut wall="#fff7ed" roof="#ea580c">
    <text x="0" y="-43" fontSize="13" fontWeight="900" fill="#4c1d95" textAnchor="middle">123</text>
  </JanHut>
);
function MizuTower() {
  return (
    <g>
      {shadow(46)}
      <path d="M-30 0 L-22 -50 M30 0 L22 -50 M-27 -20 L24 -40 M27 -20 L-24 -40" stroke="#4c1d95" strokeWidth="5" fill="none" />
      <rect x="-9" y="-26" width="18" height="26" rx="2" fill="#92400e" {...S} />
      <rect x="-36" y="-92" width="72" height="44" rx="6" fill="#e0f2fe" {...S} />
      <path d="M-34 -72 q9 -6 17 0 t17 0 t17 0 t17 0 V-54 Q34 -50 30 -50 H-30 Q-34 -50 -34 -54 Z" fill="#38bdf8" />
      <path d="M-42 -92 L0 -116 L42 -92 Z" fill="#0284c7" {...S} />
      <path d="M-32 -98 L0 -116 L32 -98 Q20 -92 12 -102 Q0 -94 -12 -102 Q-20 -92 -32 -98 Z" fill="#fff" stroke="#4c1d95" strokeWidth="1.6" />
    </g>
  );
}
function DenkiCenter() {
  return (
    <g>
      {shadow(62)}
      <rect x="-54" y="-40" width="74" height="40" rx="3" fill="#fef9c3" {...S} />
      <rect x="-58" y="-48" width="82" height="10" rx="4" fill="#fff" {...S} />
      <rect x="-46" y="-30" width="18" height="14" rx="2" fill="#fde047" {...S} /><rect x="-22" y="-28" width="16" height="28" rx="2" fill="#475569" {...S} />
      <path d="M8 -34 L0 -20 H7 L2 -8 L15 -24 H8 L12 -34 Z" fill="#facc15" stroke="#4c1d95" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M38 0 L41 -78 H45 L48 0 Z" fill="#f8fafc" {...S} />
      <g transform="translate(43 -78)">{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-3 0 Q-7 -18 0 -36 Q5 -18 3 0 Z" fill="#fff" stroke="#4c1d95" strokeWidth="1.8" />)}<circle r="4" fill="#f97316" stroke="#4c1d95" strokeWidth="1.6" /></g>
    </g>
  );
}
function BouekiPort() {
  return (
    <g>
      {shadow(62)}
      <rect x="-56" y="-42" width="56" height="42" rx="3" fill="#fee2e2" {...S} />
      <path d="M-62 -42 L-28 -66 L6 -42 Z" fill="#b91c1c" {...S} /><path d="M-52 -49 L-28 -66 L-4 -49 Q-14 -44 -20 -54 Q-28 -46 -36 -54 Q-42 -44 -52 -49 Z" fill="#fff" stroke="#4c1d95" strokeWidth="1.6" />
      <rect x="-48" y="-30" width="16" height="13" rx="2" fill="#fde68a" {...S} /><rect x="-24" y="-28" width="16" height="28" rx="2" fill="#92400e" {...S} />
      {[['#38bdf8', 8, -16], ['#4ade80', 34, -16], ['#fb923c', 20, -32]].map(([c, x, y]) => <g key={c as string}><rect x={x} y={y} width="26" height="16" fill={c as string} {...S} /><path d={`M${Number(x) + 8} ${Number(y) + 3} v10 M${Number(x) + 17} ${Number(y) + 3} v10`} stroke="#4c1d95" strokeWidth="1.2" /></g>)}
      <path d="M60 0 V-70 H22 V-46" fill="none" stroke="#4c1d95" strokeWidth="8" /><path d="M60 0 V-70 H22" fill="none" stroke="#f59e0b" strokeWidth="4.5" /><path d="M22 -66 V-34" stroke="#475569" strokeWidth="2" />
    </g>
  );
}

const DRAW: Record<string, () => React.ReactNode> = {
  bd_otohall: OtoHall,
  bd_jikken: JikkenLab,
  bd_mizu: MizuTower,
  bd_kazu: KazuHall,
  bd_denki: DenkiCenter,
  bd_boueki: BouekiPort,
  bd_xtree: XmasTree,
  bd_kotatsu: SnowHut,
  bd_base: SpaceBase,
  bd_planet: Library,
  bd_rocket: Rocket,
  bd_imo: ImoCart,
  bd_arbor: Arbor,
  bd_zukei: ZukeiShop,
  bd_forest: ForestHut,
  bd_port: FishPort,
  bd_detective: DetectiveOffice,
  bd_tane: TaneLab,
  bd_house: House,
  bd_light: Lighthouse,
  bd_school: School,
  bd_wheel: Wheel,
  bd_observ: Observatory,
  bd_moon: MoonStand,
};

/** 建物の置き場所（割合）。さんばしは地面の絵として IslandStage で描く */
/** area＝建つ場所（なし＝main）。glow＝夜に光る ところ（足もとから dy、半径 r） */
export interface BuildingSpot { x: number; y: number; area?: 'main' | 'east' | 'nov' | 'jan'; glow?: { dy: number; r: number } }
export const BUILDING_SPOTS: Record<string, BuildingSpot> = {
  bd_house: { x: 0.2, y: 0.42 },
  bd_light: { x: 0.87, y: 0.43 },
  bd_school: { x: 0.64, y: 0.36 },
  bd_wheel: { x: 0.12, y: 0.66 },
  bd_observ: { x: 0.44, y: 0.32 },
  bd_moon: { x: 0.80, y: 0.80 },
  // となりの しま（east）。池（0.70,0.75）と 左の はしを よける
  bd_imo: { x: 0.36, y: 0.46, area: 'east', glow: { dy: -0.08, r: 55 } },
  bd_arbor: { x: 0.64, y: 0.42, area: 'east', glow: { dy: -0.06, r: 48 } },
  // 11月の島（さんばしの ボートで いく。たてものは ぜんぶ むりょう）
  bd_zukei: { x: 0.36, y: 0.46, area: 'nov', glow: { dy: -0.05, r: 46 } },
  bd_tane: { x: 0.64, y: 0.42, area: 'nov', glow: { dy: -0.05, r: 46 } },
  bd_forest: { x: 0.3, y: 0.76, area: 'nov', glow: { dy: -0.05, r: 44 } },
  bd_port: { x: 0.74, y: 0.78, area: 'nov', glow: { dy: -0.04, r: 50 } },
  bd_detective: { x: 0.5, y: 0.64, area: 'nov', glow: { dy: -0.05, r: 44 } },
  // 1月の島（11月の島と おなじ：ふねで いく・ぜんぶ むりょう）。みなとは 右下の 入り江の まえ
  bd_otohall: { x: 0.28, y: 0.46, area: 'jan', glow: { dy: -0.05, r: 46 } },
  bd_jikken: { x: 0.5, y: 0.42, area: 'jan', glow: { dy: -0.05, r: 46 } },
  bd_mizu: { x: 0.73, y: 0.46, area: 'jan', glow: { dy: -0.08, r: 46 } },
  bd_kazu: { x: 0.28, y: 0.77, area: 'jan', glow: { dy: -0.05, r: 46 } },
  bd_denki: { x: 0.51, y: 0.73, area: 'jan', glow: { dy: -0.04, r: 50 } },
  bd_boueki: { x: 0.74, y: 0.76, area: 'jan', glow: { dy: -0.04, r: 50 } },
  // うちゅうセット（east の した半分と みぎ。池・はしを よける）
  bd_base: { x: 0.26, y: 0.74, area: 'east', glow: { dy: -0.04, r: 50 } },
  bd_planet: { x: 0.48, y: 0.8, area: 'east', glow: { dy: -0.03, r: 55 } },
  bd_rocket: { x: 0.85, y: 0.5, area: 'east', glow: { dy: -0.13, r: 40 } },
  // 12月（east の あいている ところ。あとで ブラウザで ずれを みて なおす）
  bd_xtree: { x: 0.15, y: 0.46, area: 'east', glow: { dy: -0.1, r: 50 } },
  bd_kotatsu: { x: 0.87, y: 0.77, area: 'east', glow: { dy: -0.04, r: 48 } },
};
/** その場所に建つ 建物か */
export function spotInArea(id: string, area: string): boolean {
  const b = BUILDING_SPOTS[id];
  return !!b && (b.area ?? 'main') === area;
}

/** がっこうの前（教科キャラが集まる場所） */
export const SCHOOL_FRONT = { x: 0.64, y: 0.44 };

function BuildingSVGBase({ id }: { id: string }) {
  const D = DRAW[id];
  return D ? <>{D()}</> : null;
}

export const BuildingSVG = React.memo(BuildingSVGBase);
