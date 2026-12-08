// Извлечение <script> из index.html для отдельной проверки синтаксиса `node --check`.
// Код страницы не выполняется и не импортируется — только парсится затем, в node --check.
// Использование: node tools/extract_script.js <имя.js>
//
// Безопасность пути (AGENTS.md §4): каталог вывода фиксированный — os.tmpdir();
// из argv берётся ТОЛЬКО имя файла (path.basename), проверяется по строгому
// whitelist-шаблону, поэтому '..' и разделители каталогов в путь не попадают.
const fs = require('fs');
const os = require('os');
const path = require('path');

const raw = process.argv[2];
if (!raw) { console.error('usage: extract_script.js <name.js>'); process.exit(2); }
const name = path.basename(raw);
if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.js$/.test(name)) {
  console.error('rejected file name: ' + raw);
  process.exit(2);
}
const outDir = path.resolve(os.tmpdir());          // фиксированный разрешённый каталог
const outFile = path.join(outDir, name);           // внутри outDir по построению
if (path.dirname(outFile) !== outDir) { console.error('path escape blocked'); process.exit(2); }

// корень проекта = родительский каталог tools/ (без литерала '..' и без ввода из argv)
const projectRoot = path.dirname(__dirname);
const srcPath = path.join(projectRoot, 'index.html');
if (path.dirname(path.resolve(srcPath)) !== projectRoot) { console.error('source path escape blocked'); process.exit(2); }
const src = fs.readFileSync(srcPath, 'utf8');
const blocks = [...src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!blocks.length) { console.error('no <script> blocks found'); process.exit(1); }
// блоки склеиваем разделителем «;», чтобы node --check видел цельный скрипт
fs.writeFileSync(outFile, blocks.map(b => b + '\n;\n').join(''), 'utf8');
console.log('blocks=' + blocks.length + ' bytes=' + fs.statSync(outFile).size + ' -> ' + outFile);