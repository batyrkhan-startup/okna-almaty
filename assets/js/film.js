/* Заставка: чертёж оживает, профиль сразу со стеклом, вырастает обычное окно, разбирается на детали и открывается.
   Модель — window3d.js; здесь только время, камера и подписи. */
import { createWindow, clamp, lerp, inOut, lin, seg, land, W, H, CX, CY } from '/okna-almaty/assets/js/window3d.js';

const root = document.getElementById('film');
const canvas = document.getElementById('film-canvas');
if (root && canvas) init();

function init() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let win, dirty = true;
  try { win = createWindow(canvas, { mobile: window.matchMedia('(max-width: 820px)').matches, onLoad: () => { dirty = true; } }); } catch (e) { root.classList.add('film-fallback'); return; }

  const ST = [0, 3.7, 6.7, 10.5, 13.5, 18.7, 25]; // начала шагов и конец
  const START = 2.4, END = ST[6], FADE = 0.45, WD = 0.9;
  const WIPES = [[6.8, 'goldoak'], [8, 'darknut'], [9.2, 'anthracite']];
  // время, цель (мм), азимут, наклон, расстояние
  const CAM = [
    [0, [-260, 84, 44], -90, 0, 470], [1.2, [-260, 84, 44], -87, 1, 470], [2.9, [-140, 170, 45], -46, 13, 1010], [3.7, [-140, 170, 45], -43, 13, 990],
    [4.7, [-240, 150, 45], -55, 13, 1010], [5.7, [-240, 150, 45], -51, 13, 1000], [6.7, [-140, 170, 45], -42, 12, 960],
    [10.4, [-140, 170, 45], -26, 10, 930], [12, [-650, 680, 60], -26, 6, 3650], [13.5, [-650, 680, 60], -27, 7, 3650],
    [14.8, [-610, 640, 260], -37, 12, 4700], [17.6, [-610, 640, 260], -31, 11, 4600], [18.8, [-650, 680, 60], -20, 6, 3650], [20.4, [-620, 680, 200], 20, 7, 3700], [22, [-640, 680, 100], 24, 7, 3650], [23.3, [-640, 680, 100], 34, 8, 3650], [25, [-640, 680, 80], 26, 6, 3600]
  ];
  const camAt = (t) => {
    let i = 0; while (i < CAM.length - 2 && t >= CAM[i + 1][0]) i++;
    const a = CAM[i], b = CAM[i + 1], x = lin(t, a[0], b[0]), k = x * x * (3 - 2 * x);
    return [[0, 1, 2].map((j) => lerp(a[1][j], b[1][j], k)), lerp(a[2], b[2], k), lerp(a[3], b[3], k), lerp(a[4], b[4], k)];
  };

  const caps = Array.from(root.querySelectorAll('.fs-cap')), dots = Array.from(root.querySelectorAll('.fs-nav button[data-step]'));
  const chipBox = root.querySelector('.fs-chips'), chipName = root.querySelector('.fs-chips b'), chips = Array.from(root.querySelectorAll('.fs-chips button'));
  const labels = Array.from(root.querySelectorAll('.fs-lb')), playBtn = root.querySelector('.film-play');
  let userFilm = null, userT = 0, shown = '', drag = 0, px = 0, py = 0, spx = 0, spy = 0;
  const now = () => performance.now() / 1000;
  function setFilm(a, b, w) {
    win.film(a, b, w); const id = w > W - CX + 100 ? b : a; if (id === shown) return; shown = id;
    chips.forEach((c) => { const on = c.dataset.film === id; c.setAttribute('aria-pressed', String(on)); if (on) chipName.textContent = c.dataset.name; });
  }

  function update(t, n) {
    win.set({
      draw: seg(t, 0.05, 1.2), ink: 1 - seg(t, 1.5, 2.1), ex: seg(t, 1.2, 2.4), up: seg(t, 1.9, 3),
      steel: seg(t, 3.8, 4.7) * (1 - seg(t, 5.6, 6.5)), g: lin(t, 10.5, 12.9), fit: land(t, 12.7, 13.2), sill: land(t, 12.5, 13.3),
      e: seg(t, 13.5, 14.8) * (1 - seg(t, 17.5, 18.7)),
      op: seg(t, 19.2, 20.4) * (1 - seg(t, 21, 22)), ti: seg(t, 22.6, 23.3) * (1 - seg(t, 24, 24.6)),
      lever: -(seg(t, 18.9, 19.2) + seg(t, 22.2, 22.6)) + 2 * seg(t, 24.6, 24.9)
    });
    if (userFilm) setFilm(userFilm[0], userFilm[1], lerp(-60, W + H + 60, inOut(clamp((n - userT) / 1.1))));
    else {
      let a = 'white', b = 'white', w = -60;
      WIPES.forEach(([s, id], i) => { if (t >= s) { a = i ? WIPES[i - 1][1] : 'white'; b = id; w = t > s + WD ? 9999 : lerp(W - CX - 30, W + CY + 40, seg(t, s, s + WD)); } });
      setFilm(a, b, w);
    }
    const [c, az, el, d] = camAt(t);
    win.look(c, az + drag + spx * 5 + Math.sin(n * 0.5) * 0.8, el + spy * 3, d);
    const on = t > 14.5 && t < 17.5;
    labels.forEach((l) => { l.classList.toggle('on', on); if (t > 13.5 && t < 18.7) { const [x, y] = win.at(l.dataset.at); l.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } });
    canvas.style.opacity = String(Math.min(1, lin(END + FADE - t, 0, FADE)));
  }

  /* ---------- Управление ---------- */
  // первый показ начинается сразу с объёмного профиля (тот же кадр лежит картинкой film-start-*.webp), круг дальше идёт с чертежа
  let time = START, playing = !reduce, step = -1;
  const setPlaying = (on) => { playing = on; playBtn.setAttribute('aria-label', on ? 'Пауза' : 'Продолжить'); playBtn.classList.toggle('paused', !on); };
  playBtn.addEventListener('click', () => setPlaying(!playing));
  dots.forEach((d, i) => d.addEventListener('click', () => { time = reduce ? [3.4, 5.2, 10, 13.4, 16, 20.8][i] : ST[i] + 0.01; if (i < 2) userFilm = null; dirty = true; }));
  chips.forEach((c) => c.addEventListener('click', () => {
    if (c.dataset.film === shown) return;
    userFilm = [shown, c.dataset.film]; userT = now() - (reduce ? 9 : 0); dirty = true;
  }));
  function syncUI() {
    let s = 0; for (let i = 0; i < 6; i++) if (time >= ST[i]) s = i;
    if (s !== step) {
      step = s;
      caps.forEach((c, i) => c.classList.toggle('on', i === s));
      dots.forEach((d, i) => { d.classList.toggle('on', i === s); d.classList.toggle('done', i < s); d.setAttribute('aria-current', i === s ? 'step' : 'false'); });
      chipBox.classList.toggle('on', s >= 2);
    }
    dots[s].querySelector('u').style.transform = `scaleX(${lin(time, ST[s], ST[s + 1])})`;
  }
  let grab = null;
  root.addEventListener('pointermove', (e) => {
    if (grab !== null) { drag = clamp(drag + (e.clientX - grab) * -0.35, -70, 70); grab = e.clientX; dirty = true; return; }
    if (e.pointerType === 'mouse') { const r = root.getBoundingClientRect(); px = -((e.clientX - r.left) / r.width - 0.5) * 2; py = ((e.clientY - r.top) / r.height - 0.5) * 2; }
  });
  canvas.addEventListener('pointerdown', (e) => { grab = e.clientX; canvas.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, () => { grab = null; }));

  const resize = () => { const nar = canvas.clientWidth <= 820; win.size(nar ? 0 : -0.21, nar ? 0.2 : 0.03, (a) => (nar ? 1.95 : Math.max(1.08, 1.75 / a))); dirty = true; };
  window.addEventListener('resize', resize); resize();
  let visible = true, prev = now(), first = true, called = 0;
  const CALM = [5, 8.95];
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(root);
  function tick() {
    requestAnimationFrame(tick);
    const n = now(), dt = Math.min(n - prev, 0.1); prev = n;
    if (!visible) return;
    if (playing && grab === null) { time += dt; if (time > END + FADE) { time = 0; userFilm = null; } }
    if (reduce && !dirty) return;
    const k = 1 - Math.exp(-dt * 4); spx += (px - spx) * k; spy += (py - spy) * k; if (grab === null) drag *= Math.exp(-dt * 1.2);
    syncUI(); update(time, n); win.render(); dirty = false;
    if (first) { first = false; root.classList.add('film-ready'); performance.mark('film3d'); }
    // нижние 3D-блоки готовятся, когда в кадре почти нет движения, иначе заставка дёрнется
    if (called < 2 && (!playing || time >= CALM[called])) { window.film3d = ++called; window.dispatchEvent(new Event('film3d-' + called)); }
  }
  if (reduce) { time = 16; setPlaying(false); }
  root.filmSeek = (t) => { time = t; userFilm = null; setPlaying(false); dirty = true; }; // для проверки
  update(time, now()); win.warm().then(() => { prev = now(); tick(); });
}
