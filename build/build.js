// Сборка статического сайта: node build/build.js
// Результат — готовые HTML-страницы в корне проекта (index.html и папки страниц), sitemap.xml, robots.txt.
const fs = require('fs');
const path = require('path');
const D = require('../assets/js/data.js');
const S = require('./svg.js');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://okna-almaty.example'; // ← домена пока нет: впишите свой, и запрет для поисковиков снимется сам
const DRAFT = SITE.endsWith('.example');
const VER = Date.now().toString(36);
require('./pack3d.js')(); // assets/js/kit3d.js: модель окна + нужные части Three.js одним файлом
const C = D.company;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const chk = () => '';
const waLink = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
const place = C.address ? `${C.city}, ${C.address}` : `${C.city} и область`;
const WA_DEFAULT = `Здравствуйте! Хочу проконсультироваться по окнам. Город — ${C.city}.`;
const img = (name, alt, cls = '', w = '', h = '', eager = false) => `<img src="/assets/img/${name}.webp" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${w ? ` width="${w}" height="${h}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const colorById = (id) => D.colors.find((c) => c.id === id);

const icon = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
const logoSVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 1v30M1 16h15" stroke="currentColor" stroke-width="2"/><path d="M19 6l8 8M19 11l5 5" stroke="#344B43" stroke-width="2"/></svg>';

/* ---------- Каркас страницы ---------- */
function layout({ title, desc, url, body, crumbs, schema = [], ogImage = '/assets/img/og-cover.jpg', active = '', home = false, three = home, lang = 'ru' }) {
  const canonical = SITE + url;
  const ld = [localBusiness(), ...schema];
  if (crumbs) ld.push(breadcrumbLD(crumbs));
  return `<!DOCTYPE html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="${lang}-KZ" href="${canonical}">
<!-- Казахская версия: добавить <link rel="alternate" hreflang="kk-KZ" href="${SITE}/kz${url}"> после перевода -->
${DRAFT ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#F8F8F6">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === 'kk' ? 'kk_KZ' : 'ru_KZ'}">
<meta property="og:site_name" content="${C.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700${lang === 'kk' ? '&family=Onest:wght@400;500;600;700' : ''}&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${VER}">
${three ? `<script type="importmap">{"imports":{"/assets/js/window3d.js":"/assets/js/kit3d.js?v=${VER}"}}</script>
<link rel="modulepreload" href="/assets/js/kit3d.js?v=${VER}">
<link rel="preload" as="image" href="/assets/img/film-white.webp" crossorigin>
` : ''}${home ? `<link rel="modulepreload" href="/assets/js/film.js?v=${VER}">
` : ''}<script>document.documentElement.classList.remove('no-js')</script>
<!-- Аналитика: вставить счётчик Яндекс.Метрики и/или Google Analytics 4. События кликов уже отправляются в dataLayer и ym (см. assets/js/app.js). -->
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body${home ? ' class="home"' : ''}>
<a class="sr" href="#main">К содержанию</a>
${header(active)}
<main id="main">
${crumbs ? crumbsHTML(crumbs) : ''}
${body}
</main>
${footer()}
<div class="mbar" id="mbar">
  <a class="btn ghost" href="tel:${C.phoneHref}" data-track="tel">${icon.tel}Позвонить</a>
  <a class="btn wa" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}WhatsApp</a>
</div>
<script src="/assets/js/data.js?v=${VER}" defer></script>
<script src="/assets/js/app.js?v=${VER}" defer></script>
${three ? `<script type="module" src="/assets/js/profile3d.js?v=${VER}"></script>` : ''}${home ? `
<script type="module" src="/assets/js/xray.js?v=${VER}"></script>` : ''}
</body>
</html>`;
}

function header(active) {
  const nav = D.nav.map((n) => `<a href="${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
  return `<header class="hdr" id="hdr">
  <div class="wrap">
    <a class="logo" href="/" aria-label="${C.name} — на главную">${logoSVG}<span>${C.name}<small>Алматы · окна ПВХ</small></span></a>
    <nav class="nav" aria-label="Основное меню">${nav}</nav>
    <a class="hdr-tel" href="tel:${C.phoneHref}" data-track="tel">${C.phone}</a>
    <a class="btn wa" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}WhatsApp</a>
    <button class="burger" id="burger" aria-label="Меню" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="mnav" id="mnav">
  ${D.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}
  <a href="/kalkulyator/">Калькулятор</a>
  <a href="/o-kompanii/">О компании</a>
  <a class="btn wa" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}Написать в WhatsApp</a>
  <a class="btn ghost" href="tel:${C.phoneHref}" data-track="tel" style="margin-top:8px">${icon.tel}${C.phone}</a>
</div>`;
}

function footer() {
  const col = (t, links) => `<div><h4>${t}</h4><ul>${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;
  return `<footer class="ftr">
  <div class="wrap">
    <div class="ftr-grid">
      <div>
        <a class="logo" href="/">${logoSVG}<span>${C.name}</span></a>
        <p>Изготовление и установка пластиковых окон и дверей в ${C.city}. Профиль WUKO.</p>
        <p>${place}<br><a href="tel:${C.phoneHref}" data-track="tel">${C.phone}</a> · <a href="tel:${C.phone2Href}" data-track="tel">${C.phone2}</a>${C.hours ? '<br>' + C.hours : ''}</p>
      </div>
      ${col('Окна', [['/okna-dlya-kvartiry/', 'Для квартиры'], ['/okna-dlya-chastnogo-doma/', 'Для частного дома'], ['/panoramnye-okna/', 'Панорамные окна'], ['/plastikovye-dveri/', 'Пластиковые двери'], ['/osteklenie-balkonov/', 'Остекление балконов'], ['/balkonnyy-blok/', 'Балконный блок'], ['/vhodnye-plastikovye-dveri/', 'Входные двери'], ['/okna-dlya-kuhni/', 'Для кухни'], ['/okna-v-detskuyu/', 'В детскую'], ['/okna-dlya-ofisa/', 'Для офиса и магазина'], ['/okna-na-terrasu/', 'Для террасы'], ['/okna-dlya-dachi/', 'Для дачи'], ['/okna-v-novostroyke/', 'В новостройке']])}
      ${col('Устройство', [['/profili/', 'Профильные системы'], ['/steklopakety/', 'Стеклопакеты'], ['/furnitura/', 'Фурнитура'], ['/cveta/', 'Цвета и ламинация'], ['/teplye-okna/', 'Тёплые окна'], ['/shumoizolyaciya-okon/', 'Шумоизоляция'], ['/chernye-okna/', 'Чёрные окна'], ['/dvuhstvorchatye-i-trehstvorchatye-okna/', 'Две и три створки'], ['/razmery-okon/', 'Размеры окон'], ['/kak-vybrat-okna/', 'Как выбрать окна'], ['/stati/', 'Статьи']])}
      ${col('Услуги', [['/zamena-okon/', 'Замена окон'], ['/montazh/', 'Установка окон'], ['/podokonniki-otkosy-otlivy/', 'Подоконники и откосы'], ['/moskitnye-setki/', 'Москитные сетки'], ['/okna-v-rassrochku/', 'Окна в рассрочку'], ['/garantiya/', 'Гарантия']])}
      ${col('Компания', [['/raboty/', 'Наши работы'], ['/proizvodstvo/', 'Производство'], ['/ceny/', 'Цены'], ['/kalkulyator/', 'Калькулятор'], ['/o-kompanii/', 'О компании'], ['/kontakty/', 'Контакты'], ['/plastik-tereze-almaty/', 'Қазақша'], [C.instagram, 'Instagram']])}
    </div>
    <div class="ftr-bot"><span>© ${new Date().getFullYear()} ${C.name}${C.legal ? ', ' + C.legal : ''}</span><span>Характеристики профиля — по данным производителя WUKO. Цены рассчитываются индивидуально и не являются публичной офертой.</span></div>
  </div>
</footer>`;
}

function crumbsHTML(c) {
  return `<nav class="crumbs wrap" aria-label="Хлебные крошки"><ol>${c.map((x, i) => (i < c.length - 1 ? `<li><a href="${x[0]}">${x[1]}</a></li>` : `<li aria-current="page">${x[1]}</li>`)).join('')}</ol></nav>`;
}
function breadcrumbLD(c) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: c.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[1], item: SITE + x[0] })) };
}
function localBusiness() {
  return {
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', '@id': SITE + '/#company', name: C.name, description: 'Изготовление и установка пластиковых окон и дверей в Алматы', url: SITE + '/', image: SITE + '/assets/img/og-cover.jpg',
    telephone: C.phoneHref, address: { '@type': 'PostalAddress', ...(C.address ? { streetAddress: C.address } : {}), addressLocality: C.city, addressRegion: C.region, addressCountry: 'KZ' },
    areaServed: [{ '@type': 'City', name: C.city }, { '@type': 'AdministrativeArea', name: C.region }], sameAs: [C.instagram], priceRange: '₸₸', currenciesAccepted: 'KZT'
  };
}

/* ---------- Блоки главной ---------- */
function hero() {
  const facts = C.facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}<small>${f.note}</small></dd></div>`).join('');
  return `<section class="hero" aria-labelledby="h1">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-text">
        <p class="eyebrow"><b>${C.city}</b> · изготовление и монтаж · профиль WUKO</p>
        <h1 class="d1" id="h1">Пластиковые окна в&nbsp;Алматы</h1>
        <p class="lead">Подберём профиль, стеклопакет и фурнитуру с учётом особенностей вашего дома, расположения окон и бюджета. И объясним, из чего складывается цена.</p>
        <div class="hero-cta">
          <a class="btn" href="#calc">Рассчитать стоимость ${icon.arrow}</a>
          <a class="btn ghost" href="#construction">Изучить конструкцию окна</a>
        </div>
      </div>
      <figure class="hero-img">
        ${img('hero-house', 'Двухэтажный дом с панорамным остеклением в тёмных рамах вечером', '', 736, 1104, true)}
      </figure>
    </div>
    <dl class="hero-facts">${facts}</dl>
  </div>
</section>`;
}

function construction() {
  // вид: [деталь, сторона подписи, название, что это и зачем]
  const P = {
    window: [
      ['frame', 'l', 'Рама', 'Неподвижная часть. Крепится к стене и держит всё окно.'],
      ['glass', 'l', 'Стеклопакет', 'Несколько стёкол, склеенных вместе. Между ними воздух, он держит тепло.'],
      ['bead', 'l', 'Штапик', 'Тонкая планка по краю стекла. Прижимает стекло к раме.'],
      ['mull', 'l', 'Импост', 'Стойка посередине. Делит окно на две части.'],
      ['sash', 'r', 'Створка', 'Часть, которая открывается.'],
      ['handle', 'r', 'Ручка', 'Вниз — закрыто. Вбок — открыть настежь. Вверх — проветривание.'],
      ['hardware', 'r', 'Фурнитура', 'Металлический механизм внутри створки. Ручка двигает его, и он прижимает створку к раме.'],
      ['hinges', 'r', 'Петли', 'На них держится и поворачивается створка.'],
      ['sill', 'l', 'Подоконник', 'Закрывает низ проёма со стороны комнаты.']
    ],
    section: [
      ['glass', 'l', 'Три стекла', 'Между стёклами воздух. Он не пускает холод в комнату.'],
      ['spacer', 'l', 'Рамка', 'Держит стёкла на расстоянии друг от друга.'],
      ['gaskets', 'l', 'Уплотнитель', 'Чёрная резинка. Не пускает в дом ветер, воду и пыль.'],
      ['chambers', 'l', 'Камеры', 'Пустоты внутри пластика, на картинке зелёные. Воздух в них держит тепло.'],
      ['drain', 'l', 'Слив воды', 'Дождевая вода, попавшая в раму, уходит наружу, на улицу.'],
      ['lowe', 'r', 'Тёплое стекло', 'Невидимое покрытие на стекле. Возвращает тепло обратно в комнату.'],
      ['bead', 'r', 'Штапик', 'Планка, которая прижимает стекло.'],
      ['profile', 'r', 'Пластик', 'Сам профиль ПВХ. Снизу рама, над ней створка.'],
      ['steel', 'r', 'Сталь', 'Стоит внутри пластика. Не даёт окну гнуться в жару и мороз.']
    ],
    mount: [
      ['drip', 'l', 'Отлив', 'Отводит дождь от стены.'],
      ['tapeO', 'l', 'Лента', 'Закрывает пену от дождя и солнца. Изнутри стоит вторая лента, от влаги из комнаты.'],
      ['wall', 'l', 'Стена', 'Низ оконного проёма.'],
      ['sill', 'r', 'Подоконник', 'Заходит под окно со стороны комнаты.'],
      ['base', 'r', 'Подставка', 'Профиль под рамой. К нему примыкают подоконник и отлив.'],
      ['foam', 'r', 'Пена', 'Заполняет щель между окном и стеной, чтобы не дуло.']
    ]
  };
  const all = Object.entries(P).flatMap(([v, a]) => a.map((p) => [v, ...p]));
  const labels = all.map(([v, id, side, n]) => `<button type="button" class="xr-lb" data-v="${v}" data-c="${id}" data-side="${side}" aria-pressed="false">${n}</button>`).join('');
  const cards = all.map(([v, id, , n, t], i) => `<div class="xr-card" data-v="${v}" data-c="${id}"${i ? ' hidden' : ''}><h3>${n}</h3><p>${t}</p></div>`).join('');
  return `<section class="sec xr" id="construction" aria-labelledby="h-xv">
  <div class="wrap">
    <div class="xr-head"><h2 class="d2" id="h-xv">Из чего состоит окно</h2>
      <div class="xr-tabs" role="group" aria-label="Что показать"><button type="button" data-xv="window" aria-pressed="true">Окно целиком</button><button type="button" data-xv="section" aria-pressed="false">Что внутри</button><button type="button" data-xv="mount" aria-pressed="false">Как стоит в стене</button></div>
    </div>
    <div class="xr-in" id="xr">
      <div class="xr-stage"><canvas aria-hidden="true"></canvas><svg class="xr-lines" aria-hidden="true"></svg>${labels}<p class="xr-ways" hidden><span>← Улица</span><span>Комната →</span></p><noscript>${img('wuko70-white', 'Профиль WUKO Prime 70 в разрезе', '', 768, 768)}</noscript></div>
      <div class="xr-side" aria-live="off">${cards}</div>
    </div>
  </div>
</section>`;
}

function compare() {
  const cf = D.compare.configs;
  const meta = [[4, 2, 60], [4, 3, 60], [5, 3, 70]];
  const top = `<div class="cmp-top"><div></div>${cf.map((c, i) => `<div class="cmp-win">${S.twinWindowSVG(meta[i][0], meta[i][1], meta[i][2])}<h3>${c.name}</h3><p class="tag">${c.tag}</p></div>`).join('')}</div>`;
  const rows = D.compare.rows.map((r) => {
    const vals = cf.map((c) => c[r.key]);
    const diff = new Set(vals).size > 1;
    return `<tr${diff ? ' data-diff' : ''}><th scope="row">${r.label}${chk(r.check)}<small>${r.why}</small></th>${vals.map((v) => `<td${diff ? ' class="diff"' : ''}>${v}</td>`).join('')}</tr>`;
  }).join('');
  return `<section class="sec stone" id="compare" aria-labelledby="h-cmp">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">02</span> Сравнение</p>
      <h2 class="d2" id="h-cmp">Почему внешне одинаковые окна стоят по-разному</h2>
      <p class="lead">Три окна одного размера 1300 × 1400 мм, две створки, одна открывается. Снаружи их не отличить. Разница — в разрезе.</p>
    </div>
    ${top}
    <table class="cmp-tbl"><caption class="sr">Сравнение трёх комплектаций окна одинакового размера</caption><tbody>${rows}</tbody></table>
    <p class="cmp-note">${D.compare.note} Точные параметры вашего окна указываем в смете.</p>
  </div>
</section>`;
}

function scenarios() {
  const tabs = D.scenarios.map((s, i) => `<button role="tab" id="st-${s.id}" aria-selected="${i === 0}" aria-controls="scn-card" data-s="${s.id}">${s.name}</button>`).join('');
  return `<section class="sec" id="scenarios" aria-labelledby="h-scn">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">03</span> Подбор</p>
      <h2 class="d2" id="h-scn">Какое окно нужно именно вам</h2>
      <p class="lead">${D.climate}</p>
    </div>
    <div class="scn">
      <div class="scn-tabs" role="tablist" aria-label="Ситуации">${tabs}</div>
      <div id="scn-card" role="tabpanel" aria-live="polite">${scenarioCard(D.scenarios[0])}</div>
    </div>
  </div>
</section>`;
}
function scenarioCard(s) {
  return `<div class="scn-card">
  <figure class="ph">${img(s.img, s.name + ': пример остекления')}</figure>
  <div>
    <h3 class="d3">${s.name}</h3>
    <ul class="scn-pri">${s.pri.map((p) => `<li>${p}</li>`).join('')}</ul>
    <p>${s.text}</p>
    <dl class="scn-rec">
      <div><dt>Профиль</dt><dd>${s.rec.profile}</dd></div>
      <div><dt>Стеклопакет</dt><dd>${s.rec.glass}</dd></div>
      <div><dt>Фурнитура</dt><dd>${s.rec.hw}</dd></div>
    </dl>
    <p class="scn-avoid"><b>Не стоит:</b> ${s.avoid}</p>
  </div>
</div>`;
}

function profiles(dark = true, withHead = true) {
  const cards = D.profiles.map((p) => {
    const first = p.colors.find((id) => p.photos[id]);
    const label = p.name + (p.sub ? ', ' + p.sub : ', ' + p.chambers + (p.chambers < 5 ? ' камеры' : ' камер'));
    const sw = p.colors.map((id) => { const c = colorById(id), bg = c.tex ? `background:${c.hex} url(/assets/img/${c.tex}.webp) center/cover` : `background:${c.hex}`; return p.photos[id] ? `<button type="button" class="psw" data-photo="${p.photos[id]}" data-name="${c.name}" data-label="${label}" aria-pressed="${id === first}" title="${c.name}" style="${bg}"><span class="sr">${c.name}</span></button>` : `<i style="${bg}" title="${c.name}${first ? ' — фото этой серии в этом цвете нет' : ''}"></i>`; }).join('');
    const node = `<div class="prof-node">${img(p.node, 'Сечение ' + label + ': рама, створка, армирование и стеклопакет', '', 900, 1242)}<span class="src prof-cap2">Сечение показано условно</span></div>`;
    const media = first
      ? `<div class="prof-media" data-view="photo"><div class="prof-photo">${img(p.photos[first], 'Угловое сечение ' + label + ', белый', 'prof-ph', 768, 768)}<span class="src prof-cap">3D-модель · цвет «${colorById(first).name}»</span></div>${node}<div class="seg prof-tg" role="group" aria-label="Вид"><button type="button" data-v="photo" aria-pressed="true">Вид</button><button type="button" data-v="scheme" aria-pressed="false">Сечение</button></div></div>`
      : `<div class="prof-media" data-view="scheme">${node}</div>`;
    return `<article class="prof">
  ${media}
  <p class="tier">${p.tier}</p>
  <h3>${p.name}${p.sub ? `<small>${p.sub}</small>` : ''}</h3>
  <p class="src">${p.maker}</p>
  <dl class="spec">
    <div><dt>Монтажная глубина</dt><dd>${p.depth} мм</dd></div>
    <div><dt>Камер</dt><dd>${p.chambers}</dd></div>
    <div><dt>Стеклопакет</dt><dd>${p.glassText}</dd></div>
    <div><dt>Класс стенок</dt><dd>${p.cls}</dd></div>
    <div><dt>Ось паза фурнитуры</dt><dd>${p.groove}</dd></div>
    <div><dt>R, м²·°С/Вт</dt><dd>${p.r}${chk(p.rCheck)}</dd></div>
    <div class="wide" style="grid-column:1/-1"><dt>Армирование</dt><dd>${p.steel}${chk(p.steelCheck)}</dd></div>
    <div class="wide" style="grid-column:1/-1"><dt>Уплотнение</dt><dd>${p.seals}${chk(p.sealsCheck)}</dd></div>
  </dl>
  <p class="src">Цвета</p><div class="swatches">${sw}</div>
  <p><b>Где применять.</b> ${p.use}</p>
  <p class="lim"><b>Ограничения.</b> ${p.limits}</p>
  <label><input type="checkbox" class="pcmp-cb" value="${p.id}"> Сравнить</label>
</article>`;
  }).join('');
  return `<section class="sec ${dark ? 'dark' : ''}" id="profiles" aria-labelledby="h-prof">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">04</span> Профильные системы</p>
      <h2 class="d2" id="h-prof">Четыре системы WUKO</h2>
      <p class="lead">Казахстанский профиль с завода в Талгаре, рядом с Алматы. Две системы глубиной 70 мм и две глубиной 60 мм.</p>
    </div>` : '<h2 class="sr" id="h-prof">Профильные системы WUKO</h2>'}
    <div class="prof-grid">${cards}</div>
    <div class="pcmp" id="pcmp" aria-live="polite"></div>
    <p class="src" style="margin-top:32px">${D.profileNote}</p>
  </div>
</section>`;
}

function glass(withHead = true) {
  const picks = D.glassUnits.map((g, i) => `<button data-g="${g.id}" aria-pressed="${i === 3}">${g.name}<small>${g.formula}</small></button>`).join('');
  const g0 = D.glassUnits[3];
  return `<section class="sec" id="glass" aria-labelledby="h-gl">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">05</span> Стеклопакеты</p>
      <h2 class="d2" id="h-gl">Стеклопакет — 80% площади окна</h2>
      <p class="lead">Выберите тип и время года, чтобы увидеть, как через стеклопакет проходит свет и тепло.</p>
    </div>` : '<h2 class="sr" id="h-gl">Типы стеклопакетов</h2>'}
    <div class="gl">
      <div>
        <div class="gl-stage">
          <div class="gl-bar"><span class="src">Разрез стеклопакета</span><div class="seg" role="group" aria-label="Сезон"><button data-season="winter" aria-pressed="true">Зима</button><button data-season="summer" aria-pressed="false">Лето</button></div></div>
          <div id="gl-svg"></div><p class="gl-cap" id="gl-cap" aria-live="polite"></p>
        </div>
      </div>
      <div>
        <div class="gl-pick" role="group" aria-label="Тип стеклопакета">${picks}</div>
        <div class="gl-info" id="gl-info"><h3 class="d3">${g0.name}</h3><p class="formula">${g0.formula}</p><p>${g0.text}</p><p class="muted"><b>Где уместен:</b> ${g0.use}</p></div>
      </div>
    </div>
    <div class="gl-terms">
      <div><b>Стёкла</b><p>Сколько листов стекла в стеклопакете. В двухкамерном — три стекла.</p></div>
      <div><b>Камеры стеклопакета</b><p>Промежутки между стёклами. Их всегда на одну меньше, чем стёкол.</p></div>
      <div><b>Камеры профиля</b><p>Полости внутри пластиковой рамы. С камерами стеклопакета не связаны — это частая путаница в рекламе.</p></div>
    </div>
    <p class="src" style="margin-top:24px">${D.glassNote}</p>
  </div>
</section>`;
}

function opening(withHead = true) {
  const btns = D.openings.map((o, i) => `<button data-mode="${o.id}" aria-pressed="${o.id === 'tiltturn'}"><span class="idx">${String(i + 1).padStart(2, '0')}</span>${o.name}</button>`).join('');
  const o0 = D.openings.find((o) => o.id === 'tiltturn');
  return `<section class="sec stone" id="opening" aria-labelledby="h-op">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">06</span> Фурнитура и открывание</p>
      <h2 class="d2" id="h-op">Одна ручка — шесть сценариев</h2>
      <p class="lead">Фурнитура определяет, как открывается створка и насколько плотно она прижимается к раме. Выберите режим.</p>
    </div>` : '<h2 class="sr" id="h-op">Способы открывания</h2>'}
    <div class="op">
      <div>
        <div class="op-modes" role="group" aria-label="Способ открывания">${btns}</div>
        <p class="op-text" id="op-text" aria-live="polite">${o0.text}</p>
      </div>
      <div class="op-stage" id="op-stage" data-mode="tiltturn" aria-hidden="true">
        <div class="op-wall"><div class="op-frame"></div><div class="op-sash"><div class="op-handle"></div><div class="op-lock">замок</div></div></div>
        <span class="op-cap src">Вид из комнаты</span>
      </div>
    </div>
  </div>
</section>`;
}

function colors(withHead = true) {
  const list = D.colors.filter((c) => !c.hidden);
  const sw = list.map((c, i) => `<button data-color="${c.id}" data-hex="${c.hex}" data-wood="${c.wood}" data-photo="${c.tex || ''}" data-note="${esc(c.note || '')}" aria-pressed="${i === 0}">${c.photo ? img(c.photo, 'Профиль WUKO, цвет «' + c.name + '»', '', 768, 768) : `<i style="background:${c.hex}"></i>`}<span>${c.name}</span></button>`).join('');
  return `<section class="sec" id="colors" aria-labelledby="h-clr">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">07</span> Цвет</p>
      <h2 class="d2" id="h-clr">Один дом — разный характер</h2>
      <p class="lead">Цвет рамы меняет пропорции фасада сильнее, чем кажется. Белая рама растворяется в светлой стене, тёмная — подчёркивает проём.</p>
    </div>` : '<h2 class="sr" id="h-clr">Примерка цвета</h2>'}
    <div class="clr">
      <div class="clr-stage">${S.facadeSVG()}</div>
      <div>
        <p class="eyebrow">Цвет рамы</p>
        <div class="clr-sw" role="group" aria-label="Цвет рамы">${sw}</div>
        <p class="eyebrow">Фасад</p>
        <div class="clr-wall" role="group" aria-label="Цвет фасада"><button data-wall="#F1EEE7" aria-pressed="true">Светлая штукатурка</button><button data-wall="url(#brick)" aria-pressed="false">Кирпич</button><button data-wall="#55595B" aria-pressed="false">Тёмный фасад</button></div>
        <figure class="clr-photo" id="clr-photo">${img('tex-white', 'Фактура профиля в выбранном цвете', '', 240, 160)}<figcaption><b id="clr-name">Белый</b><span id="clr-note">${colorById('white').note}</span></figcaption></figure>
        <p class="src" style="margin-top:16px">${D.colorSeries}</p>
        <p class="src" style="margin-top:8px">${D.colorNote} Цвет на экране отличается от реальной плёнки — образцы привезём на замер.</p>
      </div>
    </div>
  </div>
</section>`;
}

function portfolio(withHead = true, linkAll = true) {
  const p = D.projects;
  const item = (x, cls) => `<figure class="pf-item ${cls}"><a href="/raboty/${x.id}/" style="text-decoration:none"><div class="ph">${img(x.img, x.title + ' — ' + x.solution)}</div>
  <figcaption><b>${x.title}</b>${x.solution}<div class="pf-meta"><span>${x.type}</span><span>${x.color}</span><span>${x.profile}</span></div></figcaption></a></figure>`;
  return `<section class="sec" id="works" aria-labelledby="h-pf">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">08</span> Наши работы</p>
      <h2 class="d2" id="h-pf">Наши объекты</h2>
      <p class="lead">${D.projectsNote}</p>
    </div>` : ''}
    <div class="pf">
      ${item(p[0], 'pf-a')}
      ${item(p[1], 'pf-b')}
      ${item(p[2], 'pf-d')}
    </div>
    ${linkAll ? `<p style="margin-top:40px"><a class="link" href="/raboty/">Все работы</a> &nbsp; <a class="link" href="${C.instagram}" target="_blank" rel="noopener">Instagram @tarazokna</a></p>` : ''}
  </div>
</section>`;
}

function production(withHead = true) {
  const steps = D.steps.map((s) => `<li><span class="idx">${String(s.n).padStart(2, '0')}</span><div><b>${s.k}</b><p>${s.v}</p></div></li>`).join('');
  const mw = D.mountWhy.map((m) => `<div><b>${m.k}</b><p>${m.v}</p></div>`).join('');
  return `<section class="sec dark" id="process" aria-labelledby="h-mk">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">09</span> Производство и монтаж</p>
      <h2 class="d2" id="h-mk">Собираем окна сами</h2>
      <p class="lead">Профиль WUKO приходит с завода, а резку, армирование, сварку и сборку мы делаем в собственном цехе. Поэтому отвечаем за геометрию каждой створки.</p>
    </div>` : ''}
    <div class="mk">
      <div class="mk-photos">
        <figure>${img('okno-ustanovka', 'Установка пластикового окна в проём', '', 1200, 780)}</figure>
        <figure>${img('wuko70-white', 'Угол окна из профиля WUKO, 3D-модель', '', 768, 768)}</figure>
      </div>
      <ol class="mk-steps">${steps}</ol>
    </div>
    <div class="wuko">
      <div class="wuko-head"><p class="eyebrow" style="color:#9FC2B4">Откуда профиль</p><h3 class="d3">Завод WUKO в Талгаре</h3><p>Профиль для наших окон делают рядом с Алматы. Завод выпускает оконные и дверные системы глубиной 60 и 70 мм.</p></div>
      <div class="wuko-facts">${[['2015', 'год начала производства'], ['Без свинца', 'состав профиля WUKO Prime'], ['Лаборатория', 'своя, проверяет профиль на заводе'], ['60 и 70 мм', 'глубина систем, класс A и B']].map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join('')}</div>
      <p class="src">Данные завода WUKO (wuko.kz)</p>
    </div>
    <div class="mount">
      <h3 class="d3">Монтаж решает половину. Хороший профиль, установленный «на пену», промерзает по откосам уже через пару зим.</h3>
      <div class="mount-list">${mw}</div>
    </div>
  </div>
</section>`;
}

function price(withHead = true) {
  const list = D.price.map((p, i) => `<div><b><span class="idx">${String(i + 1).padStart(2, '0')}</span>${p.k}</b><p>${p.v}</p></div>`).join('');
  return `<section class="sec" id="price" aria-labelledby="h-pr">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">10</span> Стоимость</p>
      <h2 class="d2" id="h-pr">Из чего складывается цена окна</h2>
      <p class="lead">Тринадцать позиций. В нашей смете каждая стоит отдельной строкой, чтобы вы видели, за что платите и где можно сэкономить без потери качества.</p>
    </div>` : ''}
    <div class="pr"><div class="pr-list">${list}</div></div>
    <p class="cmp-note" style="margin-top:40px">Где разумно экономить: глухие секции там, где не нужно открывание; однокамерный стеклопакет на холодном балконе; белый цвет вместо ламинации. Где не стоит: армирование, монтажный шов, фурнитура на часто открываемых створках.</p>
    <p class="src">Рассрочка Kaspi 0·0·24 — без переплаты.</p>
  </div>
</section>`;
}

function configurator(withHead = true) {
  const sel = (name, opts, def) => opts.map(([v, l, extra = '']) => `<label><input type="radio" name="${name}" value="${v}"${v === def ? ' checked' : ''}><span>${extra}${l}</span></label>`).join('');
  const clr = D.colors.filter((c) => !c.hidden).map((c) => [c.id, c.name, `<i style="background:${c.hex}"></i>`]);
  return `<section class="sec stone" id="calc" aria-labelledby="h-cfg">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">11</span> Конфигуратор</p>
      <h2 class="d2" id="h-cfg">Соберите окно и отправьте на расчёт</h2>
      <p class="lead">Мы не показываем «примерную цену», которая потом вырастет вдвое. Соберите конфигурацию — менеджер посчитает точную стоимость и пришлёт смету в WhatsApp.</p>
    </div>` : ''}
    <form class="cfg" id="cfg" novalidate>
      <div class="cfg-vis"><div id="cfg-svg" aria-hidden="true"></div><div class="cfg-sum" id="cfg-sum"></div></div>
      <div class="cfg-form">
        <fieldset class="fs"><legend><span class="idx">01</span>Тип конструкции</legend><div class="chips">${sel('shape', [['window', 'Окно'], ['transom', 'Окно с фрамугой'], ['balcony', 'Балконный блок'], ['door', 'Дверь']], 'window')}</div></fieldset>
        <fieldset class="fs"><legend><span class="idx">02</span>Размер, мм</legend><div class="dims"><label>Ширина<input name="w" type="number" inputmode="numeric" min="400" max="4000" step="10" value="1500"></label><label>Высота<input name="h" type="number" inputmode="numeric" min="400" max="2800" step="10" value="1400"></label></div></fieldset>
        <fieldset class="fs" id="fs-sash"><legend><span class="idx">03</span>Количество створок</legend><div class="chips">${sel('n', [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], '2')}</div></fieldset>
        <fieldset class="fs"><legend><span class="idx">04</span>Открывание створок</legend><div class="sash-op" id="sash-op"></div></fieldset>
        <fieldset class="fs"><legend><span class="idx">05</span>Профиль</legend><div class="chips">${sel('profile', [...D.profiles.map((p) => [p.id, p.name]), ['help', 'Помогите выбрать']], 'prime60')}</div></fieldset>
        <fieldset class="fs"><legend><span class="idx">06</span>Стеклопакет</legend><div class="chips">${sel('glass', [['g1', 'Однокамерный'], ['g1i', 'Однокамерный с i-стеклом'], ['g2', 'Двухкамерный'], ['g2i', 'Двухкамерный с i-стеклом'], ['gmf', 'Мультифункциональный'], ['gac', 'Шумоизоляционный'], ['gsf', 'С триплексом'], ['help', 'Помогите выбрать']], 'g2i')}</div></fieldset>
        <fieldset class="fs"><legend><span class="idx">07</span>Цвет рамы</legend><div class="chips">${sel('color', clr, 'white')}</div></fieldset>
        <fieldset class="fs"><legend><span class="idx">08</span>Дополнительно</legend><div class="chips">
          <label><input type="checkbox" name="extra" value="Подоконник"><span>Подоконник</span></label>
          <label><input type="checkbox" name="extra" value="Отлив"><span>Отлив</span></label>
          <label><input type="checkbox" name="extra" value="Откосы"><span>Откосы</span></label>
          <label><input type="checkbox" name="extra" value="Москитная сетка"><span>Москитная сетка</span></label>
          <label><input type="checkbox" name="extra" value="Детский замок на ручке"><span>Детский замок</span></label>
          <label><input type="checkbox" name="extra" value="Микропроветривание"><span>Микропроветривание</span></label>
        </div></fieldset>
        <fieldset class="fs"><legend><span class="idx">09</span>Работы</legend><div class="chips">
          <label><input type="checkbox" name="work" value="Монтаж" checked><span>Монтаж</span></label>
          <label><input type="checkbox" name="work" value="Демонтаж старого окна" checked><span>Демонтаж</span></label>
          <label><input type="checkbox" name="work" value="Доставка" checked><span>Доставка</span></label>
        </div></fieldset>
        <fieldset class="fs"><legend><span class="idx">10</span>Объект и количество</legend><div class="dims">
          <label>Тип объекта<select name="obj"><option>Квартира</option><option>Частный дом</option><option>Балкон / лоджия</option><option>Коммерческое помещение</option></select></label>
          <label>Таких окон, шт.<input name="qty" type="number" inputmode="numeric" min="1" max="50" value="1"></label>
        </div></fieldset>
        <div class="cfg-out">
          <p class="cfg-warn" id="cfg-warn"></p>
          <a class="btn wa" id="cfg-send" href="${waLink(WA_DEFAULT)}" target="_blank" rel="noopener" data-track="whatsapp-calc">${icon.wa}Получить расчёт в WhatsApp</a>
          <p class="src" style="margin-top:12px">Сообщение сформируется автоматически, вы увидите его перед отправкой. Город — ${C.city}.</p>
        </div>
      </div>
    </form>
  </div>
</section>`;
}

function checklist() {
  const li = D.checklist.map((c) => `<li><div><b>${c.k}</b><p>${c.v}</p></div></li>`).join('');
  return `<section class="sec" id="estimate" aria-labelledby="h-ck">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">12</span> Проверка сметы</p>
      <h2 class="d2" id="h-ck">Что проверить в смете перед заказом окон</h2>
      <p class="lead">Если у вас на руках несколько предложений, сравнивайте не итоговую сумму, а эти девять пунктов. Разница в цене почти всегда объясняется одним из них.</p>
    </div>
    <div class="ck">
      <ol class="ck-list">${li}</ol>
      <aside class="ck-aside">
        <h3 class="d3" style="margin-bottom:16px">Пришлите чужую смету</h3>
        <p>Сфотографируйте коммерческое предложение другой компании и отправьте нам. Сопоставим комплектации по пунктам и скажем честно, где разница в цене обоснована, а где нет.</p>
        <a class="btn light" href="${waLink('Здравствуйте! Хочу отправить смету другой компании для сравнения комплектаций.')}" target="_blank" rel="noopener" data-track="whatsapp-estimate">${icon.wa}Отправить смету</a>
      </aside>
    </div>
  </div>
</section>`;
}

function faq(items = D.faq, withHead = true) {
  const list = items.map((f) => `<details><summary>${f.q}</summary><div class="a">${f.a}${chk(f.check)}</div></details>`).join('');
  return `<section class="sec stone" id="faq" aria-labelledby="h-faq">
  <div class="wrap">
    ${withHead ? `<div class="sec-head">
      <p class="eyebrow"><span class="idx">13</span> Вопросы</p>
      <h2 class="d2" id="h-faq">Ответы на реальные вопросы</h2>
      <p class="lead">Отвечаем так же, как ответил бы технолог на замере.</p>
    </div>` : ''}
    <div class="faq">${list}</div>
  </div>
</section>`;
}

function director() {
  return `<section class="sec tight" aria-label="Руководитель компании">
  <div class="wrap">
    <div class="lead-block">
      <figure>${img('director', 'Руководитель компании «APS Asia Group»', '', 150, 150)}<figcaption class="src" style="margin-top:10px">Руководитель компании <span class="check">ФИО уточняется</span></figcaption></figure>
      <blockquote>
        <p>«Мы показываем устройство окна заранее, потому что хотим, чтобы клиент выбирал осознанно. Если вы понимаете, за что платите, вам проще сравнить предложения — и, как правило, мы оказываемся в выигрыше».</p>
        <p class="src">Цитата-заготовка — заменить на слова руководителя <span class="check">уточняется</span></p>
      </blockquote>
    </div>
  </div>
</section>`;
}

function finalCTA(lang) {
  if (lang === 'kk') return `<section class="final" id="contact"><div class="wrap"><h2 class="d2">Терезеңізді есептеп берейік</h2><p class="lead">Терезенің суретін немесе өлшемін жіберіңіз. Комплектациясын таңдауға көмектесеміз.</p><div class="final-cta"><a class="btn light" href="${waLink('Сәлеметсіз бе! Терезенің бағасын есептеп беріңізші.')}" target="_blank" rel="noopener" data-track="whatsapp-final">${icon.wa}WhatsApp-қа жазу</a><a class="btn ghost" style="color:#F8F8F6;border-color:#F8F8F6" href="tel:${C.phoneHref}" data-track="tel">${icon.tel}Қоңырау шалу</a></div></div></section>`;
  return `<section class="final" id="contact" aria-labelledby="h-final">
  <div class="wrap">
    <p class="eyebrow" style="color:#8C908C">Консультация</p>
    <h2 class="d2" id="h-final">Обсудим окна для вашего дома</h2>
    <p class="lead">Отправьте размеры, фотографию проёма или готовый проект. Мы поможем подобрать комплектацию и объясним, из чего складывается стоимость.</p>
    <div class="final-cta">
      <a class="btn light" href="${waLink('Здравствуйте! Хочу получить расчёт окон. Отправлю размеры/фото проёма.')}" target="_blank" rel="noopener" data-track="whatsapp-final">${icon.wa}Получить расчёт в WhatsApp</a>
      <a class="btn ghost" style="color:#F8F8F6;border-color:#F8F8F6" href="${waLink('Здравствуйте! Хочу записаться на бесплатный замер. Адрес: ')}" target="_blank" rel="noopener" data-track="whatsapp-measure">Записаться на замер</a>
      <a class="btn ghost" style="color:#F8F8F6;border-color:#F8F8F6" href="tel:${C.phoneHref}" data-track="tel">${icon.tel}Позвонить</a>
    </div>
    <p class="src" style="margin-top:40px;color:#8C908C">${place} · ${C.phone} · ${C.phone2}</p>
  </div>
</section>`;
}

/* ---------- Заставка: чертёж становится окном (assets/js/film.js) ---------- */
function film() {
  const st = [
    ['Профиль', 'Воздух в камерах и между стёклами держит тепло'],
    ['Сталь', 'Не даёт раме гнуться в жару и мороз'],
    ['Цвет', 'Выберите любой, рама перекрасится'],
    ['Окно', 'Обычное, на две части'],
    ['Состав', 'Вот из чего оно собрано'],
    ['Открывание', 'Настежь или на проветривание, одной ручкой']
  ];
  return `<section class="film" id="film" aria-labelledby="h1">
  <div class="film-pin">
    <picture class="film-start"><source media="(max-width:820px)" srcset="/assets/img/film-start-m.webp"><img src="/assets/img/film-start.webp" alt="" fetchpriority="high"></picture>
    <canvas id="film-canvas" aria-hidden="true"></canvas>
    <div class="film-fallback-img">${img('wuko70-white', 'Угол окна WUKO Prime 70 в разрезе', '', 768, 768, true)}</div>
    <div class="fs-lbs" aria-hidden="true">${[['frame', 'Рама'], ['mull', 'Импост'], ['glassF', 'Стеклопакет'], ['beadF', 'Штапик'], ['sash', 'Створка'], ['handle', 'Ручка'], ['sill', 'Подоконник']].map(([k, n]) => `<span class="fs-lb" data-at="${k}"><i></i>${n}</span>`).join('')}</div>
    <div class="wrap fs">
      <div class="fs-head">
        <h1 class="d1" id="h1">Пластиковые окна в&nbsp;Алматы</h1>
        <p class="lead">Делаем в своём цехе и ставим сами. Замер бесплатно.</p>
        <div class="hero-cta"><a class="btn" href="#calc">Рассчитать стоимость ${icon.arrow}</a><a class="btn wa" href="${waLink('Здравствуйте! Хочу записаться на бесплатный замер. Адрес: ')}" target="_blank" rel="noopener" data-track="whatsapp-measure">${icon.wa}Замер</a></div>
      </div>
      <div class="fs-step">
        <div class="fs-caps">${st.map(([h, t], i) => `<p class="fs-cap${i ? '' : ' on'}"><b>${h}</b><span>${t}</span></p>`).join('')}</div>
        <div class="fs-chips" role="group" aria-label="Цвет рамы">${GW.map(([id, n]) => `<button type="button" data-film="${id}" data-name="${n}" aria-label="${n}" aria-pressed="false" style="background-image:url(/assets/img/film-${id}.webp)"></button>`).join('')}<b aria-live="off"></b></div>
      </div>
    </div>
    <nav class="fs-nav" aria-label="Этапы сборки"><div class="wrap"><button type="button" class="film-play" aria-label="Пауза"><i></i></button>${st.map(([h], i) => `<button type="button" data-step="${i}"${i ? '' : ' class="on"'}><i><u></u></i>${h}</button>`).join('')}</div></nav>
  </div>
</section>
<script type="module" async src="/assets/js/film.js?v=${VER}"></script>`;
}
/* ---------- Профиль WUKO в 3D: 60 и 70 мм, цвета каталога и антрацит ---------- */
const GW = [['white', 'Белый'], ['goldoak', 'Золотой дуб'], ['darknut', 'Тёмный орех'], ['mahogany', 'Махагон'], ['anthracite', 'Антрацит']];
function profile3d() {
  return `<section class="sec p3-sec" id="profile3d" aria-labelledby="h-p3">
  <div class="wrap p3" id="p3">
    <div class="p3-stage"><canvas aria-hidden="true"></canvas><noscript>${img('wuko70-white', 'Профиль WUKO Prime 70 в разрезе', '', 768, 768)}</noscript></div>
    <div class="p3-side">
      <h2 class="d2" id="h-p3">Выберите профиль и цвет</h2>
      <div class="gw-ser p3-ser" role="group" aria-label="Профиль"><button type="button" data-p3="60" aria-pressed="false"><b>WUKO 60</b><span>4 камеры, стеклопакет до 32 мм</span></button><button type="button" data-p3="70" aria-pressed="true"><b>WUKO 70</b><span>5 камер, стеклопакет до 40 мм</span></button></div>
      <p class="p3-name">Белый</p>
      <div class="p3-cols" role="group" aria-label="Цвет профиля">${GW.map(([id, n]) => `<button type="button" data-col="${id}" data-name="${n}" aria-pressed="${id === 'white'}" aria-label="${n}" title="${n}"><i style="background-image:url(/assets/img/film-${id}.webp)"></i></button>`).join('')}</div>
      <a class="btn wa p3-wa" href="${waLink('Здравствуйте! Интересует окно WUKO.')}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}Узнать цену такого окна</a>
      <p class="src">Характеристики и цвета: каталог WUKO. Форма сечения и стеклопакет показаны условно, наличие цвета уточняйте.</p>
    </div>
  </div>
</section>`;
}
/* ---------- Лента: окна в жизни (видео и фото) ---------- */
function reel() {
  // Ролики 360 px по ширине: карточка не должна становиться шире, чем снимок
  const items = [
    ['v', 'okno-vblizi', 'Открывается без усилия', 'Белая рама, створка и глухие секции'],
    ['i', 'sliding-door', 'Дверь, которая уходит в сторону', 'Выход в сад без порога под ногами', 736, 1308],
    ['v', 'okno-antracit', 'Антрацит с золотом', 'Тонкая раскладка внутри стекла'],
    ['i', 'kids-room', 'Подоконник, на котором играют', 'Детская: тепло и безопасность', 736, 1104],
    ['i', 'panoramic-garden', 'Стена, которой нет', 'Панорама от пола до потолка', 736, 913],
    ['i', 'attic-dark-frame', 'Вид как картина', 'Тёмная рама в мансарде', 736, 1104],
    ['i', 'apartment-anthracite', 'Город под рукой', 'Квартира на высоком этаже', 736, 981]
  ];
  return `<section class="sec dark reel" id="reel" aria-labelledby="h-reel">
  <div class="wrap">
    <div class="reel-head"><h2 class="d2" id="h-reel">Каким будет ваше?</h2><button type="button" class="reel-pp" id="reel-pp" aria-label="Пауза"><i></i></button></div>
    <div class="reel-row" id="reel-row">${items.map(([k, f, h, x, w, hh], i) => `<button type="button" class="reel-c${i ? '' : ' on'}" aria-pressed="${!i}">${k === 'v'
      ? `<video muted loop playsinline preload="none" width="360" height="640" poster="/assets/img/${f}.webp" aria-hidden="true" src="/assets/video/${f}.mp4"></video>`
      : img(f, h, '', w, hh)}<span class="reel-t"><b>${h}</b><span>${x}</span></span><i class="reel-bar"><u></u></i></button>`).join('')}</div>
    <p class="src">Примеры решений, не наши объекты. Наши — <a href="/raboty/">в «Работах»</a>.</p>
  </div>
</section>`;
}
function factsStrip() {
  return `<section class="facts-strip"><div class="wrap"><dl class="hero-facts">${C.facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}<small>${f.note}</small></dd></div>`).join('')}</dl></div></section>`;
}

/* ---------- Сравнение без таблицы: три окна, шкалы по реальным параметрам ---------- */
function compareV2() {
  const cf = D.compare.configs;
  const meta = [[4, 2, 60], [4, 3, 60], [5, 3, 70]];
  const num = (s) => parseFloat(String(s).replace(',', '.')) || 0;
  const metrics = [
    ['Глубина профиля', 'depth', 'мм', 80, 'Чем глубже, тем толще стеклопакет и длиннее путь холода через раму.'],
    ['Камер в профиле', 'cams', '', 6, 'Каждая камера — воздушный барьер внутри пластика.'],
    ['Толщина стеклопакета', 'gthick', 'мм', 44, 'Больше толщина — шире камеры между стёклами.']
  ];
  const bars = metrics.map(([l, k, u, max, why]) => `<div class="cv-m"><div class="cv-ml"><b>${l}</b><span>${why}</span></div><div class="cv-bars">${cf.map((c, i) => `<div class="cv-b" data-i="${i}"><i style="--w:${(num(c[k]) / max * 100).toFixed(1)}%"></i><em>${c[k]}${u && !String(c[k]).includes(u) ? ' ' + u : ''}</em></div>`).join('')}</div></div>`).join('');
  const lowe = `<div class="cv-m"><div class="cv-ml"><b>Энергосберегающее стекло</b><span>Отражает тепло обратно в комнату. Глазом почти не видно — проверяйте по смете.</span></div><div class="cv-bars">${cf.map((c, i) => `<div class="cv-b yn ${/^Да/.test(c.lowe) ? 'yes' : 'no'}" data-i="${i}"><em>${c.lowe}</em></div>`).join('')}</div></div>`;
  const same = D.compare.rows.filter((r) => r.check).map((r) => `<li><b>${r.label}</b> — ${r.why}</li>`).join('');
  return `<section class="sec stone" id="compare" aria-labelledby="h-cmp">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">02</span> Сравнение</p>
      <h2 class="d2" id="h-cmp">Три одинаковых окна — три разные цены</h2>
      <p class="lead">Размер 1300 × 1400 мм, две створки. Выберите комплектацию — подсветятся её параметры.</p>
    </div>
    <div class="cv">
      <div class="cv-wins" role="tablist" aria-label="Комплектация">${cf.map((c, i) => `<button role="tab" class="cv-win" data-i="${i}" aria-selected="${i === 1}">${img(['wuko-node-60-2', 'wuko-node-60', 'wuko-node-70'][i], 'Сечение ' + c.profile + ', стеклопакет ' + c.glass, 'cv-node', 900, 1242)}<em class="cv-cap">${meta[i][2]} мм · ${meta[i][0]} кам. · ${meta[i][1]} стекла</em><b>${c.name}</b><span>${c.tag} · ${c.profile}</span><code>${c.glass}</code></button>`).join('')}</div>
      <div class="cv-metrics" data-sel="1">${bars}${lowe}</div>
    </div>
    <details class="cv-more"><summary>Что ещё влияет, но указывается в смете</summary><ul>${same}</ul></details>
    <p class="cmp-note">${D.compare.note} Сечения рамы и створки показаны условно, красным показана сталь, зелёным — энергосберегающее стекло.</p>
  </div>
</section>`;
}

/* ---------- Типы окон: схемы в условных обозначениях ---------- */
function schemeSVG(t) {
  const W = 200, H = Math.round(W * Math.min(1.45, Math.max(0.75, t.cfg.h / t.cfg.w)));
  const F = 7, M = 5; // рама, импост
  let s = `<svg viewBox="-4 -4 ${W + 8} ${H + 8}" role="img" aria-label="Схема: ${t.name}"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff" stroke="#151515" stroke-width="2"/>`;
  let y = F;
  const ih = H - 2 * F;
  t.rows.forEach((row, ri) => {
    const rh = ih * row.h - (ri < t.rows.length - 1 ? M / 2 : 0) - (ri > 0 ? M / 2 : 0);
    let x = F;
    const iw = W - 2 * F;
    row.cells.forEach((c, ci) => {
      const cw = iw * c.w - (ci < row.cells.length - 1 ? M / 2 : 0) - (ci > 0 ? M / 2 : 0);
      let gx = x, gy = y, gw = cw, gh = rh;
      const sash = c.op !== 'fixed';
      if (sash) s += `<rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${rh - 2}" fill="none" stroke="#151515" stroke-width="1.4"/>`;
      const p = sash ? 5 : 1.5; gx += p; gy += p; gw -= 2 * p; gh -= 2 * p;
      const panel = c.panel || c.sill || 0;
      const ph = gh * panel;
      s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh - ph}" fill="#DCEBEE" stroke="#151515" stroke-width=".8"/>`;
      if (ph) s += `<rect x="${gx}" y="${gy + gh - ph}" width="${gw}" height="${ph}" fill="#E9EAE8" stroke="#151515" stroke-width=".8"/>`;
      const L = gx, R = gx + gw, T = gy, B = gy + gh, mx = gx + gw / 2, my = gy + gh / 2;
      const turn = (hingeLeft) => hingeLeft ? `<path d="M${R} ${T} L${L} ${my} L${R} ${B}" fill="none" stroke="#344B43" stroke-width="1.3"/>` : `<path d="M${L} ${T} L${R} ${my} L${L} ${B}" fill="none" stroke="#344B43" stroke-width="1.3"/>`;
      const tilt = `<path d="M${L} ${T} L${mx} ${B} L${R} ${T}" fill="none" stroke="#344B43" stroke-width="1.1" stroke-dasharray="4 3"/>`;
      const handle = (hingeLeft) => `<rect x="${hingeLeft ? R - 5 : L + 2}" y="${my - 8}" width="3" height="16" rx="1.5" fill="#151515"/>`;
      if (c.op === 'ttL') s += turn(true) + tilt + handle(true);
      if (c.op === 'ttR') s += turn(false) + tilt + handle(false);
      if (c.op === 'turnL') s += turn(true) + handle(true);
      if (c.op === 'turnR') s += turn(false) + handle(false);
      if (c.op === 'tilt') s += tilt + `<rect x="${mx - 8}" y="${T + 2}" width="16" height="3" rx="1.5" fill="#151515"/>`;
      if (c.op === 'door') s += turn(true) + handle(true);
      x += cw + M;
    });
    y += rh + M;
  });
  return s + '</svg>';
}
function windowTypes() {
  const T = D.windowTypes;
  const cards = T.map((t, i) => `<button type="button" class="wt-card" data-t="${t.id}" aria-pressed="${i === 2}">${schemeSVG(t)}<b>${t.name}</b><span>${t.size}</span></button>`).join('');
  const t0 = T[2];
  return `<section class="sec stone" id="types" aria-labelledby="h-wt">
  <div class="wrap">
    <h2 class="sr" id="h-wt">Типы окон</h2>
    <div class="wt">
      <div class="wt-grid" role="group" aria-label="Тип конструкции">${cards}</div>
      <aside class="wt-info" id="wt-info" aria-live="polite">
        <div class="wt-big" id="wt-big">${schemeSVG(t0)}</div>
        <h3 class="d3" id="wt-name">${t0.name}</h3>
        <p id="wt-text">${t0.text}</p>
        <p class="muted"><b>Где ставят:</b> <span id="wt-use">${t0.use}</span></p>
        <button type="button" class="btn" id="wt-go">Собрать такое окно ${icon.arrow}</button>
        <div class="wt-legend"><span><i class="l1"></i>поворот</span><span><i class="l2"></i>откидывание</span><span>Вершина треугольника — сторона петель</span></div>
      </aside>
    </div>
  </div>
</section>`;
}

/* ---------- Лаборатория: профиль / стекло / открывание / цвет в одном модуле ---------- */
function lab() {
  const tabs = [['types', 'Тип окна', windowTypes()], ['profiles', 'Профиль', profiles(false, false)], ['glass', 'Стеклопакет', glass(false)], ['opening', 'Открывание', opening(false)], ['colors', 'Цвет', colors(false)]];
  return `<section class="sec lab" id="lab" aria-labelledby="h-lab">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">04</span> Лаборатория окна</p>
      <h2 class="d2" id="h-lab">Покрутите окно сами</h2>
      <p class="lead">Пять решений, которые вы принимаете при заказе. Переключайте — схема меняется сразу.</p>
    </div>
    <div class="lab-tabs" role="tablist" aria-label="Раздел лаборатории">${tabs.map(([id, l], i) => `<button role="tab" id="lt-${id}" aria-controls="lp-${id}" aria-selected="${i === 0}"><span class="idx">${String(i + 1).padStart(2, '0')}</span>${l}</button>`).join('')}</div>
  </div>
  ${tabs.map(([id, , html], i) => `<div class="lab-panel" id="lp-${id}" role="tabpanel" aria-labelledby="lt-${id}"${i ? ' hidden' : ''}>${html}</div>`).join('')}
</section>`;
}

/* ---------- Цена: 13 факторов чипами + панель ---------- */
function priceV2() {
  const items = D.price.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}"><span class="idx">${String(i + 1).padStart(2, '0')}</span>${p.k}</button>`).join('');
  return `<section class="sec" id="price" aria-labelledby="h-pr">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">07</span> Стоимость</p>
      <h2 class="d2" id="h-pr">Из чего складывается цена</h2>
      <p class="lead">Тринадцать строк сметы. Нажмите на любую — объясним, что она меняет.</p>
    </div>
    <div class="pv">
      <div class="pv-chips">${items}</div>
      <div class="pv-card" id="pv-card" aria-live="polite"><span class="idx">01 / ${D.price.length}</span><h3 class="d3">${D.price[0].k}</h3><p>${D.price[0].v}</p></div>
    </div>
    <div class="pv-save"><div><b>Где разумно экономить</b><p>Глухие секции, где не нужно открывание. Однокамерный стеклопакет на холодном балконе. Белый цвет вместо ламинации.</p></div><div><b>Где не стоит</b><p>Армирование, монтажный шов, фурнитура на часто открываемых створках.</p></div><div><b>Рассрочка</b><p>Kaspi 0·0·24 — без переплаты.</p></div></div>
  </div>
</section>`;
}

/* ---------- Чек-лист сметы с отметками ---------- */
function checklistV2() {
  const li = D.checklist.map((c, i) => `<li><label><input type="checkbox" data-i="${i}"><span class="ck-box" aria-hidden="true"></span><div><b>${c.k}</b><p>${c.v}</p></div></label></li>`).join('');
  return `<section class="sec" id="estimate" aria-labelledby="h-ck">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow"><span class="idx">09</span> Проверка сметы</p>
      <h2 class="d2" id="h-ck">Проверьте смету по девяти пунктам</h2>
      <p class="lead">Возьмите любое предложение — наше или чужое — и отмечайте, что в нём указано. Отметки сохраняются в браузере.</p>
    </div>
    <div class="ck">
      <ol class="ck-list ck-int" id="ck-list">${li}</ol>
      <aside class="ck-aside">
        <div class="ck-meter"><b id="ck-n">0</b><span>из ${D.checklist.length} пунктов указаны</span><div class="ck-track"><i id="ck-bar"></i></div><p id="ck-verdict">Отметьте пункты, которые есть в смете.</p></div>
        <a class="btn light" href="${waLink('Здравствуйте! Хочу отправить смету другой компании для сравнения комплектаций.')}" target="_blank" rel="noopener" data-track="whatsapp-estimate">${icon.wa}Прислать смету нам</a>
      </aside>
    </div>
  </div>
</section>`;
}

/* ---------- Боковое оглавление главной ---------- */
function rail() {
  const items = [['film', 'Окно'], ['profile3d', 'Профиль и цвет'], ['construction', 'Конструкция'], ['compare', 'Сравнение'], ['scenarios', 'Подбор'], ['lab', 'Лаборатория'], ['works', 'Работы'], ['process', 'Цех и монтаж'], ['price', 'Цена'], ['calc', 'Конфигуратор'], ['estimate', 'Смета'], ['faq', 'Вопросы']];
  return `<nav class="rail" id="rail" aria-label="Разделы страницы">${items.map(([id, l]) => `<a href="#${id}" data-id="${id}"><span>${l}</span><i></i></a>`).join('')}</nav>`;
}

function related(items, head = 'Читайте также') {
  return `<section class="sec tight"><div class="wrap"><p class="eyebrow" style="margin-bottom:20px">${head}</p><div class="related">${items.map(([h, t, d]) => `<a href="${h}"><span class="idx">→</span><b>${t}</b><span>${d}</span></a>`).join('')}</div></div></section>`;
}

/* ---------- Страницы ---------- */
const pages = [];
function page(url, opts) { pages.push({ url, ...opts }); }

// Главная
page('/', {
  title: 'Пластиковые окна в Алматы — расчёт цены и установка | APS Asia Group',
  desc: 'Пластиковые окна в Алматы от производителя: свой цех, бесплатный замер, установка за 1 день, рассрочка Kaspi 0-0-24. Рассчитайте окно онлайн.',
  schema: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: D.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }],
  home: true,
  body: [rail(), film(), factsStrip(), profile3d(), reel(), construction(), compareV2(), scenarios(), lab(), portfolio(), production(), priceV2(), configurator(), checklistV2(), faq(), finalCTA()].join('\n')
});

const SERVICES = {
  '/okna-dlya-kvartiry/': 'Пластиковые окна для квартиры', '/okna-dlya-chastnogo-doma/': 'Пластиковые окна для частного дома',
  '/panoramnye-okna/': 'Панорамные окна', '/osteklenie-balkonov/': 'Остекление балконов и лоджий',
  '/plastikovye-dveri/': 'Пластиковые двери', '/montazh/': 'Установка пластиковых окон'
};
function serviceLD(url, desc) {
  return { '@context': 'https://schema.org', '@type': 'Service', name: SERVICES[url] + ' в Алматы', serviceType: SERVICES[url], description: desc, url: SITE + url, provider: { '@id': SITE + '/#company' }, areaServed: { '@type': 'City', name: C.city } };
}
// Наполнение страниц: полоса «фото + пояснение», разделы и вопросы
const X = require('./extra.js');
const lpPart = ([h, t]) => `<div class="lp-part"><h2 class="d3">${h}</h2>${Array.isArray(t) ? `<ul>${t.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p>${t}</p>`}</div>`;
const lpParts = (list) => list && list.length ? `<section class="sec tight lp-sec"><div class="wrap lp-parts">${list.map(lpPart).join('')}</div></section>` : '';
const lpBand = (b) => b ? `<section class="sec tight lp-sec"><div class="wrap lp-band"><figure class="lp-ph${b.own ? ' own' : ''}"><img src="/assets/img/${b.img}.webp" alt="${esc(b.alt)}" loading="lazy">${b.own || b.src ? `<figcaption class="src">${b.src || 'Фото: APS Asia Group'}</figcaption>` : ''}</figure>${lpPart([b.h, b.t])}</div></section>` : '';
const lpFaq = (list, head = 'Частые вопросы') => list && list.length ? `<section class="sec tight lp-faq"><div class="wrap"><h2 class="d3">${head}</h2><div class="faq">${list.map(([q, a]) => `<details><summary>${q}</summary><div class="a">${a}</div></details>`).join('')}</div></div></section>` : '';
const faqLD = (list) => list && list.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [];
const lpHero = ({ eyebrow, h1, lead, img: im, alt, own, cta = '' }) => `<section class="lp-hero"><div class="wrap lp-top"><div class="lp-txt">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h1 class="d2">${h1.replace(/ (в|и|на) /g, " $1&nbsp;")}</h1><p class="lead">${lead}</p>${cta}</div><figure class="lp-ph${own ? ' own' : ''}"><img src="/assets/img/${im}.webp" alt="${esc(alt)}" fetchpriority="high">${own ? '<figcaption class="src">Фото: APS Asia Group</figcaption>' : ''}</figure></div></section>`;
function inner(url, crumbName, { title, desc, h1, eyebrow, lead, body, rel, active, three }) {
  page(url, {
    title, desc, active, three, schema: [...(SERVICES[url] ? [serviceLD(url, desc)] : []), ...faqLD((X[url] || {}).faq)],
    crumbs: [['/', 'Главная'], [url, crumbName]],
    body: `${(X[url] || {}).img ? lpHero({ ...X[url], eyebrow, h1, lead }) : `<section class="ph-hero"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1 class="d2">${h1}</h1><p class="lead">${lead}</p></div></section>`}\n${body}\n${lpBand((X[url] || {}).band)}\n${lpParts((X[url] || {}).more)}\n${lpFaq((X[url] || {}).faq)}\n${rel ? related(rel) : ''}\n${finalCTA()}`
  });
}
const sideLinks = `<div class="side-card"><h3>Разобраться в окне</h3><ul><li><a href="/#construction">Конструкция окна</a></li><li><a href="/profili/">Профильные системы</a></li><li><a href="/steklopakety/">Стеклопакеты</a></li><li><a href="/furnitura/">Фурнитура</a></li><li><a href="/montazh/">Монтаж</a></li><li><a href="/kalkulyator/">Конфигуратор</a></li></ul></div>`;
const scen = (id) => D.scenarios.find((s) => s.id === id);
function scenarioPage(url, crumb, id, { title, desc, h1, lead, extra, rel }) {
  const s = scen(id);
  inner(url, crumb, {
    title, desc, h1, lead, eyebrow: 'Окна · ' + C.city,
    body: `<section class="sec tight"><div class="wrap two"><div class="prose">
      <h2>На что обратить внимание</h2><ul>${s.pri.map((p) => `<li>${p}</li>`).join('')}</ul>
      <p>${s.text}</p>
      <h2>Рекомендуемая комплектация</h2>
      <ul><li><b>Профиль:</b> ${s.rec.profile}</li><li><b>Стеклопакет:</b> ${s.rec.glass}</li><li><b>Фурнитура:</b> ${s.rec.hw}</li></ul>
      <p><b>Чего избегать:</b> ${s.avoid}</p>
      ${extra || ''}
      <p><a class="btn wa" href="${waLink(`Здравствуйте! Интересуют окна: ${s.name.toLowerCase()}. Город — ${C.city}.`)}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}Обсудить в WhatsApp</a></p>
    </div><aside>${sideLinks}</aside></div></section>`,
    rel
  });
}

scenarioPage('/okna-dlya-kvartiry/', 'Окна для квартиры', 'flat', {
  title: 'Пластиковые окна для квартиры в Алматы | APS Asia Group',
  desc: 'Как выбрать окна для квартиры в Алматы: профиль, стеклопакет, фурнитура, замена монтажного шва. Профиль WUKO, бесплатный замер.',
  h1: 'Окна для квартиры в Алматы', lead: 'Что важно при замене окон в многоквартирном доме: тепло, тишина, проветривание и правильный монтажный шов.',
  extra: `<h2>Как проходит замена в квартире</h2><p>Старое окно снимаем непосредственно перед установкой нового, проём остаётся открытым недолго. Монтаж окон на объекте — за один рабочий день.</p>`,
  rel: [['/osteklenie-balkonov/', 'Балконы и лоджии', 'Холодное и тёплое остекление'], ['/steklopakety/', 'Стеклопакеты', 'Какую формулу выбрать'], ['/montazh/', 'Монтаж', 'Почему шов важнее профиля'], ['/kalkulyator/', 'Конфигуратор', 'Соберите окно и получите расчёт']]
});
scenarioPage('/okna-dlya-chastnogo-doma/', 'Окна для частного дома', 'house', {
  title: 'Окна для частного дома в Алматы | APS Asia Group',
  desc: 'Окна для частного дома в Алматы: глубокий профиль, двухкамерный стеклопакет с i-стеклом, армирование под крупные створки, безопасность первого этажа.',
  h1: 'Окна для частного дома в Алматы', lead: 'В доме окна смотрят на все стороны света и обычно крупнее квартирных. Здесь окупается тёплый профиль и аккуратный монтаж.',
  rel: [['/panoramnye-okna/', 'Панорамные окна', 'Большое остекление'], ['/plastikovye-dveri/', 'Пластиковые двери', 'Входные и балконные'], ['/profili/', 'Профили', 'WUKO Prime 60 и WUKO Prime 70'], ['/cveta/', 'Цвета', 'Ламинация рам']]
});
scenarioPage('/panoramnye-okna/', 'Панорамные окна', 'panoramic', {
  title: 'Панорамные окна в Алматы — расчёт и монтаж | APS Asia Group',
  desc: 'Панорамное остекление в Алматы: деление на секции, армирование импостов, мультифункциональное стекло и триплекс у пола.',
  h1: 'Панорамные окна в Алматы', lead: 'Большое остекление требует расчёта: допуски профиля, вес стеклопакетов, летний нагрев и безопасность у пола.',
  rel: [['/steklopakety/', 'Стеклопакеты', 'Мультифункциональные и триплекс'], ['/okna-dlya-chastnogo-doma/', 'Частный дом', 'Подбор комплектации'], ['/raboty/', 'Работы', 'Наши объекты'], ['/kalkulyator/', 'Конфигуратор', 'Расчёт по размерам']]
});
scenarioPage('/osteklenie-balkonov/', 'Остекление балконов', 'balcony', {
  title: 'Остекление балконов и лоджий в Алматы | APS Asia Group',
  desc: 'Тёплое и холодное остекление балконов и лоджий пластиковыми окнами в Алматы. Подбор профиля с учётом нагрузки на плиту.',
  h1: 'Остекление балконов в Алматы', lead: 'Сначала решаем, будет ли балкон жилой частью квартиры, — от этого зависят профиль, стеклопакет и нагрузка на плиту.',
  rel: [['/okna-dlya-kvartiry/', 'Окна для квартиры', 'Комплектация для комнат'], ['/profili/', 'Профили', 'Что выбрать для балкона'], ['/ceny/', 'Цены', 'Из чего складывается стоимость'], ['/kalkulyator/', 'Конфигуратор', 'Балконный блок']]
});
inner('/plastikovye-dveri/', 'Пластиковые двери', {
  title: 'Пластиковые двери в Алматы: балконные, входные | APS Asia Group',
  desc: 'Изготовление пластиковых дверей ПВХ в Алматы: балконные блоки, двери в частный дом и коммерческие помещения. Профиль WUKO.',
  h1: 'Пластиковые двери в Алматы', eyebrow: 'Двери · ' + C.city, lead: 'Изготавливаем и устанавливаем двери ПВХ: балконные, межкомнатные перегородки, входные для частного дома и коммерческих помещений.',
  body: `<section class="sec tight"><div class="wrap two"><div class="prose">
    <h2>Чем дверь отличается от окна</h2><p>Дверь открывают в десятки раз чаще, чем окно, а её створка тяжелее и выше. Поэтому для неё важнее армирование, дверные петли, рассчитанные на постоянную нагрузку, и порог.</p>
    <h2>Балконный блок</h2><p>Дверь и окно в одном проёме, обычно на кухне или в комнате с выходом на балкон. Дверь — поворотно-откидная, окно — глухое или открывающееся.</p>
    <h2>Входные и коммерческие двери</h2><p>Для большого потока людей нужна дверная фурнитура, доводчик и, как правило, нижняя часть с глухой панелью или триплексом. Конкретную систему подбираем по проекту.</p>
  </div><aside>${sideLinks}</aside></div></section>`,
  rel: [['/kalkulyator/', 'Конфигуратор', 'Тип «Дверь» и «Балконный блок»'], ['/furnitura/', 'Фурнитура', 'Механизмы открывания'], ['/okna-dlya-chastnogo-doma/', 'Частный дом', 'Окна и двери'], ['/raboty/', 'Работы', 'Объекты']]
});
inner('/profili/', 'Профильные системы', {
  title: 'Профиль для пластиковых окон: 60 или 70 мм | APS Asia Group',
  desc: 'Сравнение профилей WUKO 70 мм (Prime, Effect) и 60 мм (Prime, Evo): камеры, стеклопакет, класс стенок, цвета и где какой ставить.',
  h1: 'Профильные системы', eyebrow: 'Устройство окна', active: '/profili/',
  lead: 'Профиль — это пустотелая балка, из которой сваривается рама и створка. Мы работаем с казахстанским профилем WUKO. Сравните системы и выберите по задаче, а не по количеству камер в рекламе.',
  three: true,
  body: profile3d() + profiles(false, false),
  rel: [['/steklopakety/', 'Стеклопакеты', 'Подходят ли к профилю'], ['/#construction', 'Конструкция', 'Армирование и камеры'], ['/cveta/', 'Цвета', 'Ламинация WUKO'], ['/kalkulyator/', 'Конфигуратор', 'Выбрать профиль']]
});
inner('/steklopakety/', 'Стеклопакеты', {
  title: 'Стеклопакеты для окон в Алматы: виды и отличия | APS Asia Group',
  desc: 'Виды стеклопакетов для пластиковых окон в Алматы: формулы, энергосберегающее и мультифункциональное стекло, шумоизоляция, триплекс. Наглядная схема.',
  h1: 'Стеклопакеты', eyebrow: 'Устройство окна', active: '/steklopakety/',
  lead: 'Стеклопакет занимает большую часть окна и сильнее всего влияет на тепло, свет и тишину. Разбираем формулы и типы.',
  body: glass(false),
  rel: [['/profili/', 'Профили', 'Максимальная толщина стеклопакета'], ['/stati/pochemu-poteyut-okna/', 'Почему потеют окна', 'Конденсат и i-стекло'], ['/okna-dlya-kvartiry/', 'Для квартиры', 'Что выбрать'], ['/kalkulyator/', 'Конфигуратор', 'Выбрать стеклопакет']]
});
inner('/furnitura/', 'Фурнитура', {
  title: 'Фурнитура для пластиковых окон | APS Asia Group',
  desc: 'Поворотное, откидное, поворотно-откидное открывание, микропроветривание и детская безопасность. Как фурнитура влияет на прижим створки.',
  h1: 'Фурнитура и открывание', eyebrow: 'Устройство окна',
  lead: 'Фурнитура — это механизм внутри створки, который двигается от ручки. От неё зависит, как открывается окно и плотно ли оно закрыто.',
  body: opening(false) + `<section class="sec tight"><div class="wrap prose">${['hardware', 'hinges', 'cams', 'handle'].map((id) => { const c = D.components.find((x) => x.id === id); return `<h2>${c.name}</h2><p>${c.what} ${c.func}</p><p>${c.effect}</p><p><b>Спросите продавца:</b> ${c.ask.join(' ')}</p>`; }).join('')}</div></section>`,
  rel: [['/#construction', 'Конструкция', 'Все 15 элементов'], ['/garantiya/', 'Гарантия и уход', 'Как ухаживать'], ['/stati/kak-proverit-smetu/', 'Проверка сметы', 'Что спросить про фурнитуру'], ['/kalkulyator/', 'Конфигуратор', 'Открывание створок']]
});
inner('/cveta/', 'Цвета и ламинация', {
  title: 'Цветные пластиковые окна в Алматы | APS Asia Group',
  desc: 'Цветные пластиковые окна в Алматы: белый, золотой дуб, тёмный орех, махагон, антрацит. Цвета профиля WUKO в 3D.',
  h1: 'Цветные пластиковые окна', eyebrow: 'Дизайн',
  lead: 'Цвет наносится на профиль на заводе плёнкой с УФ-защитным слоем. Примерьте цвета на фасаде.',
  three: true,
  body: profile3d() + colors(false) + reel() + `<section class="sec tight"><div class="wrap prose"><h2>Что учесть при выборе цветной рамы</h2><p>Тёмная рама на солнечной стороне нагревается сильнее белой — для неё особенно важно армирование и правильный монтаж с зазорами под расширение. Ламинация бывает односторонней (снаружи или изнутри) и двусторонней.</p></div></section>`,
  rel: [['/profili/', 'Профили', 'Доступные цвета по системам'], ['/okna-dlya-chastnogo-doma/', 'Частный дом', 'Фасадные решения'], ['/ceny/', 'Цены', 'Как ламинация влияет на цену'], ['/kalkulyator/', 'Конфигуратор', 'Выбрать цвет']]
});
inner('/kalkulyator/', 'Калькулятор', {
  title: 'Калькулятор пластиковых окон в Алматы | APS Asia Group',
  desc: 'Соберите окно онлайн: размеры, створки, открывание, профиль WUKO, стеклопакет, цвет, монтаж. Конфигурация отправляется менеджеру в WhatsApp для точного расчёта.',
  h1: 'Калькулятор окон', eyebrow: 'Расчёт стоимости',
  lead: 'Соберите окно — визуализация обновится сразу. Готовая конфигурация уйдёт менеджеру в WhatsApp, и он пришлёт точную смету.',
  body: configurator(false),
  rel: [['/ceny/', 'Цены', 'Из чего складывается стоимость'], ['/profili/', 'Профили', 'Что выбрать'], ['/steklopakety/', 'Стеклопакеты', 'Формулы'], ['/stati/kak-proverit-smetu/', 'Проверка сметы', 'Что сравнивать']]
});
inner('/ceny/', 'Цены', {
  title: 'Цены на пластиковые окна в Алматы | APS Asia Group',
  desc: 'От чего зависит цена пластикового окна в Алматы: размер, профиль, створки, стеклопакет, монтаж. Бесплатный замер, рассрочка Kaspi 0-0-24.',
  h1: 'Цены на пластиковые окна в Алматы', eyebrow: 'Стоимость', active: '/ceny/',
  lead: 'Цена окна зависит от 13 параметров. Объясняем каждый — и считаем точно после замера.',
  body: price(false),
  rel: [['/kalkulyator/', 'Конфигуратор', 'Отправить на расчёт'], ['/stati/kak-proverit-smetu/', 'Проверка сметы', 'Сравнить предложения'], ['/profili/', 'Профили', 'Разница в цене'], ['/montazh/', 'Монтаж', 'Что входит']]
});
inner('/proizvodstvo/', 'Производство', {
  title: 'Производство пластиковых окон | APS Asia Group',
  desc: 'Собственный цех: резка, армирование, сварка и сборка окон из профиля WUKO. Этапы работы от замера до приёмки.',
  h1: 'Производство окон', eyebrow: 'Компания',
  lead: 'Собираем окна сами. Профиль приходит с завода WUKO в Талгаре, рядом с Алматы.',
  body: production(false),
  rel: [['/montazh/', 'Монтаж', 'Как устанавливаем'], ['/profili/', 'Профили', 'WUKO'], ['/o-kompanii/', 'О компании', 'Кто мы'], ['/raboty/', 'Работы', 'Объекты']]
});
inner('/montazh/', 'Монтаж', {
  title: 'Установка пластиковых окон в Алматы | APS Asia Group',
  desc: 'Установка пластиковых окон в Алматы за 1 день: демонтаж, крепление рамы, монтажный шов с лентами, отлив и подоконник. Бесплатный замер.',
  h1: 'Установка окон в Алматы', eyebrow: 'Услуги',
  lead: 'Даже лучший профиль промерзает, если неправильно сделан монтажный шов. Рассказываем, из чего он состоит.',
  body: `<section class="sec tight"><div class="wrap two"><div class="prose">
    ${D.mountWhy.map((m) => `<h3>${m.k}</h3><p>${m.v}</p>`).join('')}
    <h2>Как проверить монтаж</h2><p>${D.faq.find((f) => f.q.startsWith('Как проверить качество')).a}</p>
    <h2>Можно ли зимой</h2><p>${D.faq.find((f) => f.q.startsWith('Можно ли устанавливать')).a}</p>
  </div><aside>${sideLinks}</aside></div></section>`,
  rel: [['/proizvodstvo/', 'Производство', 'Этапы работы'], ['/garantiya/', 'Гарантия', 'Что покрывает'], ['/#construction', 'Конструкция', 'Монтажный шов на схеме'], ['/ceny/', 'Цены', 'Стоимость монтажа']]
});
inner('/raboty/', 'Наши работы', {
  title: 'Наши работы — пластиковые окна в Алматы | APS Asia Group',
  desc: 'Реализованные объекты компании «APS Asia Group»: квартиры, балконные блоки, коммерческие помещения.',
  h1: 'Наши работы', eyebrow: 'Портфолио', active: '/raboty/',
  lead: D.projectsNote,
  body: portfolio(false, false),
  rel: [['/okna-dlya-kvartiry/', 'Для квартиры', 'Подбор'], ['/okna-dlya-chastnogo-doma/', 'Для дома', 'Подбор'], ['/proizvodstvo/', 'Производство', 'Как собираем'], [C.instagram, 'Instagram', '@tarazokna']]
});
D.projects.forEach((p) => {
  page(`/raboty/${p.id}/`, {
    title: `${p.title} — наши окна | APS Asia Group`,
    desc: `${p.title}: ${p.solution} ${p.type}.`,
    crumbs: [['/', 'Главная'], ['/raboty/', 'Наши работы'], [`/raboty/${p.id}/`, p.title]],
    body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">${p.type}</p><h1 class="d2">${p.title}</h1></div></section>
<section class="sec tight"><div class="wrap case"><figure class="ph" style="margin:0">${img(p.img, p.title)}</figure>
<div><dl>
<div><dt>Тип объекта</dt><dd>${p.type}</dd></div><div><dt>Задача</dt><dd>${p.task}</dd></div><div><dt>Решение</dt><dd>${p.solution}</dd></div>
${p.profile ? `<div><dt>Профиль</dt><dd>${p.profile}</dd></div>` : ''}${p.glass ? `<div><dt>Стеклопакет</dt><dd>${p.glass}</dd></div>` : ''}<div><dt>Цвет</dt><dd>${p.color}</dd></div><div><dt>Особенности</dt><dd>${p.features}</dd></div>
</dl></div></div></section>${lpParts(X[`/raboty/${p.id}/`].more)}${related(X[`/raboty/${p.id}/`].rel)}${finalCTA()}`
  });
});
inner('/o-kompanii/', 'О компании', {
  title: 'О компании «APS Asia Group» — окна ПВХ в Алматы', desc: 'APS Asia Group: изготовление и установка пластиковых окон и дверей из профиля WUKO в Алматы. Собственный цех, замер технологом, рассрочка.',
  h1: 'О компании', eyebrow: C.name,
  lead: 'Изготавливаем и устанавливаем пластиковые окна, двери и витражи в Алматы и Алматинской области.',
  body: `<section class="sec tight"><div class="wrap"><dl class="hero-facts" style="margin-top:0">${C.facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}${chk(f.check)}<small>${f.note}</small></dd></div>`).join('')}</dl></div></section>`,
  rel: [['/proizvodstvo/', 'Производство', 'Собственный цех'], ['/raboty/', 'Работы', 'Объекты'], ['/garantiya/', 'Гарантия', 'Обслуживание'], ['/kontakty/', 'Контакты', 'Как нас найти']]
});
inner('/garantiya/', 'Гарантия и обслуживание', {
  title: 'Гарантия на пластиковые окна в Алматы | APS Asia Group', desc: 'Что покрывает гарантия на пластиковые окна в Алматы, как ухаживать за фурнитурой и уплотнителями, что нужно для обращения.',
  h1: 'Гарантия и обслуживание', eyebrow: 'Сервис',
  lead: 'Что покрывает гарантия на наши окна и как за ними ухаживать, чтобы они служили долго.',
  body: `<section class="sec tight"><div class="wrap two"><div class="prose">
    <h2>Гарантия</h2><p>${D.faq.find((f) => f.q.startsWith('Какие обязательства')).a}</p>
    <h2>Уход</h2><p>${D.faq.find((f) => f.q.startsWith('Как правильно ухаживать')).a}</p>
    <h2>Когда обратиться по гарантии</h2><p>Створка цепляет раму, ручка поворачивается с усилием, дует по периметру закрытой створки, появился конденсат между стёклами — напишите нам, если окно ставили мы и гарантия действует.</p>
    <p><a class="btn wa" href="${waLink('Здравствуйте! Обращаюсь по гарантии на ваши окна.')}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}Обратиться по гарантии</a></p>
  </div><aside>${sideLinks}</aside></div></section>`,
  rel: [['/furnitura/', 'Фурнитура', 'Как устроена'], ['/montazh/', 'Монтаж', 'Причины продувания'], ['/stati/pochemu-poteyut-okna/', 'Почему потеют окна', 'Причины и решения'], ['/kontakty/', 'Контакты', 'Связаться']]
});

// Страницы под отдельные запросы
const LAND = require('./landings.js');
LAND.forEach((src) => {
  const x = X[src.url] || {};
  const l = { ...src, ...(x.img ? { img: x.img, alt: x.alt, own: x.own } : {}), band: src.band || x.band, more: src.more || x.more, faq: [...src.faq, ...(x.faq || [])] };
  const kk = l.lang === 'kk';
  const wa = waLink(kk ? l.wa : 'Здравствуйте! ' + l.wa);
  const cta = `<div class="lp-cta"><a class="btn wa" href="${wa}" target="_blank" rel="noopener" data-track="whatsapp">${icon.wa}${kk ? 'Бағасын білу' : 'Узнать цену'}</a><a class="btn ghost" href="/kalkulyator/">Калькулятор</a></div>`;
  page(l.url, {
    title: l.title, desc: l.desc, lang: l.lang || 'ru', ogImage: `/assets/img/${l.img}.webp`,
    crumbs: [['/', kk ? 'Басты бет' : 'Главная'], [l.url, l.crumb]],
    schema: [
      { '@context': 'https://schema.org', '@type': 'Service', name: kk ? 'Пластик терезе жасау және орнату' : l.service + ' в Алматы', serviceType: l.service, description: l.desc, url: SITE + l.url, image: `${SITE}/assets/img/${l.img}.webp`, provider: { '@id': SITE + '/#company' }, areaServed: { '@type': 'City', name: C.city } },
      ...faqLD(l.faq)
    ],
    body: `${lpHero({ ...l, cta })}
<div class="wrap"><ul class="lp-cards">${l.cards.map(([b, t], i) => `<li style="--i:${i}"><b>${b}</b><span>${t}</span></li>`).join('')}</ul></div>
${lpParts(l.sec)}
${lpBand(l.band)}
${lpParts(l.more)}
${lpFaq(l.faq, kk ? 'Жиі қойылатын сұрақтар' : undefined)}
${related(l.rel, kk ? 'Тағы оқыңыз' : undefined)}
${finalCTA(l.lang)}`
  });
});

// Статьи
const articles = [
  { slug: 'kak-proverit-smetu', title: 'Что проверить в смете перед заказом окон', desc: 'Девять пунктов, по которым нужно сравнивать коммерческие предложения оконных компаний.',
    body: `<p>Когда на руках два-три предложения, проще всего сравнить итоговые суммы. Но окна одинакового размера могут отличаться комплектацией, и разница в цене почти всегда объясняется ею.</p>${D.checklist.map((c) => `<h3>${c.k}</h3><p>${c.v}</p>`).join('')}<p>Пришлите нам чужую смету — сопоставим комплектации по пунктам.</p>` },
  { slug: 'pochemu-poteyut-okna', title: 'Почему потеют пластиковые окна', desc: 'Причины конденсата на окнах и между стёклами, и что с этим делать.',
    body: `<p>${D.faq[0].a}</p><h2>Что сделать прямо сейчас</h2><ul><li>Проветривайте кухню и ванную, используйте микропроветривание.</li><li>Не перекрывайте батарею широким подоконником и плотными шторами.</li><li>Проверьте, не отходит ли шов по краю рамы.</li></ul><h2>Если конденсат внутри стеклопакета</h2><p>Стеклопакет разгерметизирован — его меняют, раму менять не нужно.</p>` },
  { slug: '60-ili-70-mm', title: 'Профиль 60 или 70 мм: что выбрать', desc: 'Разница между монтажной глубиной 60 и 70 мм на примере систем WUKO.',
    body: `<p>${D.faq.find((f) => f.q.startsWith('Чем отличается профиль')).a}</p><h2>Когда хватит 60 мм</h2><p>Квартира с хорошим отоплением, окна среднего размера, балкон, офис.</p><h2>Когда лучше 70 мм</h2><p>Частный дом, угловые и северные комнаты, крупные створки, окна у дороги, мультифункциональный или шумоизоляционный стеклопакет толще 32 мм.</p>` }
];
inner('/stati/', 'Статьи', {
  title: 'Полезные статьи о пластиковых окнах | APS Asia Group', desc: 'Статьи о выборе, монтаже и обслуживании пластиковых окон: смета, конденсат, профиль 60 или 70 мм.',
  h1: 'Полезные статьи', eyebrow: 'Знания', lead: 'Разбираем частые вопросы подробнее, чем в разделе ответов.',
  body: `<section class="sec tight"><div class="wrap"><div class="related">${articles.map((a) => `<a href="/stati/${a.slug}/"><img src="/assets/img/${X[`/stati/${a.slug}/`].img}.webp" alt="" loading="lazy"><span class="idx">Статья</span><b>${a.title}</b><span>${a.desc}</span></a>`).join('')}<a href="/kak-vybrat-okna/"><img src="/assets/img/okno-gostinaya.webp" alt="" loading="lazy"><span class="idx">Советы</span><b>Как выбрать окна</b><span>Семь шагов простыми словами</span></a></div></div></section>`
});
articles.forEach((a) => {
  page(`/stati/${a.slug}/`, {
    title: `${a.title} | APS Asia Group`, desc: a.desc,
    crumbs: [['/', 'Главная'], ['/stati/', 'Статьи'], [`/stati/${a.slug}/`, a.title]],
    schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'ru', publisher: { '@type': 'Organization', name: C.name } }],
    body: `${lpHero({ ...X[`/stati/${a.slug}/`], eyebrow: 'Статья', h1: a.title, lead: a.desc })}<section class="sec tight"><div class="wrap two"><article class="prose">${a.body}</article><aside>${sideLinks}</aside></div></section>${lpParts(X[`/stati/${a.slug}/`].more)}${finalCTA()}`
  });
});
inner('/kontakty/', 'Контакты', {
  title: 'Контакты: пластиковые окна в Алматы | APS Asia Group', desc: `Телефон и WhatsApp компании «APS Asia Group» в Алматы: ${C.phone}. Бесплатный замер по городу и области.`,
  h1: 'Контакты', eyebrow: C.city, active: '/kontakty/', lead: 'Звоните или пишите в WhatsApp. Пришлите размеры или фото проёма, а на замер приедем сами.',
  body: `<section class="sec tight"><div class="wrap contacts"><dl>
    <div><dt>${C.address ? 'Адрес' : 'Где работаем'}</dt><dd>${place}</dd></div>
    <div><dt>Телефон, WhatsApp</dt><dd><a href="tel:${C.phoneHref}" data-track="tel">${C.phone}</a></dd></div>
    <div><dt>Телефон</dt><dd><a href="tel:${C.phone2Href}" data-track="tel">${C.phone2}</a></dd></div>
    <div><dt>Instagram</dt><dd><a href="${C.instagram}" target="_blank" rel="noopener">@tarazokna</a></dd></div>${C.hours ? `
    <div><dt>Режим работы</dt><dd>${C.hours}</dd></div>` : ''}
  </dl><div class="map"><iframe title="Карта: ${C.city}" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=76.78%2C43.17%2C77.06%2C43.34&amp;layer=mapnik"></iframe></div></div></section>`
});

/* ---------- Запись ---------- */
function writePage(p) {
  const html = layout(p);
  const dir = p.url === '/' ? ROOT : path.join(ROOT, p.url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}
pages.forEach(writePage);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p.url}</loc><lastmod>${today}</lastmod><priority>${p.url === '/' ? '1.0' : p.url.split('/').length > 3 ? '0.5' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\n${DRAFT ? 'Disallow: /' : 'Allow: /\nDisallow: /build/'}\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(ROOT, 'assets/img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#242627"/><rect x="5" y="5" width="22" height="22" fill="none" stroke="#F8F8F6" stroke-width="2"/><path d="M16 5v22M5 16h11" stroke="#F8F8F6" stroke-width="2"/><path d="M19 9l5 5" stroke="#9FC2B4" stroke-width="2"/></svg>`);
fs.writeFileSync(path.join(ROOT, '404.html'), layout({ title: 'Страница не найдена | APS Asia Group', desc: 'Страница не найдена', url: '/404.html', body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">404</p><h1 class="d2">Такой страницы нет</h1><p class="lead"><a class="link" href="/">На главную</a></p></div></section>` }));
console.log(`Собрано страниц: ${pages.length}`);
