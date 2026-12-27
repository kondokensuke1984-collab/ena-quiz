import React from 'react';

// 島に置ける家具。絵文字ではなくSVGにしてあるのは、影と奥行き（Yソート）を統一するため。

type Draw = (k: string) => React.ReactNode;

const S = { stroke: '#4c1d95', strokeWidth: 2.2, strokeLinejoin: 'round' as const };

const DRAWINGS: Record<string, Draw> = {
  fn_rug: () => (
    <g>
      <ellipse cx="0" cy="0" rx="34" ry="16" fill="#fca5a5" {...S} />
      <ellipse cx="0" cy="0" rx="22" ry="10" fill="#fecaca" />
      <ellipse cx="0" cy="0" rx="10" ry="4.5" fill="#fca5a5" />
    </g>
  ),
  fn_lamp: () => (
    <g>
      <ellipse cx="0" cy="2" rx="12" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-2.5" y="-30" width="5" height="30" rx="2.5" fill="#a16207" {...S} />
      <path d="M-13 -30 L13 -30 L9 -46 L-9 -46 Z" fill="#fca5a5" {...S} />
      <circle cx="0" cy="-38" r="3" fill="#fde68a" />
    </g>
  ),
  fn_tree: () => (
    <g>
      <ellipse cx="0" cy="2" rx="14" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-4 0 C-6 -20 -3 -40 2 -54 L7 -53 C2 -38 1 -19 3 0 Z" fill="#a16207" {...S} />
      <g fill="#4ade80" {...S}>
        <ellipse cx="-16" cy="-56" rx="18" ry="7" transform="rotate(-18 -16 -56)" />
        <ellipse cx="18" cy="-58" rx="18" ry="7" transform="rotate(16 18 -58)" />
        <ellipse cx="-8" cy="-66" rx="15" ry="6.5" transform="rotate(-48 -8 -66)" />
        <ellipse cx="12" cy="-68" rx="15" ry="6.5" transform="rotate(46 12 -68)" />
      </g>
      <circle cx="2" cy="-54" r="4.5" fill="#f59e0b" {...S} />
    </g>
  ),
  fn_bench: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-22" y="-16" width="44" height="7" rx="3" fill="#d97706" {...S} />
      <rect x="-22" y="-28" width="44" height="6" rx="3" fill="#d97706" {...S} />
      <rect x="-19" y="-9" width="5" height="9" rx="2" fill="#92400e" {...S} />
      <rect x="14" y="-9" width="5" height="9" rx="2" fill="#92400e" {...S} />
    </g>
  ),
  fn_flower: () => (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="7" fill="rgba(0,0,0,0.2)" />
      <path d="M-20 0 L-16 -12 L16 -12 L20 0 Z" fill="#a16207" {...S} />
      {[-10, 0, 10].map((x, i) => (
        <g key={x} transform={`translate(${x},${-18 - (i % 2) * 4})`}>
          {[0, 72, 144, 216, 288].map((d) => (
            <ellipse key={d} cx="0" cy="-4" rx="2.6" ry="4" fill={['#fb7185', '#fbbf24', '#f472b6'][i]} transform={`rotate(${d})`} />
          ))}
          <circle cx="0" cy="0" r="2" fill="#fef3c7" />
        </g>
      ))}
    </g>
  ),
  fn_tent: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="7" fill="rgba(0,0,0,0.2)" />
      <path d="M0 -42 L26 0 L-26 0 Z" fill="#60a5fa" {...S} />
      <path d="M0 -42 L10 0 L-10 0 Z" fill="#1e3a8a" {...S} />
      <path d="M-4 0 L0 -18 L4 0 Z" fill="#bfdbfe" />
    </g>
  ),
  fn_fire: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-16 0 L16 -6 M-16 -6 L16 0" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 -34 C8 -24 12 -16 8 -8 C5 -2 -5 -2 -8 -8 C-12 -16 -8 -24 0 -34 Z" fill="#fb923c" {...S} />
      <path d="M0 -22 C4 -16 5 -12 3 -8 C1 -5 -1 -5 -3 -8 C-5 -12 -4 -16 0 -22 Z" fill="#fde047" />
    </g>
  ),
  fn_swing: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-22 0 L-8 -40 L8 -40 L22 0" fill="none" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M-8 -40 L8 -40" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M-7 -40 L-7 -16 M7 -40 L7 -16" stroke="#a16207" strokeWidth="2.4" />
      <rect x="-11" y="-17" width="22" height="5" rx="2.5" fill="#f59e0b" {...S} />
    </g>
  ),
  fn_sign: () => (
    <g>
      <ellipse cx="0" cy="2" rx="12" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-2.5" y="-26" width="5" height="26" rx="2" fill="#92400e" {...S} />
      <rect x="-20" y="-40" width="40" height="18" rx="4" fill="#fde68a" {...S} />
      <path d="M-13 -33 h26 M-13 -28 h18" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  fn_mill: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="7" fill="rgba(0,0,0,0.2)" />
      <path d="M-15 0 L-10 -40 L10 -40 L15 0 Z" fill="#fef3c7" {...S} />
      <rect x="-5" y="-14" width="10" height="14" rx="2" fill="#92400e" {...S} />
      <g style={{ animation: 'mill-spin 6s linear infinite', transformOrigin: '0px -44px' }}>
        {[0, 90, 180, 270].map((d) => (
          <path key={d} d="M0 -44 L5 -62 L-5 -62 Z" fill="#f87171" {...S} transform={`rotate(${d} 0 -44)`} />
        ))}
      </g>
      <circle cx="0" cy="-44" r="3.5" fill="#fbbf24" {...S} />
    </g>
  ),
  // ── おうちの中の かぐ ──
  in_bed: () => (
    <g>
      <ellipse cx="0" cy="2" rx="34" ry="7" fill="rgba(0,0,0,0.18)" />
      <rect x="-32" y="-26" width="64" height="24" rx="4" fill="#93c5fd" {...S} />
      <rect x="-34" y="-42" width="10" height="42" rx="3" fill="#b45309" {...S} />
      <rect x="24" y="-32" width="10" height="32" rx="3" fill="#b45309" {...S} />
      <rect x="-24" y="-32" width="18" height="10" rx="4" fill="#fff" {...S} />
      <path d="M-4 -26 L24 -26 L24 -8 L-4 -8 Z" fill="#fca5a5" {...S} />
    </g>
  ),
  in_desk: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.18)" />
      <rect x="-28" y="-30" width="56" height="8" rx="2" fill="#d97706" {...S} />
      <path d="M-24 -22 L-24 0 M24 -22 L24 0" stroke="#4c1d95" strokeWidth="4" strokeLinecap="round" />
      <rect x="-18" y="-40" width="14" height="10" fill="#60a5fa" {...S} />
      <rect x="-2" y="-44" width="12" height="14" fill="#f87171" {...S} />
      <circle cx="18" cy="-38" r="7" fill="#fde047" {...S} />
    </g>
  ),
  in_shelf: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(0,0,0,0.18)" />
      <rect x="-20" y="-56" width="40" height="56" rx="3" fill="#b45309" {...S} />
      <path d="M-20 -38 L20 -38 M-20 -20 L20 -20" stroke="#4c1d95" strokeWidth="2" />
      {[[-16, -54, '#f87171'], [-9, -54, '#60a5fa'], [-2, -54, '#34d399'], [6, -36, '#fbbf24'], [-14, -36, '#a78bfa'], [-6, -18, '#f472b6'], [4, -18, '#60a5fa']].map(([x, y, c], i) => (
        <rect key={i} x={x as number} y={y as number} width="6" height="15" fill={c as string} />
      ))}
    </g>
  ),
  in_bear: () => (
    <g>
      <ellipse cx="0" cy="2" rx="14" ry="4" fill="rgba(0,0,0,0.18)" />
      <circle cx="-8" cy="-26" r="5" fill="#d97706" {...S} />
      <circle cx="8" cy="-26" r="5" fill="#d97706" {...S} />
      <ellipse cx="0" cy="-8" rx="12" ry="10" fill="#d97706" {...S} />
      <circle cx="0" cy="-20" r="10" fill="#f59e0b" {...S} />
      <circle cx="-3" cy="-21" r="1.5" fill="#4c1d95" />
      <circle cx="3" cy="-21" r="1.5" fill="#4c1d95" />
      <path d="M-6 -12 L6 -12 L0 -8 Z" fill="#f43f5e" />
    </g>
  ),
  in_plant: () => (
    <g>
      <ellipse cx="0" cy="2" rx="12" ry="4" fill="rgba(0,0,0,0.18)" />
      <path d="M-10 -14 L10 -14 L7 0 L-7 0 Z" fill="#fb923c" {...S} />
      <g fill="#4ade80" {...S}>
        <ellipse cx="-7" cy="-24" rx="5" ry="11" transform="rotate(-25 -7 -24)" />
        <ellipse cx="7" cy="-24" rx="5" ry="11" transform="rotate(25 7 -24)" />
        <ellipse cx="0" cy="-30" rx="5" ry="13" />
      </g>
    </g>
  ),
  in_carpet: () => (
    <g>
      <ellipse cx="0" cy="0" rx="40" ry="14" fill="#c4b5fd" {...S} />
      <ellipse cx="0" cy="0" rx="28" ry="9" fill="#ddd6fe" />
      <ellipse cx="0" cy="0" rx="14" ry="4.5" fill="#c4b5fd" />
    </g>
  ),

  // ── まよいの森の ごほうび ──
  fn_forest: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-14" y="-10" width="28" height="10" rx="2" fill="#78350f" {...S} />
      <path d="M0 -58 L14 -34 L7 -34 L17 -18 L-17 -18 L-7 -34 L-14 -34 Z" fill="#22c55e" {...S} />
      <rect x="-3" y="-18" width="6" height="8" fill="#92400e" />
      <path d="M0 -66 l2.5 5 5.5 0.5 -4 3.5 1.2 5.5 -5.2 -3 -5.2 3 1.2 -5.5 -4 -3.5 5.5 -0.5 z" fill="#fde047" {...S} strokeWidth={1.4} />
    </g>
  ),

  fn_castle: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-28" y="-8" width="56" height="8" rx="2" fill="#a16207" {...S} />
      <rect x="-22" y="-34" width="44" height="26" fill="#d6d3d1" {...S} />
      <path d="M-22 -34 v-5 h6 v5 h5 v-5 h6 v5 h6 v-5 h6 v5 h5 v-5 h6 v5" fill="#d6d3d1" {...S} strokeWidth={1.6} />
      <rect x="-8" y="-54" width="16" height="20" fill="#e7e5e4" {...S} />
      <path d="M-11 -54 L0 -68 L11 -54 Z" fill="#2563eb" {...S} />
      <rect x="-28" y="-44" width="10" height="36" fill="#e7e5e4" {...S} />
      <rect x="18" y="-44" width="10" height="36" fill="#e7e5e4" {...S} />
      <path d="M-30 -44 L-23 -54 L-16 -44 Z M16 -44 L23 -54 L30 -44 Z" fill="#dc2626" {...S} />
      <path d="M-5 -8 v-10 a5 5 0 0 1 10 0 v10 Z" fill="#78350f" />
      <path d="M0 -68 v-8 l8 3 -8 3" fill="#22c55e" stroke="#4c1d95" strokeWidth="1.2" />
      <path d="M-14 -24 l1.5 3 3.2 .4 -2.4 2.2 .6 3.2 -2.9 -1.6 -2.9 1.6 .6 -3.2 -2.4 -2.2 3.2 -.4 z" fill="#fde047" />
    </g>
  ),

  // ── 名探偵あんりの ごほうび ──
  fn_birthday_yusei_2026: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="9" fill="rgba(0,0,0,0.2)" />
      <path d="M-26 -18 V-2 C-26 6 26 6 26 -2 V-18 Z" fill="#fde68a" {...S} />
      <path d="M-26 -14 q6 8 13 0 q6 8 13 0 q6 8 13 0 q6 8 13 0 V-20 H-26 Z" fill="#fff" />
      <ellipse cx="0" cy="-18" rx="26" ry="9" fill="#fff" {...S} />
      {[-14, 0, 14].map((x) => (
        <g key={x}>
          <rect x={x - 1.8} y="-34" width="3.6" height="15" rx="1.5" fill="#f472b6" />
          <path d={`M${x} -43 q5 5 0 9 q-5 -4 0 -9`} fill="#f59e0b" />
        </g>
      ))}
      <circle cx="-8" cy="-15" r="3" fill="#ef4444" />
      <circle cx="9" cy="-14" r="3" fill="#ef4444" />
    </g>
  ),
  fn_detective: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-3" y="-30" width="6" height="30" fill="#78350f" {...S} strokeWidth={1.4} />
      <rect x="-28" y="-62" width="56" height="34" rx="5" fill="#1e1b4b" {...S} />
      <text x="0" y="-48" fontSize="9" fontWeight="900" textAnchor="middle" fill="#fde68a">たんてい</text>
      <text x="0" y="-36" fontSize="9" fontWeight="900" textAnchor="middle" fill="#fde68a">じむしょ</text>
      <g transform="translate(20 -66)">
        <circle r="8" fill="#e0f2fe" fillOpacity="0.85" stroke="#b45309" strokeWidth="2.6" />
        <path d="M5 6 L11 13" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </g>
  ),

  // ── ねんがじょう だいさくせんの ごほうび（まるい ポスト） ──
  fn_redpost: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-15" y="-6" width="30" height="7" rx="2" fill="#991b1b" {...S} />
      <rect x="-12" y="-46" width="24" height="41" fill="#dc2626" {...S} />
      <rect x="-9" y="-45" width="4" height="39" fill="#f87171" opacity="0.7" />
      <path d="M-15 -46 a15 11 0 0 1 30 0 z" fill="#ef4444" {...S} />
      <rect x="-16" y="-48" width="32" height="4.5" rx="2" fill="#b91c1c" {...S} strokeWidth={1.4} />
      <rect x="-8" y="-40" width="16" height="3.6" rx="1" fill="#1f2937" />
      <path d="M-5 -31 h10 M-5 -27 h10 M0 -27 v8" stroke="#fff" strokeWidth="2.4" fill="none" />
      <rect x="-7" y="-16" width="14" height="8" rx="1" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1" />
    </g>
  ),

  // ── サンタの おもちゃこうじょうの ごほうび ──
  fn_toybox: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-20" y="-22" width="40" height="22" rx="2" fill="#dc2626" {...S} />
      <rect x="-20" y="-22" width="40" height="5" fill="#16a34a" {...S} strokeWidth={1.2} />
      <path d="M-4 -22 v22 M4 -22 v22" stroke="#fde047" strokeWidth="2" />
      <circle cx="-8" cy="-30" r="6" fill="#b45309" {...S} strokeWidth={1.2} />
      <circle cx="-12" cy="-35" r="2.4" fill="#b45309" {...S} strokeWidth={1} />
      <circle cx="-4" cy="-35" r="2.4" fill="#b45309" {...S} strokeWidth={1} />
      <circle cx="-10" cy="-31" r="0.9" fill="#111" /><circle cx="-6" cy="-31" r="0.9" fill="#111" />
      <rect x="4" y="-36" width="10" height="14" rx="1" fill="#3b82f6" {...S} strokeWidth={1.2} transform="rotate(12 9 -29)" />
      <circle cx="9" cy="-29" r="2" fill="#fde047" transform="rotate(12 9 -29)" />
    </g>
  ),
  fn_toytrain: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-30 0 h60" stroke="#78350f" strokeWidth="2" />
      <rect x="-26" y="-18" width="22" height="13" rx="2" fill="#16a34a" {...S} />
      <rect x="-2" y="-22" width="16" height="17" rx="2" fill="#dc2626" {...S} />
      <rect x="2" y="-19" width="8" height="6" fill="#fef9c3" {...S} strokeWidth={1} />
      <rect x="14" y="-14" width="12" height="9" rx="2" fill="#dc2626" {...S} />
      <rect x="18" y="-24" width="5" height="10" fill="#1f2937" {...S} strokeWidth={1.2} />
      <circle cx="21" cy="-30" r="3" fill="#e5e7eb" /><circle cx="25" cy="-35" r="2.4" fill="#f3f4f6" />
      {[-21, -9, 3, 20].map((x) => <circle key={x} cx={x} cy="-4" r="4" fill="#1f2937" stroke="#fde047" strokeWidth="1.4" />)}
      <path d="M-24 -18 l6 -6 l6 6" fill="#fde047" {...S} strokeWidth={1} />
    </g>
  ),
  fn_toyfactory: () => (
    <g>
      <ellipse cx="0" cy="2" rx="32" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-28 0 V-24 L-18 -32 V-24 L-8 -32 V-24 L2 -32 V-24 H28 V0 Z" fill="#b91c1c" {...S} />
      <rect x="14" y="-48" width="8" height="24" fill="#57534e" {...S} />
      <circle cx="18" cy="-54" r="4" fill="#f3f4f6" /><circle cx="23" cy="-60" r="3" fill="#f9fafb" />
      <rect x="-22" y="-16" width="8" height="8" fill="#fde047" {...S} strokeWidth={1} />
      <rect x="-8" y="-16" width="8" height="8" fill="#fde047" {...S} strokeWidth={1} />
      <rect x="8" y="-14" width="10" height="14" fill="#166534" {...S} strokeWidth={1.2} />
      <path d="M-28 -24 H28" stroke="#fef9c3" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="0" cy="-40" r="6" fill="#94a3b8" stroke="#334155" strokeWidth="1.4" strokeDasharray="2.2 1.6" />
      <circle cx="0" cy="-40" r="2" fill="#e2e8f0" />
      <path d="M-26 -36 l3 -6 l3 6 l-6 -3.5 h6 z" fill="#fde047" />
    </g>
  ),

  // ── あきの しゅうかくさいの ごほうび ──
  fn_inamura: () => (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-18 0 Q-19 -26 0 -34 Q19 -26 18 0 Z" fill="#eab308" {...S} />
      <path d="M-12 -4 Q-12 -22 0 -28 M0 -2 V-30 M12 -4 Q12 -22 0 -28" fill="none" stroke="#a16207" strokeWidth="1.3" />
      <path d="M-9 -34 Q0 -50 9 -34 Z" fill="#facc15" {...S} />
      <path d="M0 -46 q-6 -6 -3 -12 M0 -46 q6 -6 3 -12 M0 -46 v-12" stroke="#ca8a04" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <rect x="-19" y="-14" width="38" height="4" rx="2" fill="#92400e" />
    </g>
  ),
  fn_mikoshi: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-30" y="-12" width="60" height="5" rx="2" fill="#78350f" {...S} />
      <rect x="-14" y="-32" width="28" height="22" fill="#b91c1c" {...S} />
      <rect x="-9" y="-28" width="18" height="14" fill="#fde68a" {...S} strokeWidth={1.2} />
      <text x="0" y="-18" fontSize="9" textAnchor="middle">🌾</text>
      <path d="M-22 -32 Q0 -46 22 -32 Z" fill="#1f2937" {...S} />
      <path d="M0 -44 l-3 -6 3 -5 3 5 Z" fill="#facc15" {...S} strokeWidth={1.2} />
      <circle cx="-22" cy="-30" r="2.4" fill="#facc15" />
      <circle cx="22" cy="-30" r="2.4" fill="#facc15" />
    </g>
  ),
  fn_yagura: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-22 0 L-16 -40 M22 0 L16 -40 M-20 -14 L20 -14 M-19 -26 L19 -26" stroke="#92400e" strokeWidth="3" />
      <rect x="-22" y="-46" width="44" height="7" fill="#fef3c7" {...S} />
      <path d="M-22 -46 h44" stroke="#dc2626" strokeWidth="2" />
      <ellipse cx="0" cy="-54" rx="9" ry="8" fill="#b45309" {...S} />
      <ellipse cx="0" cy="-54" rx="5" ry="6" fill="#fde68a" />
      <path d="M-34 -50 Q0 -40 34 -50" fill="none" stroke="#475569" strokeWidth="0.8" />
      {[-26, -13, 13, 26].map((x) => (
        <ellipse key={x} cx={x} cy={-46 + Math.abs(x) * 0.12} rx="3.2" ry="4" fill="#f87171" stroke="#7f1d1d" strokeWidth="0.8" />
      ))}
    </g>
  ),

  // ── しょくぶつ ずかんの ごほうび ──
  fn_planter: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-26" y="-22" width="52" height="5" rx="2" fill="#a16207" {...S} />
      <rect x="-22" y="-17" width="4" height="17" fill="#92400e" />
      <rect x="18" y="-17" width="4" height="17" fill="#92400e" />
      {[-15, 0, 15].map((x, i) => (
        <g key={x} transform={`translate(${x} -22)`}>
          <path d="M-7 0 L-5 -12 L5 -12 L7 0 Z" fill="#c2410c" {...S} strokeWidth={1.4} />
          <path d={i === 1 ? 'M0 -12 L0 -26' : 'M0 -12 L0 -20'} stroke="#15803d" strokeWidth="2.4" />
          <ellipse cx="-4" cy={i === 1 ? -22 : -18} rx="4" ry="2.4" fill="#22c55e" />
          <ellipse cx="4" cy={i === 1 ? -24 : -19} rx="4" ry="2.4" fill="#22c55e" />
          {i === 1 && <circle cx="0" cy="-28" r="3.5" fill="#f472b6" {...S} strokeWidth={1.2} />}
        </g>
      ))}
    </g>
  ),
  fn_greenhouse: () => (
    <g>
      <ellipse cx="0" cy="2" rx="34" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-32 0 L-32 -30 Q0 -58 32 -30 L32 0 Z" fill="#e0f2fe" fillOpacity="0.8" {...S} />
      <path d="M-16 0 L-16 -44 M0 0 L0 -48 M16 0 L16 -44 M-32 -18 L32 -18" stroke="#94a3b8" strokeWidth="1.6" fill="none" />
      <path d="M-26 -4 q2 -12 6 -14 M-8 -4 q-2 -10 2 -16 M10 -4 q3 -10 8 -12" stroke="#16a34a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="-20" cy="-18" r="3" fill="#f43f5e" />
      <circle cx="18" cy="-16" r="3" fill="#facc15" />
      <path d="M-24 -34 l10 -8" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
  ),

  // ── つりの ずかんの ごほうび ──
  fn_fishsign: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-3" y="-34" width="6" height="34" fill="#92400e" {...S} />
      <path d="M-24 -52 Q-4 -66 14 -52 L26 -60 L26 -40 L14 -48 Q-4 -34 -24 -48 Z" fill="#38bdf8" {...S} />
      <circle cx="-14" cy="-51" r="2.5" fill="#1e1b4b" />
    </g>
  ),
  fn_aquarium: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-26" y="-8" width="52" height="8" rx="2" fill="#78350f" {...S} />
      <rect x="-24" y="-44" width="48" height="36" rx="4" fill="#7dd3fc" fillOpacity="0.85" {...S} />
      <path d="M-20 -10 q4 -10 0 -18 M18 -10 q-4 -8 0 -14" stroke="#16a34a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g className="crop-bob">
        <path d="M-8 -28 q8 -8 14 0 q-6 8 -14 0 z M6 -28 l6 -5 l0 10 z" fill="#fb923c" />
        <circle cx="-4" cy="-29" r="1.4" fill="#1e1b4b" />
      </g>
      <circle cx="10" cy="-36" r="2" fill="#fff" opacity="0.8" />
    </g>
  ),

  fn_fishboat: () => (
    <g>
      <ellipse cx="0" cy="3" rx="34" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-34 -14 L34 -14 L24 2 L-24 2 Z" fill="#b45309" {...S} />
      <path d="M-30 -10 L30 -10" stroke="#fde68a" strokeWidth="2.5" />
      <rect x="-2" y="-62" width="4" height="48" fill="#78350f" {...S} strokeWidth="1.5" />
      <path d="M3 -60 L30 -20 L3 -20 Z" fill="#fff" {...S} />
      <path d="M-3 -54 L-22 -20 L-3 -20 Z" fill="#fca5a5" {...S} />
      <path d="M-2 -62 l14 -5 l-14 -4 z" fill="#ef4444" />
      <path d="M-26 -14 l-10 -22" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      <path d="M-36 -36 q-4 16 2 24" stroke="#94a3b8" strokeWidth="1" fill="none" />
    </g>
  ),
  fn_whalefount: () => (
    <g>
      <ellipse cx="0" cy="-4" rx="36" ry="12" fill="#a8a29e" {...S} />
      <ellipse cx="0" cy="-5" rx="30" ry="8" fill="#38bdf8" />
      <path d="M-22 -10 q0 -22 22 -22 q20 0 22 14 q2 8 -6 8 l-38 0 z" fill="#3b82f6" {...S} />
      <path d="M-20 -12 q10 6 26 2" stroke="#bfdbfe" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M20 -18 l12 -10 l-2 10 l8 2 z" fill="#3b82f6" {...S} strokeWidth="1.5" />
      <circle cx="-10" cy="-20" r="2" fill="#1e1b4b" />
      <g className="crop-bob">
        <path d="M-4 -32 q-2 -14 -10 -18 M-4 -32 q0 -16 0 -22 M-4 -32 q2 -14 10 -18" stroke="#7dd3fc" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="-14" cy="-50" r="2.5" fill="#bae6fd" />
        <circle cx="6" cy="-50" r="2.5" fill="#bae6fd" />
        <circle cx="-4" cy="-55" r="2.5" fill="#bae6fd" />
      </g>
    </g>
  ),

  // ── けんびきょうの プランクトンずかんの ごほうび ──
  fn_medaka: () => (
    <g>
      <ellipse cx="0" cy="-6" rx="34" ry="14" fill="#a8a29e" {...S} />
      <ellipse cx="0" cy="-7" rx="28" ry="10" fill="#38bdf8" />
      <ellipse cx="-8" cy="-10" rx="10" ry="3" fill="#bae6fd" opacity="0.7" />
      <g className="crop-bob">
        <path d="M-10 -6 q5 -4 10 0 q-5 4 -10 0 z l-4 -3 0 6 z" fill="#fb923c" />
        <path d="M8 -9 q4 -3 8 0 q-4 3 -8 0 z l-3 -2 0 4 z" fill="#fdba74" />
      </g>
      <path d="M22 -12 q2 -16 -2 -24 M26 -10 q4 -12 2 -18" stroke="#16a34a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="-20" cy="-4" r="4" fill="#4ade80" {...S} strokeWidth="1.2" />
    </g>
  ),

  // ── 星座ずかん・おだんごお供えの ごほうび ──
  fn_starsign: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-3" y="-34" width="6" height="34" fill="#92400e" {...S} />
      <rect x="-22" y="-58" width="44" height="26" rx="4" fill="#312e81" {...S} />
      <path d="M0 -55 l3 7 7 0.7 -5.3 4.6 1.6 7.2 -6.3 -4 -6.3 4 1.6 -7.2 -5.3 -4.6 7 -0.7 z" fill="#fde047" {...S} strokeWidth={1.4} />
    </g>
  ),
  fn_stardome: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="7" fill="rgba(0,0,0,0.2)" />
      <rect x="-28" y="-10" width="56" height="10" rx="2" fill="#78350f" {...S} />
      <path d="M-26 -10 a26 26 0 0 1 52 0 Z" fill="#312e81" fillOpacity="0.9" {...S} />
      <circle cx="-10" cy="-24" r="1.6" fill="#fff" />
      <circle cx="8" cy="-30" r="1.6" fill="#fff" />
      <circle cx="2" cy="-18" r="1.2" fill="#fff" opacity="0.8" />
      <circle cx="14" cy="-14" r="1.2" fill="#fff" opacity="0.8" />
    </g>
  ),
  fn_moonrabbit: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <ellipse cx="0" cy="-4" rx="10" ry="4" fill="#a16207" {...S} />
      <ellipse cx="0" cy="-16" rx="11" ry="12" fill="#fff" {...S} />
      <ellipse cx="-5" cy="-34" rx="3" ry="10" fill="#fff" {...S} transform="rotate(-12 -5 -34)" />
      <ellipse cx="5" cy="-34" rx="3" ry="10" fill="#fff" {...S} transform="rotate(12 5 -34)" />
      <circle cx="-4" cy="-17" r="1.4" fill="#1e1b4b" />
      <circle cx="4" cy="-17" r="1.4" fill="#1e1b4b" />
      <ellipse cx="0" cy="-13" rx="2" ry="1.3" fill="#f9a8d4" />
    </g>
  ),
  // ── うちゅうりょこうの ごほうび ──
  fn_moonrock: () => (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-18" y="-8" width="36" height="8" rx="2" fill="#475569" {...S} />
      <path d="M-14 -8 Q-16 -22 -4 -26 Q10 -30 14 -18 Q17 -10 12 -8 Z" fill="#9ca3af" {...S} />
      <circle cx="-4" cy="-17" r="3" fill="#6b7280" />
      <circle cx="6" cy="-20" r="2" fill="#6b7280" />
      <circle cx="4" cy="-12" r="1.6" fill="#6b7280" />
    </g>
  ),
  fn_rocketmini: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-12 0 L-6 -14 L-6 0 Z M12 0 L6 -14 L6 0 Z" fill="#ef4444" {...S} />
      <path d="M-7 -2 L-7 -36 Q0 -52 7 -36 L7 -2 Z" fill="#f8fafc" {...S} />
      <path d="M-6 -38 Q0 -52 6 -38 Z" fill="#ef4444" {...S} strokeWidth={1.6} />
      <circle cx="0" cy="-24" r="3.6" fill="#7dd3fc" {...S} strokeWidth={1.6} />
    </g>
  ),

  // ── まいにちスタンプの ごほうび ──
  fn_trophy: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-12" y="-10" width="24" height="10" rx="2" fill="#7c3aed" {...S} />
      <rect x="-3" y="-20" width="6" height="10" fill="#fbbf24" {...S} />
      <path d="M-13 -44 L13 -44 Q13 -20 0 -20 Q-13 -20 -13 -44 Z" fill="#fbbf24" {...S} />
      <path d="M-13 -40 Q-22 -40 -20 -32 Q-18 -26 -11 -28 M13 -40 Q22 -40 20 -32 Q18 -26 11 -28" fill="none" {...S} />
      <path d="M0 -38 l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0 z" fill="#fff7ed" />
    </g>
  ),
  fn_fountain: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="8" fill="rgba(0,0,0,0.2)" />
      <ellipse cx="0" cy="-4" rx="28" ry="9" fill="#cbd5e1" {...S} />
      <ellipse cx="0" cy="-6" rx="22" ry="6" fill="#7dd3fc" />
      <rect x="-4" y="-30" width="8" height="24" fill="#e2e8f0" {...S} />
      <ellipse cx="0" cy="-30" rx="12" ry="4" fill="#cbd5e1" {...S} />
      <g style={{ animation: 'fountain-jet 1.2s ease-in-out infinite', transformOrigin: '0px -30px' }}>
        <path d="M0 -32 Q-8 -52 -16 -34 M0 -32 Q8 -52 16 -34 M0 -32 L0 -54" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  ),

  // ── 月ごとの スタンプの ごほうび（10〜12月）──
  fn_lantern: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <ellipse cx="0" cy="-13" rx="17" ry="14" fill="#fb923c" {...S} />
      <path d="M-6 -26 Q0 -30 6 -26 M-9 -24 Q-10 -13 -8 -1 M9 -24 Q10 -13 8 -1" fill="none" stroke="#c2410c" strokeWidth="1.6" />
      <rect x="-2" y="-33" width="4" height="7" rx="1.5" fill="#65a30d" {...S} />
      <path d="M-9 -17 l4 -5 4 5 z M1 -17 l4 -5 4 5 z" fill="#fde047" />
      <path d="M-9 -9 Q0 -3 9 -9 L6 -7 L3 -9 L0 -6 L-3 -9 L-6 -7 Z" fill="#fde047" />
    </g>
  ),
  fn_imosign: () => (
    <g>
      <ellipse cx="0" cy="2" rx="14" ry="4" fill="rgba(0,0,0,0.2)" />
      <rect x="-2" y="-30" width="4" height="32" fill="#92400e" {...S} />
      <rect x="-20" y="-52" width="40" height="26" rx="4" fill="#fff7ed" {...S} />
      <ellipse cx="-8" cy="-39" rx="7" ry="4.5" fill="#be185d" {...S} strokeWidth={1.4} transform="rotate(-20 -8 -39)" />
      <text x="7" y="-35" fontSize="10" fontWeight="900" textAnchor="middle" fill="#c2410c">いも</text>
      <path d="M-12 -54 q-3 -6 1 -10 M-4 -54 q3 -7 -1 -12" fill="none" stroke="#a8a29e" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  ),
  fn_imokama: () => (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-20 0 L-20 -22 Q0 -36 20 -22 L20 0 Z" fill="#a8a29e" {...S} />
      <path d="M-10 0 L-10 -10 Q0 -18 10 -10 L10 0 Z" fill="#1c1917" {...S} strokeWidth={1.6} />
      <path d="M-6 0 Q-4 -8 0 -12 Q4 -8 6 0 Z" fill="#f97316" />
      <path d="M-3 0 Q0 -6 3 0 Z" fill="#fde047" />
      {[[-14, -18], [-4, -27], [8, -26], [15, -16]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#78716c" />)}
      <rect x="6" y="-44" width="7" height="14" fill="#78716c" {...S} />
      <path d="M9 -46 q-4 -7 1 -12" fill="none" stroke="#d6d3d1" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  fn_scarecrow: () => (
    <g>
      <ellipse cx="0" cy="2" rx="12" ry="4" fill="rgba(0,0,0,0.2)" />
      <rect x="-2" y="-50" width="4" height="52" fill="#a16207" {...S} />
      <rect x="-22" y="-36" width="44" height="4" rx="2" fill="#a16207" {...S} />
      <path d="M-12 -34 L12 -34 L9 -14 L-9 -14 Z" fill="#60a5fa" {...S} />
      <path d="M-22 -34 l-4 5 M-22 -34 l-5 0 M22 -34 l4 5 M22 -34 l5 0" stroke="#eab308" strokeWidth="2" />
      <circle cx="0" cy="-44" r="8" fill="#fef3c7" {...S} />
      <path d="M-13 -48 L13 -48 L7 -52 Q0 -60 -7 -52 Z" fill="#fbbf24" {...S} />
      <circle cx="-3" cy="-44" r="1.3" fill="#1e1b4b" />
      <circle cx="3" cy="-44" r="1.3" fill="#1e1b4b" />
      <path d="M-3 -40 Q0 -38 3 -40" fill="none" stroke="#1e1b4b" strokeWidth="1.2" />
    </g>
  ),
  fn_giftpile: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-22" y="-14" width="20" height="16" rx="2" fill="#ef4444" {...S} />
      <rect x="-13" y="-14" width="3" height="16" fill="#fde047" />
      <rect x="2" y="-12" width="20" height="14" rx="2" fill="#22c55e" {...S} />
      <rect x="10" y="-12" width="3" height="14" fill="#fef3c7" />
      <rect x="-10" y="-30" width="18" height="16" rx="2" fill="#3b82f6" {...S} />
      <rect x="-2" y="-30" width="3" height="16" fill="#fde047" />
      <path d="M-0.5 -30 q-7 -8 -9 -2 q2 4 9 2 q7 -8 9 -2 q-2 4 -9 2" fill="#fde047" stroke="#4c1d95" strokeWidth="1.4" />
    </g>
  ),
  fn_snowdome: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-16 0 L-13 -8 L13 -8 L16 0 Z" fill="#92400e" {...S} />
      <circle cx="0" cy="-22" r="16" fill="#e0f2fe" fillOpacity="0.85" {...S} />
      <path d="M0 -34 L-7 -18 L7 -18 Z" fill="#16a34a" stroke="#4c1d95" strokeWidth="1.4" />
      <rect x="-1.5" y="-18" width="3" height="4" fill="#92400e" />
      <circle cx="0" cy="-35" r="1.8" fill="#fde047" />
      {[[-9, -28], [8, -30], [-6, -14], [10, -16], [3, -25]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="#fff" />
      ))}
      <path d="M-9 -31 Q-6 -35 -2 -36" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  fn_snowfamily: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="6" fill="rgba(0,0,0,0.2)" />
      <circle cx="-10" cy="-10" r="11" fill="#f8fafc" {...S} />
      <circle cx="-10" cy="-28" r="8" fill="#f8fafc" {...S} />
      <path d="M-18 -34 L-16 -44 L-4 -44 L-2 -34 Z" fill="#94a3b8" {...S} />
      <path d="M-10 -28 L-3 -27 L-10 -25 Z" fill="#f97316" />
      <circle cx="-13" cy="-30" r="1.2" fill="#1e1b4b" />
      <circle cx="-7" cy="-30" r="1.2" fill="#1e1b4b" />
      <path d="M-18 -21 Q-10 -17 -2 -21" fill="none" stroke="#ef4444" strokeWidth="3" />
      <circle cx="12" cy="-6" r="7" fill="#f8fafc" {...S} />
      <circle cx="12" cy="-18" r="5.5" fill="#f8fafc" {...S} />
      <path d="M7 -21 Q12 -28 17 -21 Z" fill="#8b5cf6" {...S} />
      <circle cx="10" cy="-19" r="1" fill="#1e1b4b" />
      <circle cx="14" cy="-19" r="1" fill="#1e1b4b" />
      <path d="M7 -13 Q12 -10 17 -13" fill="none" stroke="#3b82f6" strokeWidth="2.4" />
    </g>
  ),
  fn_kamakura: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-24 0 Q-24 -34 0 -34 Q24 -34 24 0 Z" fill="#f8fafc" {...S} />
      <path d="M-10 0 Q-10 -18 0 -18 Q10 -18 10 0 Z" fill="#7c2d12" {...S} />
      <path d="M-7 0 Q-7 -14 0 -14 Q7 -14 7 0 Z" fill="#fbbf24" opacity="0.85" />
      <path d="M-16 -26 Q-8 -31 2 -31" fill="none" stroke="#e0f2fe" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  fn_leafpile: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-22 0 Q-20 -18 -6 -22 Q0 -30 8 -22 Q22 -18 22 0 Z" fill="#f59e0b" {...S} />
      {[[-12, -8, '#ef4444'], [2, -14, '#f97316'], [12, -6, '#dc2626'], [-2, -4, '#fbbf24']].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="5" fill={c as string} stroke="#4c1d95" strokeWidth="1.4" />
      ))}
      <path d="M16 -20 l4 -4 1 5 z" fill="#ef4444" />
    </g>
  ),
  fn_teaset: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-22" y="-16" width="44" height="4" rx="2" fill="#92400e" {...S} />
      <rect x="-18" y="-12" width="4" height="12" fill="#92400e" />
      <rect x="14" y="-12" width="4" height="12" fill="#92400e" />
      <path d="M-14 -17 Q-14 -30 -2 -30 Q10 -30 10 -17 Z" fill="#fef3c7" {...S} />
      <path d="M10 -26 q8 0 8 6 q0 5 -8 5" fill="none" stroke="#4c1d95" strokeWidth="2.2" />
      <path d="M-8 -34 q-3 -6 1 -9 M0 -34 q3 -7 -1 -10" fill="none" stroke="#a8a29e" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  ),
  fn_wd_tar: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-18 -4 Q-24 -22 -18 -40 L18 -40 Q24 -22 18 -4 Q0 2 -18 -4 Z" fill="#d6a85f" {...S} />
      <ellipse cx="0" cy="-40" rx="18" ry="6" fill="#f3d59b" {...S} />
      <path d="M-21 -14 Q0 -8 21 -14 M-21 -30 Q0 -24 21 -30" fill="none" stroke="#7c4a1d" strokeWidth="3" />
      <path d="M-8 -37 v32 M0 -36 v34 M8 -37 v32" stroke="#b9853b" strokeWidth="1.2" />
    </g>
  ),
  fn_wd_bench: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-24" y="-18" width="48" height="8" rx="2" fill="#d6a85f" {...S} />
      <rect x="-24" y="-40" width="48" height="6" rx="2" fill="#d6a85f" {...S} />
      <rect x="-22" y="-34" width="4" height="16" fill="#b9853b" {...S} />
      <rect x="18" y="-34" width="4" height="16" fill="#b9853b" {...S} />
      <rect x="-20" y="-10" width="5" height="12" fill="#b9853b" {...S} />
      <rect x="15" y="-10" width="5" height="12" fill="#b9853b" {...S} />
      <path d="M-14 -15 h28 M-14 -37 h28" stroke="#b9853b" strokeWidth="1.2" />
    </g>
  ),
  fn_wd_tub: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-26 -24 L-22 -2 Q0 4 22 -2 L26 -24 Z" fill="#f0c987" {...S} />
      <ellipse cx="0" cy="-24" rx="26" ry="8" fill="#7dd3fc" {...S} />
      <path d="M-10 -22 q4 -3 8 0 M6 -24 q4 -3 8 0" fill="none" stroke="#e0f2fe" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-8 -14 v10 M0 -14 v12 M8 -14 v10" stroke="#c9974f" strokeWidth="1.2" />
      <path d="M-6 -34 q-4 -6 0 -10 M4 -34 q4 -7 0 -12" fill="none" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  ),
  fn_wd_shelf: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-20" y="-58" width="40" height="58" rx="2" fill="#d6a85f" {...S} />
      <path d="M-20 -39 h40 M-20 -20 h40" stroke="#4c1d95" strokeWidth="1.8" />
      {[[-14, -56, '#ef4444'], [-8, -56, '#3b82f6'], [-2, -56, '#22c55e'], [-14, -37, '#a855f7'], [-8, -37, '#f59e0b'], [8, -18, '#0ea5e9']].map(([x, y, c], i) => (
        <rect key={i} x={x as number} y={(y as number) + 2} width="5" height="15" fill={c as string} stroke="#4c1d95" strokeWidth="1" />
      ))}
    </g>
  ),
  fn_wd_board: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-24 -6 L-18 -22 L18 -22 L24 -6 Z" fill="#e6c07a" {...S} />
      <rect x="-24" y="-6" width="48" height="6" rx="2" fill="#c9974f" {...S} />
      <circle cx="18" cy="-12" r="2.4" fill="#7c4a1d" />
      <circle cx="-6" cy="-16" r="5" fill="#fb923c" stroke="#4c1d95" strokeWidth="1.4" />
      <path d="M-8 -21 q2 -4 4 0" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
      <path d="M4 -14 l10 -4" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  fn_wd_stool: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-14 -16 L-18 0 M14 -16 L18 0 M0 -14 V0" stroke="#7c4a1d" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="0" cy="-20" rx="20" ry="7" fill="#e8d5b0" {...S} />
      <path d="M-8 -20 q4 -4 8 0 q4 4 8 0" fill="none" stroke="#b08850" strokeWidth="1.2" />
      <path d="M14 -30 q8 -6 12 2 q-6 6 -12 -2 Z" fill="#65a30d" stroke="#3f6212" strokeWidth="1.2" />
    </g>
  ),
  fn_wd_stump: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="7" fill="rgba(0,0,0,0.2)" />
      <path d="M-22 -2 Q-18 -6 -20 -26 H20 Q18 -6 22 -2 Z" fill="#9a5b2b" {...S} />
      <ellipse cx="0" cy="-26" rx="20" ry="7" fill="#e6c07a" {...S} />
      <ellipse cx="0" cy="-26" rx="13" ry="4.4" fill="none" stroke="#b9853f" strokeWidth="1.2" />
      <ellipse cx="0" cy="-26" rx="6" ry="2" fill="none" stroke="#b9853f" strokeWidth="1.2" />
      <path d="M12 -34 q8 -6 12 2 q-6 6 -12 -2 Z" fill="#4d9e2a" stroke="#3f6212" strokeWidth="1.2" />
    </g>
  ),
  fn_wd_box: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-20" y="-30" width="40" height="30" rx="2" fill="#e6c07a" {...S} />
      <rect x="-22" y="-38" width="44" height="10" rx="2" fill="#d6a85f" {...S} />
      <rect x="-4" y="-26" width="8" height="6" rx="1" fill="#7c4a1d" />
      <path d="M-14 -22 v20 M0 -16 v14 M14 -22 v20" stroke="#c9974f" strokeWidth="1.2" />
    </g>
  ),
  fn_tn_bean: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-16 -18 L-12 0 L12 0 L16 -18 Z" fill="#c2410c" {...S} />
      <rect x="-18" y="-24" width="36" height="8" rx="2" fill="#ea580c" {...S} />
      <path d="M0 -24 L0 -44" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <path d="M0 -36 q-14 -2 -14 -12 q12 0 14 12 M0 -42 q14 -2 14 -12 q-12 0 -14 12" fill="#4ade80" {...S} strokeWidth={1.8} />
    </g>
  ),
  fn_tn_iodine: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-10 0 L-14 -20 L-5 -26 L-5 -36 L5 -36 L5 -26 L14 -20 L10 0 Z" fill="#a78bfa" {...S} />
      <path d="M-12 -12 L12 -12 L10 0 L-10 0 Z" fill="#5b21b6" />
      <rect x="-6" y="-42" width="12" height="7" rx="2" fill="#92400e" {...S} strokeWidth={1.8} />
    </g>
  ),
  fn_tn_cup: () => (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-16 -36 L-12 0 L12 0 L16 -36 Z" fill="#e0f2fe" {...S} />
      <path d="M-14.5 -16 L-12 0 L12 0 L14.5 -16 Z" fill="#93c5fd" />
      <ellipse cx="0" cy="-20" rx="7" ry="4.5" fill="#92400e" {...S} strokeWidth={1.6} />
      <path d="M0 -22 q-3 -8 3 -12" stroke="#16a34a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </g>
  ),
  fn_tn_sprout: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="7" fill="rgba(0,0,0,0.2)" />
      <path d="M-26 -16 L-22 0 L22 0 L26 -16 Z" fill="#a16207" {...S} />
      <rect x="-28" y="-20" width="56" height="6" rx="2" fill="#78350f" {...S} />
      {[-14, 0, 14].map((x) => (
        <g key={x} transform={`translate(${x} -20)`}>
          <path d="M0 0 L0 -12" stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M0 -12 q-9 -1 -9 -8 q8 0 9 8 M0 -12 q9 -1 9 -8 q-8 0 -9 8" fill="#4ade80" {...S} strokeWidth={1.6} />
        </g>
      ))}
    </g>
  ),
  fn_zk_hive: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-3" y="-14" width="6" height="14" fill="#92400e" {...S} />
      {[[-12, -34], [12, -34], [0, -50], [0, -24]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d="M0 -12 L10.4 -6 L10.4 6 L0 12 L-10.4 6 L-10.4 -6 Z" fill={i === 3 ? '#fbbf24' : '#fde68a'} {...S} />
      ))}
      <path d="M-5 -24 l5 -3 5 3 v6 l-5 3 -5 -3 z" fill="#f59e0b" />
    </g>
  ),
  fn_zk_pizza: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-3" y="-20" width="6" height="20" fill="#92400e" {...S} />
      <circle cx="0" cy="-38" r="22" fill="#fde68a" {...S} />
      <path d="M0 -38 L22 -38 A22 22 0 0 0 11 -57 Z" fill="#fb923c" {...S} strokeWidth={1.8} />
      <path d="M0 -38 L-22 -38 A22 22 0 0 0 -11 -19 Z" fill="#fb923c" {...S} strokeWidth={1.8} />
      {[[10, -44], [-10, -30], [4, -28], [-6, -48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#dc2626" />)}
    </g>
  ),
  fn_zk_donut: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="7" fill="rgba(0,0,0,0.2)" />
      <ellipse cx="0" cy="-10" rx="26" ry="14" fill="#d97706" {...S} />
      <ellipse cx="0" cy="-14" rx="26" ry="14" fill="#f9a8d4" {...S} />
      <ellipse cx="0" cy="-14" rx="9" ry="5" fill="#fff7ed" {...S} strokeWidth={1.8} />
      {[[-16, -18, '#60a5fa'], [14, -20, '#facc15'], [-6, -24, '#34d399'], [8, -8, '#a78bfa'], [-18, -9, '#facc15']].map(([x, y, c], i) => (
        <rect key={i} x={x as number} y={y as number} width="6" height="2.4" rx="1.2" fill={c as string} transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
    </g>
  ),
  fn_sui_buoy: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-14 -10 Q-14 -34 0 -34 Q14 -34 14 -10 Z" fill="#ef4444" {...S} />
      <path d="M-13 -20 H13 M-14 -10 H14" stroke="#fff" strokeWidth="4" />
      <rect x="-3" y="-48" width="6" height="14" fill="#94a3b8" {...S} />
      <circle cx="0" cy="-50" r="4" fill="#fde047" {...S} />
    </g>
  ),
  fn_sui_boat: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-30 -14 H30 Q24 -2 12 -2 H-12 Q-24 -2 -30 -14 Z" fill="#f59e0b" {...S} />
      <path d="M-30 -14 H30" stroke="#fff" strokeWidth="3" />
      <rect x="-1.5" y="-44" width="3" height="30" fill="#7c4a1d" />
      <path d="M2 -44 L24 -20 H2 Z" fill="#fff" {...S} />
    </g>
  ),
  fn_sui_net: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-24" y="-40" width="48" height="36" rx="3" fill="#bfdbfe" fillOpacity="0.7" {...S} />
      <path d="M-24 -28 H24 M-24 -16 H24 M-12 -40 V-4 M0 -40 V-4 M12 -40 V-4" stroke="#1d4ed8" strokeWidth="1.2" />
      <circle cx="-24" cy="-40" r="3" fill="#ef4444" /><circle cx="24" cy="-40" r="3" fill="#ef4444" />
    </g>
  ),
  fn_sui_anchor: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(0,0,0,0.2)" />
      <circle cx="0" cy="-42" r="5" fill="none" stroke="#334155" strokeWidth="3" />
      <path d="M0 -37 V-6 M-10 -30 H10" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <path d="M-20 -14 Q-18 -2 0 -4 Q18 -2 20 -14" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  fn_sui_ikesu: () => (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="7" fill="rgba(0,0,0,0.2)" />
      <path d="M-28 -16 H28 L24 -2 H-24 Z" fill="#7dd3fc" {...S} />
      <path d="M-28 -16 L-28 -26 M28 -16 L28 -26 M-28 -26 H28" stroke="#92400e" strokeWidth="3" fill="none" />
      <path d="M-14 -10 q6 -6 12 0 q-6 6 -12 0 z M4 -8 q5 -5 10 0 q-5 5 -10 0 z" fill="#fb923c" stroke="#7c2d12" strokeWidth="1" />
    </g>
  ),
  fn_sui_tank: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-22" y="-36" width="44" height="32" rx="4" fill="#bae6fd" fillOpacity="0.8" {...S} />
      <rect x="-22" y="-36" width="44" height="8" rx="3" fill="#e0f2fe" {...S} />
      <path d="M-12 -16 q5 -5 10 0 q-5 5 -10 0 z M6 -22 q4 -4 8 0 q-4 4 -8 0 z" fill="#fbbf24" stroke="#92400e" strokeWidth="1" />
      <circle cx="10" cy="-10" r="2" fill="#fff" /><circle cx="14" cy="-16" r="1.5" fill="#fff" />
    </g>
  ),
  fn_sui_dexpanel: () => (
    <g>
      <ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-14" y="-26" width="4" height="26" fill="#7c4a1d" /><rect x="10" y="-26" width="4" height="26" fill="#7c4a1d" />
      <rect x="-24" y="-56" width="48" height="34" rx="3" fill="#fef3c7" {...S} />
      <path d="M-16 -44 q6 -7 12 0 q-6 7 -12 0 z M2 -50 q5 -5 10 0 q-5 5 -10 0 z M0 -36 q6 -5 12 0 q-6 5 -12 0 z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
      <path d="M-18 -30 H-6" stroke="#92400e" strokeWidth="2" />
    </g>
  ),
  fn_sui_gold: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-12" y="-10" width="24" height="10" rx="2" fill="#92400e" {...S} />
      <path d="M-18 -30 q10 -16 24 -4 l8 -6 v16 l-8 -6 q-14 12 -24 0 z" fill="#fbbf24" {...S} />
      <circle cx="-9" cy="-28" r="1.8" fill="#1f2937" />
    </g>
  ),
  fn_sui_flag: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-2" y="-58" width="4" height="58" fill="#7c4a1d" />
      <path d="M2 -56 H34 V-26 H2 Z" fill="#ef4444" {...S} />
      <path d="M6 -48 H30 M6 -40 H30 M6 -32 H24" stroke="#fde047" strokeWidth="3" />
    </g>
  ),
  fn_maple: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-4 0 L-3 -30 L3 -30 L4 0 Z" fill="#92400e" {...S} />
      <g {...S}>
        <circle cx="0" cy="-44" r="18" fill="#ef4444" />
        <circle cx="-15" cy="-34" r="12" fill="#f97316" />
        <circle cx="15" cy="-34" r="12" fill="#dc2626" />
        <circle cx="0" cy="-58" r="10" fill="#f59e0b" />
      </g>
      <path d="M-24 -4 l3 -3 1 4 z M20 -2 l3 -3 1 4 z" fill="#ef4444" />
    </g>
  ),
  fn_mushroom: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-7 0 Q-8 -12 -6 -18 L6 -18 Q8 -12 7 0 Z" fill="#fef3c7" {...S} />
      <path d="M-20 -17 Q-18 -38 0 -38 Q18 -38 20 -17 Z" fill="#ef4444" {...S} />
      <circle cx="-9" cy="-27" r="3.5" fill="#fff" />
      <circle cx="6" cy="-31" r="3" fill="#fff" />
      <circle cx="11" cy="-22" r="2.5" fill="#fff" />
    </g>
  ),
  fn_snowman: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <circle cx="0" cy="-12" r="14" fill="#f8fafc" {...S} />
      <circle cx="0" cy="-34" r="10" fill="#f8fafc" {...S} />
      <path d="M-9 -41 L9 -41 L6 -52 L-6 -52 Z" fill="#dc2626" {...S} />
      <circle cx="-3.5" cy="-36" r="1.4" fill="#1e1b4b" />
      <circle cx="3.5" cy="-36" r="1.4" fill="#1e1b4b" />
      <path d="M0 -33 l6 1.5 -6 1.5 z" fill="#fb923c" />
      <path d="M-10 -26 Q0 -21 10 -26" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="-15" r="1.6" fill="#1e1b4b" />
      <circle cx="0" cy="-8" r="1.6" fill="#1e1b4b" />
    </g>
  ),
  sc_globe: () => (
    <g>
      <ellipse cx="0" cy="2" rx="14" ry="4" fill="rgba(0,0,0,0.18)" />
      <path d="M-10 0 L10 0 M0 0 L0 -12" stroke="#4c1d95" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-16 -30 A18 18 0 0 0 12 -14" fill="none" stroke="#a16207" strokeWidth="3" />
      <circle cx="0" cy="-30" r="15" fill="#38bdf8" {...S} />
      <path d="M-8 -38 q6 -2 8 4 q-2 5 -8 3 z M3 -28 q7 -2 8 4 q-4 6 -9 2 z" fill="#4ade80" />
    </g>
  ),
  sc_micro: () => (
    <g>
      <ellipse cx="0" cy="2" rx="14" ry="4" fill="rgba(0,0,0,0.18)" />
      <rect x="-13" y="-6" width="26" height="6" rx="2" fill="#475569" {...S} />
      <path d="M8 -6 Q14 -24 2 -34" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <rect x="-9" y="-16" width="16" height="4" rx="1" fill="#94a3b8" {...S} />
      <rect x="-6" y="-44" width="9" height="24" rx="3" fill="#e2e8f0" transform="rotate(-18 -2 -32)" {...S} />
    </g>
  ),
  sc_tank: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="5" fill="rgba(0,0,0,0.18)" />
      <rect x="-20" y="-12" width="40" height="12" fill="#a16207" {...S} />
      <rect x="-22" y="-40" width="44" height="28" rx="3" fill="#bae6fd" fillOpacity="0.85" {...S} />
      <path d="M-14 -14 q2 -10 0 -18 M14 -14 q-3 -8 0 -14" stroke="#16a34a" strokeWidth="2.5" fill="none" />
      <path d="M-4 -28 q5 -4 9 0 q-4 4 -9 0 z l-3 -3 0 6 z" fill="#fb923c" />
    </g>
  ),
  sc_organ: () => (
    <g>
      <ellipse cx="0" cy="2" rx="26" ry="5" fill="rgba(0,0,0,0.18)" />
      <rect x="-26" y="-44" width="52" height="44" rx="4" fill="#7c2d12" {...S} />
      <rect x="-22" y="-26" width="44" height="9" fill="#fff" {...S} />
      {[-16, -10, -2, 4, 12].map((x) => <rect key={x} x={x} y="-26" width="3.5" height="5.5" fill="#1e1b4b" />)}
      <path d="M-12 -38 l0 -4 6 -1 0 4 M-12 -34 a2 2 0 1 1 0 -0.1 M-6 -35 a2 2 0 1 1 0 -0.1" stroke="#fde047" strokeWidth="1.6" fill="none" />
    </g>
  ),
  sc_map: () => (
    <g>
      <ellipse cx="0" cy="2" rx="10" ry="3" fill="rgba(0,0,0,0.18)" />
      <path d="M0 0 L0 -18" stroke="#4c1d95" strokeWidth="3" />
      <rect x="-26" y="-56" width="52" height="40" rx="3" fill="#fef9c3" {...S} />
      <path d="M12 -50 q4 4 -2 8 q-6 6 -10 10 q-8 6 -14 6 q-4 -2 0 -4 q8 -2 12 -8 q6 -6 10 -10 z" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
    </g>
  ),
  fn_soccer_trophy: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="-15" y="-10" width="30" height="10" rx="2" fill="#1e3a8a" {...S} />
      <rect x="-8" y="-7" width="16" height="3" rx="1.5" fill="#fbbf24" />
      <rect x="-9" y="-16" width="18" height="6" rx="1.5" fill="#f59e0b" {...S} />
      <rect x="-3" y="-24" width="6" height="8" fill="#f59e0b" {...S} />
      <path d="M-11 -46 C-22 -46 -22 -32 -8 -30 M11 -46 C22 -46 22 -32 8 -30" fill="none" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-13 -50 L13 -50 L13 -40 C13 -30 6 -24 0 -24 C-6 -24 -13 -30 -13 -40 Z" fill="#fbbf24" {...S} />
      <path d="M-7 -46 L-7 -39 C-7 -34 -4 -31 -2 -30" fill="none" stroke="#fef3c7" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M0 -60 l2 4.5 5 0.5 -4 3 1.2 5 -4.2 -2.6 -4.2 2.6 1.2 -5 -4 -3 5 -0.5 z" fill="#fde047" stroke="#b45309" strokeWidth="1" />
    </g>
  ),
  fn_soccer_ball: () => (
    <g>
      <ellipse cx="0" cy="2" rx="13" ry="4" fill="rgba(0,0,0,0.2)" />
      <circle cx="0" cy="-12" r="12" fill="#fff" {...S} />
      <path d="M0 -17 l4.8 3.5 -1.8 5.6 -6 0 -1.8 -5.6 z" fill="#1f2937" />
      <path d="M-11 -15 l3 -1 2 3.5 -2.5 4 -3 -1.5 M11 -15 l-3 -1 -2 3.5 2.5 4 3 -1.5 M-4 -1.5 l1 -3.5 6 0 1 3.5" fill="#1f2937" />
      <path d="M0 -24 l0 7 M4.8 -13.5 l5.2 -1.8 M-4.8 -13.5 l-5.2 -1.8 M3 -8 l2.5 4.5 M-3 -8 l-2.5 4.5" stroke="#1f2937" strokeWidth="1.2" />
    </g>
  ),
  // ── 1月の しまの ごほうび ──
  fn_ja_mono: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-20 0 L-16 -14 M20 0 L16 -14" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
      <rect x="-28" y="-26" width="56" height="13" rx="3" fill="#d6a85f" {...S} /><circle cx="0" cy="-19.5" r="3.6" fill="#78350f" />
      <path d="M-20 -26 L-16 -34 L-12 -26 Z M10 -26 L14 -34 L18 -26 Z" fill="#92400e" stroke="#4c1d95" strokeWidth="1.4" /><path d="M-26 -34 H26" stroke="#475569" strokeWidth="2" />
    </g>
  ),
  fn_ja_burner: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-22 0 V-18 M22 0 V-18" stroke="#475569" strokeWidth="5" /><rect x="-28" y="-24" width="56" height="8" rx="2" fill="#e2e8f0" {...S} />
      <path d="M-18 -24 L-14 -36 V-44 H-8 V-36 L-4 -24 Z" fill="#f9a8d4" {...S} /><rect x="9" y="-40" width="6" height="16" fill="#94a3b8" stroke="#4c1d95" strokeWidth="1.6" /><path d="M5 -40 Q6 -50 12 -58 Q18 -50 19 -40 Z" fill="#3b82f6" stroke="#4c1d95" strokeWidth="1.6" />
    </g>
  ),
  fn_ja_tank: () => (
    <g>
      <ellipse cx="0" cy="2" rx="28" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-24 -30 H24 V-16 H0 V0 H-24 Z" fill="#60a5fa" /><path d="M0 -16 H24 V0 H0 Z" fill="#cbd5e1" stroke="#4c1d95" strokeWidth="2" /><path d="M-24 -42 V0 H24 V-42" fill="none" {...S} />
      <path d="M-32 -50 H-14 V-44" fill="none" stroke="#64748b" strokeWidth="5" /><path d="M-14 -44 V-30" stroke="#60a5fa" strokeWidth="3" />
    </g>
  ),
  fn_ja_train: () => (
    <g>
      <ellipse cx="0" cy="3" rx="36" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-36 0 H36" stroke="#92400e" strokeWidth="5" strokeDasharray="4 3" /><path d="M-32 -4 V-22 Q-32 -28 -26 -28 H6 Q24 -26 34 -10 V-4 Z" fill="#fff" {...S} /><path d="M-32 -12 H32" stroke="#2563eb" strokeWidth="4" />
      {[-26, -14, -2].map((x) => <rect key={x} x={x} y="-24" width="8" height="7" rx="1.5" fill="#38bdf8" />)}
    </g>
  ),
  fn_ja_wind: () => (
    <g>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(0,0,0,0.2)" />
      <path d="M-5 0 L-2.4 -58 H2.4 L5 0 Z" fill="#f8fafc" {...S} />
      <g transform="translate(0 -58)">{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-3 0 Q-6 -14 0 -28 Q5 -14 3 0 Z" fill="#fff" stroke="#4c1d95" strokeWidth="1.8" />)}<circle r="3.6" fill="#f97316" stroke="#4c1d95" strokeWidth="1.4" /></g>
    </g>
  ),
  fn_ja_ship: () => (
    <g>
      <ellipse cx="0" cy="2" rx="34" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-34 -14 H34 L28 0 H-28 Z" fill="#b91c1c" {...S} /><rect x="-30" y="-36" width="13" height="22" fill="#fff" {...S} /><rect x="-27" y="-32" width="7" height="5" fill="#38bdf8" />
      {[['#38bdf8', -13, -25], ['#4ade80', 2, -25], ['#facc15', 17, -25], ['#fb923c', -6, -36], ['#a78bfa', 9, -36]].map(([c, x, y]) => <rect key={c as string} x={x} y={y} width="15" height="11" fill={c as string} stroke="#4c1d95" strokeWidth="1.6" />)}
    </g>
  ),
  fn_shishimai: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-4 -26 Q22 -36 26 -14 Q28 -4 24 0 L-8 0 Z" fill="#15803d" {...S} />
      <path d="M8 -20 q5 -5 8 0 q-1 5 -6 4 M16 -9 q5 -4 7 1 q-2 4 -6 3 M4 -8 q4 -4 7 0 q-1 4 -5 3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M-2 0 v4 M18 0 v4" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
      <path d="M-24 -44 Q-26 -54 -18 -52 L-14 -46 Z M4 -44 Q8 -54 0 -52 L-5 -46 Z" fill="#dc2626" {...S} />
      <path d="M-26 -18 Q-30 -46 -10 -47 Q10 -46 6 -18 Z" fill="#dc2626" {...S} />
      <path d="M-20 -48 q10 -10 20 0 q-4 5 -10 4 q-6 1 -10 -4 z" fill="#f8fafc" {...S} />
      <path d="M-24 -38 q5 -5 11 -1 M4 -38 q-5 -5 -11 -1" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-17" cy="-32" r="4.6" fill="#fff" stroke="#fbbf24" strokeWidth="1.8" /><circle cx="-3" cy="-32" r="4.6" fill="#fff" stroke="#fbbf24" strokeWidth="1.8" />
      <circle cx="-16.500" cy="-31.500" r="2" fill="#1e1b4b" /><circle cx="-3.500" cy="-31.500" r="2" fill="#1e1b4b" />
      <path d="M-15 -25 q5 -5 10 0 z" fill="#1e1b4b" />
      <path d="M-26 -20 L6 -20 L4 -8 Q-10 -3 -24 -8 Z" fill="#7f1d1d" {...S} />
      <path d="M-24 -20 h28 v4 h-28 z M-22 -11 h24 v4 h-24 z" fill="#fde68a" stroke="#92400e" strokeWidth="1" />
      <path d="M-17 -20 v4 M-10 -20 v4 M-3 -20 v4 M-16 -11 v4 M-10 -11 v4 M-4 -11 v4" stroke="#92400e" strokeWidth="1" />
    </g>
  ),
  fn_kagamimochi: () => (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(0,0,0,0.2)" />
      <path d="M-15 0 L-12 -14 L12 -14 L15 0 Z" fill="#fcd9a5" {...S} />
      <circle cx="0" cy="-7" r="3.4" fill="#92400e" />
      <path d="M-24 -20 L24 -20 L21 -13 L-21 -13 Z" fill="#fde2b8" {...S} />
      <path d="M-18 -21 L18 -21 L13 -7 L0 -14 L-13 -7 Z" fill="#fff" stroke="#dc2626" strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="0" cy="-29" rx="20" ry="10" fill="#fffdf7" {...S} />
      <ellipse cx="0" cy="-43" rx="14" ry="8" fill="#fffdf7" {...S} />
      <path d="M-13 -31 q5 -5 11 -5 M-8 -45 q3 -3 7 -3" fill="none" stroke="#e7e5e4" strokeWidth="2" strokeLinecap="round" />
      <circle cx="0" cy="-56" r="8" fill="#fb923c" {...S} />
      <path d="M0 -63 q2 -5 10 -5 q-2 7 -10 5 z" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
    </g>
  ),
  fn_xtree: () => (
    <g>
      <ellipse cx="0" cy="2" rx="18" ry="6" fill="rgba(0,0,0,0.2)" />
      <rect x="-4" y="-8" width="8" height="9" fill="#92400e" {...S} />
      <path d="M0 -62 L20 -8 L-20 -8 Z" fill="#16a34a" {...S} />
      <path d="M-11 -30 Q0 -24 11 -32 M-15 -18 Q0 -12 16 -20" fill="none" stroke="#fde047" strokeWidth="2" />
      <circle cx="-6" cy="-40" r="2.4" fill="#ef4444" />
      <circle cx="7" cy="-24" r="2.4" fill="#60a5fa" />
      <circle cx="-9" cy="-14" r="2.4" fill="#f472b6" />
      <path d="M0 -70 l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0 z" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
    </g>
  ),
};

function FurnitureSVGBase({ id, scale = 1 }: { id: string; scale?: number }) {
  const draw = DRAWINGS[id];
  if (!draw) return null;
  return <g transform={`scale(${scale})`}>{draw(id)}</g>;
}

export const FurnitureSVG = React.memo(FurnitureSVGBase);
export const HAS_DRAWING = (id: string) => id in DRAWINGS;
