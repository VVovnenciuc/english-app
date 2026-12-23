// Domeniile de vocabular specific, bifate de fiecare utilizator. Vocabularul general e mereu activ.
// Un domeniu nou = un fișier domain_<id>.js (formatul e descris în domain_med.js) + o linie aici.
import itA1 from './vocab_it_a1.js';
import itA2 from './vocab_it_a2.js';
import itB1 from './vocab_it_b1.js';
import itB2 from './vocab_it_b2.js';
import itC1 from './vocab_it_c1.js';
import med from './domain_med.js';
import biz from './domain_biz.js';
import fin from './domain_fin.js';
import law from './domain_law.js';
import eng from './domain_eng.js';
import con from './domain_con.js';
import tur from './domain_tur.js';
import mkt from './domain_mkt.js';
import edu from './domain_edu.js';
import log from './domain_log.js';

export const DOMAINS = [
  { id: 'it', icon: '💻', name: 'IT', sub: 'software, cloud, securitate, IA' },
  { id: 'med', icon: '🩺', name: 'Medicină și îngrijire', sub: 'spital, boli, tratamente, îngrijirea bolnavilor' },
  { id: 'biz', icon: '📈', name: 'Afaceri și management', sub: 'firme, ședințe, negociere, strategie' },
  { id: 'fin', icon: '💶', name: 'Finanțe și contabilitate', sub: 'bănci, taxe, bilanț, investiții' },
  { id: 'law', icon: '⚖️', name: 'Drept', sub: 'tribunal, contracte, infracțiuni' },
  { id: 'eng', icon: '⚙️', name: 'Inginerie și producție', sub: 'scule, utilaje, fabrică, electricitate' },
  { id: 'con', icon: '🏗️', name: 'Construcții și arhitectură', sub: 'șantier, materiale, instalații, proiectare' },
  { id: 'tur', icon: '🏨', name: 'Turism și ospitalitate', sub: 'hotel, restaurant, bucătărie, excursii' },
  { id: 'mkt', icon: '📣', name: 'Marketing și vânzări', sub: 'reclamă, magazin, clienți, online' },
  { id: 'edu', icon: '🎓', name: 'Educație', sub: 'școală, predare, evaluare' },
  { id: 'log', icon: '🚚', name: 'Transport și logistică', sub: 'șofer, depozit, vamă, livrări' },
];

// fișierele domain_*: textul fiecărui nivel (după „@B1”) devine o sursă de vocabular
const split = (d) => d.text.split(/^@/m).slice(1).map((part) => {
  const nl = part.indexOf('\n');
  return { level: part.slice(0, nl).trim(), pack: 'd', dom: d.id, text: `#${DOMAINS.find((x) => x.id === d.id).name}\n${part.slice(nl + 1)}` };
});
// IT: cuvintele A1–A2 (computer, password…) sunt vocabular general; de la B1 sunt specifice domeniului.
export const DOMAIN_SOURCES = [
  { ...itA1, dom: 'it', general: true }, { ...itA2, dom: 'it', general: true },
  ...[itB1, itB2, itC1].map((s) => ({ ...s, dom: 'it' })),
  ...[med, biz, fin, law, eng, con, tur, mkt, edu, log].flatMap(split),
];
