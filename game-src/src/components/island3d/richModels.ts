// 本島・となりの島の たてもの 3D（2027-01 に ぜんぶ つくりなおし）。部品は detail.ts。
// 建つ ばしょ・大きさ・足もとは まえと おなじ（あたりの 広さ engine.ts FOOT を かえない）。
import * as THREE from 'three';
import { bakeStatic, blobShadow, boxG, curved, gableG, lampMat, part, toon, toonNew, windowMat } from './common';
import type { Model } from './models';
import { V, brickWall, chimney, cyl, plankWall, richDoor, richWin, shade, shrub, sph, steam, stoneBase, tileRoof } from './detail';

const INK = 0x4c1d95, WHITE = 0xffffff, WOOD = 0x92400e, WOOD_D = 0x78350f, STONE = 0xd6d3d1, IRON = 0x475569;
const puff = () => curved(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }));
const bulb = (c: number) => toon(c, { emissive: shade(c, -0.25) });
/** 2点を むすぶ ぼう */
function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material, line: number | false = false): THREE.Mesh {
  const d = b.clone().sub(a), m = part(cyl(r, r, d.length(), 7), mat, 0, 0, 0, line);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return m;
}

/** みんなの おうち */
function house(): Model {
  const g = new THREE.Group(), W = 10, H = 6.6, D = 8;
  g.add(plankWall(W, H, D, 0xfef3c7), stoneBase(W, D));
  g.add(tileRoof(W + 2.4, 5.2, D, H - 0.2, 0xf26d6d, { wall: 0xfde9b8 }));
  g.add(chimney(3.0, H + 2.2, -5.2, 3.4));
  g.add(richDoor(2.4, 3.9, 0, 0.1, 0xa16207, { hood: 0xf26d6d, lamp: true, base: 0.3 }));
  for (const x of [-3.2, 3.2]) g.add(richWin(1.8, 1.7, x, 4.3, 0.12, { flowers: true, shutter: 0x60a5fa }));
  g.add(shrub(-5.6, 0.9), shrub(5.7, 0.8, 0.85, 0x4ade80), blobShadow(7, 6).translateZ(-D / 2));
  for (let i = 0; i < 3; i++) g.add(part(cyl(0.75, 0.8, 0.14, 9), toon(shade(STONE, i % 2 ? 0.2 : 0)), (i % 2) * 0.5 - 0.2, 0.07, 1.9 + i * 1.3, 0.05));
  const sm = steam([[3.0, H + 6, -5.2], [3.0, H + 6, -5.2], [3.0, H + 6, -5.2]], puff, 3.4, 0.5, 0.25);
  g.add(...sm.objs);
  return { obj: g, tick: sm.tick, glows: [-3.2, 3.2].map((x) => ({ p: V(x, 4.3, 0.6), r: 4 })) };
}

/** とうだい */
function lighthouse(): Model {
  const g = new THREE.Group(), z = -3, rad = (y: number) => 3.0 - (y / 14) * 1.1;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; if (Math.sin(a) > 0.9) continue; g.add(part(new THREE.DodecahedronGeometry(0.9 + (i % 3) * 0.22, 0), toon([0xa8a29e, 0xc4bfba, 0x8d8782][i % 3]), Math.cos(a) * 3.5, 0.35, z + Math.sin(a) * 2.9, 0.07)); }
  // しま もようの とう（7だん）
  for (let i = 0; i < 7; i++) g.add(part(cyl(rad(i * 2 + 2), rad(i * 2), 2, 28), toon(i % 2 ? 0xef4444 : WHITE), 0, i * 2 + 1, z, 0.1));
  for (let i = 1; i < 7; i++) g.add(part(new THREE.TorusGeometry(rad(i * 2) + 0.03, 0.07, 6, 28).rotateX(Math.PI / 2), toon(0xd6d3e8), 0, i * 2, z, false));
  for (const [y, a] of [[5, 0.35], [8.2, -0.3], [11.2, 0.25]] as const) {
    const w = richWin(0.7, 0.95, 0, 0, 0); const p = new THREE.Group(); w.position.z = rad(y) - 0.02; w.position.y = y; p.add(w); p.rotation.y = a; p.position.z = z; g.add(p);
  }
  // 見はらし台と てすり
  g.add(part(cyl(2.8, 2.2, 0.6, 24), toon(0xe7e5e4), 0, 14.1, z), part(new THREE.TorusGeometry(2.65, 0.09, 6, 28).rotateX(Math.PI / 2), toon(INK), 0, 15.4, z, false));
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; g.add(part(cyl(0.06, 0.06, 1.1, 5), toon(INK), Math.cos(a) * 2.65, 14.9, z + Math.sin(a) * 2.65, false)); }
  g.add(part(cyl(1.35, 1.35, 2.3, 16), lampMat, 0, 15.6, z, false));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; g.add(part(boxG(0.13, 2.4, 0.13), toon(IRON), Math.cos(a) * 1.42, 15.6, z + Math.sin(a) * 1.42, false)); }
  g.add(part(cyl(1.75, 1.75, 0.3, 20), toon(0xb91c1c), 0, 16.9, z), part(new THREE.SphereGeometry(1.7, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xef4444), 0, 17, z));
  g.add(part(cyl(0.07, 0.07, 1.6, 5), toon(INK), 0, 19.3, z, false), part(sph(0.3, 8, 6), toon(0xfde68a), 0, 18.8, z, false));
  g.add(richDoor(1.5, 2.5, 0, 0.06, 0xa16207, { hood: 0xef4444 }));
  // まわる光（先へ いくほど うすい）
  const beam = new THREE.Group(); beam.userData.noHit = beam.userData.dyn = true; beam.position.set(0, 15.6, z);
  const geo = new THREE.ConeGeometry(2.4, 20, 16, 4, true), cp = geo.attributes.position as THREE.BufferAttribute, cc = new Float32Array(cp.count * 3);
  for (let i = 0; i < cp.count; i++) { const v = 1 - Math.max(0, Math.min(1, 0.5 - cp.getY(i) / 20)) * 0.92; cc.set([v, v * 0.95, v * 0.7], i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(cc, 3));
  const cone = new THREE.Mesh(geo, curved(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })));
  cone.rotation.z = Math.PI / 2; cone.position.x = 10; beam.add(cone);
  g.add(beam, blobShadow(4.5, 3.4).translateZ(z));
  return { obj: g, tick: (t) => { beam.rotation.y = t * 1.5; }, glows: [{ p: V(0, 15.6, -1), r: 6 }], nightOnly: [beam] };
}

/** しまの がっこう */
function school(): Model {
  const g = new THREE.Group(), W = 16, H = 7.2, D = 9, zt = -D / 2 + 0.5;
  g.add(plankWall(W, H, D, 0xfde68a, { gap: 1.2 }), stoneBase(W, D));
  g.add(part(boxG(W + 1.0, 0.5, D + 1.0), toon(0xfffbeb), 0, H + 0.15, -D / 2), part(boxG(W + 0.6, 0.5, D + 0.6), toon(0xf59e0b), 0, H + 0.6, -D / 2));
  for (const x of [-5.4, 5.4]) g.add(tileRoof(5.4, 2.2, D - 1, H + 0.7, 0xf59e0b, { x, wall: 0xfef3c7, front: 0.2, back: 0.2, attic: false }));
  // とけいの とう
  g.add(part(boxG(5.2, 5, 5), toon(0xfcd34d), 0, H + 2.9, zt));
  for (const x of [-2.35, 2.35]) g.add(part(boxG(0.5, 5, 0.3), toon(WHITE), x, H + 2.9, zt + 2.55, 0.05));
  g.add(part(boxG(6, 0.4, 5.8), toon(0xfffbeb), 0, H + 5.5, zt));
  for (let k = 0; k < 5; k++) { const r = 4.5 - k * 0.85, c = part(new THREE.CylinderGeometry(r - 0.85 + 0.12, r, 0.8, 4), toon(shade(0x60a5fa, k % 2 ? 0.14 : 0)), 0, H + 6.1 + k * 0.72, zt, 0.07); c.rotation.y = Math.PI / 4; g.add(c); }
  g.add(part(sph(0.4, 10, 8), toon(0xfde68a), 0, H + 9.7, zt, 0.06));
  // とけい
  const ck = new THREE.Group(); ck.position.set(0, H + 3.2, zt + 2.6);
  ck.add(part(cyl(1.6, 1.6, 0.25, 28).rotateX(Math.PI / 2), toon(0xa16207)), part(cyl(1.35, 1.35, 0.35, 28).rotateX(Math.PI / 2), toon(WHITE), 0, 0, 0, false));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, m = part(boxG(0.1, i % 3 ? 0.16 : 0.3, 0.06), toon(INK), Math.sin(a) * 1.1, Math.cos(a) * 1.1, 0.2, false); m.rotation.z = -a; ck.add(m); }
  ck.add(part(boxG(0.14, 0.95, 0.08), toon(INK), 0, 0.44, 0.25, false), part(boxG(0.62, 0.16, 0.08), toon(INK), 0.3, 0, 0.27, false), part(sph(0.14, 8, 6), toon(0xef4444), 0, 0, 0.3, false));
  g.add(ck);
  for (const x of [-6.2, -3.7, 3.7, 6.2]) g.add(richWin(1.5, 2.0, x, 4.5, 0.12), shrub(x, 0.9, 0.62, 0x4ade80));
  // げんかんの ポーチ
  g.add(richDoor(2.6, 3.5, 0, 0.1, 0xa16207, { double: true, base: 0.3 }), part(boxG(5, 0.35, 2.4), toon(STONE), 0, 0.18, 1.2));
  for (const x of [-1.95, 1.95]) g.add(part(cyl(0.22, 0.26, 4.2, 12), toon(WHITE), x, 2.4, 1.9, 0.06));
  g.add(tileRoof(5.4, 1.4, 1.8, 4.5, 0x60a5fa, { wall: 0xfffbeb, front: 2.5, back: -0.4, attic: false, rows: 3 }));
  g.add(part(cyl(0.12, 0.12, 4.4, 6), toon(INK), 7.4, H + 2.8, -6.5, false));
  const flag = part(new THREE.PlaneGeometry(2.2, 1.4).translate(1.1, 0, 0), toonNew(0xf87171, { side: THREE.DoubleSide }), 7.5, H + 4.2, -6.5, false); flag.userData.dyn = true;
  g.add(flag, blobShadow(10, 7).translateZ(-D / 2));
  return { obj: g, tick: (t) => { flag.rotation.y = Math.sin(t * 2.2) * 0.35; }, glows: [-6.2, -3.7, 3.7, 6.2].map((x) => ({ p: V(x, 4.5, 0.6), r: 3.4 })) };
}

/** かんらんしゃ */
function wheel(): Model {
  const g = new THREE.Group(), HUB = 9.9, R = 7.2, z = -2, ink = toon(INK), cols = [0xf87171, 0xfbbf24, 0x34d399, 0x60a5fa];
  g.add(part(boxG(11, 0.5, 5.4), toon(STONE), 0, 0.25, z), part(boxG(10.2, 0.25, 4.6), toon(0xf9a8d4), 0, 0.6, z, false));
  for (const s of [-1, 1]) for (const d of [-1.5, 1.5]) g.add(rod(V(s * 4.4, 0.6, z + d), V(0, HUB, z + d), 0.26, toon(0x7c3aed), 0.07));
  for (const d of [-1.5, 1.5]) g.add(rod(V(-2.6, 4.4, z + d), V(2.6, 4.4, z + d), 0.16, toon(0xa78bfa)));
  g.add(part(cyl(0.5, 0.5, 3.6, 14).rotateX(Math.PI / 2), ink, 0, HUB, z));
  // きっぷうりば
  g.add(part(boxG(1.9, 2.1, 1.6), toon(0xfef3c7), 4.3, 1.5, 0.3), part(boxG(1.2, 0.8, 0.2), windowMat, 4.3, 1.9, 1.12, false));
  for (let i = 0; i < 5; i++) g.add(part(boxG(0.48, 0.2, 2.2), toon(i % 2 ? WHITE : 0xef4444), 3.34 + i * 0.48, 2.7, 0.5, false));
  const w = new THREE.Group(); w.userData.dyn = true; w.position.set(0, HUB, z);
  const fr = new THREE.Group();
  for (const d of [-0.9, 0.9]) {
    fr.add(part(new THREE.TorusGeometry(R, 0.2, 8, 48), toon(0xa78bfa), 0, 0, d, false), part(new THREE.TorusGeometry(R * 0.62, 0.11, 6, 40), toon(0xc4b5fd), 0, 0, d, false));
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; fr.add(part(sph(0.2, 7, 5), bulb([0xfde047, 0xf9a8d4, 0x7dd3fc][i % 3]), Math.cos(a) * R, Math.sin(a) * R, d + Math.sign(d) * 0.22, false)); }
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; fr.add(rod(V(0, 0, d), V(Math.cos(a) * R, Math.sin(a) * R, d), 0.09, toon(0xc4b5fd))); }
  }
  fr.add(part(cyl(0.95, 0.95, 0.3, 20).rotateX(Math.PI / 2), toon(0xfde68a), 0, 0, 1.85), part(new THREE.OctahedronGeometry(0.5, 0).scale(1, 1, 0.4), toon(0xf59e0b), 0, 0, 2.05, false));
  w.add(fr);
  const cars: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, c = new THREE.Group(), co = cols[i % 4];
    c.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    c.add(part(cyl(0.95, 0.7, 0.85, 12), toon(co), 0, -1.55, 0, 0.08), part(cyl(0.86, 0.86, 0.72, 12), windowMat, 0, -0.85, 0, false));
    c.add(part(new THREE.ConeGeometry(1.15, 0.6, 12), toon(shade(co, -0.12)), 0, -0.22, 0, 0.07), part(cyl(0.97, 0.97, 0.12, 12), toon(WHITE), 0, -1.14, 0, false));
    for (let k = 0; k < 4; k++) c.add(part(boxG(0.1, 0.74, 0.1), toon(WHITE), Math.cos(k * 1.57 + 0.78) * 0.87, -0.85, Math.sin(k * 1.57 + 0.78) * 0.87, false));
    bakeStatic(c); w.add(c); cars.push(c);
  }
  bakeStatic(fr);
  g.add(w, blobShadow(6.5, 3.5).translateZ(z));
  return { obj: g, tick: (t) => { w.rotation.z = t * 0.26; for (const c of cars) c.rotation.z = -w.rotation.z; }, glows: [{ p: V(0, HUB, 0.3), r: 5 }, { p: V(4.3, 2, 1.4), r: 2.4 }] };
}

/** てんもんだい */
function observatory(): Model {
  const g = new THREE.Group(), W = 9.6, H = 5.4, D = 8, c = V(0, H + 0.5, -D / 2), R = 4.7;
  g.add(plankWall(W, H, D, 0xe0e7ff, { gap: 1.3, post: 0xa5b4fc }), stoneBase(W, D, 0.8, 0xb8bdd0));
  g.add(part(boxG(W + 0.8, 0.5, D + 0.8), toon(0x818cf8), 0, H + 0.1, -D / 2));
  g.add(part(new THREE.SphereGeometry(R, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xc7d2fe), c.x, c.y, c.z));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI; if (i === 4) continue; const rib = part(new THREE.TorusGeometry(R + 0.03, 0.08, 5, 24, Math.PI), toon(0x818cf8), c.x, c.y, c.z, false); rib.rotation.y = a; g.add(rib); }
  // ドームの すきま（まえの 上から ひらく）と ぼうえんきょう
  for (let k = 0; k < 9; k++) { const a = 0.35 + k * 0.13; const s = part(boxG(1.7, 0.72, 0.2), toon(0x1e1b4b), 0, c.y + Math.sin(a) * (R + 0.02), c.z + Math.cos(a) * (R + 0.02), false); s.rotation.x = -a; g.add(s); for (const x of [-1, 1]) { const e = part(boxG(0.22, 0.72, 0.36), toon(0x6366f1), x, c.y + Math.sin(a) * (R + 0.06), c.z + Math.cos(a) * (R + 0.06), false); e.rotation.x = -a; g.add(e); } }
  const sc = new THREE.Group(); sc.position.set(0, c.y + 2.5, c.z + 2.9); sc.rotation.x = 0.8;
  sc.add(part(cyl(0.72, 0.6, 3.6, 16), toon(0xf8fafc), 0, 1.1, 0, 0.08), part(cyl(0.82, 0.82, 0.5, 16), toon(0xfbbf24), 0, 2.8, 0, 0.06), part(cyl(0.6, 0.6, 0.06, 16), toon(0x7dd3fc, { emissive: 0x1d4ed8 }), 0, 3.08, 0, false), part(cyl(0.66, 0.66, 0.3, 16), toon(0x6366f1), 0, 0.7, 0, false));
  g.add(sc, richDoor(2.0, 3.3, 0, 0.1, 0x6d4aa8, { hood: 0x6366f1, lamp: true, base: 0.3 }));
  for (const x of [-3.1, 3.1]) {
    g.add(part(cyl(1.05, 1.05, 0.26, 24).rotateX(Math.PI / 2), toon(WHITE), x, 3.2, 0.1, 0.06), part(cyl(0.78, 0.78, 0.36, 24).rotateX(Math.PI / 2), windowMat, x, 3.2, 0.12, false));
    g.add(part(boxG(0.12, 1.5, 0.1), toon(WHITE), x, 3.2, 0.32, false), part(boxG(1.5, 0.12, 0.1), toon(WHITE), x, 3.2, 0.32, false), shrub(x * 1.5, 0.9, 0.75, 0x34d399));
  }
  for (const [x, y] of [[-3.9, 4.9], [-1.9, 4.9], [1.9, 4.9], [3.9, 4.9]] as const) g.add(part(new THREE.OctahedronGeometry(0.24, 0), bulb(0xfde047), x, y, 0.25, false));
  g.add(blobShadow(6.5, 5).translateZ(-D / 2));
  return { obj: g, glows: [-3.1, 3.1].map((x) => ({ p: V(x, 3.2, 0.6), r: 2.8 })) };
}

/** おつきみだい */
function moonStand(): Model {
  const g = new THREE.Group(), z = -1.8;
  for (let i = 0; i < 5; i++) g.add(part(boxG(8.4, 0.34, 0.72), toon(shade(0xb45309, i % 2 ? 0.1 : 0)), 0, 2.0, z - 1.5 + i * 0.75, 0.05));
  for (const x of [-3.6, 3.6]) for (const d of [-1.4, 1.4]) g.add(part(boxG(0.45, 1.9, 0.45), toon(WOOD_D), x, 0.95, z + d, 0.06));
  g.add(part(boxG(7.4, 0.25, 0.25), toon(WOOD_D), 0, 1.1, z + 1.4, false), part(boxG(3.6, 0.1, 3.7), toon(0xdc2626), 0, 2.24, z + 0.05, false), part(boxG(3.6, 0.95, 0.08), toon(0xdc2626), 0, 1.75, z + 1.93, false));
  for (const x of [-1.5, 1.5]) g.add(part(boxG(0.14, 0.95, 0.1), toon(0xfbbf24), x, 1.75, z + 1.95, false));
  // さんぼうと だんご（3だん）
  g.add(part(boxG(1.9, 0.9, 1.7), toon(0xf5deb3), 0, 2.7, z), part(boxG(2.9, 0.3, 2.6), toon(0xfbe7c0), 0, 3.25, z), part(cyl(0.3, 0.3, 0.06, 14).rotateX(Math.PI / 2), toon(WOOD_D), 0, 2.72, z + 0.88, false));
  const dg = (x: number, y: number, d: number) => g.add(part(sph(0.48, 14, 10), toon(0xfffdf7), x, y, z + d, 0.06));
  for (const x of [-0.85, 0, 0.85]) for (const d of [-0.8, 0, 0.8]) dg(x, 3.8, d);
  for (const x of [-0.43, 0.43]) for (const d of [-0.4, 0.4]) dg(x, 4.5, d);
  dg(0, 5.15, 0);
  // つぼの すすき
  g.add(part(cyl(0.45, 0.7, 1.2, 14), toon(0x1e40af), -2.9, 2.85, z, 0.07), part(cyl(0.48, 0.48, 0.14, 14), toon(0x93c5fd), -2.9, 3.4, z, false));
  for (let i = 0; i < 6; i++) {
    const a = -0.42 + i * 0.16, top = V(-2.9 + Math.sin(a) * 4.6, 3.2 + Math.cos(a) * 4.6, z + (i % 2) * 0.5 - 0.2);
    g.add(rod(V(-2.9, 3.2, z), top, 0.05, toon(0xa3a14a)));
    for (let k = 0; k < 4; k++) { const f = part(sph(0.26, 7, 5).scale(0.75, 1.5, 0.75), toon(k % 2 ? 0xfdf0c4 : 0xf0d99a), top.x + Math.sin(a) * k * 0.45, top.y + k * 0.42, top.z, false); f.rotation.z = -a; g.add(f); }
  }
  // あんどん
  g.add(part(boxG(1.0, 1.5, 1.0), lampMat, 2.9, 3.0, z, 0.06), part(boxG(1.25, 0.2, 1.25), toon(WOOD_D), 2.9, 3.8, z), part(boxG(1.25, 0.2, 1.25), toon(WOOD_D), 2.9, 2.28, z, false), part(boxG(0.1, 1.5, 1.05), toon(WOOD_D), 2.9, 3.0, z + 0.03, false));
  g.add(blobShadow(5, 2.6).translateZ(z));
  return { obj: g, glows: [{ p: V(2.9, 3, -0.8), r: 4 }] };
}

/** やきいも やたい */
function imoCart(): Model {
  const g = new THREE.Group(), D = 5, zc = -D / 2;
  g.add(plankWall(8, 3.2, D, 0xc2681f, { gap: 0.64, post: WOOD_D }).translateY(1.1));
  for (const x of [-4.35, 4.35]) for (const d of [-0.7, -D + 0.7]) {
    const w = new THREE.Group(); w.position.set(x, 1.15, d); w.rotation.y = Math.PI / 2;
    w.add(part(new THREE.TorusGeometry(0.95, 0.2, 8, 20), toon(0x44403c), 0, 0, 0, 0.05), part(cyl(0.25, 0.25, 0.5, 10).rotateX(Math.PI / 2), toon(0xfbbf24), 0, 0, 0, false));
    for (let k = 0; k < 4; k++) { const s = part(boxG(0.14, 1.8, 0.14), toon(WOOD_D), 0, 0, 0, false); s.rotation.z = k * Math.PI / 4; w.add(s); }
    g.add(w);
  }
  // 石やきの かま（石・いも・火の あかり）
  g.add(part(boxG(7, 0.8, D - 0.6), toon(0x57534e), 0, 4.6, zc));
  for (let i = 0; i < 16; i++) g.add(part(new THREE.DodecahedronGeometry(0.36, 0), toon([0x78716c, 0xa8a29e, 0x6b6560][i % 3]), -3 + (i % 8) * 0.85, 5.05, zc + (i < 8 ? 1.5 : 0.5), false));
  for (const [x, r] of [[-2.1, 0.2], [-0.3, -0.15], [1.5, 0.25]] as const) { const m = part(sph(0.62, 12, 8).scale(1.7, 0.75, 0.8), toon(0x9f1239), x, 5.5, zc + 1.1, 0.06); m.rotation.y = r; g.add(m); }
  { const cut = part(sph(0.55, 12, 8).scale(1.2, 0.8, 0.8), toon(0xfacc15), 2.9, 5.45, zc + 1.2, 0.05); g.add(cut, part(sph(0.55, 12, 8).scale(0.7, 0.86, 0.84), toon(0x9f1239), 3.3, 5.45, zc + 1.2, false)); }
  g.add(part(boxG(2.6, 0.55, 0.16), toon(0xfb923c, { emissive: 0xea580c }), 2.1, 1.9, 0.1, 0.05));
  // のれんと やね
  for (const x of [-3.7, 3.7]) for (const d of [-0.3, -D + 0.3]) g.add(part(boxG(0.32, 4.6, 0.32), toon(WOOD_D), x, 6.3, d, 0.05));
  for (let i = 0; i < 7; i++) {
    const c = toon(i % 2 ? 0xfff7ed : 0xf97316), x = -4.2 + i * 1.4;
    const a = part(boxG(1.4, 0.22, D + 1.6), c, x, 8.75, zc + 0.3, false); a.rotation.x = 0.16; g.add(a);
    g.add(part(cyl(0.7, 0.7, 0.2, 14, ).rotateX(Math.PI / 2), c, x, 8.15, 0.95, 0.04));
  }
  g.add(part(boxG(10, 0.3, 0.3), toon(WOOD_D), 0, 8.45, 0.9, 0.05));
  g.add(part(sph(0.75, 14, 10).scale(1, 1.15, 1), lampMat, 4.6, 6.6, 0.6, 0.06), part(cyl(0.4, 0.4, 0.16, 12), toon(0x44403c), 4.6, 7.5, 0.6, false), part(cyl(0.4, 0.4, 0.16, 12), toon(0x44403c), 4.6, 5.75, 0.6, false));
  g.add(part(boxG(3.6, 1.2, 0.16), toon(0xfff7ed), -1.6, 2.9, 0.16, 0.05), part(sph(0.34, 10, 8).scale(1.8, 0.8, 0.4), toon(0x9f1239), -1.6, 2.9, 0.28, false));
  const sm = steam([[-2, 5.8, zc + 1], [0, 5.8, zc + 1], [1.8, 5.8, zc + 1]], puff, 2.6, 0.42, 0.5);
  g.add(...sm.objs, blobShadow(5.5, 3.6).translateZ(zc));
  return { obj: g, tick: sm.tick, glows: [{ p: V(4.6, 6.6, 0.9), r: 5 }, { p: V(2.1, 1.9, 0.5), r: 3 }] };
}

/** もみじの あずまや */
function arbor(): Model {
  const g = new THREE.Group(), D = 7, zc = -D / 2;
  g.add(stoneBase(9.2, D, 1.1, 0xcfcac5));
  for (let i = 0; i < 8; i++) g.add(part(boxG(1.1, 0.12, D - 0.3), toon(shade(0xc08a52, i % 2 ? 0.12 : 0)), -3.9 + i * 1.12, 1.14, zc, false));
  g.add(part(boxG(3, 0.5, 1), toon(STONE), 0, 0.25, 0.8, 0.06));
  for (const x of [-3.8, 3.8]) for (const d of [-0.7, -D + 0.7]) {
    g.add(part(cyl(0.34, 0.38, 5.4, 12), toon(0xb45309), x, 3.9, d, 0.07), part(boxG(1.0, 0.4, 1.0), toon(STONE), x, 1.35, d, 0.05));
    if (d > -2) for (const s of [-1, 1]) if (x * s < 0) { const b = part(boxG(1.7, 0.26, 0.26), toon(WOOD), x + s * 0.65, 5.95, d, false); b.rotation.z = s * 0.75; g.add(b); }
  }
  for (const d of [-0.7, -D + 0.7]) g.add(part(boxG(9, 0.45, 0.45), toon(WOOD), 0, 6.45, d, 0.06));
  for (let i = 0; i < 9; i++) g.add(part(boxG(0.16, 1.1, 0.16), toon(0xb45309), -3.2 + i * 0.8, 2.1, -D + 0.7, false));
  g.add(part(boxG(7.4, 0.2, 0.3), toon(WOOD), 0, 2.75, -D + 0.7, 0.05));
  g.add(tileRoof(12.2, 4, D, 6.7, 0xb91c1c, { wall: 0xfde9c8, trim: WOOD, attic: false, front: 1.0 }));
  // もみじの もん（はふ）・ベンチ・ざぶとん・ちゃ
  const leaf = (x: number, y: number, z: number, s: number, c: number, ry = 0, rx = 0) => {
    const sh = new THREE.Shape(); for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + Math.PI / 2, r = i === 7 ? 0.5 : i % 2 ? 0.42 : 1; if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.closePath();
    const m = part(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }), toon(c), x, y, z, 0.04); m.scale.setScalar(s); m.rotation.set(rx, ry, x * 0.7); g.add(m);
  };
  leaf(0, 8.1, 0.2, 0.95, 0xef4444);
  g.add(part(boxG(5.2, 0.35, 1.5), toon(WOOD), 0, 2.3, zc), part(boxG(0.4, 1.1, 1.3), toon(WOOD_D), -2.1, 1.7, zc, false), part(boxG(0.4, 1.1, 1.3), toon(WOOD_D), 2.1, 1.7, zc, false));
  for (const x of [-1.4, 1.4]) g.add(part(boxG(1.4, 0.28, 1.2), toon(0xdc2626), x, 2.6, zc, 0.05));
  g.add(part(cyl(0.26, 0.2, 0.4, 10), toon(0x65a30d), 0, 2.7, zc + 0.3, 0.04));
  // よこの もみじの木
  for (const [x, z, s, c] of [[-6.3, -4.6, 1, 0xef4444], [6.3, -4.9, 0.95, 0xf97316]] as const) {
    g.add(rod(V(x, 0, z), V(x + Math.sign(x) * 0.3, 5.4 * s, z), 0.3, toon(WOOD_D), 0.06));
    ([[0, 6.8, 0, 2.0, 0], [-1.3, 5.7, 0.5, 1.4, 0.14], [1.2, 5.9, 0.4, 1.5, -0.1], [0.2, 8.1, -0.2, 1.3, 0.2]] as const).forEach(([a, b, d, r, k]) => g.add(part(new THREE.IcosahedronGeometry(r * s, 1), toon(shade(c, k)), x + a, b * s, z + d, 0.08)));
  }
  ([[-5, 0.12, 1.2, 0xef4444], [-3.4, 0.12, 2.2, 0xf59e0b], [4.6, 0.12, 1.6, 0xdc2626], [6.2, 0.12, 0.4, 0xf97316], [2.6, 0.12, 2.5, 0xf59e0b]] as const).forEach(([x, y, z, c]) => leaf(x, y, z, 0.5, c, 0, -Math.PI / 2));
  g.add(part(boxG(0.85, 1.1, 0.85), lampMat, 0, 5.3, zc, 0.06), part(boxG(0.08, 0.7, 0.08), toon(INK), 0, 6.2, zc, false), blobShadow(7.5, 5).translateZ(zc));
  return { obj: g, glows: [{ p: V(0, 5.3, zc + 1), r: 5 }] };
}

/** うちゅうきち */
function spaceBase(): Model {
  const g = new THREE.Group(), W = 7.6, D = 6, zc = -D / 2, x0 = -0.6, met = toon(0xe2e8f0);
  g.add(part(boxG(13, 0.5, 7.4), toon(0x94a3b8), 1, 0.25, zc), part(boxG(12.4, 0.12, 6.8), toon(0xcbd5e1), 1, 0.55, zc, false));
  g.add(part(boxG(W, 4, D), met, x0, 2.5, zc));
  for (let i = 0; i < 5; i++) g.add(part(boxG(0.16, 4.02, D + 0.1), toon(0xb6c2d1), x0 - W / 2 + 0.2 + i * 1.8, 2.5, zc, false));
  g.add(part(boxG(W + 0.5, 0.5, D + 0.5), toon(0x6366f1), x0, 4.6, zc));
  g.add(part(new THREE.SphereGeometry(3.3, 26, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.85, 0.82), toon(0xbfe6fb), x0, 4.8, zc));
  for (let i = 0; i < 6; i++) { const r = part(new THREE.TorusGeometry(3.33, 0.09, 5, 24, Math.PI).scale(1, 0.85, 1), toon(WHITE), x0, 4.8, zc, false); r.rotation.y = (i / 6) * Math.PI; r.scale.z = 0.82; g.add(r); }
  g.add(part(new THREE.TorusGeometry(2.55, 0.1, 5, 30).rotateX(Math.PI / 2).scale(1, 1, 0.82), toon(WHITE), x0, 6.6, zc, false), part(cyl(0.35, 0.45, 0.5, 12), toon(0xef4444, { emissive: 0xb91c1c }), x0, 7.8, zc, 0.06));
  for (const x of [-3.0, -0.9]) g.add(part(cyl(0.95, 0.95, 0.3, 22).rotateX(Math.PI / 2), toon(IRON), x, 2.9, 0.06, 0.06), part(cyl(0.7, 0.7, 0.4, 22).rotateX(Math.PI / 2), windowMat, x, 2.9, 0.08, false));
  // エアロック（ハッチ）
  g.add(part(boxG(2.5, 3.4, 1.4), toon(0xcbd5e1), 1.8, 2.2, 0.4), part(cyl(0.92, 0.92, 0.3, 22).rotateX(Math.PI / 2), toon(IRON), 1.8, 2.3, 1.12, 0.05), part(new THREE.TorusGeometry(0.42, 0.1, 6, 16), toon(0xfbbf24), 1.8, 2.3, 1.34, false), part(boxG(0.9, 0.12, 0.1), toon(0xfbbf24), 1.8, 2.3, 1.34, false));
  for (let i = 0; i < 5; i++) g.add(part(boxG(0.5, 0.25, 0.1), toon(i % 2 ? 0x1f2937 : 0xfacc15), 0.8 + i * 0.5, 3.75, 1.12, false));
  // ソーラーパネル
  for (const x of [-6.0]) { const p = new THREE.Group(); p.position.set(x + 0.4, 2.2, -2.4); p.rotation.x = 0.7; p.add(part(boxG(1.9, 0.16, 3.2), toon(0x1e3a8a), 0, 0, 0, 0.06)); for (let i = 0; i < 2; i++) p.add(part(boxG(0.06, 0.06, 3.2), toon(0x93c5fd), -0.32 + i * 0.64, 0.1, 0, false)); for (let i = 0; i < 4; i++) p.add(part(boxG(1.9, 0.06, 0.06), toon(0x93c5fd), 0, 0.1, -1 + i * 0.66, false)); g.add(p, part(cyl(0.14, 0.14, 2, 6), toon(IRON), x + 0.4, 1, -2.4, false)); }
  // パラボラ（ゆっくり まわる）
  for (const [a, b] of [[-0.8, -0.8], [0.8, -0.8], [0, 0.9]] as const) g.add(rod(V(5.6 + a, 0.5, zc + b), V(5.6, 4.6, zc), 0.13, toon(IRON)));
  const dish = new THREE.Group(); dish.userData.dyn = true; dish.position.set(5.6, 5.2, zc);
  const dd = new THREE.Group(); dd.rotation.x = 0.9;
  dd.add(part(new THREE.SphereGeometry(2.6, 22, 8, 0, Math.PI * 2, Math.PI * 0.72, Math.PI * 0.28), toonNew(0xf8fafc, { side: THREE.DoubleSide }), 0, 2.4, 0, false), part(new THREE.TorusGeometry(2.0, 0.1, 6, 28).rotateX(Math.PI / 2), toon(0x6366f1), 0, 0.74, 0, false));
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; dd.add(rod(V(Math.cos(a) * 1.9, 0.75, Math.sin(a) * 1.9), V(0, 2.3, 0), 0.06, toon(IRON))); }
  dd.add(part(sph(0.3, 10, 8), toon(0xef4444, { emissive: 0xb91c1c }), 0, 2.35, 0, false)); dish.add(dd); bakeStatic(dish);
  g.add(dish, blobShadow(7.4, 5).translateZ(zc));
  return { obj: g, tick: (t) => { dish.rotation.y = Math.sin(t * 0.3) * 0.9; }, glows: [{ p: V(-2, 2.9, 0.5), r: 5 }, { p: V(x0, 7.8, zc), r: 2.6 }] };
}

/** としょかん */
function library(): Model {
  const g = new THREE.Group(), W = 10.8, H = 5.4, D = 7;
  g.add(brickWall(W, H, D, 0xc2532f), stoneBase(W, D, 0.7));
  for (let i = 0; i < 3; i++) g.add(part(boxG(5.6 - i * 0.5, 0.3, 2.9 - i * 0.7), toon(shade(STONE, i * 0.16)), 0, 0.15 + i * 0.3, 1.1 - i * 0.1, 0.05));
  g.add(part(boxG(W + 0.7, 0.55, D + 0.7), toon(0xfef3c7), 0, H + 0.1, -D / 2));
  g.add(tileRoof(W + 1.6, 3.5, D, H + 0.35, 0x2b4fa8, { wall: 0xfef3c7, attic: false }));
  // はしらの ポーチ
  for (const x of [-2.3, 2.3]) { g.add(part(cyl(0.34, 0.38, 4.1, 14), toon(0xfffbeb), x, 2.95, 1.2, 0.06), part(boxG(1, 0.3, 1), toon(0xfffbeb), x, 5.0, 1.2, 0.05), part(boxG(1, 0.3, 1), toon(0xfffbeb), x, 1.0, 1.2, 0.05)); for (let k = -1; k <= 1; k++) g.add(part(boxG(0.06, 3.6, 0.06), toon(0xe7dcc0), x + k * 0.2, 2.95, 1.56, false)); }
  g.add(part(boxG(6, 0.5, 2), toon(0xfffbeb), 0, 5.35, 0.9, 0.07));
  g.add(richDoor(2.3, 3.2, 0, 0.1, 0x7c2d12, { double: true, base: 0.9, step: false }));
  for (const x of [-4.0, 4.0]) { g.add(richWin(1.5, 2.2, x, 3.1, 0.14, { arch: true })); ([0xef4444, 0x3b82f6, 0xfacc15, 0x22c55e] as const).forEach((c, i) => g.add(part(boxG(0.22, 0.6 + (i % 2) * 0.16, 0.06), toon(c), x - 0.5 + i * 0.27, 2.35, 0.34, false))); }
  // ひらいた 本の かんばん
  g.add(part(boxG(3.6, 0.3, 0.3), toon(WOOD_D), 0, 6.15, 0.9, false));
  for (const s of [-1, 1]) {
    const p = part(boxG(1.75, 1.9, 0.2), toon(0xfffdf7), s * 0.86, 7.2, 1.0, 0.06); p.rotation.y = s * -0.35; g.add(p);
    for (let k = 0; k < 4; k++) { const l = part(boxG(1.1, 0.1, 0.06), toon(0x94a3b8), s * 0.86, 7.75 - k * 0.36, 1.16, false); l.rotation.y = s * -0.35; g.add(l); }
  }
  g.add(part(boxG(0.2, 2.1, 0.3), toon(0xdc2626), 0, 7.2, 0.78, 0.04));
  for (const x of [-5.6, 5.6]) g.add(shrub(x, 1.0, 0.8, 0x16a34a));
  g.add(part(cyl(0.1, 0.13, 3.2, 8), toon(0x1f2937), -3.5, 1.6, 2.2, false), part(sph(0.45, 12, 8), lampMat, -3.5, 3.5, 2.2, 0.05), part(cyl(0.1, 0.13, 3.2, 8), toon(0x1f2937), 3.5, 1.6, 2.2, false), part(sph(0.45, 12, 8), lampMat, 3.5, 3.5, 2.2, 0.05));
  g.add(blobShadow(7.2, 5).translateZ(-D / 2));
  return { obj: g, glows: [{ p: V(-4, 3.2, 0.6), r: 3.6 }, { p: V(4, 3.2, 0.6), r: 3.6 }, { p: V(-3.5, 3.5, 2.4), r: 2.4 }, { p: V(3.5, 3.5, 2.4), r: 2.4 }] };
}

/** ロケット（はっしゃだい つき） */
function rocket(): Model {
  const g = new THREE.Group(), z = -3, R = 1.7, wh = toon(0xf8fafc), red = toon(0xef4444);
  g.add(part(boxG(9.4, 0.7, 6.4), toon(0x64748b), 0.4, 0.35, z), part(cyl(2.9, 3.1, 0.4, 24), toon(0x94a3b8), 0, 0.9, z));
  for (let i = 0; i < 10; i++) g.add(part(boxG(0.94, 0.3, 0.12), toon(i % 2 ? 0x1f2937 : 0xfacc15), -3.83 + i * 0.94, 0.45, z + 3.24, false));
  // エンジン・どう・のーず
  for (const [x, d] of [[-0.75, 0.4], [0.75, 0.4], [0, -0.8]] as const) g.add(part(cyl(0.4, 0.68, 1.0, 14), toon(0x334155), x, 1.6, z + d, 0.06));
  g.add(part(cyl(R, R * 0.9, 1.2, 28), red, 0, 2.6, z), part(cyl(R, R, 8.6, 28), wh, 0, 7.5, z));
  for (const y of [3.3, 5.8, 8.2, 11.6]) g.add(part(new THREE.TorusGeometry(R + 0.01, 0.06, 5, 28).rotateX(Math.PI / 2), toon(0x94a3b8), 0, y, z, false));
  g.add(part(cyl(R + 0.03, R + 0.03, 0.7, 28), toon(0x2563eb), 0, 6.3, z, false), part(cyl(R + 0.03, R + 0.03, 0.22, 28), red, 0, 5.6, z, false));
  const pts = Array.from({ length: 11 }, (_, i) => new THREE.Vector2(R * Math.sqrt(1 - (i / 10) ** 2), i * 0.42));
  g.add(part(new THREE.LatheGeometry(pts, 28), red, 0, 11.8, z), part(cyl(0.05, 0.05, 1.4, 5), toon(IRON), 0, 16.5, z, false));
  for (const [y, r] of [[10, 0.8], [7.9, 0.55]] as const) g.add(part(new THREE.TorusGeometry(r, 0.17, 8, 24), toon(0xfbbf24), 0, y, z + R - 0.04, 0.04), part(cyl(r, r, 0.16, 24).rotateX(Math.PI / 2), toon(0x7dd3fc, { emissive: 0x0369a1 }), 0, y, z + R - 0.05, false), part(boxG(0.14, r * 0.8, 0.03), wh, -r * 0.35, y + 0.1, z + R + 0.06, false));
  // はね・よこの タンク
  const fs = new THREE.Shape([[0, 0], [2.0, -1.0], [2.0, 0.6], [0, 3.6]].map(([a, b]) => new THREE.Vector2(a, b)));
  for (let i = 0; i < 4; i++) { const f = part(new THREE.ExtrudeGeometry(fs, { depth: 0.3, bevelEnabled: false }).translate(R - 0.15, 2.3, -0.15), red, 0, 0, z, 0.07); f.rotation.y = Math.PI / 4 + (i * Math.PI) / 2; g.add(f); }
  // はっしゃとう（トラス）
  const o = toon(0xf59e0b);
  for (const a of [3.5, 5.0]) for (const d of [-0.9, 0.9]) g.add(part(boxG(0.24, 14.6, 0.24), o, a, 8, z + d, 0.05));
  for (let i = 0; i < 7; i++) { const y = 1 + i * 2.05; g.add(part(boxG(1.7, 0.16, 2.0), toon(i % 2 ? 0xfbbf24 : 0xd97706), 4.25, y + 2, z, false), rod(V(3.5, y, z + 0.9), V(5, y + 2, z + 0.9), 0.08, o), rod(V(5, y, z + 0.9), V(3.5, y + 2, z + 0.9), 0.08, o)); }
  g.add(part(boxG(2, 0.35, 1.1), o, 2.6, 10.2, z, 0.05), part(boxG(2, 0.35, 1.1), o, 2.6, 5.2, z, 0.05), part(sph(0.3, 8, 6), toon(0xef4444, { emissive: 0xdc2626 }), 4.25, 15.7, z, false));
  const sm = steam([[-1.6, 0.8, z + 2], [1.6, 0.8, z + 2], [0, 0.8, z + 2.6], [-2.4, 0.8, z + 1]], puff, 1.5, 0.6, 0.35);
  g.add(...sm.objs, blobShadow(5.5, 3.6).translateZ(z));
  return { obj: g, tick: sm.tick, glows: [{ p: V(0, 10, -1), r: 4 }, { p: V(4.25, 15.7, -2.4), r: 2.2 }] };
}

/** クリスマスツリーひろば */
function xtreePlaza(): Model {
  const g = new THREE.Group(), z = -2;
  g.add(part(cyl(5.2, 5.4, 0.35, 32).scale(1, 1, 0.62), toon(STONE), 0, 0.18, z), part(cyl(4.7, 4.7, 0.1, 32).scale(1, 1, 0.62), toon(0xf1f5f9), 0, 0.4, z, false));
  g.add(part(cyl(1.5, 1.2, 1.3, 14), toon(0xb91c1c), 0, 1.0, z), part(cyl(1.56, 1.56, 0.26, 14), toon(0xfde047), 0, 1.35, z, false), part(cyl(0.5, 0.55, 1.2, 10), toon(WOOD_D), 0, 2.0, z, false));
  // 5だん：とがった えだが ほうしゃじょうに
  const T = [[4.3, 2.6], [3.6, 4.5], [2.9, 6.4], [2.15, 8.2], [1.35, 9.9]] as const, cs = [0x166534, 0x15803d, 0x16a34a, 0x1f9d4f, 0x22c55e];
  T.forEach(([r, y], k) => {
    const n = 18, pos: THREE.Vector2[] = []; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? r * 0.84 : r; pos.push(new THREE.Vector2(Math.cos(a) * q, Math.sin(a) * q)); }
    const geo = new THREE.ConeGeometry(r, 3.1, n * 2), p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const a = Math.atan2(p.getZ(i), p.getX(i)), on = Math.round((a / Math.PI) * n) % 2 === 0, l = Math.hypot(p.getX(i), p.getZ(i)); if (l > 0.1) { const q = on ? 1 : 0.82; p.setXYZ(i, p.getX(i) * q, p.getY(i) + (on ? -0.25 : 0.15), p.getZ(i) * q); } }
    geo.computeVertexNormals();
    g.add(part(geo, toon(cs[k]), 0, y + 1.3, z, 0.1));
    for (let i = 0; i < 7 - k; i++) { const a = (i / (7 - k)) * Math.PI * 2 + k; g.add(part(sph(0.5, 8, 5).scale(1.2, 0.35, 1), toon(WHITE), Math.cos(a) * r * 0.72, y + 0.72, z + Math.sin(a) * r * 0.72, false)); }
  });
  const bc = [0xef4444, 0x3b82f6, 0xf59e0b, 0xec4899, 0xa855f7];
  const lights = [0, 1].map((k) => toonNew(k ? 0xfde047 : 0xf9a8d4, { emissive: k ? 0xfacc15 : 0xf472b6, emissiveIntensity: 0.6 }));
  for (let i = 0; i < 46; i++) { const k = i / 46, a = k * Math.PI * 2 * 5, r = 4.1 * (1 - k) + 0.35, y = 2.5 + k * 9; g.add(part(sph(0.17, 6, 5), lights[i % 2], Math.cos(a) * r, y, z + Math.sin(a) * r, false)); }
  for (let i = 0; i < 18; i++) { const t = T[i % 5], a = i * 2.4; g.add(part(sph(0.36, 12, 8), toonNew(bc[i % 5], { emissive: bc[i % 5], emissiveIntensity: 0.25 }), Math.cos(a) * t[0] * 0.93, t[1] - 0.25, z + Math.sin(a) * t[0] * 0.93, 0.04)); }
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.52 : 1.25; if (i) st.lineTo(Math.cos(a) * r, Math.sin(a) * r); else st.moveTo(Math.cos(a) * r, Math.sin(a) * r); } st.closePath();
  const star = new THREE.Group(); star.userData.dyn = true; star.position.set(0, 13.6, z); star.add(part(new THREE.ExtrudeGeometry(st, { depth: 0.4, bevelEnabled: false }).translate(0, 0, -0.2), toonNew(0xfde047, { emissive: 0xfacc15, emissiveIntensity: 0.6 }), 0, 0, 0, 0.08)); g.add(star);
  for (const [x, d, w, h, c, rb] of [[-4.9, 0.6, 1.8, 1.5, 0xef4444, 0xfde047], [-3.2, 1.3, 1.2, 0.9, 0x22c55e, WHITE], [4.5, 0.7, 1.7, 1.3, 0x3b82f6, 0xfef3c7], [3.1, 1.5, 1.1, 1.3, 0xa855f7, 0xf9a8d4]] as const) {
    g.add(part(boxG(w, h, w), toon(c), x, h / 2 + 0.3, d, 0.07), part(boxG(w + 0.16, 0.28, w + 0.16), toon(shade(c, 0.16)), x, h + 0.25, d, 0.05), part(boxG(0.3, h + 0.3, w + 0.2), toon(rb), x, h / 2 + 0.3, d, false));
    for (const s of [-1, 1]) { const b = part(new THREE.TorusGeometry(0.26, 0.09, 6, 12), toon(rb), x + s * 0.26, h + 0.6, d, false); b.rotation.z = s * 0.5; g.add(b); }
  }
  g.add(blobShadow(5.8, 3.8).translateZ(z));
  return { obj: g, tick: (t) => { star.rotation.y = t * 0.8; lights[0].emissiveIntensity = 0.35 + 0.65 * (Math.sin(t * 3) > 0 ? 1 : 0); lights[1].emissiveIntensity = 0.35 + 0.65 * (Math.sin(t * 3) > 0 ? 0 : 1); }, glows: [{ p: V(0, 13.6, -1), r: 4 }, { p: V(0, 6, 0.8), r: 6 }] };
}

/** ゆきの こや（丸太） */
function snowHut(): Model {
  const g = new THREE.Group(), W = 8, H = 4.4, D = 6, logs = [0xb97a3f, 0xa8692f, 0xc68a4e];
  g.add(part(boxG(W - 0.3, H, D - 0.3), toon(0x8a5526), 0, H / 2, -D / 2, false), stoneBase(W, D, 0.5));
  for (let k = 0; k < 6; k++) { const y = 0.75 + k * 0.7; g.add(part(cyl(0.37, 0.37, W + 1.1, 10).rotateZ(Math.PI / 2), toon(logs[k % 3]), 0, y, -0.1, 0.05)); for (const s of [-1, 1]) g.add(part(cyl(0.37, 0.37, D + 0.9, 10).rotateX(Math.PI / 2), toon(logs[(k + 1) % 3]), s * (W / 2 - 0.1), y - 0.3, -D / 2, 0.05), part(cyl(0.25, 0.25, 0.06, 10).rotateX(Math.PI / 2), toon(0xe8bd84), s * (W / 2 - 0.1), y - 0.3, 0.47, false)); }
  g.add(tileRoof(W + 2.6, 4.2, D, H + 0.1, 0x7c4a22, { wall: 0xd9a86c, trim: 0x92400e, snow: true }), chimney(2.5, H + 2.2, -4.2, 3, 0xb4633c, true));
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) g.add(part(new THREE.ConeGeometry(0.13, 0.55 + (i % 3) * 0.25, 7).rotateX(Math.PI), toon(0xbae6fd), s * (4.9 - i * 0.55), H - 0.35 + i * 0.42, 1.1, false));
  g.add(richWin(1.9, 1.6, -2.3, 2.9, 0.34, { frame: 0xfff7ed, shutter: 0xb91c1c }), richDoor(1.8, 2.9, 1.7, 0.34, 0x7c2d12, { lamp: true, base: 0.3 }));
  g.add(part(new THREE.TorusGeometry(0.38, 0.14, 7, 16), toon(0x15803d), 1.7, 2.45, 0.72, false), part(sph(0.13, 6, 5), toon(0xef4444), 1.7, 2.08, 0.85, false));
  // まき
  for (let i = 0; i < 6; i++) { const r = i < 3 ? 0 : i < 5 ? 1 : 2, x = 5.0 + (i < 3 ? i : i < 5 ? i - 2.5 : 1) * 0.68; g.add(part(cyl(0.33, 0.33, 1.7, 9).rotateX(Math.PI / 2), toon(logs[i % 3]), x, 0.35 + r * 0.58, -0.9, 0.04), part(cyl(0.22, 0.22, 0.05, 9).rotateX(Math.PI / 2), toon(0xe8bd84), x, 0.35 + r * 0.58, -0.02, false)); }
  // ゆきだるま
  const s = new THREE.Group(); s.position.set(-5.4, 0, 0.9);
  s.add(part(sph(1.15, 16, 12), toon(WHITE), 0, 1.0, 0, 0.07), part(sph(0.8, 16, 12), toon(WHITE), 0, 2.6, 0, 0.07), part(new THREE.TorusGeometry(0.62, 0.2, 8, 18).rotateX(Math.PI / 2), toon(0xef4444), 0, 2.0, 0, 0.04), part(boxG(0.34, 0.95, 0.16), toon(0xdc2626), 0.35, 1.55, 0.9, 0.04));
  const nose = part(new THREE.ConeGeometry(0.14, 0.75, 8).rotateX(Math.PI / 2), toon(0xf97316), 0, 2.6, 1.05, false); s.add(nose);
  for (const d of [-0.27, 0.27]) s.add(part(sph(0.1, 8, 6), toon(0x1f2937), d, 2.85, 0.72, false)); for (const y of [0.7, 1.15]) s.add(part(sph(0.1, 8, 6), toon(0x1f2937), 0, y, 1.1, false));
  s.add(part(cyl(0.85, 0.85, 0.14, 16), toon(0x1f2937), 0, 3.2, 0, 0.04), part(cyl(0.55, 0.55, 0.85, 16), toon(0x1f2937), 0, 3.65, 0, 0.04), part(cyl(0.57, 0.57, 0.2, 16), toon(0xef4444), 0, 3.4, 0, false), rod(V(-0.9, 1.5, 0.1), V(-2, 2.3, 0.1), 0.07, toon(WOOD_D)), rod(V(0.9, 1.5, 0.1), V(1.8, 2.5, 0.1), 0.07, toon(WOOD_D)));
  g.add(s);
  for (const [x, z2, r] of [[-3.2, 1.2, 1.0], [4.2, 1.0, 0.9], [6.6, 0.4, 0.8]] as const) g.add(part(sph(r, 12, 7).scale(1.4, 0.4, 0.8), toon(0xf8fafc), x, 0.1, z2, false));
  const sm = steam([[2.5, H + 5.7, -4.2], [2.5, H + 5.7, -4.2], [2.5, H + 5.7, -4.2]], puff, 3, 0.45, 0.25);
  g.add(...sm.objs, blobShadow(6.4, 4.6).translateZ(-D / 2));
  return { obj: g, tick: sm.tick, glows: [{ p: V(-2.3, 2.9, 0.8), r: 4.5 }, { p: V(3.2, 2.3, 1), r: 2.6 }] };
}

/** ♨️ ゆきみ おんせん（bd_onsen）：いわの ゆぶね・たけの かき・のれんの ゆや。ゆげが ゆらゆら */
function onsen(): Model {
  const g = new THREE.Group();
  // おくの ゆや
  const b = new THREE.Group(); b.position.set(-3.4, 0, -4.4);
  b.add(plankWall(7, 4, 4.4, 0xc9925a, { gap: 0.66, post: WOOD_D }), stoneBase(7, 4.4, 0.6), tileRoof(9.2, 3.2, 4.4, 3.9, 0x3f5573, { wall: 0xfde9c8, trim: WOOD_D, snow: true, attic: false }));
  b.add(richDoor(2.6, 3.0, 0, 0.1, 0x8a5526, { double: true, base: 0.2 }));
  for (let i = 0; i < 3; i++) b.add(part(boxG(0.86, 1.15, 0.1), toon(i === 1 ? 0x1d4ed8 : 0x2563eb), -0.9 + i * 0.9, 2.75, 0.62, 0.04));
  // ♨の しるし（のれん・はふ）
  const mark = (x: number, y: number, z: number, s: number, c: number) => { const m = new THREE.Group(); m.position.set(x, y, z); m.scale.setScalar(s); const e = part(new THREE.TorusGeometry(0.75, 0.12, 6, 22, Math.PI * 1.25), toon(c), 0, 0, 0, false); e.rotation.z = Math.PI * 0.875; e.scale.y = 0.65; m.add(e); for (let k = -1; k <= 1; k++) for (let j = 0; j < 3; j++) m.add(part(boxG(0.13, 0.36, 0.1), toon(c), k * 0.36 + (j % 2 ? 0.07 : -0.04), 0 + j * 0.3, 0, false)); return m; };
  b.add(part(cyl(1.0, 1.0, 0.2, 24).rotateX(Math.PI / 2), toon(0xfffbeb), 0, 5.1, 0.25, 0.05), mark(0, 4.95, 0.42, 0.8, 0xdc2626));
  for (const x of [-2.5, 2.5]) b.add(part(sph(0.5, 12, 9).scale(1, 1.25, 1), toonNew(0xfb7185, { emissive: 0xdc2626, emissiveIntensity: 0.35 }), x, 3.0, 0.75, 0.05), part(cyl(0.28, 0.28, 0.12, 10), toon(0x1f2937), x, 3.6, 0.75, false));
  g.add(b);
  // たけの かき（みぎ おく）
  for (let i = 0; i < 13; i++) g.add(part(cyl(0.24, 0.24, 3.1 + (i % 2) * 0.16, 8), toon(i % 3 ? 0xa3b04a : 0x8a9a3a), 0.9 + i * 0.5, 1.55, -4.6, 0.04));
  for (const y of [0.9, 2.4]) g.add(part(cyl(0.13, 0.13, 6.6, 6).rotateZ(Math.PI / 2), toon(WOOD_D), 3.9, y, -4.34, false));
  // いわの ゆぶね
  const cx = 2.0, cz = -0.6, rx = 4.4, rz = 2.7;
  g.add(part(cyl(1, 1, 0.5, 30).scale(rx, 1, rz), toon(0x8d8782), cx, 0.25, cz, false));
  const water = part(cyl(1, 1, 0.1, 30).scale(rx - 0.4, 1, rz - 0.4), toonNew(0x7ddcd6, { emissive: 0x2a9d97, emissiveIntensity: 0.18 }), cx, 0.62, cz, false); g.add(water);
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 28).rotateX(-Math.PI / 2), curved(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }))); r.userData.dyn = r.userData.noHit = true; r.position.set(cx - 1.4 + i * 2.6, 0.7, cz + 0.4); g.add(r); rings.push(r); }
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, s = 0.72 + ((i * 7) % 5) * 0.11; g.add(part(new THREE.DodecahedronGeometry(s, 0), toon([0xa8a29e, 0x8d8782, 0xbcb6b0][i % 3]), cx + Math.cos(a) * rx, 0.45, cz + Math.sin(a) * rz, 0.06)); if (i % 2 && Math.sin(a) < 0.6) g.add(part(sph(s * 0.72, 10, 6).scale(1, 0.45, 1), toon(WHITE), cx + Math.cos(a) * rx, 0.45 + s * 0.72, cz + Math.sin(a) * rz, false)); }
  // ゆの でる つつ・ゆず・おけ
  g.add(part(cyl(0.24, 0.24, 2.4, 10).rotateZ(-0.35).rotateX(0.3), toon(0xa3b04a), 5.0, 2.0, -2.8, 0.05), part(new THREE.DodecahedronGeometry(1.1, 0), toon(0xa8a29e), 5.8, 1.1, -3.0, 0.07));
  const yuzu: THREE.Mesh[] = []; for (let i = 0; i < 5; i++) { const y = part(sph(0.3, 10, 8), toon(0xfacc15), cx - 2.2 + i * 1.05, 0.78, cz + ((i * 5) % 3) * 0.7 - 0.9, 0.04); y.userData.dyn = true; g.add(y); yuzu.push(y); }
  g.add(part(cyl(0.55, 0.48, 0.6, 14), toon(0xe0b070), -3.4, 0.3, 0.9, 0.05), part(cyl(0.57, 0.57, 0.1, 14), toon(WOOD_D), -3.4, 0.35, 0.9, false), part(cyl(0.44, 0.44, 0.05, 14), toon(0x7ddcd6), -3.4, 0.6, 0.9, false), part(boxG(0.9, 0.3, 0.6), toon(0xf9a8d4), -4.7, 0.15, 0.9, 0.04));
  const sm = steam([[cx - 2, 0.8, cz], [cx - 0.6, 0.8, cz + 0.8], [cx + 0.8, 0.8, cz - 0.6], [cx + 2, 0.8, cz + 0.4], [cx, 0.8, cz]], puff, 4.2, 0.6, 0.22);
  g.add(...sm.objs, blobShadow(8, 5).translateZ(-2.4));
  return { obj: g, tick: (t) => { sm.tick(t); rings.forEach((r, i) => { const k = (t * 0.35 + i * 0.5) % 1; r.scale.setScalar(0.3 + k * 1.2); (r.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - k); }); yuzu.forEach((y, i) => { y.position.y = 0.76 + Math.sin(t * 1.4 + i * 1.7) * 0.07; }); }, glows: [{ p: V(-5.9, 3, -3.2), r: 3.4 }, { p: V(-0.9, 3, -3.2), r: 3.4 }, { p: V(2, 1.4, 0.4), r: 4.5 }] };
}

/** 🌤️ おてんき タワー（bd_tenki）：風見どり・風速計が まわる、ひゃくようばこと 雨量ます つきの 観測とう */
function tenki(): Model {
  const g = new THREE.Group(), z = -3, sky = 0x38bdf8;
  g.add(part(cyl(4.2, 4.4, 0.5, 8), toon(STONE), 0, 0.25, z), part(cyl(3.7, 3.7, 0.14, 8), toon(0xf1f5f9), 0, 0.55, z, false));
  const r = (y: number) => 2.7 - (y - 0.5) * 0.1;
  for (let i = 0; i < 5; i++) g.add(part(cyl(r(2.3 + i * 1.8), r(0.5 + i * 1.8), 1.8, 8), toon(i % 2 ? 0xe0f2fe : 0xffffff), 0, 1.4 + i * 1.8, z, 0.08));
  for (let i = 1; i < 5; i++) g.add(part(cyl(r(0.5 + i * 1.8) + 0.1, r(0.5 + i * 1.8) + 0.1, 0.2, 8), toon(sky), 0, 0.5 + i * 1.8, z, false));
  g.add(richDoor(1.7, 2.7, 0, -0.42, 0x0369a1, { hood: sky, base: 0.5, step: false }), richWin(1.0, 1.2, 0, 5.1, -0.82));
  // にじと たいようと くもの かんばん
  [0xef4444, 0xf59e0b, 0xfde047, 0x22c55e, 0x3b82f6].forEach((c, i) => g.add(part(new THREE.TorusGeometry(1.45 - i * 0.17, 0.095, 6, 24, Math.PI), toon(c), 0, 7.1, -0.75, false)));
  for (const x of [-1.25, 1.25]) ([[0, 0, 0.42], [-0.36, -0.1, 0.3], [0.36, -0.1, 0.32]] as const).forEach(([a, b, q]) => g.add(part(sph(q, 10, 8), toon(WHITE), x + a, 7.1 + b, -0.6, 0.04)));
  // てんぼう台
  g.add(part(cyl(3.3, 2.3, 0.7, 8), toon(0x0284c7), 0, 9.8, z), part(cyl(2.3, 2.3, 2.1, 8), windowMat, 0, 11.2, z, false));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.add(part(boxG(0.22, 2.2, 0.22), toon(WHITE), Math.sin(a) * 2.28, 11.2, z + Math.cos(a) * 2.28, 0.04), part(cyl(0.06, 0.06, 0.9, 5), toon(INK), Math.sin(a) * 3.05, 10.6, z + Math.cos(a) * 3.05, false)); }
  g.add(part(new THREE.TorusGeometry(3.05, 0.09, 6, 8).rotateX(Math.PI / 2).rotateY(Math.PI / 2), toon(INK), 0, 11.05, z, false));
  for (let k = 0; k < 3; k++) g.add(part(cyl(2.2 - k * 0.85, 3.0 - k * 0.85, 0.7, 8), toon(shade(sky, k % 2 ? 0.16 : 0)), 0, 12.6 + k * 0.65, z, 0.07));
  g.add(part(cyl(0.1, 0.1, 3, 6), toon(IRON), 0, 15.6, z, false));
  // 風見どり
  const vane = new THREE.Group(); vane.userData.dyn = true; vane.position.set(0, 16.2, z);
  const ck = new THREE.Shape([[-1.1, 0.1], [-1.5, 1.0], [-0.7, 0.75], [0, 0.55], [0.5, 1.2], [0.85, 1.25], [1.2, 0.95], [0.85, 0.85], [0.7, 0.2], [0.1, -0.1], [-0.7, -0.1]].map(([a, c]) => new THREE.Vector2(a, c)));
  vane.add(part(new THREE.ExtrudeGeometry(ck, { depth: 0.18, bevelEnabled: false }).translate(0, 0.35, -0.09), toon(0xf59e0b), 0, 0, 0, 0.05), part(boxG(0.3, 0.36, 0.2), toon(0xef4444), 0.68, 1.75, 0, false), part(boxG(3.4, 0.14, 0.14), toon(IRON), 0, 0.1, 0, false), part(new THREE.ConeGeometry(0.3, 0.7, 8).rotateZ(-Math.PI / 2), toon(0xef4444), 1.9, 0.1, 0, false));
  bakeStatic(vane); g.add(vane);
  // 風速計（よこの ポール）
  g.add(part(cyl(0.12, 0.16, 5.4, 8), toon(WHITE), -5.0, 2.7, -1.6, 0.05));
  const cup = new THREE.Group(); cup.userData.dyn = true; cup.position.set(-5.0, 5.5, -1.6);
  for (let i = 0; i < 3; i++) { const a = new THREE.Group(); a.rotation.y = (i / 3) * Math.PI * 2; a.add(part(boxG(1.3, 0.1, 0.1), toon(IRON), 0.65, 0, 0, false), part(new THREE.SphereGeometry(0.42, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), toonNew(0xef4444, { side: THREE.DoubleSide }), 1.4, 0, 0, false)); cup.add(a); }
  cup.add(part(sph(0.24, 8, 6), toon(0xfde047), 0, 0, 0, false)); bakeStatic(cup); g.add(cup);
  // ひゃくようばこ（白い よろい戸・足つき）
  for (const x of [4.0, 5.8]) for (const d of [-2.0, -0.5]) g.add(part(boxG(0.18, 2.0, 0.18), toon(WHITE), x, 1, d, 0.04));
  g.add(part(boxG(2.2, 1.9, 1.9), toon(WHITE), 4.9, 2.9, -1.25, 0.07)); for (let k = 0; k < 5; k++) g.add(part(boxG(1.8, 0.1, 0.08), toon(0xcbd5e1), 4.9, 2.25 + k * 0.33, -0.27, false));
  g.add(part(gableG(2.8, 0.9, 2.4), toon(0xf1f5f9), 4.9, 3.85, -1.25, 0.06), part(cyl(0.38, 0.38, 0.9, 14), toon(0x94a3b8), 3.3, 0.45, 0.5, 0.05), part(cyl(0.3, 0.3, 0.04, 14), toon(sky), 3.3, 0.91, 0.5, false));
  g.add(blobShadow(6.4, 4.4).translateZ(z));
  return { obj: g, tick: (t) => { vane.rotation.y = -0.4 + Math.sin(t * 0.5) * 0.5 + Math.sin(t * 1.7) * 0.12; cup.rotation.y = t * 3.2; }, glows: [{ p: V(0, 11.2, -0.5), r: 5 }, { p: V(0, 5.1, -0.4), r: 3 }] };
}

const MAKE: Record<string, () => Model> = {
  bd_house: house, bd_light: lighthouse, bd_school: school, bd_wheel: wheel, bd_observ: observatory, bd_moon: moonStand, bd_onsen: onsen, bd_tenki: tenki,
  bd_imo: imoCart, bd_arbor: arbor, bd_base: spaceBase, bd_planet: library, bd_rocket: rocket, bd_xtree: xtreePlaza, bd_kotatsu: snowHut,
};
export const richBuilding = (id: string): Model | null => MAKE[id]?.() ?? null;
