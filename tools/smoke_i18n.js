// Паритет и покрытие ключей I18N во всех 9 языках index.html (без eval/vm, без запуска процессов).
// Запуск: node tools/smoke_i18n.js  — синтаксис проверять отдельно: извлечь <script> и node --check.
// Полный аудит переводов (значения, RTL, aria, захардкоженные строки): node tools/audit_i18n.js
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

/* порядок = порядок секций в файле (границы блоков считаются по следующему языку) */
const langs = ['ru', 'es', 'en', 'de', 'fr', 'it', 'da', 'zh', 'ar'];
const starts = [];
for (const L of langs) {
  const i = src.indexOf('\n' + L + ': {');
  if (i < 0) { console.error('SMOKE FAIL: no block ' + L); process.exit(1); }
  starts.push(i);
}
/* конец блока I18N: последний язык закрывается «}};» (своя {} + общая),
   ищем ближайший из двух вариантов, иначе блок «съест» код после словаря */
const lastStart = starts[starts.length - 1];
const ends = [src.indexOf('\n};', lastStart), src.indexOf('\n}};', lastStart)].filter(x => x >= 0);
const i18nEnd = ends.length ? Math.min(...ends) : src.indexOf('\n};', lastStart) + 3;
const counts = {};
for (let k = 0; k < langs.length; k++) {
  const from = starts[k];
  const to = k + 1 < langs.length ? starts[k + 1] : i18nEnd;
  const block = src.slice(from, to);
  counts[langs[k]] = new Set([...block.matchAll(/'([a-zA-Z][a-zA-Z0-9.\-]*)'\s*:/g)].map(x => x[1]));
}
const ref = counts.es;
let parity = true;
for (const L of langs) {
  const miss = [...ref].filter(k => !counts[L].has(k));
  const extra = [...counts[L]].filter(k => !ref.has(k));
  if (miss.length || extra.length) { parity = false; console.error('PARITY FAIL', L, 'miss', miss, 'extra', extra); }
}
console.log('KEYS per lang:', langs.map(L => L + '=' + counts[L].size).join(' '));
if (!parity) process.exit(1);

// покрытие: ключи наживок/техник/примечаний, используемые в FISH_SPECIES и FISH_TECH
const need = new Set(['fish.minNote.baila']);
const specBlock = src.slice(src.indexOf('const FISH_SPECIES'), src.indexOf('const FISH_TECH'));
for (const b of [...specBlock.matchAll(/bait: \[([^\]]*)\]/g)].flatMap(x => x[1].match(/'([a-z]+)'/g) || [])) need.add('fish.bait.' + b.slice(1, -1));
const techMapBlock = src.slice(src.indexOf('const FISH_TECH'), src.indexOf('const FISH_TECH') + 400);
for (const tkRaw of [...specBlock.matchAll(/tech: \[([^\]]*)\]/g)].flatMap(x => x[1].match(/'([a-z]+)'/g) || [])) {
  const tk = tkRaw.slice(1, -1);
  const mm = techMapBlock.match(new RegExp(tk + ":\\s*'([^']+)'"));
  need.add(mm ? mm[1] : 'fish.tech.' + tk);
}
for (const v of [...techMapBlock.matchAll(/'fish\.(?:bait|tech)\.[a-z]+'/g)]) need.add(v[0].slice(1, -1));
let cov = true;
for (const L of langs) {
  const miss = [...need].filter(k => !counts[L].has(k));
  if (miss.length) { cov = false; console.error('COVERAGE FAIL', L, miss); }
}
if (!cov) process.exit(1);
console.log('NEEDED fishing keys:', need.size);
console.log('SMOKE PASS');