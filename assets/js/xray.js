/* «Из чего состоит окно»: целое окно, разрез и монтаж. Камера стоит на месте, у каждой детали подпись с линией.
   Нажали подпись — деталь показывает себя: сталь выезжает, створка открывается, камеры подсвечиваются. */
import { createWindow, clamp, lerp, CX } from '/okna-almaty/assets/js/window3d.js';

const root = document.getElementById('xr');
if (root) {
  // модель тяжёлая: создаём, когда блок близко
  let made = false; const make = () => { if (made) return; made = true; io.disconnect(); init(); };
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) make(); }, { rootMargin: '700px' });
  io.observe(root);
  // заставка зовёт в спокойный момент: модель готова заранее и при прокрутке уже на месте
  if (window.film3d >= 2) make(); else window.addEventListener('film3d-2', make, { once: true });
}

function init() {
  const canvas = root.querySelector('canvas'), stage = root.querySelector('.xr-stage'), svg = root.querySelector('.xr-lines');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let win, still = 0;
  try { win = createWindow(canvas, { mobile: window.matchMedia('(max-width: 820px)').matches, onLoad: () => { still = 0; } }); } catch (e) { root.classList.add('nogl'); return; }
  const E = -CX - 1;
  // камера: цель, азимут, наклон, расстояние; детали: точка (мм или имя), что при этом происходит
  const V = {
    window: {
      cam: [[-640, 670, 60], 20, 7, 3900], base: { g: 1, fit: 1, sill: 1 },
      parts: { frame: ['frame'], glass: ['glassF'], bead: ['beadF'], mull: ['mull'], sash: ['sash'], handle: ['handle', { lever: -1 }], hardware: ['hw', { op: 1 }], hinges: ['hinge'], sill: ['sill'] }
    },
    section: {
      cam: [[-190, 118, 45], -58, 11, 800], base: { g: 0 },
      parts: {
        glass: [[E, 225, 36]], spacer: [[E, 121, 44]], gaskets: [[E, 58, 36]], chambers: [[E, 34, 7], { air: 1 }], drain: [[E, 12, -12], { water: 1 }],
        lowe: [[-200, 235, 69], { low: 1 }], bead: [[-200, 124, 79]], profile: [[-170, 85, 88]], steel: [[E, 10, 42], { steel: 0.55 }]
      }
    },
    mount: {
      cam: [[-190, 10, 70], -58, 13, 1080], base: { g: 0, mount: 1 },
      parts: { drip: [[E, -14, -50]], tapeO: [[E, -45, 2]], wall: [[E, -130, 30]], sill: [[-190, -10, 200]], base: [[E, -8, 34]], foam: [[E, -43, 40]] }
    }
  };
  const tabs = Array.from(document.querySelectorAll('#construction [data-xv]')), cards = Array.from(root.querySelectorAll('.xr-card')), ways = root.querySelector('.xr-ways');
  const labs = Array.from(root.querySelectorAll('.xr-lb')).map((el) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = '<path/><circle r="4.5"/>'; svg.append(g);
    return { el, v: el.dataset.v, id: el.dataset.c, right: el.dataset.side === 'r', path: g.firstChild, dot: g.lastChild, g };
  });
  const KEYS = ['op', 'lever', 'steel', 'mount', 'air', 'water', 'low'], cur = Object.fromEntries(KEYS.map((k) => [k, 0]));
  let view = 'window', sel = '', next = null, fade = 1, auto = !reduce, clock = 0, drag = 0, vis = false, grab = null;

  function pick(id) {
    sel = id; clock = 0; still = 0; svg.classList.toggle('solo', id === 'steel');
    cards.forEach((c) => { c.hidden = !(c.dataset.v === view && c.dataset.c === id); });
    labs.forEach((l) => { const on = l.v === view && l.id === id; l.el.setAttribute('aria-pressed', String(on)); l.g.classList.toggle('on', on); });
  }
  function setView(v) {
    if (v === (next || view)) return; next = v; still = 0;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.xv === v)));
  }
  tabs.forEach((t) => t.addEventListener('click', () => setView(t.dataset.xv)));
  labs.forEach((l) => l.el.addEventListener('click', () => { auto = false; pick(l.id); }));

  canvas.addEventListener('pointerdown', (e) => { grab = e.clientX; auto = false; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (grab === null) return; drag = clamp(drag + (e.clientX - grab) * -0.3, -45, 45); grab = e.clientX; still = 0; });
  ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, () => { grab = null; }));

  const resize = () => { win.size(0, 0, (a) => Math.max(1, 1.3 / a)); still = 0; };
  new ResizeObserver(resize).observe(stage); resize();
  new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.15 }).observe(stage);
  win.film('white', 'white', 9999);

  // подписи стоят колонками слева и справа, не наезжая друг на друга
  function place() {
    const w = canvas.clientWidth, h = canvas.clientHeight, gap = w < 600 ? 34 : 42;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    labs.forEach((l) => { const on = l.v === view && fade > 0.6; l.el.style.visibility = on ? 'visible' : 'hidden'; l.g.style.display = on ? '' : 'none'; });
    [false, true].forEach((right) => {
      const col = labs.filter((l) => l.v === view && l.right === right).map((l) => { const p = win.at(V[view].parts[l.id][0]); return { l, x: p[0], py: p[1], y: p[1] }; }).sort((a, b) => a.py - b.py);
      col.forEach((c, i) => { c.y = Math.max(c.y, i ? col[i - 1].y + gap : 20); });
      for (let i = col.length - 1; i >= 0; i--) col[i].y = Math.min(col[i].y, i === col.length - 1 ? h - 50 : col[i + 1].y - gap);
      col.forEach(({ l, x, py, y }) => {
        const bw = l.el.offsetWidth, lx = right ? w - bw : 0, ex = right ? lx - 2 : bw + 2;
        l.el.style.transform = `translate(${lx.toFixed(1)}px,${(y - l.el.offsetHeight / 2).toFixed(1)}px)`;
        l.path.setAttribute('d', `M${ex} ${y}L${ex + (right ? -12 : 12)} ${y}L${x} ${py}`); l.dot.setAttribute('cx', x); l.dot.setAttribute('cy', py);
      });
    });
  }

  let prev = performance.now();
  function tick() {
    requestAnimationFrame(tick);
    const n = performance.now(), dt = Math.min((n - prev) / 1000, 0.1); prev = n; if (!vis) return;
    if (auto && !next) { clock += dt; if (clock > 5) { const ids = labs.filter((l) => l.v === view).map((l) => l.id); pick(ids[(ids.indexOf(sel) + 1) % ids.length]); } }
    if (next) {
      fade = Math.max(0, fade - dt * 5); still = 0;
      if (fade === 0) { view = next; next = null; drag = 0; KEYS.forEach((k) => { cur[k] = V[view].base[k] || 0; }); ways.hidden = view === 'window'; pick(labs.find((l) => l.v === view).id); }
    } else if (fade < 1) { fade = Math.min(1, fade + dt * 4); still = 0; }
    if (still > 60) return; still++;
    const goal = { ...V[view].base, ...V[view].parts[sel][1] }, k = reduce ? 1 : 1 - Math.exp(-dt * 3.4);
    KEYS.forEach((q) => { const t = goal[q] || 0, d = Math.abs(t - cur[q]); if (d > 0.002) { cur[q] = lerp(cur[q], t, k); still = 0; } else cur[q] = t; });
    const c = V[view].cam;
    win.set({ ...V[view].base, ...cur }); win.look(c[0], c[1] + drag, c[2], c[3]); win.render();
    canvas.style.opacity = fade; place();
  }
  pick('frame'); win.warm().then(() => { root.classList.add('ready'); prev = performance.now(); tick(); });
}
