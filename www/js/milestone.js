// Încurajări concrete: comparația cu tine însuți, nu laude generale.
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
  const sec = Object.fromEntries(Object.keys(res[0].sec).map((k) => [k, avg(res.map((e) => e.sec[k] ?? 0))]));
  const total = avg(Object.values(sec));
  const { worst } = bestAndWorst(sec);
  const safe = total >= READY.total && sec[worst] >= READY.part;
  const v = total < READY.pass ? 'not' : safe ? (done >= tests ? 'ready' : 'confirm') : 'close';
  return { v, done, sec, total, worst };
}
