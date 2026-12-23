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

// Texte în format compact (data/texts2_<nivel>.js), blocuri separate cu un rând „~”:
//   #id|capitol|tip|titlu  →  textul englez  ~  traducerea  ~  întrebări și dictare:
//   T / F propoziție|traducere · M întrebare|traducere|corect|greșit 1|greșit 2 · D propoziție de dictare (exact ca în text)
export function parseTexts(text) {
  return text.split(/\n(?=#)/).map((x) => x.trim()).filter(Boolean).map((block) => {
    const [head, ...rest] = block.split('\n');
    const [id, ch, kind, title] = cut(head.slice(1));
    const [en, ro, tasks] = rest.join('\n').split(/\n~\n/).map((x) => x.trim());
    const q = [], dict = [];
    for (const line of tasks.split('\n')) {
      const p = cut(line.slice(2));
      if (line.startsWith('T ')) q.push(['tf', p[0], p[1], true]);
      else if (line.startsWith('F ')) q.push(['tf', p[0], p[1], false]);
      else if (line.startsWith('M ')) q.push(['mc', p[0], p[1], p.slice(2)]);
      else if (line.startsWith('D ')) dict.push(line.slice(2).trim());
      else throw new Error('texte: rând necunoscut în ' + id + ': ' + line);
    }
    return { id, ch, level: ch.slice(2, 4).toUpperCase(), kind, title, en, ro, q, dict };
  });
}
