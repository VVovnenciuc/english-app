// Logica vorbirii, fără browser (testată în tests/run.mjs): dialoguri și compararea celor auzite cu modelul.
import { fold } from './check.js';

const NAME = /^([\p{Lu}][\p{L}.\- ]{1,30}): (.+)$/u;
// „Nume: replică” pe fiecare rând, cu 2–3 vorbitori care revin → [{who, text, n}] ; altfel null
export function dialogLines(text) {
  const rows = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.match(NAME));
  if (rows.length < 3 || rows.some((m) => !m)) return null;
  const who = [...new Set(rows.map((m) => m[1]))];
  if (who.length < 2 || who.length > 3 || rows.length <= who.length) return null;
  return rows.map((m) => ({ who: m[1], n: who.indexOf(m[1]), text: m[2] }));
}
// textul fără numele vorbitorilor, rând cu rând
export const plainLines = (text) => (dialogLines(text) || String(text || '').split('\n').map((x) => ({ text: x }))).map((x) => x.text);

// Ascultarea din testul de plasare: propoziție cu propoziție, cu pauză între ele, mai rar la nivelurile mici.
// li = nivelul (1 = A1 … 5 = C1); max = viteza din Setări, care nu e depășită; slow = „Mai rar”
const TEST_RATE = [0.65, 0.7, 0.75, 0.8, 0.85];
export function testSpeech(text, li, { max = 1, slow = false } = {}) {
  const rate = Math.max(0.5, Math.min(max, TEST_RATE[li - 1] ?? 0.75) - (slow ? 0.15 : 0));
  return String(text || '').split(/(?<=[.!?])\s+(?=\p{Lu})/u).filter(Boolean).map((t) => ({ text: t, rate: +rate.toFixed(2), pause: slow ? 900 : 600 }));
}

const UNIT = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
// 0–999999 în cuvinte, fără „and”; anii 1100–2099 (fără virgulă) pe perechi: 1995 = „nineteen ninety five”
export function numWord(n, year = false) {
  if (n < 20) return UNIT[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + UNIT[n % 10] : '');
  if (year && ((n >= 1100 && n < 2000) || (n >= 2010 && n < 2100))) { const r = n % 100; return numWord(Math.floor(n / 100)) + (r === 0 ? ' hundred' : r < 10 ? ' o ' + UNIT[r] : ' ' + numWord(r)); }
  if (n < 1000) return UNIT[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numWord(n % 100) : '');
  if (n < 1e6) return numWord(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + numWord(n % 1000) : '');
  return String(n);
}
const ORD = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
const ordWord = (n) => numWord(n).replace(/[a-z]+$/, (w) => ORD[w] || (w.endsWith('y') ? w.slice(0, -1) + 'ieth' : w + 'th'));
// contracțiile = forma lungă; 's poate fi is / has (sau posesiv), 'd poate fi would / had
const NOT = { "can't": 'can not', cannot: 'can not', "won't": 'will not', "shan't": 'shall not', "let's": 'let us', gonna: 'going to', wanna: 'want to', gotta: 'got to', okay: 'ok', mr: 'mister', mrs: 'missus', dr: 'doctor' };
const IS = /^(it|he|she|that|what|there|here|who|where|how|when|everything|nothing|everyone|someone|this)'s$/;
function split(word) {
  let w = word.toLowerCase().replace(/[’‘`´]/g, "'").replace(/é/g, 'e').replace(/(\d),(\d{3})(?!\d)/g, '$1$2').replace(/\b([ap])\.m\b\.?/g, '$1m');
  w = w.replace(/([£€$])(\d+(?:\.\d+)?)/g, (m, c, n) => `${n} ${{ '£': 'pounds', '€': 'euros', $: 'dollars' }[c]}`).replace(/%/g, ' percent ').replace(/&/g, ' and ')
    .replace(/(\d+)(st|nd|rd|th)\b/g, (m, n) => (+n < 1e6 ? ordWord(+n) : m)).replace(/(\d)[.:](\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/[^a-z\d'\s]/g, ' ');
  return w.split(/\s+/).flatMap((x) => {
    x = x.replace(/^'+|'+$/g, ''); if (!x) return [];
    if (/^\d+$/.test(x)) return +x < 1e6 ? numWord(+x, !/\d,\d/.test(word)).split(' ') : [x];
    if (NOT[x]) return NOT[x].split(' ');
    if (IS.test(x)) return [x.slice(0, -2), "'s"];
    const m = x.match(/^(.+?)(n't|'m|'re|'ve|'ll|'d)$/);
    if (m) return [m[1], { "n't": 'not', "'m": 'am', "'re": 'are', "'ve": 'have', "'ll": 'will', "'d": "'d" }[m[2]]];
    return [x.replace(/'/g, '')];
  });
}
// „a hundred” = „one hundred”; „and” din numere nu contează
function tidy(tok) {
  const big = /^(hundred|thousand|million)$/;
  return tok.filter((t, i) => !(t.x === 'and' && tok[i - 1]?.x === 'hundred')).map((t, i, l) => (t.x === 'a' && big.test(l[i + 1]?.x || '') ? { ...t, x: 'one' } : t));
}
export const normWords = (s) => tokens(s).tok.map((t) => t.x);
function dist(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
// aceeași rostire, alt scris: telefonul nu poate ști pe care ai vrut-o
const SOUND = {};
for (const g of ['their there', 'to too two', 'here hear', 'right write', 'by buy bye', 'for four', 'no know', 'new knew', 'one won', 'son sun', 'sea see', 'meet meat', 'week weak', 'wear where', 'our hour', 'ate eight', 'read red', 'piece peace', 'whole hole', 'wait weight', 'whether weather', 'break brake', 'mail male', 'pair pear', 'plane plain', 'sale sail', 'road rode', 'through threw', 'wood would', 'flower flour', 'its it\'s', 'your youre', 'whos whose', 'passed past', 'blue blew', 'allowed aloud', 'principal principle', 'grey gray', 'mum mom', 'zero o oh'])
  g.split(' ').forEach((w, i, l) => { SOUND[w] = l[0]; });
const sound = (w) => { const f = fold(w); return SOUND[f] || f; };
const APOS = { "'s": ['is', 'has'], "'d": ['would', 'had'] };
// Terminațiile contează (work / works / worked). La cuvinte lungi trece o literă diferită doar în interiorul cuvântului.
function same(a, b) {
  if (a === b || APOS[a]?.includes(b) || APOS[b]?.includes(a) || sound(a) === sound(b)) return true;
  return a.length >= 8 && b.length >= 7 && a.slice(-3) === b.slice(-3) && a[0] === b[0] && dist(a, b) <= 1;
}
// două cuvinte scrise împreună („per cent” = „percent”), contracții care sună ca alt cuvânt („they're” = „their”) și „Tom's” = „Tom is”
const PAIR = { 'they are': 'their', 'you are': 'your', "it 's": 'its', "who 's": 'whose' };
const joins = (a, b, one) => fold(a + b) === fold(one) || (PAIR[`${a} ${b}`] && sound(PAIR[`${a} ${b}`]) === sound(one)) || (/^(is|has)$/.test(b) && one === a + 's');

const tokens = (s) => {
  const words = String(s || '').split(/\s+/).filter((w) => /[\p{L}\d€£$%]/u.test(w));
  return { words, tok: tidy(words.flatMap((w, i) => split(w).map((x) => ({ x, i })))) };
};
// Telefonul scrie orele cu cifre, oricum le-ai spune: „half past seven” → „7:30”. Întoarce și variantele rostite.
function clockForms(heard) {
  const m = /(\d{1,2})[:.](\d{2})(?!\d)/.exec(heard); if (!m || +m[1] > 24 || +m[2] > 59) return [heard];
  const h = +m[1], min = +m[2], h12 = (x) => numWord(((x + 11) % 12) + 1), n = h12(h), nx = h12(h + 1);
  const forms = [m[0], ...(min === 0 ? [n, `${n} o'clock`] : [`${n} ${min < 10 ? 'o ' : ''}${numWord(min)}`]),
    ...(min === 30 ? [`half past ${n}`] : min === 15 ? [`quarter past ${n}`, `a quarter past ${n}`] : min === 45 ? [`quarter to ${nx}`, `a quarter to ${nx}`]
      : min > 0 && min < 30 ? [`${numWord(min)} past ${n}`, `${numWord(min)} minutes past ${n}`] : min > 30 ? [`${numWord(60 - min)} to ${nx}`, `${numWord(60 - min)} minutes to ${nx}`] : [])];
  return forms.map((f) => heard.replace(m[0], f));
}
// Compară propoziția-model cu variantele auzite de telefon și o alege pe cea mai apropiată:
// words = modelul (ok = s-a înțeles), said = ce s-a auzit (ok = corect), score = 1 doar fără nicio greșeală.
export function compareSpeech(model, heardList) {
  // ora scrisă cu cifre în model poate fi rostită oricum: se încearcă fiecare formă
  const forms = clockForms(model);
  if (forms.length > 1) return forms.map((m) => compareOne(m, heardList)).reduce((a, b) => (b.score > a.score ? b : a));
  return compareOne(model, heardList);
}
function compareOne(model, heardList) {
  const { words, tok: A } = tokens(model);
  let best = null;
  for (const heard of [].concat(heardList || []).flatMap(clockForms)) {
    const { words: hw, tok: B } = tokens(heard);
    const n = A.length, m = B.length;
    // cost minim de aliniere; mișcare = [i consumate, j consumate, corect]
    const C = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null)); C[n][m] = { c: 0 };
    for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) {
      if (i === n && j === m) continue;
      let b = null; const go = (di, dj, ok, cost) => { const c = cost + C[i + di][j + dj].c; if (!b || c < b.c) b = { c, di, dj, ok }; };
      const a = A[i]?.x, h = B[j]?.x, a2 = A[i + 1]?.x, h2 = B[j + 1]?.x;
      if (a && h && same(a, h)) go(1, 1, true, 0);
      if (a2 && h && joins(a, a2, h)) go(2, 1, true, 0);
      if (a && h2 && joins(h, h2, a)) go(1, 2, true, 0);
      if (a && h) go(1, 1, false, 1);
      if (a) go(1, 0, false, 1);
      if (h) go(0, 1, false, 1);
      C[i][j] = b;
    }
    const badA = new Set(), badB = new Set(); let errors = 0;
    for (let i = 0, j = 0; i < n || j < m;) {
      const { di, dj, ok } = C[i][j];
      if (!ok) { errors++; if (di) badA.add(A[i].i); if (dj) badB.add(B[j].i); }
      i += di; j += dj;
    }
    const score = n && m ? Math.max(0, 1 - errors / Math.max(n, m)) : 0;
    if (!best || score > best.score) best = { score, heard, words: words.map((w, i) => ({ w, ok: !badA.has(i) })), said: hw.map((w, i) => ({ w, ok: !badB.has(i) })) };
  }
  return best || { score: 0, heard: '', words: words.map((w) => ({ w, ok: false })), said: [] };
}
