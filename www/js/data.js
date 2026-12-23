// Încărcarea și indexarea conținutului (vocabular, lecții, verbe). Engleză GB/US: vezi variant.js.
import { VOCAB_SOURCES, LESSON_SOURCES, EXTRA_SOURCES, LEVELS, CHAPTERS, TEXTS, EXAMS as EXAM_TESTS, WRITING, FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, PHRASAL, MINI, COLLOCATIONS } from '../data/index.js';
import { V, VARIANT, alts, localize } from './variant.js';
import { parseExtra } from './extra.js';
import { ROLEPLAYS, SPEAKING } from '../data/speaking.js';
import { anOf } from './check.js';
import { DOMAINS } from '../data/domains.js';
import { PLACEMENT, SKILLS as PL_SKILLS } from '../data/placement.js';
import IPA_TEXT from '../data/ipa.js';

localize(LESSON_SOURCES); localize(CHAPTERS); localize(TEXTS); localize(EXAM_TESTS); localize(WRITING);
localize(FRIENDS); localize(TRAP_LESSONS); localize(CULTURE); localize(PRON); localize(PHRASAL); localize(MINI); localize(COLLOCATIONS); localize(ROLEPLAYS); localize(SPEAKING); localize(PLACEMENT);
export { PLACEMENT, PL_SKILLS };
// EXAM_TESTS[nivel] = simulările; EXAMS[nivel] = prima (numele și durata sunt aceleași la toate)
export const EXAMS = Object.fromEntries(Object.entries(EXAM_TESTS).map(([lv, l]) => [lv, l[0]]));
export { LEVELS, CHAPTERS, TEXTS, EXAM_TESTS, WRITING, FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, PHRASAL, MINI, COLLOCATIONS, ROLEPLAYS, SPEAKING };

export const WORDS = [];
export const WORD = {};
// partea de vorbire (prima informație din câmpul 2)
export const POS = { n: 'substantiv', v: 'verb', adj: 'adjectiv', adv: 'adverb', prep: 'prepoziție', pron: 'pronume', conj: 'conjuncție', num: 'numeral', det: 'determinant', excl: 'interjecție', phr: 'expresie', mod: 'verb modal' };

// Format: engleză|parte de vorbire, forme|română|exemplu|traducere|exemplu 2|traducere 2
// n, pl. children · n, unc (nenumărabil) · n, pl (doar plural) · v, went, gone (neregulat) · adj, better, best
// Surse cu `dom` (data/domains.js): cuvintele sunt specifice domeniului (w.dom), dacă linia nu începe cu „*” (nou, dar general).
// „=a;b” = cuvinte din vocabularul general care țin și de domeniu (w.doms); „en:pos” alege partea de vorbire. Cuvintele cu notă de sens (window (computer)) nu se leagă.
const DOM_LINKS = [];
export const DOM_MISSING = []; // legături fără cuvânt (verificate în teste)
for (const src of VOCAB_SOURCES) {
  let topic = 'General';
  let order = 0;
  for (const raw of src.text.split('\n')) {
    let line = raw.trim();
    if (!line) continue;
    if (line.startsWith('=')) { DOM_LINKS.push([src.dom, line.slice(1).split(';')]); continue; }
    const shared = line.startsWith('*'); if (shared) line = line.slice(1);
    if (line.startsWith('#')) { topic = line.slice(1).trim(); continue; }
    const [enRaw, info = '', ro = '', ex = '', exRo = '', ex2 = '', ex2Ro = ''] = line.split(/\|(?![^{}]*\})/).map((x) => x.trim());
    if (!enRaw || !ro) continue;
    // „bank (money)” → cuvântul + o notă de sens (nota nu se tastează)
    let en = V(enRaw); let sense = '';
    const m = en.match(/^(.*?)\s*\(([^)]+)\)$/);
    if (m) { en = m[1]; sense = m[2]; }
    const [pos = 'x', ...forms] = info.split(',').map((x) => x.trim());
    const type = pos === 'n' ? 'n' : pos === 'v' ? 'v' : 'x';
    const w = {
      id: `${src.pack}:${enRaw}`,
      level: src.level, order: order++,
      dom: src.dom && !src.general && !shared ? src.dom : null, doms: src.dom ? [src.dom] : [],
      topic: shared ? `Cuvinte din mai multe domenii (${src.level})` : topic,
      en, sense, alts: alts(enRaw.replace(/\s*\([^)]*\)$/, '')).filter((x) => x !== en), pos, forms: forms.map(V), ro, ex: V(ex), exRo, ex2: V(ex2), ex2Ro,
      type, noun: null,
    };
    if (WORD[w.id]) w.id += '#' + order;
    WORD[w.id] = w;
    WORDS.push(w);
  }
}

{
  const byEn = {};
  WORDS.forEach((w) => { for (const k of new Set([w.en, ...w.alts])) (byEn[k.toLowerCase()] ||= []).push(w); });
  for (const [dom, list] of DOM_LINKS) for (const x of list) {
    const [en, pos] = x.trim().split(':');
    const ws = (byEn[en.toLowerCase()] || []).filter((w) => !w.sense && (!pos || w.pos === pos));
    if (!ws.length) DOM_MISSING.push(`${dom}: ${x}`);
    ws.forEach((w) => { if (!w.doms.includes(dom)) w.doms.push(dom); });
  }
}
// Transcrierea fonetică (data/ipa.js, generat de tools/ipa.py), în varianta aleasă: w.ipa
{
  const ipa = new Map();
  for (const line of IPA_TEXT.split('\n')) {
    const [gb, us, pos, pgb, pus] = line.split('|');
    ipa.set(`${VARIANT === 'US' ? us || gb : gb}|${pos}`, VARIANT === 'US' ? pus || pgb : pgb);
  }
  WORDS.forEach((w) => { w.ipa = ipa.get(`${w.en}|${w.pos}`) || ipa.get(`${w.en}|`) || ''; });
}
export const DOM_WORDS = Object.fromEntries(DOMAINS.map((d) => [d.id, WORDS.filter((w) => w.doms.includes(d.id))]));

// Pluralul substantivelor
export function plural(word) {
  const w = word.toLowerCase();
  if (/(s|sh|ch|x|z)$/.test(w)) return word + 'es';
  if (/[^aeiou]o$/.test(w)) return word + (/(potato|tomato|hero|echo|veto)$/.test(w) ? 'es' : 's');
  if (/[^aeiou]y$/.test(w)) return word.slice(0, -1) + 'ies';
  return word + 's'; // pluralele neregulate (child → children, knife → knives) sunt în date: „n, pl. children”
}
export const isUnc = (w) => w.type === 'n' && w.forms.includes('unc');
export const isPlOnly = (w) => w.type === 'n' && w.forms.includes('pl');
export function pluralOf(w) {
  if (w.type !== 'n' || /\s/.test(w.en)) return '';
  if (isUnc(w)) return 'nenumărabil';
  if (isPlOnly(w)) return 'doar plural';
  const ir = w.forms.find((f) => /^pl\. /.test(f));
  return ir ? ir.slice(4) : plural(w.en);
}
export const irregularPlural = (w) => !!w.forms.find((f) => /^pl\. /.test(f));
export const article = (w) => (w.type === 'n' && !isUnc(w) && !isPlOnly(w) && !/\s/.test(w.en) && /^[a-z]/.test(w.en) ? anOf(w.en) : '');
// răspunsuri acceptate pentru un cuvânt (variantele GB/US + „to” la verbe)
export function answersOf(w) {
  const base = [w.en, ...w.alts];
  return w.type === 'v' && !/^to /.test(w.en) ? [...base, ...base.map((x) => 'to ' + x)] : base;
}

export const LESSONS = [];
export const LESSON = {};
export const GITEM = {}; // id -> exercițiu de gramatică
for (const src of LESSON_SOURCES) {
  for (const l of src) {
    LESSONS.push(l); LESSON[l.id] = l;
    l.exercises.forEach((e, i) => {
      e.id = `g:${l.id}:${i}`;
      e.rule = e.rule || l.id;
      GITEM[e.id] = e;
    });
  }
}

// conținutul suplimentar al lecțiilor (data/extra_*.js): regula pe scurt, exemple, exerciții
for (const text of EXTRA_SOURCES) {
  for (const [id, x] of Object.entries(localize(parseExtra(text)))) {
    const l = LESSON[id];
    if (!l) throw new Error('extra: lecție inexistentă ' + id);
    l.gold = { rule: x.rule, bad: x.bad, good: x.good };
    l.examples = x.examples; l.extra = x.items;
    l.extra.forEach((e, i) => { e.id = `gx:${id}:${i}`; e.rule = id; GITEM[e.id] = e; });
  }
}
// toate exercițiile unei lecții (de bază + suplimentare)
export const lessonItems = (l) => [...l.exercises, ...(l.extra || [])];

const MINI_NAMES = { art: 'Articole a / an / the / –', prep: 'Prepoziții in / on / at', adj: 'Ordinea adjectivelor' };
export function ruleTitle(rule) {
  if (LESSON[rule]) return `${LESSON[rule].level} · ${LESSON[rule].title}`;
  return ({
    'gen-art': 'Articolul a / an',
    'gen-pl': 'Pluralul substantivelor',
    'gen-conj': 'Verbul la prezent (he/she/it, be, do)',
    'vocab': 'Vocabular (tastare)',
    'pv': 'Phrasal verbs',
    'co': 'Colocații',
    'ai': 'Exerciții de la profesorul AI',
  })[rule] || (rule.startsWith('ph:') && CHAPTER[rule.slice(3)] ? `Fraze utile · ${CHAPTER[rule.slice(3)].title}`
    : rule.startsWith('mini:') ? MINI_NAMES[rule.slice(5)] || rule
    : rule.startsWith('tx:') && TEXT[rule.slice(3)] ? `Text · ${TEXT[rule.slice(3)].title}`
    : rule.startsWith('ex:') ? `Examen · ${rule.slice(3)}`
    : rule.startsWith('dc:') && TEXT[rule.slice(3)] ? `Dictare · ${TEXT[rule.slice(3)].title}`
    : rule.startsWith('wr:') ? `Scriere · ${rule.slice(3)}`
    : rule === 'iv' ? 'Verbe neregulate'
    : rule === 'sp:rp' ? 'Vorbire · role-play'
    : rule === 'sp:oral' ? 'Vorbire · examen oral'
    : rule.startsWith('tp:') ? `Timpuri · ${TENSE_NAMES[rule.slice(3)] || rule.slice(3)}`
    : rule === 'ff' ? 'Falși prieteni'
    : rule === 'rg' ? 'Cuvinte UK · US'
    : rule === 'mp' ? 'Perechi minimale (auz)'
    : rule === 'ms' ? 'Perechi minimale (rostire)'
    : rule.startsWith('pr:') && PRONL[rule.slice(3)] ? `Pronunție · ${PRONL[rule.slice(3)].title}`
    : rule.startsWith('cu:') && CULT[rule.slice(3)] ? `Cultură · ${CULT[rule.slice(3)].title}`
    : rule.startsWith('tr:') && TRAP[rule.slice(3)] ? `Capcană · ${TRAP[rule.slice(3)].title}` : rule);
}
const TENSE_NAMES = { pres: 'Present Simple', cont: 'Present Continuous', past: 'Past Simple', imp: 'Imperative', going: 'be going to', will: 'will', pastc: 'Past Continuous', pperf: 'Present Perfect', pperfc: 'Present Perfect Continuous', pastp: 'Past Perfect', cond: 'Conditional', futc: 'Future Continuous', futp: 'Future Perfect', condp: 'Conditional Perfect', passive: 'Pasivul', mix: 'toate' };

// Găsește forma cuvântului în propoziția exemplu (pentru exerciții cu spațiu liber)
export function clozeOf(w, second = false) {
  const sentence = second ? w.ex2 : w.ex;
  if (!sentence) return null;
  const base = w.en.replace(/^to /, '');
  if (/\s/.test(base)) return null;
  const tokens = sentence.split(/(\s+|[.,!?;:"()]|—)/);
  const lw = base.toLowerCase();
  const forms = new Set([lw, ...w.forms.map((f) => f.replace(/^pl\. /, '').toLowerCase())]);
  if (w.type === 'n') forms.add(plural(lw));
  let idx = tokens.findIndex((t) => forms.has(t.toLowerCase()));
  const stem = w.type === 'v' || w.type === 'x' ? lw.replace(/(e|y)$/, '') : lw;
  if (idx < 0 && stem.length >= 3) idx = tokens.findIndex((t) => t.toLowerCase().startsWith(stem) && t.length - stem.length <= 4 && !/'/.test(t));
  if (idx < 0) return null;
  const answer = tokens[idx];
  return { q: tokens.map((t, i) => (i === idx ? '_____' : t)).join(''), answer };
}

// Capitole: cuvintele fiecărui capitol + indexul capitolului pentru fiecare cuvânt
export const CHAPTER = {};
export const WORD_CH = {};
CHAPTERS.forEach((ch, i) => {
  ch.idx = i;
  CHAPTER[ch.id] = ch;
  ch.words = WORDS.filter((w) => w.level === ch.level && ch.topics.includes(w.topic));
  ch.words.forEach((w) => { if (WORD_CH[w.id] === undefined) WORD_CH[w.id] = i; });
});
export const LESSON_CH = {};
CHAPTERS.forEach((ch) => ch.lessons.forEach((id) => { LESSON_CH[id] = ch.id; }));

// Texte de citit / ascultat: index + textele fiecărui capitol
export const TEXT = {};
TEXTS.forEach((t) => { TEXT[t.id] = t; const ch = CHAPTER[t.ch]; if (ch) (ch.texts || (ch.texts = [])).push(t); });
CHAPTERS.forEach((ch) => { ch.texts = ch.texts || []; });

// Sarcini de scriere: index + sarcina fiecărui capitol
export const WRITE = {};
WRITING.forEach((w) => { WRITE[w.id] = w; const ch = CHAPTER[w.ch]; if (ch) (ch.writing || (ch.writing = [])).push(w); });
CHAPTERS.forEach((ch) => { ch.writing = ch.writing || []; });

// Capcane RO→EN
export const TRAP = {};
TRAP_LESSONS.forEach((l) => { TRAP[l.id] = l; l.exercises.forEach((e, i) => { e.id = `${l.id}:${i}`; e.rule = 'tr:' + l.id; }); });

// Cultură UK / US
export const CULT = {};
CULTURE.forEach((c) => { CULT[c.id] = c; c.quiz.forEach((e, i) => { e.id = `${c.id}:${i}`; e.rule = 'cu:' + c.id; }); });

// Pronunție
export const PRONL = {};
PRON.forEach((l) => { PRONL[l.id] = l; l.exercises.forEach((e, i) => { e.id = `${l.id}:${i}`; e.rule = 'pr:' + l.id; }); });

// Phrasal verbs (antrenor cu repetare spațiată) și mini-antrenori (a/an/the, in/on/at, ordinea adjectivelor)
PHRASAL.forEach((p, i) => { p.id = p.id || `${p.verb} ${p.part}`.replace(/\s+/g, '-') + (PHRASAL.findIndex((x) => x.verb === p.verb && x.part === p.part) !== i ? '-' + i : ''); });
for (const [k, list] of Object.entries(MINI)) list.forEach((e, i) => { e.id = `mini:${k}:${i}`; e.rule = 'mini:' + k; });
