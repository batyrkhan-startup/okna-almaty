/* Модель окна с монтажной глубиной 70 мм (Three.js). Общая для заставки (film.js) и разреза (xray.js).
   Миллиметры; начало координат — правый нижний угол рамы, X влево отрицательный, Z — в комнату.
   Стандартное окно 1300×1400: слева глухая часть, импост, справа поворотно-откидная створка. */
import * as THREE from 'three';
import { RoomEnvironment } from '/okna-almaty/assets/vendor/RoomEnvironment.js';
import SEC from '/okna-almaty/assets/js/section70.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const lin = (t, a, b) => clamp((t - a) / (b - a));
export const seg = (t, a, b) => inOut(lin(t, a, b));
export const land = (t, a, b) => 1 - Math.pow(1 - lin(t, a, b), 4);

export const W = 1300, H = 1400, CX = 260, CY = 340; // окно и образец
const CUT = 31, SW = W / 2 + CUT, XC = -W / 2, FR = XC + CUT; // импост и границы световых проёмов
export const FILMS = ['white', 'goldoak', 'darknut', 'mahogany', 'anthracite'];

/* Сцена, свет, материалы и детали из сечения — общие для всех 3D-блоков */
export function createKit(canvas, { mobile = false, onLoad = () => {} } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.75 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.46;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 200);
  const sun = new THREE.DirectionalLight(0xfffaf4, 2);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  scene.add(sun, sun.target);
  const K = 0.01, world = new THREE.Group(); world.scale.setScalar(K); scene.add(world);

  /* ---------- Материалы ---------- */
  const loader = new THREE.TextureLoader(), tex = {};
  let whiteOk; const white0 = new Promise((r) => { whiteOk = r; }); // без белой плёнки первый кадр был бы чёрным
  FILMS.forEach((id) => {
    const done = () => { if (id === 'white') whiteOk(); onLoad(); };
    const t = loader.load('/okna-almaty/assets/img/film-' + id + '.webp', done, undefined, done);
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; tex[id] = t;
  });
  const U = { mapB: { value: tex.white }, wipe: { value: 0 }, gain: { value: 1 }, gainB: { value: 1 } };
  const film = new THREE.MeshStandardMaterial({ map: tex.white, roughness: 0.48 });
  film.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D mapB; uniform float wipe, gain, gainB; float edgeW;')
      .replace('#include <map_fragment>', `
        float along = (vW.x + ${W.toFixed(1)} + vW.y) - wipe;
        float k = smoothstep(2.0, -2.0, along);
        diffuseColor.rgb *= mix(texture2D(map, vMapUv).rgb * gain, texture2D(mapB, vMapUv).rgb * gainB, k);
        edgeW = exp(-along * along / 90.0);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, .93, .8) * edgeW * .55;');
  };
  const GAIN = { white: 0.98, anthracite: 1 };
  const std = (color, roughness, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
  const rubber = std(0x17191a, 0.75), steel = std(0xc3c9cd, 0.28, 0.95), steelCut = std(0xd2322d, 0.5), chrome = std(0xd9dbdc, 0.22, 0.9);
  const spacerM = std(0x3b4144, 0.4, 0.5), spacerCut = std(0xe0a02c, 0.8), white = std(0xe6e7e5, 0.5);
  const foamM = std(0xe3c878, 0.95), wallM = std(0xb9b5ad, 0.95), tapeO = std(0x2b3336, 0.7), tapeI = std(0xb8c4c9, 0.35, 0.6), zinc = std(0xaab2b8, 0.35, 0.85);
  const pane = () => [
    new THREE.MeshPhysicalMaterial({ color: 0xd3ecea, roughness: 0.02, transparent: true, opacity: 0.16, envMapIntensity: 1.6, depthWrite: false }),
    std(0x6fb9ae, 0.15, 0, { transparent: true, opacity: 0.9, emissive: 0x2c7a70, emissiveIntensity: 0.25 })
  ];
  const glassN = pane(), glassLow = pane();
  glassLow[0].emissive = new THREE.Color(0xffa84a); glassLow[0].emissiveIntensity = 0;

  /* ---------- Брус: сечение между двумя торцами, торцы двигаются и режутся под 45° ---------- */
  const shapeOf = (c) => {
    const s = new THREE.Shape(c[0].map(([x, y]) => new THREE.Vector2(x, y)));
    c.slice(1).forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))));
    return s;
  };
  const box = (a, b, y0, y1) => [[[a, y0], [b, y0], [b, y1], [a, y1]]];
  const TM = 110;
  // side: bottom/top идут вдоль X, left/right — вдоль Y; l и r — наружные кромки проёма
  function bar(sections, side, mats, parent, l = -W, r = 0) {
    const map = {
      bottom: (x, y, z) => [z, y, x], right: (x, y, z) => [r - y, z, x],
      left: (x, y, z) => [l + y, z, x], top: (x, y, z) => [z, H - y, x]
    }[side], flip = side === 'bottom' || side === 'right';
    const g = new THREE.ExtrudeGeometry(sections.map(shapeOf), { depth: 1, bevelEnabled: false, curveSegments: 1 });
    const src = g.attributes.position.array.slice(), n = src.length / 3, uv = g.attributes.uv.array, pos = g.attributes.position.array;
    if (flip) for (let i = 0; i < n; i += 3) for (let k = 0; k < 3; k++) { const a = (i + 1) * 3 + k, b = (i + 2) * 3 + k, q = src[a]; src[a] = src[b]; src[b] = q; }
    let key = '';
    const m = new THREE.Mesh(g, mats); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    m.set = (z0, m0, z1, m1) => {
      const kk = z0 + '|' + m0 + '|' + z1 + '|' + m1; if (kk === key) return; key = kk;
      for (let i = 0; i < n; i++) {
        const x = src[i * 3], y = src[i * 3 + 1], z = src[i * 3 + 2] > 0.5 ? z1 + m1 * y : z0 + m0 * y, p = map(x, y, z);
        pos[i * 3] = p[0]; pos[i * 3 + 1] = p[1]; pos[i * 3 + 2] = p[2]; uv[i * 2] = z / TM; uv[i * 2 + 1] = (y + x) / TM;
      }
      g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true;
    };
    if (side === 'bottom' || side === 'top') m.set(-W, 0, 0, 0); else m.set(0, 0, H, 0);
    g.computeVertexNormals(); parent.add(m); return m;
  }
  const SIDES = ['bottom', 'right', 'left', 'top'];
  const ring = (sec, mats, parent, l, r) => Object.fromEntries(SIDES.map((s) => [s, bar(sec, s, mats, parent, l, r)]));


  const rect = (parent, z0, z1, mats) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, z1 - z0), [mats[1], mats[1], mats[1], mats[1], mats[0], mats[0]]);
    m.renderOrder = 3; m.frustumCulled = false; parent.add(m);
    m.set = (l, r, b, t) => { m.visible = r - l > 1 && t - b > 1; if (m.visible) { m.scale.set(r - l, t - b, 1); m.position.set((l + r) / 2, (b + t) / 2, (z0 + z1) / 2); } };
    return m;
  };
  const lines = (secs, color, parent = world) => {
    const p = [];
    secs.forEach((c) => c.forEach((r) => r.forEach((a, i) => { const b = r[(i + 1) % r.length]; p.push(-CX - 1, a[1], a[0], -CX - 1, b[1], b[0]); })));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true })); l.frustumCulled = false; l.renderOrder = 5; l.n = p.length / 3; parent.add(l); return l;
  };

  const setFilm = (a, b, w) => { film.map = tex[a]; U.gain.value = GAIN[a] || 1.12; U.mapB.value = tex[b]; U.gainB.value = GAIN[b] || 1.12; U.wipe.value = w; };
  let far = 1;
  const look = (c, az, el, d) => {
    const A = az * Math.PI / 180, E = clamp(el, -4, 60) * Math.PI / 180, R = d * far * K, x = c[0] * K, y = c[1] * K, z = c[2] * K;
    camera.position.set(x + Math.sin(A) * Math.cos(E) * R, y + Math.sin(E) * R, z + Math.cos(A) * Math.cos(E) * R); camera.lookAt(x, y, z); camera.updateMatrixWorld();
  };
  const size = (dx, dy, fr) => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return false;
    renderer.setSize(w, h, false); camera.aspect = w / h; far = fr(w / h); camera.setViewOffset(w, h, dx * w, dy * h, w, h); camera.updateProjectionMatrix(); return true;
  };
  // готовит материалы заранее и не подвешивает страницу; ждём не дольше трёх секунд
  const warm = () => Promise.race([Promise.all([white0, renderer.compileAsync(scene, camera)]), new Promise((r) => setTimeout(r, 3000))]).catch(() => {});
  return { warm, THREE, renderer, scene, camera, sun, K, world, setFilm, film, rubber, steel, steelCut, chrome, spacerM, spacerCut, white, foamM, wallM, tapeO, tapeI, zinc, glassN, glassLow, shapeOf, box, bar, SIDES, ring, rect, lines, look, size };
}

export function createWindow(canvas, opts) {
  const { warm, renderer, scene, camera, sun, K, world, setFilm, film, rubber, steel, steelCut, chrome, spacerM, spacerCut, white, foamM, wallM, tapeO, tapeI, zinc, glassN, glassLow, shapeOf, box, bar, SIDES, ring, rect, lines, look, size } = createKit(canvas, opts);

  /* ---------- Детали ---------- */
  const G = {}; const grp = (n, p = world) => { G[n] = new THREE.Group(); p.add(G[n]); return G[n]; };
  grp('frame'); grp('mull'); grp('glassF'); grp('beadF'); grp('steelF'); grp('mount');
  grp('swing').position.set(-46, 0, 87); grp('tilt', G.swing).position.set(0, 46, 0); grp('sash', G.tilt).position.set(46, -46, -87);
  grp('glassS', G.sash); grp('steelS', G.sash); grp('hw', G.sash); grp('handle', G.sash); grp('hinge', G.sash);

  const frame = [ring(SEC.frame, film, G.frame), ring(SEC.rubF, rubber, G.frame)];
  const sash = [ring(SEC.sash, film, G.sash, -SW), ring(SEC.rubS, rubber, G.sash, -SW)];
  const steelF = { bottom: bar(SEC.steelF, 'bottom', [steelCut, steel], G.steelF), right: bar(SEC.steelF, 'right', [steelCut, steel], G.steelF) };
  const steelS = { bottom: bar(SEC.steelS, 'bottom', [steelCut, steel], G.steelS), right: bar(SEC.steelS, 'right', [steelCut, steel], G.steelS) };
  const PANES = [[34.6, 38.6], [50.7, 54.7], [64.5, 68.5]], GAPS = [[38.6, 50.7], [54.7, 64.5]], GY = 114, GF = 53, DF = -17, DY = GF - GY;
  const inS = [ring(GAPS.map(([a, b]) => box(a, b, 117, 124)), [spacerCut, spacerM], G.glassS, -SW), ring([box(35, 68, 110, 114), ...GAPS.map(([a, b]) => box(a, b, 114, 117))], rubber, G.glassS, -SW)];
  const inF = [ring(GAPS.map(([a, b]) => box(a + DF, b + DF, 117 + DY, 124 + DY)), [spacerCut, spacerM], G.glassF, -W, FR), ring(GAPS.map(([a, b]) => box(a + DF, b + DF, 114 + DY, 117 + DY)), rubber, G.glassF, -W, FR)];
  const beadF = [ring([[[[57.4, 53.9], [69.9, 53.9], [69.9, 59], [62.5, 72], [59, 72.6], [57.4, 71]]]], film, G.beadF, -W, FR), ring([box(51.6, 57.6, 62, 71)], rubber, G.beadF, -W, FR)];
  ring([box(13.4, 17.4, 62, 71)], rubber, G.frame, -W, FR); // наружный уплотнитель глухой части
  const rubOut = G.frame.children.slice(-4);

  // Импост: две половины той же рамы, сложенные спинками
  const half = SEC.frame[0][0], i0 = half.findIndex((p, i) => p[1] >= CUT && half[(i - 1 + half.length) % half.length][1] < CUT);
  const up = []; for (let i = 0; i < half.length; i++) { const p = half[(i0 + i) % half.length]; if (p[1] < CUT) break; up.push(p); }
  const ins = (x) => 35 + (x - 35) * 0.984, a0 = up[0][0] < 35 ? 0 : 70, mShape = [[...up.map(([x, y]) => [ins(x), y]), [ins(70 - a0), CUT], [ins(a0), CUT]]];
  const mull = [bar([mShape], 'left', film, G.mull, -SW), bar([mShape], 'right', film, G.mull, -W, FR)];

  // Стёкла
  const gS = PANES.map(([a, b], i) => rect(G.glassS, a, b, i === 2 ? glassLow : glassN));
  const gF = PANES.map(([a, b]) => rect(G.glassF, a + DF, b + DF, glassN));

  // Фурнитура, петли, ручка
  const rods = ring([box(53, 65, 62.5, 65.5)], chrome, G.hw, -SW);
  SIDES.forEach((s) => (s === 'bottom' || s === 'top' ? rods[s].set(-SW + 95, 0, -95, 0) : rods[s].set(95, 0, H - 95, 0)));
  const put = (geo, mat, x, y, z, p) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
  const cam = new THREE.CylinderGeometry(6, 6, 9, 24);
  [[-SW / 2, 58], [-SW / 2, H - 58]].forEach(([x, y]) => put(cam, chrome, x, y, 59, G.hw));
  [[-SW + 58, 330], [-SW + 58, H - 330], [-58, H / 2]].forEach(([x, y]) => { put(cam, chrome, x, y, 59, G.hw).rotation.z = Math.PI / 2; });
  [120, H - 120].forEach((y) => { put(new THREE.CylinderGeometry(7.5, 7.5, 74, 28), chrome, -38, y, 93, G.hinge); put(new THREE.BoxGeometry(26, 58, 4), chrome, -54, y, 89.5, G.hinge); });
  const pill = (w, h, d, y0) => {
    const r = w / 2, s = new THREE.Shape(); s.absarc(0, y0 + h - r, r, 0, Math.PI); s.absarc(0, y0 + r, r, Math.PI, Math.PI * 2); s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 2, bevelThickness: 2, bevelSegments: 4, curveSegments: 20 });
  };
  const HX = -SW + 80, handle = new THREE.Group(), lever = new THREE.Group(); handle.position.set(HX, H / 2, 87); G.handle.add(handle);
  put(pill(27, 68, 7, -34), chrome, 0, 0, 0, handle); handle.add(lever);
  put(new THREE.CylinderGeometry(8, 9, 34, 28), chrome, 0, 0, 24, lever).rotation.x = Math.PI / 2; put(pill(18, 128, 8, -118), chrome, 0, 0, 38, lever);

  // Низ окна: подставочный профиль, подоконник, шов, отлив, стена
  const holes = (x0, x1, n, y0, y1) => Array.from({ length: n }, (_, i) => { const w = (x1 - x0) / n, a = x0 + w * i + 1, b = a + w - 2; return [[a, y0], [a, y1], [b, y1], [b, y0]]; });
  const M = {
    base: bar([[...box(6, 64, -30, -0.6), ...holes(8, 62, 3, -28, -3)]], 'bottom', white, G.mount),
    sill: bar([[...box(65, 262, -30, -10), ...holes(67, 260, 9, -27.5, -12.5)]], 'bottom', white, G.mount),
    drip: bar([[[[4, -5], [4, -7], [-92, -24], [-92, -34], [-94, -34], [-94, -22.4]]]], 'bottom', zinc, G.mount),
    foam: bar([box(4, 64, -56, -30)], 'bottom', foamM, G.mount), tO: bar([box(1, 4, -60, -8)], 'bottom', tapeO, G.mount), tI: bar([box(64, 67, -60, -30)], 'bottom', tapeI, G.mount),
    wall: bar([box(-78, 236, -190, -56)], 'bottom', wallM, G.mount)
  };

  // Подсветка: воздух в камерах и путь воды на срезе
  const flat = (secs, color, x, order) => {
    const g = new THREE.ShapeGeometry(secs.map((c) => shapeOf([c]))), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, x, p.getY(i), p.getX(i));
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })); m.renderOrder = order; world.add(m); return m;
  };
  const air = flat([...SEC.frame[0].slice(1), ...SEC.sash[0].slice(1)], 0x3aa58c, -CX - 0.6, 4);
  const water = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-CX - 5, 60, 18], [-CX - 5, 50, 17], [-CX - 5, 40, 8], [-CX - 5, 26, 4], [-CX - 5, 20, -8], [-CX - 5, 2, -20]].map((p) => new THREE.Vector3(...p))), 60, 2.2, 12),
    new THREE.MeshBasicMaterial({ color: 0x2f86d6, transparent: true, opacity: 0, toneMapped: false })); world.add(water);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.ShadowMaterial({ opacity: 0.2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; world.add(floor);

  /* ---------- Чертёж на срезе ---------- */
  const sketch = [lines([...SEC.frame, ...SEC.rubF, ...SEC.sash, ...SEC.rubS], 0x20302b), lines([...SEC.steelF, ...SEC.steelS], 0xd2322d),
    lines([...PANES.map(([a, b]) => box(a, b, GY, 168)), ...GAPS.map(([a, b]) => box(a, b, 117, 124))], 0x3f978b)];

  /* ---------- Состояние ----------
     draw/ink — чертёж; ex, up — профиль вытягивается; g — образец вырастает в окно; steel — сталь выдвинута;
     e — окно разобрано; op/ti — створка открыта/откинута; lever — ручка; fit — ручка и петли; sill — подоконник;
     mount — узел монтажа; air, water, low — подсветка */
  const DEF = { draw: 0, ink: 0, ex: 1, up: 1, g: 0, steel: 0, e: 0, op: 0, ti: 0, lever: 0, fit: 0, sill: 0, mount: 0, air: 0, water: 0, low: 0 };
  function set(state) {
    const s = { ...DEF, ...state };
    sketch.forEach((l) => { l.visible = s.ink > 0; l.material.opacity = s.ink; l.geometry.setDrawRange(0, Math.floor(l.n * s.draw / 2) * 2); });
    const a = inOut(clamp(s.g / 0.45)), h = inOut(clamp((s.g - 0.32) / 0.5)), b = inOut(clamp((s.g - 0.76) / 0.24)); // ширина, высота, верх
    const Yl = Math.min(lerp(CY, H, h), 120 + 6000 * h);
    const Fx = lerp(-CX, -W, a), Fy = lerp(CY, H, h), z1 = lerp(-CX + 0.5, 0, s.ex), m1 = -s.ex, body = s.ex > 0;
    const near = (x, end) => clamp(1 - Math.abs(x - end) / 90); // угол 45° появляется у самого края
    const Ty = lerp(135, Fy, s.up), mY = s.g > 0 ? -near(Fy, H) : 1 - s.up;
    // четыре стороны проёма [l, r]
    const four = (R, l, r, main) => {
      const L = Math.max(Fx, l), B = Math.max(lerp(r - 250, -W, b), l), on = Fx < r - 250 || main;
      R.bottom.visible = body && on; R.bottom.set(L, near(L, l), main ? z1 : r, main ? m1 : -1);
      R.right.visible = main ? s.up > 0 : h > 0; R.right.set(0, 1, main ? Ty : Yl, main ? mY : -near(Yl, H));
      R.top.visible = b > 0; R.left.visible = h > 0; R.top.set(B, near(B, l), r, -1); R.left.set(0, 1, Yl, -near(Yl, H));
    };
    frame.forEach((R) => four(R, -W, 0, true)); sash.forEach((R) => four(R, -SW, 0, true)); inS.forEach((R) => four(R, -SW, 0, true));
    [...inF, ...beadF].forEach((R) => four(R, -W, FR, false));
    rubOut.forEach((m) => { m.visible = s.g >= 1; });
    if (s.g >= 1) { rubOut[0].set(-W, 1, FR, -1); rubOut[1].set(0, 1, H, -1); rubOut[2].set(0, 1, H, -1); rubOut[3].set(-W, 1, FR, -1); }
    mull.forEach((m) => { m.visible = h > 0; m.set(49, 0, Math.min(Yl, H - 49), 0); });
    G.steelF.visible = G.steelS.visible = body && s.g < 0.6;
    [steelF, steelS].forEach((R, i) => { R.bottom.set(Fx + 0.8, 0, s.ex < 1 ? z1 : -4, m1); R.right.visible = s.up > 0; R.right.set(4, 1, Ty - 1, 0); });
    G.steelF.position.x = -185 * s.steel; G.steelS.position.x = -120 * s.steel;
    [steelF.right, steelS.right].forEach((m) => { m.position.x = s.steel ? (m === steelF.right ? 185 : 120) * s.steel : 0; });
    // стекло сразу вместе с профилем и ровно по его срезу
    const gt = Math.min(lerp(168, Fy, s.up), H - GY);
    gS.forEach((m) => m.set(Math.max(Fx, -SW + GY), body ? lerp(-CX + 1, -GY, s.ex) : -W, GY, gt));
    gF.forEach((m) => m.set(Math.max(Fx, -W + GF), FR - GF, GF, Math.min(Fy, H - GF)));

    // разбор на детали
    const e = s.e;
    G.mull.position.set(0, 0, 150 * e); G.glassF.position.set(-250 * e, 0, 330 * e); G.beadF.position.set(-380 * e, 0, 560 * e);
    G.sash.position.set(46 + 120 * e, -46, -87 + 330 * e);
    G.glassS.position.set(210 * e, 0, 330 * e); G.handle.position.set(0, 0, 130 * e); G.hw.position.set(-20 * e, 0, -130 * e); G.hinge.position.set(70 * e, 0, 40 * e);
    G.hw.visible = s.g > 0.98; G.handle.visible = G.hinge.visible = s.fit > 0;
    handle.scale.setScalar(Math.max(0.001, s.fit)); G.hinge.children.forEach((m) => m.scale.setScalar(Math.max(0.001, s.fit)));
    G.swing.rotation.y = 0.95 * s.op; G.tilt.rotation.x = 0.13 * s.ti; lever.rotation.z = s.lever * Math.PI / 2;

    // низ окна
    const full = s.g > 0.5, k = full ? s.sill : s.mount;
    G.mount.visible = k > 0;
    const L = full ? -W : -CX, off = 1 - k;
    M.base.set(L, 0, 0, 0); M.sill.set(full ? -W - 70 : L, 0, full ? 70 : 0, 0); M.drip.set(L, 0, 0, 0);
    ['foam', 'tO', 'tI', 'wall'].forEach((n) => { M[n].visible = !full; M[n].set(L, 0, 0, 0); M[n].position.y = -160 * off; }); M.drip.visible = !full;
    M.sill.position.set(0, -120 * e, 380 * off + 260 * e); M.base.position.y = -90 * off - 60 * e; M.drip.position.z = -200 * off;
    floor.position.y = full ? lerp(-1, -31, k) - 125 * e : lerp(-1, -190, k);
    air.visible = s.air > 0; air.material.opacity = 0.85 * s.air; water.visible = s.water > 0; water.material.opacity = s.water;
    glassLow[0].emissiveIntensity = 0.9 * s.low; glassLow[0].opacity = lerp(0.16, 0.5, s.low);
    const span = lerp(4.6, 17, clamp(s.g * 1.4)), sc = sun.shadow.camera;
    sun.target.position.set(lerp(-1.4, -6.5, a), lerp(1.5, 6, h), 0.8); sun.position.copy(sun.target.position).add(new THREE.Vector3(-9, 14, 14));
    if (Math.abs(sc.right - span) > 0.01) { sc.left = sc.bottom = -span; sc.right = sc.top = span; sc.near = 1; sc.far = 60; sc.updateProjectionMatrix(); }
    world.updateMatrixWorld(true);
  }

  const v = new THREE.Vector3();
  // точки подписей: деталь и место на ней
  const PTS = {
    frame: ['frame', -W + 30, 1130, 70], mull: ['mull', XC, 930, 70], glassF: ['glassF', -W + 330, 800, 52], beadF: ['beadF', -W + 66, 420, 72], sash: ['sash', -300, H - 80, 87],
    glassS: ['glassS', -290, 760, 69], handle: ['handle', HX, H / 2 + 10, 110], hinge: ['hinge', -38, 120, 98], hw: ['hw', -SW + 64, 950, 60], cams: ['hw', -SW + 58, 330, 60], sill: ['mount', -W * 0.42, -10, 240]
  };
  return {
    renderer, camera, set, warm,
    film: setFilm,
    look, size,
    // экранные координаты точки (мм) или именованной детали
    at(p) {
      if (typeof p === 'string') { const q = PTS[p]; v.set(q[1], q[2], q[3]); if (q[0] === 'mount') v.add(M.sill.position); G[q[0]].localToWorld(v); } else world.localToWorld(v.set(...p));
      v.project(camera); return [(v.x + 1) / 2 * canvas.clientWidth, (1 - v.y) / 2 * canvas.clientHeight];
    },
    render() { renderer.render(scene, camera); }
  };
}
