/* «Профиль в 3D»: выбор WUKO 60 / 70 и цвета. Чертёж рисуется, из него вытягивается профиль со стеклом,
   цвет накатывает волной, модель плавно поворачивается. Пока человек ничего не выбрал — показывает всё сама. */
import { createKit, FILMS, clamp, lerp, inOut, seg, W, CX, CY } from '/okna-almaty/assets/js/window3d.js';
import S70 from '/okna-almaty/assets/js/section70.js';
import S60 from '/okna-almaty/assets/js/section60.js';

const root = document.getElementById('p3');
if (root) {
  let made = false; const make = () => { if (made) return; made = true; io.disconnect(); init(); };
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) make(); }, { rootMargin: '600px' });
  io.observe(root);
  // заставка зовёт в спокойный момент: модель готова заранее и при прокрутке уже на месте
  if (window.film3d >= 1) make(); else window.addEventListener('film3d-1', make, { once: true });
}

function init() {
  const canvas = root.querySelector('canvas'), stage = root.querySelector('.p3-stage');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let kit, dirty = true;
  try { kit = createKit(canvas, { mobile: window.matchMedia('(max-width: 820px)').matches, onLoad: () => { dirty = true; } }); } catch (e) { root.classList.add('nogl'); return; }
  const { THREE, scene, sun, world, film, rubber, steel, steelCut, spacerM, spacerCut, glassN, box, bar, rect, lines } = kit;

  /* ---------- Угол окна каждой серии ---------- */
  function corner(S, panes, GY) {
    const g = new THREE.Group(); world.add(g);
    const gaps = panes.slice(1).map((p, i) => [panes[i][1], p[0]]), a0 = panes[0][0], b0 = panes[panes.length - 1][1];
    const pair = (sec, mats) => [bar(sec, 'bottom', mats, g), bar(sec, 'right', mats, g)];
    const body = [pair(S.frame, film), pair(S.sash, film), pair(S.rubF, rubber), pair(S.rubS, rubber),
      pair(gaps.map(([a, b]) => box(a, b, GY + 3, GY + 10)), [spacerCut, spacerM]), pair([box(a0, b0, GY - 4, GY), ...gaps.map(([a, b]) => box(a, b, GY, GY + 3))], rubber)];
    const st = [pair(S.steelF, [steelCut, steel]), pair(S.steelS, [steelCut, steel])];
    const gl = panes.map(([a, b]) => rect(g, a, b, glassN));
    const ink = [lines([...S.frame, ...S.rubF, ...S.sash, ...S.rubS], 0x20302b, g), lines([...S.steelF, ...S.steelS], 0xd2322d, g),
      lines([...panes.map(([a, b]) => box(a, b, GY, GY + 54)), ...gaps.map(([a, b]) => box(a, b, GY + 3, GY + 10))], 0x3f978b, g)];
    return {
      g,
      set(draw, inkA, ex, up) {
        const z1 = lerp(-CX + 0.5, 0, ex), top = lerp(135, CY, up), on = ex > 0;
        ink.forEach((l) => { l.visible = inkA > 0; l.material.opacity = inkA; l.geometry.setDrawRange(0, Math.floor(l.n * draw / 2) * 2); });
        body.forEach(([b, r]) => { b.visible = on; r.visible = up > 0; b.set(-CX, 0, z1, -ex); r.set(0, 1, top, 1 - up); });
        st.forEach(([b, r]) => { b.visible = on; r.visible = up > 0; b.set(-CX + 0.8, 0, ex < 1 ? z1 : -4, -ex); r.set(4, 1, top - 1, 0); });
        gl.forEach((m) => m.set(-CX, on ? lerp(-CX + 1, -GY, ex) : -W, GY, lerp(GY + 54, CY, up)));
      }
    };
  }
  const M = { 70: corner(S70, [[34.6, 38.6], [50.7, 54.7], [64.5, 68.5]], 114), 60: corner(S60, [[34.6, 38.6], [54.6, 58.6]], 98.4) };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.ShadowMaterial({ opacity: 0.2 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1; floor.receiveShadow = true; world.add(floor);
  sun.target.position.set(-1.3, 1.5, 0.5); sun.position.set(-10, 15, 15);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 60 }); sun.shadow.camera.updateProjectionMatrix();

  /* ---------- Состояние ---------- */
  const cols = Array.from(root.querySelectorAll('[data-col]')), sers = Array.from(root.querySelectorAll('[data-p3]'));
  const name = root.querySelector('.p3-name'), wa = root.querySelector('.p3-wa'), waBase = wa.href.split('?')[0];
  let ser = '70', want = '70', from = 'white', col = 'white', wipe = 9, form = reduce ? 9 : 1.7, back = 0, auto = !reduce, clock = 0, shown = 1, t = 0, drag = 0, spin = 0, grab = null, vis = false;
  function sync() {
    cols.forEach((b) => { const on = b.dataset.col === col; b.setAttribute('aria-pressed', String(on)); if (on) name.textContent = b.dataset.name; });
    sers.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p3 === want)));
    wa.href = waBase + '?text=' + encodeURIComponent(`Здравствуйте! Интересует окно: профиль WUKO ${want}, цвет «${name.textContent}». Подскажите цену.`);
  }
  function color(id) { if (id === col) return; from = col; col = id; wipe = reduce ? 9 : 0; clock = 0; dirty = true; sync(); }
  function series(s) { if (s === want) return; want = s; back = 1; clock = 0; dirty = true; if (reduce) ser = s; sync(); }
  cols.forEach((b) => b.addEventListener('click', () => { auto = false; color(b.dataset.col); }));
  sers.forEach((b) => b.addEventListener('click', () => { auto = false; series(b.dataset.p3); }));
  canvas.addEventListener('pointerdown', (e) => { grab = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (grab === null) return; spin = (e.clientX - grab) * -0.4; drag = clamp(drag + spin, -75, 75); grab = e.clientX; dirty = true; });
  ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, () => { grab = null; }));

  const resize = () => { kit.size(0, 0, (a) => Math.max(1, 0.98 / a)); dirty = true; };
  new ResizeObserver(resize).observe(stage); resize();
  new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.2 }).observe(stage);

  const order = FILMS.slice(1).concat('white'); let cy = 116;
  let prev = performance.now();
  function tick() {
    requestAnimationFrame(tick);
    const n = performance.now(), dt = Math.min((n - prev) / 1000, 0.1); prev = n;
    if (!vis || (reduce && !dirty)) return; dirty = false;
    t += dt; wipe += dt; clock += dt;
    // смена серии: профиль уходит в свой срез, остаётся чертёж, рисуется другой
    if (ser !== want) { back = Math.max(0, back - dt * 1.7); if (back === 0) { ser = want; form = 0.15; } } else form += dt;
    if (auto && ser === want && form > 2.8 && clock > 2.6) {
      if (shown % 4 === 0) { shown++; series(ser === '70' ? '60' : '70'); } else { shown++; color(order[(order.indexOf(col) + 1) % order.length]); }
    }
    const going = ser !== want, e = going ? inOut(back) : 1;
    const ex = going ? clamp(e * 1.6) : seg(form, 0.8, 1.9), up = going ? clamp(e * 1.6 - 0.6) : seg(form, 1.4, 2.5);
    M[70].g.visible = ser === '70'; M[60].g.visible = ser === '60';
    M[ser].set(going ? 1 : seg(form, 0, 0.9), going ? 1 - e : 1 - seg(form, 1.1, 1.7), ex, up);
    kit.setFilm(from, col, wipe > 1.3 ? 9999 : lerp(W - CX - 40, W + CY + 50, inOut(clamp(wipe / 1.3))));
    if (grab === null) { spin *= Math.exp(-dt * 4); drag = clamp(drag + spin * dt * 20, -75, 75); if (!reduce) drag *= Math.exp(-dt * 0.25); }
    // срез виден лучше, пока рисуется чертёж; дальше медленный поворот туда и обратно
    const open = up, sway = reduce ? 0 : Math.sin(t * 0.55) * 21;
    cy = lerp(cy, ser === '70' ? 170 : 164, 1 - Math.exp(-dt * 3));
    kit.look([-138, lerp(cy - 60, cy, open), 45], lerp(-76, -43, open) + sway * open + drag, lerp(6, 13, open) + (reduce ? 0 : Math.sin(t * 0.37) * 3), lerp(640, 850, open));
    world.updateMatrixWorld(true); kit.renderer.render(scene, kit.camera);
  }
  sync(); kit.warm().then(() => { root.classList.add('ready'); prev = performance.now(); tick(); });
}
