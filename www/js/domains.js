// Domenii de vocabular: ce e activ și cum se amestecă cuvintele domeniilor cu vocabularul general.
import { DOMAINS } from '../data/domains.js';
import { settings } from './store.js';

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
export { DOMAINS };
export const DOM = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));
export const domOn = (id) => settings().packs[id] === true;
export const activeDomains = () => DOMAINS.filter((d) => domOn(d.id));
// vocabularul general e mereu activ; un cuvânt specific, doar dacă e bifat (cel puțin) unul dintre domeniile lui
export const wordOn = (w) => !w.dom || w.doms.some(domOn);
// filtrul din liste: 'all' = ce învață utilizatorul, 'daily' = doar general, altfel id-ul domeniului
export const inPack = (w, pack = 'all') => (pack === 'all' ? wordOn(w) : pack === 'daily' ? !w.dom : w.doms.includes(pack));
export const tagOf = (w) => (w.dom ? `${DOM[w.dom].icon} ${DOM[w.dom].name}` : w.topic);

// Cuvintele noi: din fiecare 100, `share` vin din domeniile bifate (pe rând din fiecare domeniu), restul din general.
// Domeniile nu o iau înaintea nivelului: cel mult nivelul la care ești la vocabularul general (minimum A2).
export function mixNew(general, special, share, doms) {
  const li = (w) => LEVEL_ORDER.indexOf(w.level);
  const cap = general.length ? Math.max(1, li(general[0])) : 9;
  const queues = doms.map(() => []); const later = [];
  for (const w of special) {
    if (li(w) > cap) { later.push(w); continue; }
    // un cuvânt comun mai multor domenii intră în coada cea mai scurtă
    const mine = doms.map((d, i) => i).filter((i) => w.doms.includes(doms[i]));
    queues[mine.reduce((a, b) => (queues[b].length < queues[a].length ? b : a))].push(w);
  }
  const dom = [];
  for (let i = 0; queues.some((q) => i < q.length); i++) for (const q of queues) if (i < q.length) dom.push(q[i]);
  const out = []; let acc = 0, g = 0, s = 0;
  while (g < general.length || s < dom.length) {
    acc += share;
    if ((acc >= 100 && s < dom.length) || g >= general.length) { out.push(dom[s++]); acc -= 100; } else out.push(general[g++]);
  }
  return [...out, ...later];
}
