/* APS Asia Group — интерактив. Без зависимостей. */
(function () {
  'use strict';
  const D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const NS = 'http://www.w3.org/2000/svg';
  const mq = window.matchMedia('(max-width: 980px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Аналитика: клики по WhatsApp и телефону ---------- */
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-track]');
    if (!a) return;
    const ch = a.getAttribute('data-track');
    window.dataLayer.push({ event: 'lead_click', channel: ch, page: location.pathname });
    if (typeof window.ym === 'function' && window.YM_ID) window.ym(window.YM_ID, 'reachGoal', ch.startsWith('tel') ? 'click_phone' : 'click_whatsapp');
    if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { method: ch });
  });

  /* ---------- Шапка, меню, мобильная панель ---------- */
  const hdr = $('#hdr'), mbar = $('#mbar');
  const onScroll = () => {
    const y = window.scrollY;
    hdr && hdr.classList.toggle('scrolled', y > 8);
    mbar && mbar.classList.toggle('show', y > 500 && $('.ftr').getBoundingClientRect().top > window.innerHeight - 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const burger = $('#burger'), mnav = $('#mnav');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = !mnav.classList.contains('open');
      mnav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('a', mnav).forEach((a) => a.addEventListener('click', () => { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }));
  }

  /* ---------- Появление блоков ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.sec-head, .prof, .pf-item, .mk-steps li, .pr-list > div, .ck-list li').forEach((el) => { el.classList.add('rv'); io.observe(el); });
  }

  /* ---------- 2. Сравнение — подсветка различий при наведении на окно ---------- */
  // таблица статическая; различающиеся строки уже отмечены при сборке

  /* ---------- 3. Сценарии ---------- */
  const scnCard = $('#scn-card');
  if (scnCard) {
    const tabs = $$('[role=tab]', $('.scn-tabs'));
    const render = (s) => `<div class="scn-card fade-in">
      <figure class="ph"><img src="/okna-almaty/assets/img/${s.img}.webp" alt="${s.name}: пример остекления" loading="lazy" decoding="async"></figure>
      <div><h3 class="d3">${s.name}</h3>
      <ul class="scn-pri">${s.pri.map((p) => `<li>${p}</li>`).join('')}</ul>
      <p>${s.text}</p>
      <dl class="scn-rec"><div><dt>Профиль</dt><dd>${s.rec.profile}</dd></div><div><dt>Стеклопакет</dt><dd>${s.rec.glass}</dd></div><div><dt>Фурнитура</dt><dd>${s.rec.hw}</dd></div></dl>
      <p class="scn-avoid"><b>Не стоит:</b> ${s.avoid}</p></div></div>`;
    const pick = (btn) => {
      tabs.forEach((t) => t.setAttribute('aria-selected', t === btn));
      scnCard.innerHTML = render(D.scenarios.find((s) => s.id === btn.dataset.s));
    };
    tabs.forEach((t) => t.addEventListener('click', () => pick(t)));
    $('.scn-tabs').addEventListener('keydown', (e) => {
      const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      const n = tabs[(i + k + tabs.length) % tabs.length];
      n.focus(); pick(n);
    });
  }

  /* ---------- 4. Сравнение профилей ---------- */
  const pcmp = $('#pcmp');
  if (pcmp) {
    const cbs = $$('.pcmp-cb');
    const rows = [['Монтажная глубина', (p) => p.depth + ' мм'], ['Камер', (p) => p.chambers], ['Стеклопакет', (p) => p.glassText], ['Макс. стеклопакет', (p) => p.glassMax + ' мм'], ['Класс стенок', (p) => p.cls], ['R, м²·°С/Вт', (p) => p.r], ['Ось паза фурнитуры', (p) => p.groove], ['Цветов', (p) => p.colors.length], ['Применение', (p) => p.use]];
    const upd = () => {
      const sel = cbs.filter((c) => c.checked).map((c) => D.profiles.find((p) => p.id === c.value));
      if (sel.length < 2) { pcmp.classList.remove('show'); pcmp.innerHTML = sel.length === 1 ? '' : ''; return; }
      pcmp.innerHTML = `<table><thead><tr><th></th>${sel.map((p) => `<th>${p.name}${p.sub ? ' · ' + p.sub : ''}</th>`).join('')}</tr></thead><tbody>${rows.map(([l, f]) => `<tr><th scope="row">${l}</th>${sel.map((p) => `<td>${f(p)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      pcmp.classList.add('show');
    };
    cbs.forEach((c) => c.addEventListener('change', upd));
  }

  /* ---------- 5. Стеклопакеты ---------- */
  const glHost = $('#gl-svg');
  if (glHost) {
    let gid = ($('.gl-pick [aria-pressed=true]') || {}).dataset?.g || 'g2i';
    let season = 'winter';
    const info = $('#gl-info');
    const draw = () => {
      const g = D.glassUnits.find((x) => x.id === gid);
      const parts = g.formula.split('-');
      const sc = 6.2, total = parts.reduce((s, t) => s + parseFloat(t), 0);
      let x = 280 - (total * sc) / 2;
      const top = 40, bot = 300;
      let s = '';
      const panes = [];
      parts.forEach((t, i) => {
        const v = parseFloat(t), w = v * sc;
        if (i % 2 === 0) {
          const tri = t.includes('.');
          if (tri) {
            s += `<rect x="${x}" y="${top}" width="${w / 2 - 1}" height="${bot - top}" fill="#CFE0E3" stroke="#8FB0B8"/><rect x="${x + w / 2 + 1}" y="${top}" width="${w / 2 - 1}" height="${bot - top}" fill="#CFE0E3" stroke="#8FB0B8"/><rect x="${x + w / 2 - 1}" y="${top}" width="2" height="${bot - top}" fill="#E9C46A"/>`;
          } else s += `<rect x="${x}" y="${top}" width="${w}" height="${bot - top}" fill="#CFE0E3" stroke="#8FB0B8"/>`;
          panes.push({ x, w, t });
        } else {
          s += `<rect x="${x}" y="${bot - 22}" width="${w}" height="22" fill="#A7ADB2"/>`;
          s += `<text x="${x + w / 2}" y="${top - 10}" text-anchor="middle" class="gtx">${t}</text>`;
        }
        x += w;
      });
      // подписи стёкол
      panes.forEach((p) => { s += `<text x="${p.x + p.w / 2}" y="${bot + 18}" text-anchor="middle" class="gtx">${p.t}</text>`; });
      const first = panes[0], last = panes[panes.length - 1];
      const x0 = first.x, x1 = last.x + last.w;
      const lowe = g.formula.endsWith('i');
      const mf = g.formula.includes('MF');
      if (lowe) s += `<rect x="${last.x - 2.5}" y="${top}" width="2.5" height="${bot - top - 22}" fill="#3E8E6F"/>`;
      if (mf) s += `<rect x="${first.x + first.w}" y="${top}" width="2.5" height="${bot - top - 22}" fill="#C08A2B"/>`;
      s += `<rect x="${x0}" y="${bot}" width="${x1 - x0}" height="4" fill="#2B2B2B"/>`;
      // сцена
      let scene = '', cap = '';
      const y1 = 110, y2 = 170, y3 = 230;
      if (season === 'winter') {
        scene += `<g fill="none" stroke="#C9CCC7"><rect x="476" y="230" width="58" height="60" rx="3"/><path d="M486 230v60M496 230v60M506 230v60M516 230v60M526 230v60"/></g><text x="505" y="316" text-anchor="middle" class="gtx">батарея</text>`;
        scene += `<path class="ray" d="M30 ${y1} H530" stroke="#E9B949" stroke-width="2.5" fill="none"/>`;
        if (lowe) {
          scene += `<path class="heat" d="M520 ${y2} H${last.x + 4} " stroke="#C2553A" stroke-width="3" fill="none" marker-end="url(#ah)"/><path class="heat" d="M${last.x + 4} ${y2 + 14} H520" stroke="#C2553A" stroke-width="3" fill="none" marker-end="url(#ah)" style="animation-delay:.6s"/>`;
          cap = 'Зима: тепло от батарей отражается энергосберегающим покрытием обратно в комнату. Внутреннее стекло остаётся теплее.';
        } else {
          scene += `<path class="heat" d="M520 ${y2} H40" stroke="#C2553A" stroke-width="3" fill="none" marker-end="url(#ah)"/><path d="M200 ${y2} H40" stroke="#F3ECEA" stroke-width="5" opacity=".6"/>`;
          cap = 'Зима: без покрытия тепловое излучение из комнаты проходит через стёкла наружу. Каждая камера немного замедляет потери.';
        }
      } else {
        scene += `<circle cx="52" cy="66" r="20" fill="#E9B949"/><g stroke="#E9B949" stroke-width="2">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = Math.PI * a / 180; return `<line x1="${52 + 26 * Math.cos(r)}" y1="${66 + 26 * Math.sin(r)}" x2="${52 + 33 * Math.cos(r)}" y2="${66 + 33 * Math.sin(r)}"/>`; }).join('')}</g>`;
        scene += `<path class="ray" d="M30 ${y1} H530" stroke="#E9B949" stroke-width="2.5" fill="none"/>`;
        if (mf) {
          scene += `<path class="heat" d="M40 ${y3} H${first.x + first.w}" stroke="#C2553A" stroke-width="3" fill="none" marker-end="url(#ah)"/><path class="heat" d="M${first.x - 4} ${y3 + 14} H40" stroke="#C2553A" stroke-width="3" fill="none" marker-end="url(#ah)" style="animation-delay:.6s"/>`;
          cap = 'Лето: солнцезащитное покрытие на наружном стекле отражает часть солнечного тепла, видимый свет проходит в комнату.';
        } else {
          scene += `<path class="heat" d="M40 ${y3} H530" stroke="#C2553A" stroke-width="3" fill="none" marker-end="url(#ah)"/>`;
          cap = 'Лето: без солнцезащитного покрытия солнечное тепло вместе со светом проходит в комнату и нагревает её.';
        }
      }
      const legend = `<g class="gtx" transform="translate(20 338)"><line x1="0" y1="-4" x2="22" y2="-4" stroke="#E9B949" stroke-width="2.5"/><text x="28" y="0">свет</text><line x1="80" y1="-4" x2="102" y2="-4" stroke="#C2553A" stroke-width="3"/><text x="108" y="0">тепло</text>${lowe ? '<rect x="170" y="-10" width="4" height="12" fill="#3E8E6F"/><text x="180" y="0">i-покрытие</text>' : ''}${mf ? '<rect x="270" y="-10" width="4" height="12" fill="#C08A2B"/><text x="280" y="0">солнцезащитное</text>' : ''}</g>`;
      glHost.innerHTML = `<svg viewBox="0 0 560 350" role="img" aria-label="Разрез стеклопакета ${g.formula}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#C2553A"/></marker><style>.gtx{font:500 11px "IBM Plex Mono",monospace;fill:#6A6E6B}</style></defs><text x="20" y="22" class="gtx">УЛИЦА</text><text x="540" y="22" text-anchor="end" class="gtx">КОМНАТА</text>${s}${scene}${legend}</svg>`;
      $('#gl-cap').textContent = cap;
      info.innerHTML = `<h3 class="d3">${g.name}</h3><p class="formula">${g.formula}</p><p>${g.text}</p><p class="muted"><b>Где уместен:</b> ${g.use}</p><p class="src">${g.panes} стекла · ${g.cams} ${g.cams === 1 ? 'камера' : 'камеры'} стеклопакета · толщина ≈ ${g.thick} мм</p>`;
    };
    $$('.gl-pick button').forEach((b) => b.addEventListener('click', () => { $$('.gl-pick button').forEach((x) => x.setAttribute('aria-pressed', x === b)); gid = b.dataset.g; draw(); }));
    $$('[data-season]').forEach((b) => b.addEventListener('click', () => { $$('[data-season]').forEach((x) => x.setAttribute('aria-pressed', x === b)); season = b.dataset.season; draw(); }));
    draw();
  }

  /* ---------- 6. Открывание ---------- */
  const op = $('#op-stage');
  if (op) {
    const txt = $('#op-text');
    $$('.op-modes button').forEach((b) => b.addEventListener('click', () => {
      $$('.op-modes button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      // короткий возврат в «закрыто» перед новым режимом — так движение читается
      op.setAttribute('data-mode', 'closed');
      setTimeout(() => op.setAttribute('data-mode', b.dataset.mode), reduce ? 0 : 380);
      txt.textContent = D.openings.find((o) => o.id === b.dataset.mode).text;
    }));
  }

  /* ---------- 7. Цвет ---------- */
  const csvg = $('#clr-svg');
  if (csvg) {
    $$('[data-color]').forEach((b) => b.addEventListener('click', () => {
      $$('[data-color]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      $$('.frm', csvg).forEach((f) => f.setAttribute('fill', b.dataset.hex));
      $$('.wood', csvg).forEach((f) => f.setAttribute('opacity', b.dataset.wood === 'true' ? '1' : '0'));
    }));
    $$('[data-wall]').forEach((b) => b.addEventListener('click', () => {
      $$('[data-wall]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      $('#clr-wall').setAttribute('fill', b.dataset.wall);
    }));
  }

  /* ---------- 8. Конфигуратор ---------- */
  const form = $('#cfg');
  if (form) {
    const OPS = [['fixed', 'Глухая'], ['turnL', 'Поворотная, петли слева'], ['turnR', 'Поворотная, петли справа'], ['ttL', 'Поворотно-откидная, петли слева'], ['ttR', 'Поворотно-откидная, петли справа'], ['tilt', 'Откидная']];
    const opName = (v) => OPS.find((o) => o[0] === v)[1];
    const defaults = { 1: ['ttL'], 2: ['fixed', 'ttR'], 3: ['ttL', 'fixed', 'ttR'], 4: ['ttL', 'fixed', 'fixed', 'ttR'] };
    let ops = defaults[2].slice();
    let transomOp = 'fixed';
    const host = $('#sash-op'), vis = $('#cfg-svg'), sum = $('#cfg-sum'), warn = $('#cfg-warn'), send = $('#cfg-send');
    const val = (n) => { const el = form.querySelector(`[name="${n}"]:checked`) || form.querySelector(`[name="${n}"]`); return el ? el.value : ''; };
    const lastShape = { v: 'window' };

    const sashSelects = () => {
      const shape = val('shape');
      const n = parseInt(val('n'), 10);
      const rows = [];
      if (shape === 'transom') rows.push(`<div><span class="src">Фрамуга</span><select data-t="1">${[['fixed', 'Глухая'], ['tilt', 'Откидная']].map(([v, l]) => `<option value="${v}"${v === transomOp ? ' selected' : ''}>${l}</option>`).join('')}</select></div>`);
      const label = (i) => (shape === 'balcony' ? (i === 0 ? 'Дверь' : 'Окно ' + i) : shape === 'door' ? 'Полотно ' + (i + 1) : 'Створка ' + (i + 1));
      for (let i = 0; i < n; i++) rows.push(`<div><span class="src">${label(i)}</span><select data-i="${i}" aria-label="${label(i)}">${OPS.map(([v, l]) => (shape === 'door' || (shape === 'balcony' && i === 0)) && v === 'tilt' ? '' : `<option value="${v}"${v === ops[i] ? ' selected' : ''}>${l}</option>`).join('')}</select></div>`);
      host.innerHTML = rows.join('');
    };
    host.addEventListener('change', (e) => {
      const s = e.target;
      if (s.dataset.t) transomOp = s.value; else ops[+s.dataset.i] = s.value;
      update();
    });

    // Схема окна (единицы — миллиметры)
    const drawWindow = (st) => {
      const { w, h, n, shape, color } = st;
      const c = D.colors.find((x) => x.id === color) || D.colors[0];
      const F = 62, SW = 70;
      const fr = c.hex, stroke = '#4E5350';
      let s = '';
      const glassRect = (x, y, ww, hh) => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="url(#cg)" stroke="${stroke}" stroke-width="3"/>`;
      const symbol = (x, y, ww, hh, op) => {
        let p = '';
        const midY = y + hh / 2, midX = x + ww / 2;
        const L = op.endsWith('L'), R = op.endsWith('R');
        if (op.startsWith('turn') || op.startsWith('tt')) {
          const hx = L ? x : x + ww, ox = L ? x + ww : x;
          p += `<path d="M${ox} ${y} L${hx} ${midY} L${ox} ${y + hh}" fill="none" stroke="${stroke}" stroke-width="3"/>`;
        }
        if (op === 'tilt' || op.startsWith('tt')) p += `<path d="M${x} ${y} L${midX} ${y + hh} L${x + ww} ${y}" fill="none" stroke="${stroke}" stroke-width="3" stroke-dasharray="${op === 'tilt' ? '0' : '18 12'}"/>`;
        return p;
      };
      const handle = (x, y, ww, hh, op) => {
        if (op === 'fixed') return '';
        if (op === 'tilt') return `<rect x="${x + ww / 2 - 60}" y="${y - SW / 2 - 9}" width="120" height="18" rx="9" fill="#F2F2EF" stroke="${stroke}" stroke-width="3"/>`;
        const hx = op.endsWith('L') ? x + ww + SW / 2 - 9 : x - SW / 2 - 9;
        return `<rect x="${hx}" y="${y + hh / 2 - 20}" width="18" height="130" rx="9" fill="#F2F2EF" stroke="${stroke}" stroke-width="3"/>`;
      };
      const cell = (x, y, ww, hh, op) => {
        let r = '';
        if (op !== 'fixed') {
          r += `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${fr}" stroke="${stroke}" stroke-width="3"/>`;
          if (c.wood) r += `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="url(#cw)"/>`;
          r += glassRect(x + SW, y + SW, ww - 2 * SW, hh - 2 * SW);
          r += symbol(x + SW, y + SW, ww - 2 * SW, hh - 2 * SW, op);
          r += handle(x + SW, y + SW, ww - 2 * SW, hh - 2 * SW, op);
        } else r += glassRect(x + 10, y + 10, ww - 20, hh - 20);
        return r;
      };
      const frameBox = (x, y, ww, hh) => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${fr}" stroke="${stroke}" stroke-width="3"/>${c.wood ? `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="url(#cw)"/>` : ''}`;
      const row = (x, y, ww, hh, cnt, opsArr) => {
        let r = '';
        const inner = ww - 2 * F;
        const cw = (inner - (cnt - 1) * F) / cnt;
        for (let i = 0; i < cnt; i++) {
          const cx = x + F + i * (cw + F);
          r += cell(cx, y + F, cw, hh - 2 * F, opsArr[i] || 'fixed');
        }
        return { svg: r, cw };
      };
      let sashW = 0;
      if (shape === 'balcony') {
        const dw = Math.min(900, w * 0.42), wh = Math.round(h * 0.66);
        s += frameBox(0, 0, dw, h);
        s += cell(F, F, dw - 2 * F, h - 2 * F, ops[0]);
        s += `<rect x="${F + SW}" y="${h * 0.55}" width="${dw - 2 * F - 2 * SW}" height="${h * 0.45 - F - SW}" fill="#E4E5E2" stroke="${stroke}" stroke-width="3"/>`;
        s += frameBox(dw, 0, w - dw, wh);
        const r = row(dw, 0, w - dw, wh, n - 1 || 1, ops.slice(1));
        s += r.svg; sashW = Math.max(dw - 2 * F, r.cw);
      } else if (shape === 'transom') {
        const th = Math.min(600, Math.round(h * 0.28));
        s += frameBox(0, 0, w, h);
        s += cell(F, F, w - 2 * F, th - F - F / 2, transomOp);
        s += `<rect x="${F}" y="${th - F / 2}" width="${w - 2 * F}" height="${F}" fill="${fr}" stroke="${stroke}" stroke-width="3"/>`;
        const r = row(0, th - F, w, h - th + F, n, ops);
        s += r.svg; sashW = r.cw;
      } else {
        s += frameBox(0, 0, w, h);
        const r = row(0, 0, w, h, n, ops);
        s += r.svg; sashW = r.cw;
        if (shape === 'door') for (let i = 0; i < n; i++) { const cw = r.cw; const x = F + i * (cw + F) + SW; s += `<rect x="${x}" y="${h * 0.6}" width="${cw - 2 * SW}" height="${h * 0.4 - F - SW}" fill="#E4E5E2" stroke="${stroke}" stroke-width="3"/>`; }
      }
      // Размерные линии
      const dim = (x1, y1, x2, y2, t, vert) => `<g stroke="#6A6E6B" stroke-width="2.5"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${vert ? `<line x1="${x1 - 18}" y1="${y1}" x2="${x1 + 18}" y2="${y1}"/><line x1="${x2 - 18}" y1="${y2}" x2="${x2 + 18}" y2="${y2}"/>` : `<line x1="${x1}" y1="${y1 - 18}" x2="${x1}" y2="${y1 + 18}"/><line x1="${x2}" y1="${y2 - 18}" x2="${x2}" y2="${y2 + 18}"/>`}</g><text x="${vert ? x1 - 40 : (x1 + x2) / 2}" y="${vert ? (y1 + y2) / 2 : y1 + 70}" text-anchor="middle" ${vert ? `transform="rotate(-90 ${x1 - 40} ${(y1 + y2) / 2})"` : ''} font-family="IBM Plex Mono,monospace" font-size="${Math.max(48, Math.max(w, h) / 26)}" fill="#242627">${t}</text>`;
      s += dim(0, h + 90, w, h + 90, w + ' мм', false);
      s += dim(-110, 0, -110, h, h + ' мм', true);
      const pad = Math.max(w, h) * 0.08;
      vis.innerHTML = `<svg viewBox="${-260 - pad} ${-pad} ${w + 300 + pad * 2} ${h + 240 + pad * 2}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D5E4E8"/><stop offset=".6" stop-color="#EEF4F4"/><stop offset="1" stop-color="#D2DFE2"/></linearGradient><pattern id="cw" width="160" height="40" patternUnits="userSpaceOnUse"><path d="M0 10 q40 -6 80 0 t80 0 M0 28 q50 6 90 0 t70 0" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="3"/></pattern></defs>${s}</svg>`;
      return sashW;
    };

    const update = () => {
      const shape = val('shape');
      if (shape !== lastShape.v) {
        // разумные значения по умолчанию для типа конструкции
        const preset = { window: [1500, 1400, 2], transom: [1500, 1800, 2], balcony: [2100, 2150, 2], door: [900, 2100, 1] }[shape];
        form.w.value = preset[0]; form.h.value = preset[1];
        $$('[name=n]', form).forEach((r) => { r.checked = +r.value === preset[2]; });
        ops = shape === 'balcony' ? ['ttL', 'fixed', 'ttR', 'fixed'] : shape === 'door' ? ['turnL', 'turnR'] : (defaults[preset[2]] || ['ttL']).slice();
        lastShape.v = shape;
        $$('[name=n]', form).forEach((r) => { r.disabled = (shape === 'door' && +r.value > 2) || (shape === 'balcony' && +r.value < 2); r.parentElement.style.opacity = r.disabled ? .35 : 1; });
      }
      let n = parseInt(val('n'), 10);
      if (ops.length < n) ops = ops.concat(Array(n - ops.length).fill('fixed'));
      if (shape !== 'balcony' && shape !== 'door' && $$('select', host).length !== n + (shape === 'transom' ? 1 : 0)) ops = (defaults[n] || ops).slice();
      sashSelects();
      const w = Math.min(4000, Math.max(400, parseInt(form.w.value, 10) || 0));
      const h = Math.min(2800, Math.max(400, parseInt(form.h.value, 10) || 0));
      const st = { shape, w, h, n, color: val('color') };
      const sashW = drawWindow(st);
      const profile = D.profiles.find((p) => p.id === val('profile'));
      const glass = D.glassUnits.find((g) => g.id === val('glass'));
      const colorObj = D.colors.find((c) => c.id === st.color);
      const msgs = [];
      if (+form.w.value !== w || +form.h.value !== h) msgs.push('Размеры ограничены диапазоном 400–4000 × 400–2800 мм. Для больших конструкций опишите задачу в сообщении.');
      if (profile && glass && glass.thick > profile.glassMax) msgs.push(`Стеклопакет ≈${glass.thick} мм не помещается в ${profile.name}${profile.sub ? ' (' + profile.sub + ')' : ''} — максимум ${profile.glassMax} мм. Предложим WUKO Prime 70 или другую формулу.`);
      const hasBig = ops.slice(0, n).some((o) => o !== 'fixed') && (sashW > 900 || h > 1700) && shape !== 'door' && shape !== 'balcony';
      if (hasBig) msgs.push('Открывающаяся створка крупного размера — проверим допуски профиля, армирование и петли при расчёте.');
      warn.textContent = msgs.join(' ');
      warn.classList.toggle('show', msgs.length > 0);

      const extras = $$('[name=extra]:checked', form).map((x) => x.value);
      const works = $$('[name=work]:checked', form).map((x) => x.value);
      const shapeName = { window: 'Окно', transom: 'Окно с фрамугой', balcony: 'Балконный блок (дверь + окно)', door: 'Дверь ПВХ' }[shape];
      const label = (i) => (shape === 'balcony' ? (i === 0 ? 'дверь' : 'окно ' + i) : shape === 'door' ? 'полотно ' + (i + 1) : 'створка ' + (i + 1));
      const opsText = ops.slice(0, n).map((o, i) => `${label(i)} — ${opName(o).toLowerCase()}`).join('; ') + (shape === 'transom' ? `; фрамуга — ${transomOp === 'tilt' ? 'откидная' : 'глухая'}` : '');
      const qty = Math.max(1, parseInt(form.qty.value, 10) || 1);
      const lines = [
        'Здравствуйте! Хочу получить расчёт стоимости.',
        '',
        `Конструкция — ${shapeName}`,
        `Размер — ${w} × ${h} мм`,
        `Количество створок — ${n}`,
        `Открывание — ${opsText}`,
        `Профиль — ${profile ? profile.name + (profile.sub ? ', ' + profile.sub : '') : 'помогите выбрать'}`,
        `Стеклопакет — ${glass ? glass.name.toLowerCase() + ' (' + glass.formula + ')' : 'помогите выбрать'}`,
        `Цвет — ${colorObj ? colorObj.name.toLowerCase() : ''}`,
        `Дополнительно — ${extras.length ? extras.join(', ').toLowerCase() : 'нет'}`,
        `Монтаж — ${works.includes('Монтаж') ? 'требуется' : 'не требуется'}`,
        `Работы — ${works.length ? works.join(', ').toLowerCase() : 'только изделие'}`,
        `Объект — ${form.obj.value.toLowerCase()}`,
        `Количество — ${qty} шт.`,
        'Город — Алматы'
      ];
      send.href = `https://wa.me/${D.company.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
      sum.innerHTML = [shapeName, `${w}×${h} мм`, profile ? profile.name + (profile.sub ? ' ' + profile.sub : '') : 'профиль — подбор', glass ? glass.formula : 'стеклопакет — подбор', colorObj ? colorObj.name : ''].map((x) => `<span>${x}</span>`).join('');
    };
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', (e) => e.preventDefault());
    update();
  }

  /* ---------- Сравнение: выбор комплектации ---------- */
  const cvM = $('.cv-metrics');
  if (cvM) {
    const wins = $$('.cv-win');
    wins.forEach((w) => w.addEventListener('click', () => {
      wins.forEach((x) => x.setAttribute('aria-selected', String(x === w)));
      cvM.dataset.sel = w.dataset.i;
    }));
  }

  /* ---------- Лаборатория: вкладки ---------- */
  const labTabs = $$('.lab-tabs [role=tab]');
  labTabs.forEach((t) => t.addEventListener('click', () => {
    labTabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    const lab = $('#lab'); const top = lab.getBoundingClientRect().top;
    if (top < -200) window.scrollTo({ top: window.scrollY + $('.lab-tabs').getBoundingClientRect().top - 72, behavior: reduce ? 'auto' : 'smooth' });
  }));
  const fromHash = () => { const id = location.hash.slice(1); const t = $('#lt-' + id); if (t) t.click(); };
  window.addEventListener('hashchange', fromHash); fromHash();

  /* ---------- Цена: факторы ---------- */
  const pvCard = $('#pv-card');
  if (pvCard && D) {
    const bs = $$('.pv-chips button');
    bs.forEach((b) => b.addEventListener('click', () => {
      bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const i = +b.dataset.i, p = D.price[i];
      pvCard.innerHTML = '<span class="idx">' + String(i + 1).padStart(2, '0') + ' / ' + D.price.length + '</span><h3 class="d3">' + p.k + '</h3><p>' + p.v + '</p>';
      pvCard.classList.remove('fade-in'); void pvCard.offsetWidth; pvCard.classList.add('fade-in');
    }));
  }

  /* ---------- Чек-лист сметы ---------- */
  const ckList = $('#ck-list');
  if (ckList) {
    const cbs = $$('input', ckList), KEY = 'okna-ck';
    let saved = []; try { saved = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
    cbs.forEach((c, i) => { c.checked = !!saved[i]; });
    const verdicts = [[0, 'Отметьте пункты, которые есть в смете.'], [1, 'Мало конкретики: попросите расписать комплектацию по строкам.'], [5, 'Уже лучше. Уточните недостающие пункты — именно там прячется разница в цене.'], [9, 'Смета полная — её можно честно сравнивать с другими.']];
    const upd = () => {
      const n = cbs.filter((c) => c.checked).length;
      $('#ck-n').textContent = n; $('#ck-bar').style.width = (n / cbs.length * 100) + '%';
      $('#ck-verdict').textContent = verdicts.filter((v) => n >= v[0]).pop()[1];
      try { localStorage.setItem(KEY, JSON.stringify(cbs.map((c) => c.checked))); } catch (e) {}
    };
    ckList.addEventListener('change', upd); upd();
  }

  /* ---------- Боковое оглавление ---------- */
  const rail = $('#rail');
  if (rail && 'IntersectionObserver' in window) {
    const links = $$('a', rail);
    const secs = links.map((a) => document.getElementById(a.dataset.id)).filter(Boolean);
    const vis = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => vis.set(e.target.id, e.isIntersecting ? e.intersectionRect.height : 0));
      let best = null, h = 0; vis.forEach((v, k) => { if (v > h) { h = v; best = k; } });
      links.forEach((a) => a.classList.toggle('on', a.dataset.id === best));
      rail.classList.toggle('show', best && best !== 'film');
    }, { threshold: [0, .1, .25, .5, .75, 1] });
    secs.forEach((s) => io.observe(s));
  }
/* ---------- Профили: фото / схема, цвет на фото ---------- */
  $$('.prof-media').forEach((m) => {
    $$('.prof-tg button', m).forEach((b) => b.addEventListener('click', () => {
      m.dataset.view = b.dataset.v;
      $$('.prof-tg button', m).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
  });
  $$('.prof').forEach((card) => {
    const sws = $$('.psw', card), im = $('.prof-ph', card), cap = $('.prof-cap', card);
    sws.forEach((b) => b.addEventListener('click', () => {
      sws.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const media = $('.prof-media', card); media.dataset.view = 'photo';
      $$('.prof-tg button', media).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.v === 'photo')));
      im.style.opacity = 0;
      setTimeout(() => { im.onload = () => { im.style.opacity = 1; }; im.src = '/okna-almaty/assets/img/' + b.dataset.photo + '.webp'; im.alt = 'Угловое сечение ' + b.dataset.label + ', цвет «' + b.dataset.name + '»'; }, 150);
      if (cap) cap.textContent = '3D-модель · цвет «' + b.dataset.name + '»';
    }));
  });

  /* ---------- Цвет: фото сечения ---------- */
  const clrPhoto = $('#clr-photo');
  if (clrPhoto) {
    const im = $('img', clrPhoto);
    $$('[data-color]').forEach((b) => b.addEventListener('click', () => {
      $('#clr-name').textContent = b.textContent.replace('уточн.', '').trim();
      $('#clr-note').textContent = b.dataset.note || 'Образец этого цвета покажем на замере.';
      clrPhoto.classList.toggle('nophoto', !b.dataset.photo);
      if (b.dataset.photo) im.src = '/okna-almaty/assets/img/' + b.dataset.photo + '.webp';
    }));
  }

  /* ---------- Типы окон ---------- */
  const wtInfo = $('#wt-info');
  if (wtInfo && D && D.windowTypes) {
    const cards = $$('.wt-card');
    let cur = D.windowTypes.find((t) => t.id === 'two');
    const show = (t, card) => {
      cur = t;
      cards.forEach((c) => c.setAttribute('aria-pressed', String(c === card)));
      $('#wt-big').innerHTML = $('svg', card).outerHTML;
      $('#wt-name').textContent = t.name; $('#wt-text').textContent = t.text; $('#wt-use').textContent = t.use;
      wtInfo.classList.remove('fade-in'); void wtInfo.offsetWidth; wtInfo.classList.add('fade-in');
    };
    cards.forEach((c) => c.addEventListener('click', () => show(D.windowTypes.find((t) => t.id === c.dataset.t), c)));
    $('#wt-go').addEventListener('click', () => {
      const form = $('#cfg'); if (!form) { location.href = '/okna-almaty/kalkulyator/'; return; }
      const cf = cur.cfg, fire = () => form.dispatchEvent(new Event('change', { bubbles: true }));
      const radio = (n, v) => { const r = $('[name=' + n + '][value="' + v + '"]', form); if (r) r.checked = true; };
      radio('shape', cf.shape); fire();
      radio('n', String(cf.n)); form.elements.w.value = cf.w; form.elements.h.value = cf.h; fire();
      if (cf.ops) cf.ops.forEach((o, i) => { const sel = $('#sash-op select[data-i="' + i + '"]'); if (sel) { sel.value = o; sel.dispatchEvent(new Event('change', { bubbles: true })); } });
      fire();
      $('#calc').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Лента: окна в жизни ---------- */
  const row = $('#reel-row');
  if (row) {
    const cs = $$('.reel-c', row), pp = $('#reel-pp'), DUR = 4500;
    const strip = window.matchMedia('(max-width: 820px)');
    let cur = 0, t = 0, last = 0, seen = false, stopped = reduce, hold = false, raf = 0;
    const media = () => cs.forEach((c, i) => { const v = $('video', c); if (!v) return; if (i === cur && seen && !stopped) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); });
    const set = (n, scroll) => {
      cur = (n + cs.length) % cs.length; t = 0;
      cs.forEach((c, i) => { c.classList.toggle('on', i === cur); c.setAttribute('aria-pressed', String(i === cur)); $('u', c).style.transform = 'scaleX(0)'; });
      if (scroll && strip.matches) row.scrollTo({ left: cs[cur].offsetLeft - (row.clientWidth - cs[cur].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      media();
    };
    const tick = (now) => {
      const dt = Math.min(200, now - (last || now)); last = now;
      if (!stopped && !hold) { t += dt; $('u', cs[cur]).style.transform = 'scaleX(' + Math.min(1, t / DUR) + ')'; if (t >= DUR) set(cur + 1, true); }
      raf = seen && !stopped ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { last = 0; if (seen && !stopped && !raf) raf = requestAnimationFrame(tick); media(); };
    const label = () => { pp.classList.toggle('stopped', stopped); pp.setAttribute('aria-label', stopped ? 'Продолжить' : 'Пауза'); };
    cs.forEach((c, i) => c.addEventListener('click', () => set(i, true)));
    row.addEventListener('mouseenter', () => { hold = true; }); row.addEventListener('mouseleave', () => { hold = false; });
    row.addEventListener('touchstart', () => { hold = true; }, { passive: true });
    row.addEventListener('touchend', () => setTimeout(() => {
      hold = false; if (!strip.matches) return;
      const mid = row.scrollLeft + row.clientWidth / 2; let k = 0, d = 1e9;
      cs.forEach((c, i) => { const x = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (x < d) { d = x; k = i; } });
      if (k !== cur) set(k);
    }, 700), { passive: true });
    pp.addEventListener('click', () => { stopped = !stopped; label(); run(); });
    label();
    new IntersectionObserver((es) => es.forEach((e) => { seen = e.isIntersecting; run(); }), { threshold: 0.3 }).observe(row);
  }

})();
