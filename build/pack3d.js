/* Собирает 3D в один лёгкий файл: только нужные части Three.js + модель окна. Запускается из build.js (нужен bun).
   Если bun не найден, остаётся прежний assets/js/kit3d.js. */
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), A = path.join(ROOT, 'assets'), OUT = path.join(A, 'js/kit3d.js');
module.exports = function pack() {
  const src = ['js/window3d.js', 'js/profile3d.js', 'js/film.js', 'js/xray.js'].map((f) => fs.readFileSync(path.join(A, f), 'utf8'));
  const room = fs.readFileSync(path.join(A, 'vendor/RoomEnvironment.js'), 'utf8');
  const names = new Set(src.join('\n').match(/THREE\.[A-Z]\w*/g).map((s) => s.slice(6)));
  room.match(/import\s*{([^}]*)}/)[1].split(',').map((s) => s.trim()).filter(Boolean).forEach((n) => names.add(n));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kit3d-')), put = (n, t) => fs.writeFileSync(path.join(tmp, n), t);
  fs.copyFileSync(path.join(A, 'vendor/three.module.min.js'), path.join(tmp, 'three.full.js'));
  put('package.json', '{"type":"module","sideEffects":false}');
  put('three.js', `export { ${[...names].join(', ')} } from './three.full.js';`);
  put('room.js', room.replace(/from\s*['"]three['"]/, "from './three.js'"));
  fs.copyFileSync(path.join(A, 'js/section70.js'), path.join(tmp, 'section70.js'));
  put('kit.js', src[0].replace("'three'", "'./three.js'").replace("'/assets/vendor/RoomEnvironment.js'", "'./room.js'").replace("'/assets/js/section70.js'", "'./section70.js'"));
  try { execFileSync('bun', ['build', 'kit.js', '--minify', '--target=browser', '--outfile=out.js'], { cwd: tmp, stdio: 'pipe' }); fs.copyFileSync(path.join(tmp, 'out.js'), OUT); }
  catch (e) { if (!fs.existsSync(OUT)) throw e; console.warn('3D не пересобрано, оставлен прежний kit3d.js:', String(e.stderr || e.message).slice(0, 300)); }
  finally { fs.rmSync(tmp, { recursive: true, force: true }); }
};
if (require.main === module) module.exports();
