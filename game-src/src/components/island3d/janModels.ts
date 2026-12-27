// 1月の島（jan）の たてもの 3D。2D の絵（components/BuildingSVG.tsx）の 形と 色に あわせる。単位は 2D の px × 0.1。
import * as THREE from 'three';
import { toon, part, boxG, gableG, blobShadow } from './common';
import type { Model } from './models';
import { board, door, gableHouse, win } from './novModels';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const GLOW = () => [{ p: V(-2.6, 2.7, 0.4), r: 4 }, { p: V(2.6, 2.7, 0.4), r: 4 }];

/** やねに つもった ゆき（やねより すこし 小さく、うえに ずらす） */
function snowRoof(W: number, roofH: number, D: number, y: number, x = 0): THREE.Object3D {
  return part(gableG(W * 0.8, roofH * 0.8, D + 1.5), toon(0xffffff), x, y + roofH * 0.26, -D / 2, false);
}
function hut(wall: number, roof: number): THREE.Group {
  const D = 6;
  const g = gableHouse({ W: 10, H: 4.4, D, wall, roof, win: 0xfde68a, door: 0x92400e, roofH: 4.4 });
  g.add(snowRoof(11.6, 4.4, D, 4.4), board(4.0, 2.8, 6.2, 0.9), blobShadow(6.4, 4.4).translateZ(-D / 2));
  return g;
}
const ball = (r: number, c: number, x: number, y: number, z: number) => part(new THREE.SphereGeometry(r, 12, 8), toon(c), x, y, z, false);

function otohall(): Model {
  const g = hut(0xede9fe, 0x7c3aed);
  g.add(ball(0.42, 0x4c1d95, -0.6, 5.6, 1.1), ball(0.42, 0x4c1d95, 0.7, 5.8, 1.1));
  g.add(part(boxG(0.16, 1.5, 0.16), toon(0x4c1d95), -0.25, 6.3, 1.15, false), part(boxG(0.16, 1.5, 0.16), toon(0x4c1d95), 1.05, 6.5, 1.15, false), part(boxG(1.45, 0.3, 0.16), toon(0x4c1d95), 0.4, 7.1, 1.15, false));
  // モノコード
  g.add(part(boxG(3.6, 0.7, 1.0), toon(0xd6a85f), -4.0, 1.1, 1.4, 0.05), part(boxG(0.3, 0.9, 0.8), toon(0x78350f), -5.2, 0.45, 1.4), part(boxG(0.3, 0.9, 0.8), toon(0x78350f), -2.8, 0.45, 1.4));
  return { obj: g, glows: GLOW() };
}
function jikken(): Model {
  const g = hut(0xecfdf5, 0x0d9488);
  g.add(part(new THREE.ConeGeometry(0.95, 1.5, 14), toon(0xf472b6), 0, 6.0, 1.1, false), part(new THREE.CylinderGeometry(0.28, 0.28, 0.9, 10), toon(0x7dd3fc), 0, 6.9, 1.1, false));
  g.add(part(new THREE.CylinderGeometry(0.7, 0.9, 0.3, 12), toon(0x475569), 4.4, 0.15, 1.4), part(new THREE.CylinderGeometry(0.2, 0.2, 1.8, 8), toon(0x94a3b8), 4.4, 1.1, 1.4), part(new THREE.ConeGeometry(0.4, 1.3, 10), toon(0x3b82f6, { emissive: 0x1d4ed8 }), 4.4, 2.6, 1.4, false));
  return { obj: g, glows: GLOW() };
}
function kazu(): Model {
  const g = hut(0xfff7ed, 0xea580c);
  [0xef4444, 0xfacc15, 0x22c55e].forEach((c, i) => { for (let j = 0; j <= i; j++) g.add(part(boxG(0.75, 0.6, 0.3), toon(c), -1.1 + i * 1.1, 5.3 + j * 0.68, 1.15, false)); });
  return { obj: g, glows: GLOW() };
}
function mizu(): Model {
  const g = new THREE.Group(), z = -3;
  for (const x of [-2.4, 2.4]) for (const d of [-2, 2]) g.add(part(new THREE.CylinderGeometry(0.26, 0.32, 5.2, 8), toon(0x64748b), x, 2.6, z + d));
  g.add(part(boxG(5.0, 0.3, 4.2), toon(0x94a3b8), 0, 5.2, z), part(boxG(1.9, 3.0, 1.9), toon(0xfef3c7), 0, 1.5, z), door(1.2, 2.2, 0, z + 1.0, 0x92400e));
  g.add(part(new THREE.CylinderGeometry(3.6, 3.6, 2.2, 24), toon(0x38bdf8), 0, 6.45, z), part(new THREE.CylinderGeometry(3.6, 3.6, 1.8, 24), toon(0xe0f2fe), 0, 8.45, z));
  g.add(part(new THREE.ConeGeometry(4.2, 2.4, 24), toon(0x0284c7), 0, 10.5, z), part(new THREE.ConeGeometry(2.7, 1.6, 24), toon(0xffffff), 0, 11.05, z, false));
  g.add(blobShadow(4.6, 4.0).translateZ(z));
  return { obj: g, glows: [{ p: V(0, 2.4, 0), r: 4 }] };
}
function denki(): Model {
  const g = new THREE.Group(), D = 5.6;
  g.add(part(boxG(7.4, 4.2, D), toon(0xfef9c3), -1.7, 2.1, -D / 2), part(boxG(8.2, 0.9, D + 0.8), toon(0xffffff), -1.7, 4.5, -D / 2));
  g.add(win(1.8, 1.4, -3.8, 2.6, 0.02, 0xfde047), door(1.6, 2.8, -1.4, 0.02, 0x475569));
  const bolt = new THREE.Shape(([[0.3, 1.3], [-0.7, -0.1], [0, -0.1], [-0.3, -1.3], [0.8, 0.3], [0.1, 0.3]] as const).map(([x, y]) => new THREE.Vector2(x, y)));
  g.add(part(new THREE.ExtrudeGeometry(bolt, { depth: 0.25, bevelEnabled: false }), toon(0xfacc15, { emissive: 0xa16207 }), 0.9, 2.4, 0.1, 0.05));
  g.add(part(new THREE.CylinderGeometry(0.22, 0.5, 8.4, 10), toon(0xf8fafc), 4.4, 4.2, -1.5));
  const rotor = new THREE.Group();
  for (let i = 0; i < 3; i++) { const b = new THREE.Group(); b.add(part(boxG(0.6, 3.4, 0.14), toon(0xffffff), 0, 1.8, 0, 0.05)); b.rotation.z = (i * Math.PI * 2) / 3; rotor.add(b); }
  rotor.add(ball(0.45, 0xf97316, 0, 0, 0.1)); rotor.position.set(4.4, 8.4, -1.0);
  g.add(rotor, blobShadow(6.4, 4.2).translateZ(-D / 2));
  return { obj: g, glows: [{ p: V(-3.8, 2.6, 0.4), r: 4 }, { p: V(0.9, 2.4, 0.5), r: 3 }] };
}
function boueki(): Model {
  const g = new THREE.Group(), D = 5.6, x = -2.8;
  g.add(part(boxG(5.6, 4.0, D), toon(0xfee2e2), x, 2.0, -D / 2), part(gableG(6.8, 2.6, D + 1.0), toon(0xb91c1c), x, 4.0, -D / 2), snowRoof(6.8, 2.6, D, 4.0, x));
  g.add(win(1.6, 1.3, x - 1.4, 2.6, 0.02, 0xfde68a), door(1.5, 2.6, x + 1.1, 0.02, 0x92400e));
  ([[0x38bdf8, 2.0, 0.8], [0x4ade80, 4.7, 0.8], [0xfb923c, 3.3, 2.4]] as const).forEach(([c, cx, y]) => g.add(part(boxG(2.6, 1.6, 1.9), toon(c), cx, y, -1.2)));
  const o = toon(0xf59e0b);
  g.add(part(boxG(0.5, 7.4, 0.5), o, 6.2, 3.7, -2.8), part(boxG(4.6, 0.5, 0.5), o, 4.2, 7.2, -2.8), part(boxG(0.12, 2.6, 0.12), toon(0x475569), 2.4, 5.8, -2.8, false));
  g.add(blobShadow(7.0, 4.4).translateZ(-D / 2));
  return { obj: g, glows: [{ p: V(x - 1.4, 2.6, 0.4), r: 4 }] };
}
const MAKE: Record<string, () => Model> = { bd_otohall: otohall, bd_jikken: jikken, bd_mizu: mizu, bd_kazu: kazu, bd_denki: denki, bd_boueki: boueki };
export const janBuildingModel = (id: string): Model | null => MAKE[id]?.() ?? null;
export const JAN_LABEL: Record<string, string> = {
  bd_otohall: '🎸 おとの ホール', bd_jikken: '⚗️ じっけんしつ', bd_mizu: '🚰 みずの とう', bd_kazu: '🧮 かずの ひろば', bd_denki: '💡 でんりょくセンター', bd_boueki: '🚢 ぼうえきみなと',
};
