// Generator de exerciții suplimentare (offline), pe baza cuvintelor învățate.
import { WORDS, pluralOf, isUnc, isPlOnly, answersOf } from './data.js';
import { anOf } from './check.js';
import * as C from './conj.js';
import { S, isMissed } from './store.js';

export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

export function learnedWords() {
  const cards = S().cards;
  return WORDS.filter((w) => cards[w.id] && (cards[w.id].reps > 0 || cards[w.id].known));
}
// ---------------------------------------------------------------- variante: același lucru exersat altfel
const plain = (h) => String(h || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const itemKey = (it) => it.key || it.id || `${it.rule || ''}|${it.wid || ''}|${plain(it.q)}`;

// Alege aleatoriu un exercițiu nefolosit în sesiune și negreșit data trecută;
// dacă `strict` e fals, acceptă și unul greșit mai demult. null = nu există altul.
export function pickVariant(cands, used, strict = false) {
  const free = cands.filter((c) => c && !used.has(itemKey(c)));
  const good = free.filter((c) => !isMissed(itemKey(c)));
  const pool = good.length || strict ? good : free;
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}
// n exerciții la întâmplare: întâi cele nefăcute, la urmă cele greșite exact data trecută
export function pickFresh(exs, n, { ordered = false } = {}) {
  const cards = S().cards;
  const score = (e) => (isMissed(itemKey(e)) ? 2 : cards[e.id]?.reps ? 1 : 0);
  const out = shuffle(exs).sort((a, b) => score(a) - score(b)).slice(0, n);
  return ordered ? out.sort((a, b) => exs.indexOf(a) - exs.indexOf(b)) : out;
}

const one = (a) => a[Math.floor(Math.random() * a.length)];
const isCountable = (w) => w.type === 'n' && !isUnc(w) && !isPlOnly(w) && /^[a-z]+$/.test(w.en);
const countable = () => learnedWords().filter(isCountable);

// a sau an?
const ART_EX = 'Contează sunetul, nu litera: an înainte de sunet vocalic (an apple, an hour), a înainte de sunet consonantic (a car, a university, a European).';
export function articleForms(w) {
  if (!isCountable(w)) return [];
  const a = anOf(w.en), bad = a === 'a' ? 'an' : 'a', base = { t: 'mc', rule: 'gen-art', nid: w.id, say: `${a} ${w.en}`, ex: ART_EX };
  return [
    { ...base, key: `gen-art|${w.id}|gap`, q: `<b>a</b> sau <b>an</b>?<br><span class="big">___ ${w.en}</span> <span class="muted">(${w.ro})</span>`, opts: ['a', 'an'], a: [a], fixedOrder: true },
    { ...base, key: `gen-art|${w.id}|pick`, q: `Care e corect? <span class="muted">(${w.ro})</span>`, opts: [`${a} ${w.en}`, `${bad} ${w.en}`], a: [`${a} ${w.en}`] },
  ];
}
export const articleItems = (n = 8) => pick(countable(), n).map((w) => one(articleForms(w)));

const PL_EX = 'De regulă +s. +es după s, ss, sh, ch, x (boxes, watches). Consoană + y → -ies (city → cities). Neregulate: man → men, child → children, person → people, foot → feet.';
function wrongPlurals(w, pl) {
  const n = w.en, y = n.replace(/y$/, '');
  return shuffle([...new Set([n + 's', n + 'es', y + 'ies', pl + 's', n])].filter((x) => x !== pl)).slice(0, 2);
}
export function pluralForms(w) {
  if (!isCountable(w)) return [];
  const pl = pluralOf(w), base = { rule: 'gen-pl', nid: w.id, say: `one ${w.en}, two ${pl}`, ex: PL_EX };
  const out = [
    { ...base, t: 'type', key: `gen-pl|${w.id}|type`, q: `Scrie pluralul: <b>one ${w.en}</b> → two _____ <span class="muted">(${w.ro})</span>`, a: [pl] },
    { ...base, t: 'mc', key: `gen-pl|${w.id}|mc`, q: `Care e pluralul corect? <b>one ${w.en}</b> → two … <span class="muted">(${w.ro})</span>`, opts: [pl, ...wrongPlurals(w, pl)], a: [pl] },
  ];
  if (pl !== w.en) out.push({ ...base, t: 'type', key: `gen-pl|${w.id}|sg`, q: `Scrie singularul: <b>two ${pl}</b> → one _____ <span class="muted">(${w.ro})</span>`, a: [w.en], say: w.en });
  return out;
}
export const pluralItems = (n = 6) => pick(countable(), n).map((w) => one(pluralForms(w)));

// prezentul: he/she/it + -s, negația cu doesn't, întrebarea cu Does, be
const SUBJ3 = ['he', 'she', 'it', 'my sister', 'Tom'];
const SUBJ = ['I', 'you', 'we', 'they', 'my parents'];
const BE = [['I', 'am'], ['you', 'are'], ['he', 'is'], ['she', 'is'], ['we', 'are'], ['they', 'are'], ['it', 'is']];
const beForms = () => BE.map(([p, f]) => ({ t: 'type', rule: 'gen-conj', vinf: 'be', key: `gen-conj|be|${p}`, q: `Completează cu <b>be</b> (a fi):<br><span class="big">${p} _____ …</span>`, a: [f], say: `${p} ${f}`, ex: 'I am · you are · he/she/it is · we are · they are' }));
function verbForms(v) {
  const p = one(SUBJ3), q = one(SUBJ), ro = `<b>${v.base}</b> <span class="muted">(${v.ro})</span>`, s = C.s3(v);
  const it = (k, kind, gap, a, say, ex) => ({ t: 'type', rule: 'gen-conj', vinf: v.base, key: `gen-conj|${v.base}|${k}`, q: `${kind} · ${ro}:<br><span class="big">${gap}</span>`, a, say, ex });
  return [
    it('s3', 'Present Simple', `${p} _____`, [s], `${p} ${s}`, `La he/she/it verbul primește -s: ${p} ${s}. (-es după s, sh, ch, x, o; consoană + y → -ies; have → has)`),
    it('base', 'Present Simple', `${q} _____`, [v.base], `${q} ${v.base}`, `Doar la he/she/it apare -s. ${q} ${v.base}.`),
    it('neg', 'Negativ', `${p} _____`, [`doesn't ${v.base}`, `does not ${v.base}`], `${p} doesn't ${v.base}`, `Negația: doesn't + forma de bază (fără -s!): ${p} doesn't ${v.base}.`),
    it('q', 'Întrebare', `_____ ${p} ${v.base}?`, ['Does', 'does'], `Does ${p} ${v.base}?`, `Întrebarea la he/she/it: Does + subiect + forma de bază: Does ${p} ${v.base}?`),
  ];
}
export function conjForms(base) {
  if (base === 'be') return beForms();
  const v = C.VERB[base]; return v ? verbForms(v) : [];
}
export function conjItems(n = 8, levels = ['A1']) {
  const verbs = shuffle(C.VERBS.filter((v) => levels.includes(v.level) && C.forTenses(v) && v.base !== 'be'));
  return Array.from({ length: n }, (_, i) => {
    const r = Math.random();
    if (r < 0.2 || !verbs.length) return one(beForms());
    return verbForms(verbs[i % verbs.length])[r < 0.6 ? 0 : r < 0.75 ? 1 : r < 0.9 ? 2 : 3];
  });
}

export function vocabTypingItem(w) {
  return {
    t: 'type', rule: 'vocab', wid: w.id,
    q: `Scrie în engleză${w.type === 'v' ? ' (verbul)' : ''}:<br><span class="big">${w.ro}</span>${w.sense ? ` <span class="muted">(${w.sense})</span>` : ''}`,
    a: answersOf(w), say: w.en, hint: hintOf(w.en),
    ex: w.ex ? `${w.ex} — ${w.exRo}` : '',
  };
}

export function hintOf(s) {
  return s.split(' ').map((p) => p[0] + p.slice(1).replace(/[^\s'’-]/g, '·')).join(' ');
}
