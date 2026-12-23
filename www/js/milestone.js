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
