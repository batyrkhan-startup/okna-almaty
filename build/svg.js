// SVG-иллюстрации, которые рендерятся на этапе сборки
const D = require('../assets/js/data.js');

/* ---------- Главная схема: разрез + вид изнутри ---------- */
function marker(n, x, y, id) {
  return `<g class="pt mk" data-c="${id}"><circle cx="${x}" cy="${y}" r="11" fill="#151515"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#F8F8F6" font-family="IBM Plex Mono,monospace" font-size="11" font-weight="500">${n}</text></g>`;
}
function cells(xs, y1, y2, extra = '') {
  // xs — границы камер по X; стенки 3 px
  let s = '';
  for (let i = 0; i < xs.length - 1; i++) {
    s += `<rect x="${xs[i] + 3}" y="${y1 + 3}" width="${xs[i + 1] - xs[i] - 6}" height="${y2 - y1 - 6}" fill="#EEF0EE" ${extra}/>`;
  }
  return s;
}

function constructionSVG() {
  const C = (id) => D.components.find(c => c.id === id).n;
  const glassTop = 190;
  return `<svg viewBox="110 112 540 516" role="img" aria-labelledby="xv-t xv-d" data-view="section" id="xv-svg">
<title id="xv-t">Схема пластикового окна в разрезе</title>
<desc id="xv-d">Вертикальный разрез нижней части окна: рама, створка, стеклопакет, штапик, уплотнители, фурнитура, дренаж, подставочный профиль и монтажный шов. Второй вид — створка изнутри с петлями, ручкой и прижимными элементами.</desc>
<defs>
  <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#E4E5E2"/><line x1="0" y1="0" x2="0" y2="8" stroke="#C9CBC7" stroke-width="2"/></pattern>
  <pattern id="foam" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#EBDDAE"/><circle cx="3" cy="3" r="1.6" fill="#D9C68C"/><circle cx="8" cy="7" r="1.2" fill="#D9C68C"/></pattern>
  <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#C6DDE2"/><stop offset="1" stop-color="#DDECEE"/></linearGradient>
</defs>

<g class="view-section">
  <text x="124" y="140" font-family="IBM Plex Mono,monospace" font-size="11" letter-spacing="1.5" fill="#8C908C">УЛИЦА</text>
  <text x="636" y="140" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="11" letter-spacing="1.5" fill="#8C908C">КОМНАТА</text>
  

  <!-- стена и отделка (не кликабельны) -->
  <rect x="110" y="540" width="540" height="80" fill="url(#hatch)"/>
  <path d="M262 486 L140 506 L140 520 L148 520 L148 512 L262 494 Z" fill="#B9BDB9"/>
  <rect x="460" y="478" width="170" height="16" fill="#F1EFEA" stroke="#C9CBC7"/>
  <text x="545" y="512" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="#8C908C">подоконник</text>
  <text x="150" y="536" font-family="IBM Plex Mono,monospace" font-size="10" fill="#8C908C">отлив</text>

  <!-- монтажный шов -->
  <g id="m-seam">
    <g class="pt" data-c="seam">
      <rect x="270" y="500" width="182" height="40" fill="url(#foam)"/>
      <rect x="260" y="470" width="10" height="70" fill="#5E6B70"/>
      <rect x="452" y="476" width="8" height="64" fill="#B8C2C6"/>
    </g>
    ${marker(C('seam'), 236, 528, 'seam')}
  </g>

  <!-- подставочный профиль -->
  <g id="m-sill">
    <g class="pt" data-c="sill">
      <rect x="270" y="476" width="182" height="24" fill="#FAFAF8" stroke="#9EA39F" stroke-width="1.2"/>
      ${cells([270, 330, 392, 452], 476, 500)}
    </g>
    ${marker(C('sill'), 480, 520, 'sill')}
  </g>

  <!-- рама -->
  <g id="m-frame">
    <g class="pt" data-c="profile">
      <path d="M270 352 H288 V392 H452 V476 H270 Z" fill="#FAFAF8" stroke="#7F8480" stroke-width="1.4"/>
    </g>
    <g class="pt" data-c="chambers">
      ${cells([270, 310, 345, 395, 430, 452], 392, 476)}
      <rect x="273" y="355" width="12" height="34" fill="#EEF0EE"/>
    </g>
    <g class="pt" data-c="steel">
      <path d="M350 404 V466 H390 V404" fill="none" stroke="#7D858C" stroke-width="5" stroke-linejoin="round"/>
    </g>
    <g class="pt" data-c="drain">
      <path d="M298 396 V448 L272 456" fill="none" stroke="#4E8FA6" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="266" y="451" width="7" height="10" fill="#4E8FA6"/>
      <path d="M252 470 q-4 8 0 12 q4 -4 0 -12z" fill="#4E8FA6"/>
    </g>
    <g class="pt" data-c="cams">
      <rect x="402" y="392" width="34" height="6" fill="#8A9096"/>
    </g>
    <g class="pt" data-c="gaskets">
      <rect x="288" y="358" width="6" height="16" rx="2" fill="#222"/>
    </g>
    ${marker(C('profile'), 236, 410, 'profile')}
    ${marker(C('chambers'), 236, 446, 'chambers')}
    ${marker(C('steel'), 370, 436, 'steel')}
    ${marker(C('drain'), 236, 482, 'drain')}
  </g>

  <!-- створка -->
  <g id="m-sash">
    <g class="pt" data-c="profile">
      <path d="M294 290 H306 V344 H466 V420 H448 V388 H294 Z" fill="#FFFFFF" stroke="#7F8480" stroke-width="1.4"/>
    </g>
    <g class="pt" data-c="chambers">
      ${cells([294, 336, 400, 448], 344, 388)}
      ${cells([448, 466], 344, 420)}
    </g>
    <g class="pt" data-c="steel">
      <path d="M342 352 V380 H394 V352" fill="none" stroke="#7D858C" stroke-width="5" stroke-linejoin="round"/>
    </g>
    <g class="pt" data-c="hardware">
      <rect x="404" y="383" width="40" height="4" fill="#9AA0A6"/>
    </g>
    <g class="pt" data-c="cams">
      <circle cx="420" cy="391" r="5" fill="#6F777D"/>
    </g>
    <g class="pt" data-c="gaskets">
      <rect x="306" y="296" width="5" height="16" rx="2" fill="#222"/>
      <rect x="448" y="398" width="5" height="14" rx="2" fill="#222"/>
      <rect x="394" y="304" width="5" height="14" rx="2" fill="#222"/>
    </g>
    ${marker(C('gaskets'), 236, 300, 'gaskets')}
    ${marker(C('cams'), 498, 392, 'cams')}
    ${marker(C('hardware'), 498, 364, 'hardware')}
  </g>

  <!-- стеклопакет -->
  <g id="m-glass">
    <g class="pt" data-c="glass">
      <rect x="311" y="${glassTop}" width="10" height="${340 - glassTop}" fill="url(#gl)" stroke="#8FB0B8"/>
      <rect x="347" y="${glassTop}" width="10" height="${340 - glassTop}" fill="url(#gl)" stroke="#8FB0B8"/>
      <rect x="384" y="${glassTop}" width="10" height="${340 - glassTop}" fill="url(#gl)" stroke="#8FB0B8"/>
      <rect x="311" y="336" width="83" height="5" fill="#2B2B2B"/>
      <rect x="326" y="341" width="54" height="3" fill="#7A5C3A"/>
      <path d="M300 ${glassTop - 2} l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8" fill="none" stroke="#B9BDB9"/>
    </g>
    <g class="pt" data-c="spacer">
      <rect x="321" y="310" width="26" height="26" fill="#A7ADB2"/>
      <rect x="357" y="310" width="27" height="26" fill="#A7ADB2"/>
      <g fill="#E9EAE8"><circle cx="328" cy="323" r="1.6"/><circle cx="334" cy="318" r="1.6"/><circle cx="340" cy="327" r="1.6"/><circle cx="364" cy="320" r="1.6"/><circle cx="371" cy="327" r="1.6"/><circle cx="377" cy="318" r="1.6"/></g>
    </g>
    <g class="pt" data-c="lowe">
      <rect x="380.5" y="${glassTop}" width="3.5" height="${310 - glassTop}" fill="#3E8E6F"/>
    </g>
    ${marker(C('glass'), 286, 250, 'glass')}
    ${marker(C('lowe'), 412, 262, 'lowe')}
    ${marker(C('spacer'), 286, 322, 'spacer')}
  </g>

  <!-- штапик -->
  <g id="m-bead">
    <g class="pt" data-c="bead">
      <path d="M399 302 H420 L466 332 V344 H399 Z" fill="#FFFFFF" stroke="#7F8480" stroke-width="1.4"/>
      <rect x="403" y="320" width="22" height="20" fill="#EEF0EE"/>
    </g>
    ${marker(C('bead'), 492, 316, 'bead')}
  </g>
</g>

<g class="view-front"><g transform="translate(99 151) scale(.78)">
  <text x="360" y="-34" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" letter-spacing="1.5" fill="#8C908C">СТВОРКА — ВИД ИЗ КОМНАТЫ, ФУРНИТУРА ПОКАЗАНА СКВОЗЬ ПРОФИЛЬ</text>
  <rect x="190" y="-6" width="340" height="600" fill="#FAFAF8" stroke="#7F8480" stroke-width="1.4"/>
  <rect x="206" y="10" width="308" height="568" fill="#FFFFFF" stroke="#7F8480" stroke-width="1.4"/>
  <rect x="236" y="40" width="248" height="508" fill="url(#gl)" opacity=".7" stroke="#8FB0B8"/>
  <g class="pt" data-c="hardware">
    <path d="M498 30 V558 M224 26 H494 M224 562 H494" fill="none" stroke="#9AA0A6" stroke-width="5" stroke-linecap="round"/>
    <rect x="494" y="22" width="8" height="12" fill="#9AA0A6"/><rect x="494" y="554" width="8" height="12" fill="#9AA0A6"/>
  </g>
  <g class="pt" data-c="cams">
    <circle cx="507" cy="120" r="6" fill="#6F777D"/><circle cx="507" cy="460" r="6" fill="#6F777D"/>
    <circle cx="360" cy="17" r="6" fill="#6F777D"/><circle cx="360" cy="571" r="6" fill="#6F777D"/>
    <rect x="514" y="110" width="10" height="20" fill="#8A9096"/><rect x="514" y="450" width="10" height="20" fill="#8A9096"/>
    <rect x="350" y="0" width="20" height="8" fill="#8A9096"/><rect x="350" y="580" width="20" height="8" fill="#8A9096"/>
  </g>
  <g class="pt" data-c="hinges">
    <rect x="194" y="20" width="16" height="44" rx="3" fill="#C9CCC7" stroke="#8A9096"/>
    <path d="M210 24 H320" stroke="#8A9096" stroke-width="4" stroke-linecap="round"/>
    <rect x="194" y="524" width="16" height="44" rx="3" fill="#C9CCC7" stroke="#8A9096"/>
  </g>
  <g class="pt" data-c="handle">
    <rect x="488" y="270" width="18" height="40" rx="3" fill="#F2F2EF" stroke="#8A9096"/>
    <rect x="491" y="300" width="12" height="78" rx="6" fill="#F2F2EF" stroke="#8A9096"/>
  </g>
  ${marker(C('hardware'), 560, 220, 'hardware')}
  ${marker(C('cams'), 560, 120, 'cams')}
  ${marker(C('hinges'), 160, 42, 'hinges')}
  ${marker(C('handle'), 560, 300, 'handle')}
  <line x1="549" y1="220" x2="502" y2="220" stroke="#151515" stroke-width=".8"/>
  <line x1="549" y1="120" x2="524" y2="120" stroke="#151515" stroke-width=".8"/>
  <line x1="171" y1="42" x2="194" y2="42" stroke="#151515" stroke-width=".8"/>
  <line x1="549" y1="300" x2="506" y2="300" stroke="#151515" stroke-width=".8"/>
</g></g>
</svg>`;
}

/* ---------- Профиль в разрезе (для карточек систем) ---------- */
function profileSVG(p, dark) {
  const S = 3.2, W = p.depth * S, x0 = 20, y0 = 110, H = 90;
  const stroke = dark ? '#D5D8D4' : '#7F8480', fill = dark ? '#2E3132' : '#FFFFFF', cell = dark ? '#383C3D' : '#EEF0EE';
  const xs = [];
  for (let i = 0; i <= p.chambers; i++) xs.push(x0 + (W * i) / p.chambers);
  let c = '';
  for (let i = 0; i < p.chambers; i++) c += `<rect x="${xs[i] + 3}" y="${y0 + 3}" width="${xs[i + 1] - xs[i] - 6}" height="${H - 6}" fill="${cell}"/>`;
  const mid = Math.floor(p.chambers / 2);
  const sx1 = xs[mid] + 8, sx2 = xs[mid + 1] - 8;
  const gT = Math.min(p.glassMax, 38) * S, gx = x0 + (W - gT) / 2;
  const panes = p.glassMax >= 32 ? 3 : 2;
  let g = '';
  for (let i = 0; i < panes; i++) { const px = gx + (gT - 4 * S) * (i / (panes - 1)); g += `<rect x="${px}" y="4" width="${4 * S}" height="${y0 - 8}" fill="${dark ? '#5F7C83' : '#CFE0E3'}" opacity=".9"/>`; }
  const w = W + 40;
  return `<svg viewBox="0 0 ${w} ${y0 + H + 34}" role="img" aria-label="Схема сечения профиля ${p.name}: ${p.depth} мм, ${p.chambers} камер">
${g}
<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
${c}
<path d="M${sx1} ${y0 + 14} V${y0 + H - 14} H${sx2} V${y0 + 14}" fill="none" stroke="#8A9096" stroke-width="4"/>
<line x1="${x0}" y1="${y0 + H + 16}" x2="${x0 + W}" y2="${y0 + H + 16}" stroke="${stroke}" stroke-width=".8"/>
<line x1="${x0}" y1="${y0 + H + 10}" x2="${x0}" y2="${y0 + H + 22}" stroke="${stroke}" stroke-width=".8"/>
<line x1="${x0 + W}" y1="${y0 + H + 10}" x2="${x0 + W}" y2="${y0 + H + 22}" stroke="${stroke}" stroke-width=".8"/>
<text x="${x0 + W / 2}" y="${y0 + H + 32}" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="${stroke}">${p.depth} мм · ${p.chambers} камер${p.chambers < 5 ? 'ы' : ''}</text>
</svg>`;
}

/* ---------- Окно «снаружи одинаковое» с рентгеновским срезом ---------- */
function twinWindowSVG(cams, panes, dep) {
  const W = dep * 2, x0 = 110 - W / 2, y0 = 214, H = 40;
  let cc = '';
  const cw = W / cams;
  for (let i = 0; i < cams; i++) cc += `<rect x="${x0 + i * cw + 2}" y="${y0 + 2}" width="${cw - 4}" height="${H - 4}" fill="#EEF0EE"/>`;
  const mid = Math.floor(cams / 2), sx = x0 + mid * cw + 5, sw = cw - 10;
  const gW = panes === 3 ? 64 : 48, gx = 110 - gW / 2;
  let pp = '';
  for (let i = 0; i < panes; i++) pp += `<rect x="${gx + i * ((gW - 8) / (panes - 1))}" y="168" width="8" height="44" fill="#BFD6DC" stroke="#8FB0B8"/>`;
  return `<svg viewBox="0 0 220 300" aria-hidden="true">
<rect x="30" y="6" width="160" height="140" fill="#FAFAF8" stroke="#7F8480"/>
<rect x="39" y="15" width="68" height="122" fill="#DDECEE" stroke="#9EA39F"/>
<rect x="113" y="15" width="68" height="122" fill="#DDECEE" stroke="#9EA39F"/>
<path d="M181 15 L113 76 L181 137 M113 15 L147 137 L181 15" fill="none" stroke="#9EA39F" stroke-width=".8"/>
<rect x="105" y="70" width="5" height="16" rx="2" fill="#777"/>
<path d="M110 146 V160" stroke="#B9BDB9" stroke-dasharray="2 3"/>
${pp}
<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#fff" stroke="#7F8480" stroke-width="1.4"/>
${cc}
<path d="M${sx} ${y0 + 8} V${y0 + H - 8} H${sx + sw} V${y0 + 8}" fill="none" stroke="#7D858C" stroke-width="3"/>
<text x="110" y="280" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="#6A6E6B">${dep} мм · ${cams} кам. · ${panes} стекла</text>
</svg>`;
}

/* ---------- Фасад для подбора цвета ---------- */
function facadeSVG() {
  const win = (x, y, w, h, two = true) => {
    const f = 7;
    let s = `<rect class="frm" x="${x}" y="${y}" width="${w}" height="${h}" fill="#F4F4F1"/>`;
    s += `<rect class="wood" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#grain)" opacity="0"/>`;
    if (two) {
      s += `<rect x="${x + f}" y="${y + f}" width="${w / 2 - f * 1.5}" height="${h - 2 * f}" fill="url(#sky)"/>`;
      s += `<rect x="${x + w / 2 + f / 2}" y="${y + f}" width="${w / 2 - f * 1.5}" height="${h - 2 * f}" fill="url(#sky)"/>`;
    } else s += `<rect x="${x + f}" y="${y + f}" width="${w - 2 * f}" height="${h - 2 * f}" fill="url(#sky)"/>`;
    s += `<rect x="${x - 6}" y="${y + h}" width="${w + 12}" height="5" fill="#9DA19D"/>`;
    return s;
  };
  return `<svg viewBox="0 0 800 520" role="img" aria-label="Фасад дома с окнами выбранного цвета" id="clr-svg">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CFDDE2"/><stop offset=".55" stop-color="#EAF1F1"/><stop offset=".56" stop-color="#C5D3D6"/><stop offset="1" stop-color="#DCE6E7"/></linearGradient>
<pattern id="grain" width="40" height="12" patternUnits="userSpaceOnUse"><path d="M0 3 q10 -2 20 0 t20 0 M0 8 q12 2 22 0 t18 0" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".8"/></pattern>
<pattern id="brick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#B46A4E"/><path d="M0 0.5 H40 M0 10.5 H40 M20 0 V10 M0 10 V20 M40 10 V20" stroke="#E6D3C7" stroke-width="1.2"/></pattern>
</defs>
<rect width="800" height="520" fill="#EDEFEC"/>
<rect x="0" y="470" width="800" height="50" fill="#D7DAD4"/>
<path d="M80 170 L400 40 L720 170 Z" fill="#4A4E51"/>
<rect id="clr-wall" x="110" y="170" width="580" height="300" fill="#F1EEE7"/>
<rect x="110" y="170" width="580" height="10" fill="#000" opacity=".06"/>
${win(150, 220, 150, 170)}
${win(500, 220, 150, 170)}
<g><rect class="frm" x="355" y="250" width="90" height="220" fill="#F4F4F1"/><rect class="wood" x="355" y="250" width="90" height="220" fill="url(#grain)" opacity="0"/><rect x="363" y="258" width="74" height="120" fill="url(#sky)"/><rect x="363" y="386" width="74" height="76" fill="#E4E5E2" class="door-panel"/><rect x="425" y="372" width="4" height="22" fill="#777"/></g>
</svg>`;
}

module.exports = { constructionSVG, profileSVG, twinWindowSVG, facadeSVG };
