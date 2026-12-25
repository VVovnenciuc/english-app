// Încurajări concrete: comparația cu tine însuți, nu laude generale.
import { dayKey } from './store.js';

const P = (x) => Math.round(x * 100);

// „1 cuvânt”, „12 cuvinte”, „340 de cuvinte”
export function count(n, one, many) {
  if (n === 1) return `1 ${one}`;
  const r = n % 100;
  return `${n} ${n === 0 || (r >= 1 && r <= 19) ? '' : 'de '}${many}`;
}

// scorul de acum față de data trecută (0–1); prev lipsă = prima încercare
export function compareScore(score, prev, best) {
  if (prev === undefined || prev === null) return '';
  const a = P(prev), b = P(score);
  if (b > a) return `📈 De la ${a}% data trecută la ${b}% acum${best !== undefined && b > P(best) ? ' — cel mai bun rezultat al tău' : ''}.`;
  if (b === a) return `Același scor ca data trecută: ${b}%.`;
  return `Data trecută ai avut ${a}%. Cel mai bun rezultat al tău rămâne ${Math.max(P(best ?? prev), b)}%.`;
}

// cea mai bună și cea mai slabă parte dintr-un examen: { reading: 72, … }
export function bestAndWorst(sec) {
  const e = Object.entries(sec).sort((a, b) => b[1] - a[1]);
  return { best: e[0][0], worst: e[e.length - 1][0] };
}

// ultima zi activă înainte de azi și câte zile întregi au trecut fără învățat
export function daysAway(days, isActive, dayKey, now = Date.now()) {
  const last = Object.keys(days).filter((k) => k < dayKey(now) && isActive(days[k])).sort().pop();
  if (!last) return 0;
  return Math.max(0, Math.round((new Date(dayKey(now) + 'T12:00:00') - new Date(last + 'T12:00:00')) / 864e5) - 1);
}

// linkul pentru sugestii: email (cu versiunea și nivelul completate) sau GitHub Issues
export function feedbackLink(contact, kind, info) {
  const subject = `VV English – ${kind}`;
  const body = `\n\n\n—\n${info}`;
  const enc = encodeURIComponent;
  return contact.email ? `mailto:${contact.email}?subject=${enc(subject)}&body=${enc(body)}` : `${contact.issues}?title=${enc(subject)}&body=${enc(body)}`;
}

// Verdictul „ești pregătit pentru examen?”: media ultimelor rezultate, câte unul pe simulare.
// La Cambridge nota de trecere înseamnă cam 60% din total; aici cerem o rezervă, fiindcă la examenul real ai emoții și timp fix.
export const READY = { total: 75, part: 65, pass: 60 };
export function readiness(hist, level, tests = 2) {
  const last = new Map(); // simularea → ultimul rezultat (rezultatele vechi, fără `test`, sunt de la simularea 1)
  for (const e of hist) if (e.level === level) last.set(e.test || 0, e);
  const done = last.size;
  if (!done) return { v: 'none', done };
  const avg = (l) => Math.round(l.reduce((a, b) => a + b, 0) / l.length);
  const res = [...last.values()];
  // Speaking a intrat în simulări mai târziu: o probă se socotește doar din rezultatele care o au
  const keys = [...new Set(res.flatMap((e) => Object.keys(e.sec)))];
  const sec = Object.fromEntries(keys.map((k) => [k, avg(res.filter((e) => e.sec[k] !== undefined).map((e) => e.sec[k]))]));
  const total = avg(Object.values(sec));
  const { worst } = bestAndWorst(sec);
  const safe = total >= READY.total && sec[worst] >= READY.part;
  const v = total < READY.pass ? 'not' : safe ? (done >= tests ? 'ready' : 'confirm') : 'close';
  return { v, done, sec, total, worst };
}

// ---------------------------------------------------------------- calculele pentru ecranele de felicitare
const keyAgo = (i, now) => { const d = new Date(now); d.setDate(d.getDate() - i); return dayKey(d.getTime()); };
// Suma pe zilele [from, from + n), numărate înapoi de azi (0 = azi).
export function period(days, n, from = 0, now = Date.now()) {
  const r = { sec: 0, ok: 0, bad: 0, newc: 0, active: 0 };
  for (let i = from; i < from + n; i++) {
    const d = days[keyAgo(i, now)]; if (!d) continue;
    r.sec += d.time || 0; r.ok += d.ok || 0; r.bad += d.bad || 0; r.newc += d.newc || 0;
    if (d.time >= 60) r.active++;
  }
  return r;
}
export const accOf = (p) => (p.ok + p.bad ? Math.round(100 * p.ok / (p.ok + p.bad)) : null);
// Cu cât a crescut precizia față de perioada dinainte; null dacă nu a crescut sau sunt prea puține răspunsuri.
export function accGain(days, n, now = Date.now()) {
  const a = period(days, n, 0, now), b = period(days, n, n, now);
  if (a.ok + a.bad < 30 || b.ok + b.bad < 30) return null;
  const g = accOf(a) - accOf(b); return g > 0 ? g : null;
}
// Câte cuvinte știa acum ~30 de zile: din instantaneul zilei sau, dacă lipsește, din cuvintele noi adăugate între timp.
export function wordsMonthAgo(days, wordsNow, now = Date.now()) {
  const first = keyAgo(29, now);
  if (!Object.keys(days).some((k) => k <= first)) return null;
  for (let i = 29; i <= 36; i++) { const w = days[keyAgo(i, now)]?.words; if (w !== undefined) return w; }
  return Math.max(0, wordsNow - period(days, 30, 0, now).newc);
}
export const duration = (sec) => { const m = Math.round(sec / 60); return m >= 120 ? count(Math.round(m / 60), 'oră', 'ore') : `${m} min`; };
