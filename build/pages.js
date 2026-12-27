/* Копия сайта для GitHub Pages: сайт там лежит в подпапке /okna-almaty/, поэтому все пути получают эту приставку.
   node build/build.js && node build/pages.js <папка> */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.resolve(process.argv[2]), BASE = '/okna-almaty';
const SKIP = new Set(['build', '.git', '.claude', '.gitignore', 'node_modules', 'robots.txt', 'sitemap.xml']);
const fix = {
  '.html': (s) => s.replace(/(\s(?:href|src|srcset|poster|action)=")\/(?!\/)/g, `$1${BASE}/`).replace(/(["'(])\/assets\//g, `$1${BASE}/assets/`),
  '.css': (s) => s.replace(/(["'(])\/assets\//g, `$1${BASE}/assets/`),
  '.js': (s) => s.replace(/(['"`])\/kalkulyator\//g, `$1${BASE}/kalkulyator/`).replace(/(["'`(])\/assets\//g, `$1${BASE}/assets/`).replace(/(href(?:=|: )["'])\/(?![/>]|okna-almaty)/g, `$1${BASE}/`)
};
(function copy(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from, { withFileTypes: true })) {
    if (from === ROOT && (SKIP.has(f.name) || f.name.endsWith('.md'))) continue;
    const a = path.join(from, f.name), b = path.join(to, f.name), ext = path.extname(f.name);
    if (f.isDirectory()) copy(a, b); else if (fix[ext]) fs.writeFileSync(b, fix[ext](fs.readFileSync(a, 'utf8'))); else fs.copyFileSync(a, b);
  }
})(ROOT, OUT);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
