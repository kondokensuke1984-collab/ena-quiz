// 島の 建物の 3D から、お店と 2D の島で つかう 絵（images/island-bld/<id>.webp）を 書き出す。
// つかいかた：game-src で npm run dev → http://localhost:5174/game/ を ひらいて、コンソールに これを はりつけ、
//   await bldPics(['bd_onsen', 'bd_tenki'])  → ダウンロードされた webp を images/island-bld/ に 入れる。
// 480px＝2D の 240。よこ 24・足もとから 上 21・下 3（3D の 単位）。curve（地面の まるみ）は 0 に しないと 下へ ずれる。
window.bldPics = async (ids) => {
  const P = '/game/src/components/island3d/';
  const T = await import((await (await fetch(P + 'common.ts')).text()).match(/"([^"]*three[^"]*\.js[^"]*)"/)[1]);
  const c = await import(P + 'common.ts'), R = await import(P + 'richModels.ts');
  const k0 = c.curve.value; c.curve.value = 0; c.windowMat.emissiveIntensity = 0;
  const cv = document.createElement('canvas'), r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(480, 480, false); r.setClearColor(0, 0);
  for (const id of ids) {
    const m = R.richBuilding(id); (m.nightOnly || []).forEach((o) => { o.visible = false; });
    const s = new T.Scene(), d = new T.DirectionalLight(0xfff4e0, 2.1); d.position.set(-20, 40, 30);
    s.add(new T.HemisphereLight(0xe0f2ff, 0x6b8f4e, 1.5), d, m.obj); c.bakeStatic(m.obj); m.tick?.(1.3, 0.016);
    const cam = new T.OrthographicCamera(-12, 12, 21, -3, 0.1, 200); cam.position.set(0, Math.sin(0.42) * 80, Math.cos(0.42) * 80); cam.lookAt(0, 0, 0);
    r.render(s, cam);
    const b = await new Promise((k) => cv.toBlob(k, 'image/webp', 0.86));
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = id + '.webp'; a.click();
  }
  c.curve.value = k0;
};
