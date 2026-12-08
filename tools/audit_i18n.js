#!/usr/bin/env node
/* Аудит локализации index.html. Без eval/vm: словарь разбирается собственным
   сканером (учитываются кавычки, экранирование, вложенные массивы и объекты).
   Проверки:
     A  паритет ключей между всеми языками (список LANGS ниже);
     B  пустые или пробельные значения;
     C  значение на «чужом» письме: кириллица не в ru, CJK не в zh,
        арабская вязь не в языках без ar;
     D  JS-строки рендера вне словарей с кириллицей или испанскими UI-фразами;
     E  текстовые узлы HTML без data-i18n (кроме белого списка);
     F  ключи data-i18n / data-tip существуют во всех языках;
     G  значения, совпадающие с английскими (информация: имена собственные, единицы).
   Запуск: node tools/audit_i18n.js   — exit 1 при любом FAIL. */
const fs = require('fs');
const path = require('path');

const ROOT = path.dirname(__dirname);
const SRC_PATH = path.join(ROOT, 'index.html');
const src = fs.readFileSync(SRC_PATH, 'utf8');
/* список языков можно переопределить: node tools/audit_i18n.js ru,es,en,de,fr,it,da,zh */
const LANGS = (process.argv[2] || 'ru,es,en,de,fr,it,da,zh,ar').split(',').map(s => s.trim()).filter(Boolean);

const CYR = /[\u0400-\u04FF]/;
const CJK = /[\u3040-\u30FF\u3400-\u4DFF\u4E00-\u9FFF]/;
const ARAB = /[\u0600-\u06FF\u0750-\u077F]/;
const ES_UI = /\b(AVISO|COSTERO|MAREJADA|POLVO|DEL SAHARA|CALIMA:)\b/;

const fails = [];
const warns = [];
const info = [];
const nlPos = [];
for (let i = 0; i < src.length; i++) if (src[i] === '\n') nlPos.push(i);
const lineOf = idx => {
  let lo = 0, hi = nlPos.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (nlPos[mid] < idx) lo = mid + 1; else hi = mid; }
  return lo + 1;
};

/* ---------- 1. границы блока I18N и разбор словарей ---------- */
const i18nStart = src.indexOf('const I18N = {');
if (i18nStart < 0) { console.error('AUDIT FAIL: не найден const I18N'); process.exit(1); }

/* позиции начала каждой языковой секции внутри файла (порядок в файле произвольный) */
const starts = [];
for (const L of LANGS) {
  const i = src.indexOf('\n' + L + ': {');
  if (i < 0) { console.error('AUDIT FAIL: нет секции языка ' + L); process.exit(1); }
  starts.push({ L, i });
}
starts.sort((a, b) => a.i - b.i);
/* конец блока I18N — "};" после последней секции */
const lastFrom = starts[starts.length - 1].i;
const endMarker = src.indexOf('\n};', lastFrom);
const i18nEnd = endMarker < 0 ? src.indexOf('\n};', i18nStart) + 3 : endMarker + 3;
const sections = starts.map((s, k) => ({ L: s.L, from: s.i, to: k + 1 < starts.length ? starts[k + 1].i : i18nEnd }));

/* разбор одной секции: {'key': 'value' | [array] | {obj}} */
function parseSection(text, from, to) {
  const res = { flat: {}, nested: {} };
  const keyRe = /'([A-Za-z][A-Za-z0-9.\-]*)'\s*:/g;
  const chunk = text.slice(from, to);
  let consumed = 0; /* конец уже разобранного значения: ключи внутри значения пропускаем */
  for (const m of chunk.matchAll(keyRe)) {
    const key = m[1];
    if (m.index < consumed) continue;
    let j = from + m.index + m[0].length;
    while (j < to && /\s/.test(text[j])) j++;
    const c = text[j];
    if (c === "'") {
      let k = j + 1;
      while (k < to) { if (text[k] === '\\') { k += 2; continue; } if (text[k] === "'") break; k++; }
      res.flat[key] = { v: text.slice(j + 1, k), line: lineOf(from + m.index) };
      consumed = k - from + 1;
    } else if (c === '[' || c === '{') {
      const open = c, close = c === '[' ? ']' : '}';
      let depth = 0, k = j;
      while (k < to) {
        const ch = text[k];
        if (ch === "'" || ch === '"') { const q = ch; k++; while (k < to && text[k] !== q) { if (text[k] === '\\') k++; k++; } }
        else if (ch === open) depth++;
        else if (ch === close) { depth--; if (!depth) break; }
        k++;
      }
      res.nested[key] = { v: text.slice(j, k + 1), line: lineOf(from + m.index) };
      consumed = k - from + 1;
    }
  }
  return res;
}

const dicts = {};
for (const s of sections) dicts[s.L] = parseSection(src, s.from, s.to);

/* ---------- A. паритет ключей ---------- */
const ref = new Set(Object.keys(dicts.es.flat));
for (const L of LANGS) {
  const keys = new Set(Object.keys(dicts[L].flat));
  const miss = [...ref].filter(k => !keys.has(k));
  const extra = [...keys].filter(k => !ref.has(k));
  if (miss.length) fails.push('A паритет ' + L + ': нет ключей ' + JSON.stringify(miss.slice(0, 12)));
  if (extra.length) fails.push('A паритет ' + L + ': лишние ключи ' + JSON.stringify(extra.slice(0, 12)));
  const nMiss = Object.keys(dicts.es.nested).filter(k => !dicts[L].nested[k]);
  if (nMiss.length) fails.push('A паритет ' + L + ': нет вложенных ' + JSON.stringify(nMiss));
}

/* ---------- B/C. качество значений ---------- */
for (const L of LANGS) {
  for (const [k, o] of Object.entries(dicts[L].flat)) {
    const v = o.v;
    if (!v.trim()) fails.push('B пустое значение ' + L + '.' + k + ' (строка ' + o.line + ')');
    if (L !== 'ru' && CYR.test(v)) fails.push('C кириллица в ' + L + '.' + k + ': «' + v.slice(0, 60) + '» (строка ' + o.line + ')');
    if (L !== 'zh' && CJK.test(v)) fails.push('C CJK в ' + L + '.' + k + ': «' + v.slice(0, 60) + '» (строка ' + o.line + ')');
    if (L !== 'ar' && ARAB.test(v)) fails.push('C арабская вязь в ' + L + '.' + k + ': «' + v.slice(0, 60) + '» (строка ' + o.line + ')');
    if (L === 'ar' && (CYR.test(v) || CJK.test(v))) fails.push('C постороннее письмо в ar.' + k);
  }
  /* wmo: completeness */
  const wmoEs = dicts.es.nested.wmo;
  const wmoL = dicts[L].nested.wmo;
  if (wmoEs && wmoL) {
    const codes = s => new Set([...s.v.matchAll(/(?:^|[,{])(\d+):/g)].map(x => x[1]));
    const missW = [...codes(wmoEs)].filter(c => !codes(wmoL).has(c));
    if (missW.length) fails.push('C wmo incomplete в ' + L + ': коды ' + missW.join(','));
  }
}

/* ---------- G. совпадения с английским (информация) ---------- */
const SAME_OK = /^(SANDBOX|VPD|OBIS|AQI|AQI|hPa|km\/h|kn|mmHg|°C·km\/h|°F·kn|ES|EN|DE|FR|DA|RU|中文|Tita|Gusano|Navaja|Mejillón|Calamar|Sardina|Langostino|Cangrejo|Masilla|Pan|Señuelo|Vinilo|Micro-jig|Plumas|Sabiki|Surfcasting|Spinning|Fondo ligero|Corcheo|PescaREC|Caladero Mediterráneo|Torre Moya|Benajarafe|Chilches|Axarquía|Alborán|Andalusía|Andalucía|MM|PM|ET₀|PM10|UV|SUP|API|JSON|CSV|LocalStorage|Open-Meteo|WoRMS|GBIF|UNESCO|What-If|WMO)$/;
let sameCount = 0;
for (const L of ['ru', 'es', 'de', 'fr', 'it', 'da', 'zh']) {
  for (const [k, o] of Object.entries(dicts[L].flat)) {
    const en = dicts.en.flat[k];
    if (!en) continue;
    if (o.v === en.v && !SAME_OK.test(en.v) && o.v.length > 3) { sameCount++; info.push('G ' + L + '.' + k + ' = EN «' + en.v.slice(0, 48) + '»'); }
  }
}

/* ---------- D. JS-строки рендера вне словарей ---------- */
/* исключаем зоны с многоязычными данными (там кириллица легитимна) */
const dataLineRanges = [];
{
  const a = src.indexOf('const FISH_SPECIES'), b = src.indexOf('let fishChartVals');
  if (a > 0 && b > a) dataLineRanges.push([lineOf(a), lineOf(b)]);
  const c = src.indexOf('const OBIS_LOCAL'), d = src.indexOf('\n};', c);
  if (c > 0 && d > c) dataLineRanges.push([lineOf(c), lineOf(d + 3)]);
  /* сами словари I18N — это и есть переводы, их не считаем захардкоженными строками */
  dataLineRanges.push([lineOf(i18nStart), lineOf(i18nEnd)]);
}
/* строки, принадлежащие <script> (разметку и CSS пропускаем — их проверяет E/H) */
const scriptLines = new Set();
for (const m of src.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)) {
  const a = lineOf(m.index), b = lineOf(m.index + m[0].length);
  for (let L = a; L <= b; L++) scriptLines.add(L);
}
/* построчное вырезание комментариев: состояние кавычек и многстрочные блоки */
const lines = src.split('\n');
const dHits = [];
let quote = null, inBlock = false;
for (let i = 0; i < lines.length; i++) {
  const ln = i + 1;
  let s = lines[i];
  const skipped = !scriptLines.has(ln) || dataLineRanges.some(([a, b]) => ln >= a && ln <= b);
  /* реглярные литералы с кавычками ('/"/) мешают состоянию кавычек — гасим их */
  let clean = s.replace(/(^|[^/\w])\/(?:[^/\s\\\n]|\\.)+\/[gimsuy]*/g, '$1§');
  let out = '';
  if (inBlock) {
    const e = clean.indexOf('*/');
    if (e < 0) { quote = null; continue; }
    clean = clean.slice(e + 2); inBlock = false;
  }
  if (quote === '`' && skipped) { /* состояние template-literal переносим */ }
  for (let j = 0; j < clean.length; j++) {
    const c = clean[j];
    if (quote) {
      if (c === '\\') { j++; continue; }
      if (c === quote) quote = null;
      out += c;                       /* содержимое строки — это текст, его и ищем */
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if (c === '/' && clean[j + 1] === '/') break;
    if (c === '/' && clean[j + 1] === '*') {
      const e = clean.indexOf('*/', j + 2);
      if (e < 0) { inBlock = true; break; }
      j = e + 1; continue;
    }
    out += c;
  }
  if (quote && quote !== '`') quote = null;   /* одинарные кавычки не переходят через строку */
  if (skipped) continue;
  if (CYR.test(out) || ES_UI.test(out) || /[¿¡]/.test(out)) dHits.push({ ln, txt: out.trim().slice(0, 90) });
}
/* исключаем служебные: ключи localStorage, URL, имена атрибутов */
const D_ALLOW = [/^bj_/, /^https?:\/\//, /^data-/, /^POLYGON/, /^SPAN/, /^aria-/, /^role$/, /^tab/];
const dReal = dHits.filter(h => !D_ALLOW.some(re => re.test(h.txt)));
if (dReal.length) warns.push('D ' + dReal.length + ' строк JS-кода с кириллицей/испанскими фразами вне комментариев:\n' +
  dReal.map(h => '    строка ' + h.ln + ': ' + h.txt).join('\n'));

/* ---------- E. HTML-текст без data-i18n ---------- */
const bodyFrom = src.indexOf('<body>');
const bodyTo = src.indexOf('</body>');
const E_ALLOW = [/^ES$/, /^EN$/, /^RU$/, /^DE$/, /^FR$/, /^DA$/, /^IT$/, /^中文$/, /^العربية$/, /^T$/, /^Td$/, /^💧%$/, /^💨$/, /^\d+$/, /^…$/, /^·$/, /^—$/, /^→$/, /^↑$/, /^↓$/, /^⤢$/, /^🌡$/];
const eHits = [];
if (bodyFrom > 0 && bodyTo > 0) {
  const body = src.slice(bodyFrom, bodyTo);
  /* содержимое <script>/<style> не является текстом интерфейса: гасим его,
     сохраняя переводы строк, чтобы номера строк в отчёте оставались верными */
  const masked = body
    .replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (m, o, inner, c) => o + inner.replace(/[^\n]/g, ' ') + c)
    .replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (m, o, inner, c) => o + inner.replace(/[^\n]/g, ' ') + c);
  const VOID = new Set(['br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'path', 'circle', 'rect', 'use']);
  const stack = [];
  const tagRe = /<\/?([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>])*?)(\/?)>|([^<]+)|<!--[\s\S]*?-->/g;
  for (const m2 of masked.matchAll(tagRe)) {
    if (m2[4] != null) {                       /* текстовый узел */
      const txt = m2[4].trim();
      if (!txt || !/[A-Za-zА-Яа-я\u0600-\u06FF\u4E00-\u9FFF]/.test(txt)) continue;
      const cur = stack.length ? stack[stack.length - 1] : null;
      if (cur && (/data-i18n=/.test(cur.attrs) || /data-tip=/.test(cur.attrs) || /aria-label=/.test(cur.attrs))) continue;
      if (E_ALLOW.some(re => re.test(txt))) continue;
      eHits.push({ line: lineOf(bodyFrom + m2.index), tag: cur ? cur.name : '?', txt: txt.slice(0, 60) });
      continue;
    }
    if (m2[1] == null) continue;               /* комментарий */
    const name = m2[1].toLowerCase();
    if (m2[3] === '/') continue;               /* самозакрывающийся */
    if (m2[0][1] === '/') {                    /* закрывающий тег */
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i].name === name) { stack.length = i; break; }
    } else if (!VOID.has(name)) {
      stack.push({ name, attrs: m2[2] || '' });
    }
  }
}
if (eHits.length) warns.push('E ' + eHits.length + ' текстовых узлов HTML без data-i18n:\n' +
  eHits.map(h => '    строка ' + h.line + ' <' + h.tag + '>: «' + h.txt + '»').join('\n'));

/* ---------- H. атрибуты разметки (aria-label/title/placeholder) не через i18n ---------- */
const hHits = [];
if (bodyFrom > 0 && bodyTo > 0) {
  const body = src.slice(bodyFrom, bodyTo);
  const attrRe = /\b(aria-label|title|placeholder|aria-description)="([^"]*)"/g;
  for (const m of [...body.matchAll(attrRe)]) {
    const val = m[2];
    if (!/[A-Za-zА-Яа-я\u0600-\u06FF\u4E00-\u9FFF]/.test(val)) continue;
    if (CYR.test(val) || ES_UI.test(val)) {
      hHits.push({ line: lineOf(bodyFrom + m.index), attr: m[1], val: val.slice(0, 60) });
    }
  }
}
if (hHits.length) warns.push('H ' + hHits.length + ' атрибутов разметки с кириллицей/испанскими фразами (нужен data-i18n-aria):\n' +
  hHits.map(h => '    строка ' + h.line + ' ' + h.attr + '="…' + h.val + '»').join('\n'));

/* ---------- F. ключи из разметки существуют во всех языках ---------- */
const markupKeys = new Set();
for (const m of src.matchAll(/data-(?:i18n|tip)="([^"]+)"/g)) markupKeys.add(m[1]);
for (const L of LANGS) {
  const miss = [...markupKeys].filter(k => !dicts[L].flat[k]);
  if (miss.length) fails.push('F ' + L + ': разметка требует ключи ' + JSON.stringify(miss));
}

/* ---------- отчёт ---------- */
console.log('AUDIT: языков ' + LANGS.length + ', плоских ключей в es = ' + ref.size +
  ', вложенных секций = ' + Object.keys(dicts.es.nested).join(','));
console.log('AUDIT: ключей по языкам — ' + LANGS.map(L => L + '=' + Object.keys(dicts[L].flat).length + '+' + Object.keys(dicts[L].nested).length).join(' '));
if (info.length) console.log('INFO G (совпадений с EN, допустимо): ' + info.length);
for (const w of warns) console.log('WARN\n' + w);
if (fails.length) {
  console.log('FAIL (' + fails.length + '):');
  for (const f of fails) console.log('  ' + f);
  console.log('AUDIT FAIL');
  process.exit(1);
}
console.log('AUDIT PASS (warn: ' + warns.length + ', info G: ' + info.length + ')');