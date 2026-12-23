// Conținut suplimentar pe lecții: regula pe scurt, greșeala tipică, exemple și exerciții în plus.
// Format (data/extra_<nivel>.js), un rând = un element:
//   @id lecție|regula pe scurt|greșit|corect
//   =exemplu în engleză|traducere
//   ?întrebare cu răspuns scris|răspuns//alt răspuns|explicație (opțional)
//   *întrebare cu variante|corect|greșit 1|greșit 2|explicație (opțional)
const cut = (s) => s.split(/\|(?![^{}]*\})/).map((x) => x.trim());

export function parseExtra(text) {
  const out = {}; let cur = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim(); if (!line) continue;
    const p = cut(line.slice(1));
    if (line[0] === '@') { cur = out[p[0]] = { rule: p[1], bad: p[2], good: p[3], examples: [], items: [] }; continue; }
    if (!cur) throw new Error('extra: rând fără lecție: ' + line);
    if (line[0] === '=') cur.examples.push({ en: p[0], ro: p[1] });
    else if (line[0] === '?') cur.items.push({ t: 'type', q: p[0], a: p[1].split('//').map((x) => x.trim()), ex: p[2] || '' });
    else if (line[0] === '*') cur.items.push({ t: 'mc', q: p[0], opts: p.slice(1, 4), a: [p[1]], ex: p[4] || '' });
    else throw new Error('extra: rând necunoscut: ' + line);
  }
  return out;
}
