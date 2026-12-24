// Generator de exerciții suplimentare (offline), pe baza cuvintelor învățate.
import { WORDS, pluralOf, isUnc, isPlOnly, answersOf } from './data.js';
import { anOf } from './check.js';
import * as C from './conj.js';
import { S } from './store.js';

export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

export function learnedWords() {
  const cards = S().cards;
  return WORDS.filter((w) => cards[w.id] && (cards[w.id].reps > 0 || cards[w.id].known));
}
const countable = () => learnedWords().filter((w) => w.type === 'n' && !isUnc(w) && !isPlOnly(w) && /^[a-z]+$/.test(w.en));

// a sau an?
export function articleItems(n = 8) {
  return pick(countable(), n).map((w) => ({
    t: 'mc', rule: 'gen-art', q: `<b>a</b> sau <b>an</b>?<br><span class="big">___ ${w.en}</span> <span class="muted">(${w.ro})</span>`,
    opts: ['a', 'an'], a: [anOf(w.en)], fixedOrder: true, say: `${anOf(w.en)} ${w.en}`,
    ex: 'Contează sunetul, nu litera: an înainte de sunet vocalic (an apple, an hour), a înainte de sunet consonantic (a car, a university, a European).',
  }));
}

export function pluralItems(n = 6) {
  return pick(countable(), n).map((w) => ({
    t: 'type', rule: 'gen-pl', q: `Scrie pluralul: <b>one ${w.en}</b> → two _____ <span class="muted">(${w.ro})</span>`,
    a: [pluralOf(w)], say: `one ${w.en}, two ${pluralOf(w)}`,
    ex: 'De regulă +s. +es după s, ss, sh, ch, x (boxes, watches). Consoană + y → -ies (city → cities). Neregulate: man → men, child → children, person → people, foot → feet.',
  }));
}

// prezentul: he/she/it + -s, negația cu doesn't, întrebarea cu Does, be
const SUBJ3 = ['he', 'she', 'it', 'my sister', 'Tom'];
const SUBJ = ['I', 'you', 'we', 'they', 'my parents'];
export function conjItems(n = 8, levels = ['A1']) {
  const verbs = C.VERBS.filter((v) => levels.includes(v.level) && C.forTenses(v) && !['be'].includes(v.base));
  const out = [];
  for (let k = 0; k < n; k++) {
    const v = verbs[Math.floor(Math.random() * verbs.length)];
    const r = Math.random();
    if (r < 0.2) { // be
      const all = [['I', 'am'], ['you', 'are'], ['he', 'is'], ['she', 'is'], ['we', 'are'], ['they', 'are'], ['it', 'is']];
      const [p, f] = all[Math.floor(Math.random() * all.length)];
      out.push({ t: 'type', rule: 'gen-conj', q: `Completează cu <b>be</b> (a fi):<br><span class="big">${p} _____ …</span>`, a: [f], say: `${p} ${f}`, ex: 'I am · you are · he/she/it is · we are · they are' });
    } else if (r < 0.6) {
      const p = SUBJ3[Math.floor(Math.random() * SUBJ3.length)];
      out.push({ t: 'type', rule: 'gen-conj', q: `Present Simple · <b>${v.base}</b> <span class="muted">(${v.ro})</span>:<br><span class="big">${p} _____</span>`, a: [C.s3(v)], say: `${p} ${C.s3(v)}`,
        ex: `La he/she/it verbul primește -s: ${p} ${C.s3(v)}. (-es după s, sh, ch, x, o; consoană + y → -ies; have → has)` });
    } else if (r < 0.75) {
      const p = SUBJ[Math.floor(Math.random() * SUBJ.length)];
      out.push({ t: 'type', rule: 'gen-conj', q: `Present Simple · <b>${v.base}</b> <span class="muted">(${v.ro})</span>:<br><span class="big">${p} _____</span>`, a: [v.base], say: `${p} ${v.base}`,
        ex: `Doar la he/she/it apare -s. ${p} ${v.base}.` });
    } else if (r < 0.9) {
      const p = SUBJ3[Math.floor(Math.random() * SUBJ3.length)];
      out.push({ t: 'type', rule: 'gen-conj', q: `Negativ · <b>${v.base}</b> <span class="muted">(${v.ro})</span>:<br><span class="big">${p} _____</span>`, a: [`doesn't ${v.base}`, `does not ${v.base}`], say: `${p} doesn't ${v.base}`,
        ex: `Negația: doesn't + forma de bază (fără -s!): ${p} doesn't ${v.base}.` });
    } else {
      const p = SUBJ3[Math.floor(Math.random() * SUBJ3.length)];
      out.push({ t: 'type', rule: 'gen-conj', q: `Întrebare · <b>${v.base}</b> <span class="muted">(${v.ro})</span>:<br><span class="big">_____ ${p} ${v.base}?</span>`, a: ['Does', 'does'], say: `Does ${p} ${v.base}?`,
        ex: `Întrebarea la he/she/it: Does + subiect + forma de bază: Does ${p} ${v.base}?` });
    }
  }
  return out;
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
