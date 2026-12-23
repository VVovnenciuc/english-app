// Verificarea vocabularului RO → EN: treci prin tot vocabularul (scrii cuvântul în engleză),
// marchezi ce știi sigur, iar ce greșești intră la învățare / repetare. Apoi exersezi doar necunoscutele.
import * as St from './store.js';
import { schedule } from './fsrs.js';
import { check } from './check.js';
import { WORDS, WORD_CH, answersOf } from './data.js';
import { inPack } from './domains.js';

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];

// starea: id -> { r: 'ok' | 'bad', t, n (încercări), err (greșeli) }
export function vc() { const s = St.S(); return s.vcheck || (s.vcheck = {}); }

export function vcPool(level = 'all', pack = 'all') {
  return WORDS.filter((w) => (level === 'all' || w.level === level) && inPack(w, pack))
    .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || (WORD_CH[a.id] ?? 999) - (WORD_CH[b.id] ?? 999) || a.order - b.order);
}
const isKnown = (id) => !!St.S().cards[id]?.known;
// încă neverificate (cele „știute sigur” se sar: sunt deja știute)
export function vcTodo(list) { const v = vc(); return list.filter((w) => !v[w.id] && !isKnown(w.id)); }
// greșite la verificare și încă nemarcate „știute sigur”
export function vcUnknown(list) { const v = vc(); return list.filter((w) => v[w.id]?.r === 'bad' && !isKnown(w.id)); }
export function vcStats(list) {
  const v = vc(); let ok = 0, bad = 0, known = 0, todo = 0;
  for (const w of list) {
    if (isKnown(w.id)) known++;
    else if (v[w.id]?.r === 'bad') bad++;
    else if (v[w.id]) ok++;
    else todo++;
  }
  return { total: list.length, known, ok, bad, todo, done: list.length - todo };
}

// Verifică răspunsul; un sinonim (alt cuvânt cu aceeași traducere) e „aproape corect”.
// Traducerile pot avea mai multe sinonime („a fi falit, a nu avea niciun ban”): e destul unul comun.
const senses = (s) => String(s || '').toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[,;]/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
export function vcCheck(w, given) {
  const r = check(given, answersOf(w));
  if (r.res !== 'wrong') return r;
  const mine = new Set(senses(w.ro));
  const syn = WORDS.filter((x) => x.id !== w.id && senses(x.ro).some((s) => mine.has(s)));
  for (const x of syn) {
    if (check(given, answersOf(x)).res === 'ok') return { res: 'almost', expected: w.en, why: `Și „${x.en}” înseamnă „${senses(x.ro).find((s) => mine.has(s))}”, dar aici se căuta „${w.en}”.`, syn: true };
  }
  return r;
}

// Notează rezultatul. how: 'sure' (știu sigur → nu mai apare la repetare),
// 'review' (corect, dar îl pun la repetare), 'bad' (greșit → la învățare / repetare curând).
export function vcRecord(id, how) {
  const v = vc(); const e = v[id] || { n: 0, err: 0 };
  e.n++; e.t = Date.now();
  const c = St.card(id);
  if (how === 'bad') {
    e.r = 'bad'; e.err++;
    if (c?.known) St.markKnown(id, false);
    const base = St.card(id);
    St.setCard(id, schedule(base?.reps ? base : null, 1));
  } else {
    e.r = 'ok';
    if (how === 'sure') St.markKnown(id);
    else {
      if (c?.known) St.markKnown(id, false);
      const base = St.card(id);
      St.setCard(id, schedule(base?.reps ? base : null, 3));
    }
  }
  v[id] = e; St.save();
}

// Repornește verificarea pentru o listă de cuvinte (nu atinge repetările / „știute sigur”).
export function vcReset(list) { const v = vc(); for (const w of list) delete v[w.id]; St.save(); }
