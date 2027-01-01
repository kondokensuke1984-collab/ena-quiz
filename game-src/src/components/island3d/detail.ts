// 建物を ていねいに 見せる 部品：かわらの やね・のき・まどわく・とびら・石の どだい・れんが・いた かべ・ゆき。
// 足もとが 原点・うしろが -z・正面が +z（models.ts と同じ）。材質は toon() の 使いまわしなので、bakeStatic で 材質ごとに まとまる。
import * as THREE from 'three';
import { boxG, gableG, lampMat, part, rng, toon, windowMat } from './common';

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const cyl = (r0: number, r1: number, h: number, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);
export const sph = (r: number, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);

/** 色を あかるく（k>0）・くらく（k<0） */
export function shade(c: number, k: number): number {
  const q = new THREE.Color(c);
  q.lerp(new THREE.Color(k > 0 ? 0xffffff : 0x2a1a4a), Math.abs(k));
  return q.getHex();
}

/** 石の どだい（まわりに 石が ならぶ） */
export function stoneBase(W: number, D: number, h = 0.8, color = 0xc9c5c0): THREE.Group {
  const g = new THREE.Group();
  g.add(part(boxG(W + 0.5, h, D + 0.5), toon(shade(color, -0.12)), 0, h / 2, -D / 2));
  const n = Math.max(3, Math.round(W / 1.5)), w = (W + 0.6) / n;
  for (let i = 0; i < n; i++) g.add(part(boxG(w - 0.14, h - 0.14, 0.2), toon(shade(color, [0.25, 0, 0.4][i % 3])), -(W + 0.6) / 2 + w * (i + 0.5), h / 2, 0.28, false));
  return g;
}

/** よこいたの かべ（まわりに 細い みぞ・かどの はしら） */
export function plankWall(W: number, H: number, D: number, wall: number, o: { post?: number; gap?: number } = {}): THREE.Group {
  const g = new THREE.Group();
  g.add(part(boxG(W, H, D), toon(wall), 0, H / 2, -D / 2));
  const groove = toon(shade(wall, -0.14));
  for (let y = o.gap ?? 1.0; y < H - 0.3; y += o.gap ?? 1.0) g.add(part(boxG(W + 0.06, 0.09, D + 0.06), groove, 0, y, -D / 2, false));
  const post = toon(o.post ?? 0xffffff);
  for (const x of [-1, 1]) g.add(part(boxG(0.5, H, 0.3), post, x * (W / 2 - 0.2), H / 2, 0.06, 0.05));
  return g;
}

/** れんがの かべ（正面に れんがが うきでる） */
export function brickWall(W: number, H: number, D: number, color: number): THREE.Group {
  const g = new THREE.Group(), R = rng(7);
  g.add(part(boxG(W, H, D), toon(shade(color, 0.25)), 0, H / 2, -D / 2));
  const tones = [color, shade(color, 0.12), shade(color, -0.14)];
  const bh = 0.52, bw = 1.15;
  for (let r = 0; (r + 1) * bh <= H; r++) {
    const off = r % 2 ? bw / 2 : 0;
    for (let x = -W / 2 - off; x < W / 2 - 0.1; x += bw) {
      const a = Math.max(x, -W / 2), b = Math.min(x + bw, W / 2);
      if (b - a < 0.2) continue;
      g.add(part(boxG(b - a - 0.1, bh - 0.1, 0.14), toon(tones[Math.floor(R() * 3)]), (a + b) / 2, (r + 0.5) * bh, 0.03, false));
    }
  }
  return g;
}

export interface RoofOpts { x?: number; front?: number; back?: number; wall?: number; trim?: number; snow?: boolean; rows?: number; attic?: boolean }
/** かわらの 切妻やね。W＝のきさきの はば・h＝たかさ・D＝たてものの おくゆき・y＝のきの 高さ。三角の かべ（wall）が 正面に 見える */
export function tileRoof(W: number, h: number, D: number, y: number, color: number, o: RoofOpts = {}): THREE.Group {
  const g = new THREE.Group();
  const front = o.front ?? 0.9, back = o.back ?? 0.7, len = D + front + back, zc = (front - D - back) / 2;
  const L = Math.hypot(W / 2, h), ang = Math.atan2(h, W / 2), n = o.rows ?? Math.max(4, Math.round(L / 1.05));
  g.position.set(o.x ?? 0, y, 0);
  if (o.wall !== undefined) {
    g.add(part(gableG(W - 1.2, h - 0.5, D), toon(o.wall), 0, 0, -D / 2, 0.06));
    if (o.attic !== false) {
      g.add(part(cyl(0.72, 0.72, 0.22, 20).rotateX(Math.PI / 2), toon(0xffffff), 0, h * 0.42, 0.08, 0.05));
      g.add(part(cyl(0.52, 0.52, 0.3, 20).rotateX(Math.PI / 2), windowMat, 0, h * 0.42, 0.08, false));
      g.add(part(boxG(0.1, 1.05, 0.1), toon(0xffffff), 0, h * 0.42, 0.25, false), part(boxG(1.05, 0.1, 0.1), toon(0xffffff), 0, h * 0.42, 0.25, false));
    }
  }
  const tones = [toon(color), toon(shade(color, 0.13)), toon(shade(color, -0.1))];
  const trim = toon(o.trim ?? 0xfffbeb);
  for (const s of [-1, 1]) {
    const sl = new THREE.Group();
    sl.position.set((s * W) / 4, h / 2, zc);
    sl.rotation.z = -s * ang;
    sl.add(part(boxG(L + 0.25, 0.36, len), toon(shade(color, -0.25)), 0, 0, 0));
    const step = L / n;
    for (let k = 0; k < n; k++) {
      const row = part(boxG(step * 1.16, 0.2, len + 0.12), tones[k % 3], s * (-L / 2 + (k + 0.55) * step), 0.27, 0, false);
      row.rotation.z = s * 0.07;
      sl.add(row);
      // かわらの つぎめ
      for (let z = -len / 2 + 0.6 + (k % 2) * 0.55; z < len / 2; z += 1.1) sl.add(part(boxG(step * 0.9, 0.05, 0.08), tones[2], s * (-L / 2 + (k + 0.55) * step), 0.39, z, false));
    }
    sl.add(part(boxG(L + 0.3, 0.6, 0.28), trim, 0, 0.02, len / 2 + 0.12, 0.07));   // はふ板
    if (o.snow) {
      sl.add(part(boxG(L * 0.72, 0.42, len + 0.3), toon(0xffffff), s * -L * 0.15, 0.5, 0, 0.05));
      for (let i = 0; i < 5; i++) { const b = part(sph(0.55, 10, 7).scale(1, 0.55, 1.1), toon(0xffffff), s * L * 0.2, 0.44, -len / 2 + 0.5 + (i * (len - 1)) / 4, false); sl.add(b); }
    }
    g.add(sl);
  }
  g.add(part(boxG(0.95, 0.42, len + 0.34), o.snow ? toon(0xffffff) : tones[2], 0, h + 0.3, zc, 0.07));   // むね
  return g;
}

/** まど：わく・さん・まどだい。flowers＝花の プランター／shutter＝よろい戸の 色 */
export function richWin(w: number, h: number, x: number, y: number, z: number, o: { flowers?: boolean; shutter?: number; frame?: number; arch?: boolean } = {}): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const fr = toon(o.frame ?? 0xffffff);
  g.add(part(boxG(w + 0.5, h + 0.5, 0.24), fr, 0, 0, 0, 0.07));
  g.add(part(boxG(w, h, 0.3), windowMat, 0, 0, 0.04, false));
  // ひかりの すじ
  const gl = part(boxG(0.16, h * 0.7, 0.02), toon(0xf8fdff), -w * 0.27, 0.05, 0.2, false); gl.rotation.z = -0.35; g.add(gl);
  g.add(part(boxG(0.13, h, 0.12), fr, 0, 0, 0.18, false), part(boxG(w, 0.13, 0.12), fr, 0, h * 0.08, 0.18, false));
  if (o.arch) { const a = part(cyl((w + 0.5) / 2, (w + 0.5) / 2, 0.24, 20, ).rotateX(Math.PI / 2), fr, 0, h / 2 + 0.2, -0.02, 0.07); a.scale.y = 0.55; g.add(a); }
  g.add(part(boxG(w + 0.9, 0.24, 0.6), fr, 0, -h / 2 - 0.3, 0.2, 0.05));
  if (o.shutter !== undefined) for (const s of [-1, 1]) {
    g.add(part(boxG(0.62, h + 0.4, 0.2), toon(o.shutter), s * (w / 2 + 0.6), 0, 0.06, 0.05));
    for (let k = -1; k <= 1; k++) g.add(part(boxG(0.44, 0.1, 0.06), toon(shade(o.shutter, -0.22)), s * (w / 2 + 0.6), k * h * 0.28, 0.19, false));
  }
  if (o.flowers) {
    g.add(part(boxG(w + 0.5, 0.55, 0.65), toon(0xa16207), 0, -h / 2 - 0.55, 0.42, 0.06));
    for (let i = 0; i < 5; i++) {
      const fx = -w / 2 + 0.15 + (i * (w - 0.3)) / 4;
      g.add(part(sph(0.27, 8, 6), toon(0x4ade80), fx, -h / 2 - 0.22, 0.45, false), part(sph(0.21, 8, 6), toon([0xf472b6, 0xfacc15, 0xffffff, 0xfb7185, 0xa78bfa][i]), fx + 0.05, -h / 2 + 0.02 + (i % 2) * 0.1, 0.58, false));
    }
  }
  return g;
}

/** とびら：わく・かがみ板・小まど・ノブ・ふみ石。hood＝ひさしの 色／lamp＝よこに ランプ */
export function richDoor(w: number, h: number, x: number, z: number, color: number, o: { hood?: number; lamp?: boolean; double?: boolean; step?: boolean; base?: number } = {}): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, o.base ?? 0, z);
  g.add(part(boxG(w + 0.55, h + 0.3, 0.26), toon(0xfffbeb), 0, h / 2 + 0.12, 0, 0.07));
  const leaves = o.double ? [-w / 4, w / 4] : [0], lw = o.double ? w / 2 - 0.06 : w;
  for (const lx of leaves) {
    g.add(part(boxG(lw, h, 0.34), toon(color), lx, h / 2, 0.06, false));
    g.add(part(boxG(lw * 0.62, h * 0.3, 0.1), toon(shade(color, 0.16)), lx, h * 0.25, 0.21, false));
    g.add(part(boxG(lw * 0.58, h * 0.3, 0.1), windowMat, lx, h * 0.72, 0.21, false));
  }
  g.add(part(sph(0.17, 8, 6), toon(0xfde68a), o.double ? 0.2 : w * 0.34, h * 0.47, 0.32, false));
  if (o.double) g.add(part(sph(0.17, 8, 6), toon(0xfde68a), -0.2, h * 0.47, 0.32, false));
  if (o.step !== false) g.add(part(boxG(w + 1.1, 0.3, 1.2), toon(0xd6d3d1), 0, 0.15 - (o.base ?? 0), 0.7, 0.06));
  if (o.hood !== undefined) { const r = part(boxG(w + 1.3, 0.24, 1.3), toon(o.hood), 0, h + 0.62, 0.55, 0.07); r.rotation.x = 0.3; g.add(r); }
  if (o.lamp) { g.add(part(boxG(0.14, 0.14, 0.5), toon(0x44403c), w / 2 + 0.65, h * 0.82, 0.2, false), part(boxG(0.4, 0.55, 0.4), lampMat, w / 2 + 0.65, h * 0.72, 0.5, 0.05)); }
  return g;
}

/** えんとつ（れんがの だん・ふち） */
export function chimney(x: number, y: number, z: number, h = 3, color = 0xd97757, snow = false): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, y, z);
  g.add(part(boxG(1.3, h, 1.3), toon(color), 0, h / 2, 0));
  for (let k = 0.5; k < h - 0.2; k += 0.55) g.add(part(boxG(1.36, 0.08, 1.36), toon(shade(color, 0.3)), 0, k, 0, false));
  g.add(part(boxG(1.7, 0.4, 1.7), toon(snow ? 0xffffff : shade(color, -0.2)), 0, h + 0.1, 0, 0.07));
  return g;
}

/** うえこみ（まるい 葉の かたまり）。snow＝ゆきを かぶる */
export function shrub(x: number, z: number, s = 1, c = 0x22c55e, snow = false): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  ([[0, 0.7, 0, 0.9, 0], [-0.8, 0.5, 0.1, 0.65, 0.14], [0.8, 0.5, 0.15, 0.7, -0.1]] as const).forEach(([a, b, d, r, k]) => g.add(part(new THREE.IcosahedronGeometry(r, 1), toon(shade(c, k)), a, b, d, 0.07)));
  if (snow) g.add(part(sph(0.7, 10, 6).scale(1, 0.45, 1), toon(0xffffff), 0, 1.35, 0, false));
  return g;
}

/** ゆげ・けむり（うえへ のぼって きえる）。[x,y,z] から */
export function steam(from: [number, number, number][], mat: () => THREE.Material, rise = 3, size = 0.45, speed = 0.4): { objs: THREE.Mesh[]; tick(t: number): void } {
  const objs = from.map(([x, y, z]) => { const m = new THREE.Mesh(sph(size, 8, 6), mat()); m.userData.noHit = true; m.userData.dyn = true; m.position.set(x, y, z); return m; });
  return {
    objs,
    tick: (t) => objs.forEach((m, i) => {
      const k = (t * speed + i * 0.37) % 1, f = from[i];
      m.position.set(f[0] + Math.sin(t * 0.9 + i) * 0.35 * k, f[1] + k * rise, f[2]);
      m.scale.setScalar(0.5 + k * 1.3);
      (m.material as THREE.MeshBasicMaterial).opacity = 0.55 * Math.sin(Math.PI * Math.min(1, k * 1.05 + 0.02));
    }),
  };
}
