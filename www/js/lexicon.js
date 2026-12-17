// Dicționar pentru lectură: formă din text → cuvinte din vocabular (fără AI).
// Recunoaște pluralul, -s/-ed/-ing, comparativele, verbele neregulate și contracțiile.
import { WORDS, plural } from './data.js';
import * as C from './conj.js';

let IDX = null;
const FW = [
  ['the', 'articolul hotărât (-ul, -a, -i, -le) — același pentru toate genurile și pentru plural'],
  ['a an', 'articolul nehotărât: un / o (an înainte de sunet vocalic)'],
  ['I me my mine myself', 'eu / pe mine, mie / meu / al meu / eu însumi'], ['you your yours yourself yourselves', 'tu, voi, dumneavoastră / tău, vostru'],
  ['he him his himself', 'el / pe el, lui / său (al lui)'], ['she her hers herself', 'ea / pe ea, ei / său (al ei)'],
  ['it its itself', 'el, ea (lucruri, animale) / său'], ['we us our ours ourselves', 'noi / pe noi, nouă / nostru'],
  ['they them their theirs themselves', 'ei, ele / pe ei, lor / lor (al lor)'],
  ['am is are was were be been being', 'a fi: sunt, este, sunt / era, erau / fost'], ['do does did done', 'a face / verb auxiliar (întrebări, negații)'],
  ['have has had', 'a avea / auxiliar (have done = am făcut)'], ['will', 'va (viitor)'], ['would', 'ar (condițional)'], ['can could', 'a putea / ar putea'],
  ['must', 'trebuie'], ['should', 'ar trebui'], ['may might', 'poate (posibilitate) / a avea voie'], ['shall', 'să (propuneri: Shall we…?)'],
  ['not', 'nu'], ['no', 'nu / niciun'], ['yes', 'da'], ['and', 'și'], ['but', 'dar'], ['or', 'sau'], ['because', 'pentru că'], ['so', 'deci / așa de'],
  ['if', 'dacă'], ['when', 'când'], ['that', 'că / acel, acea / care'], ['this these', 'acest, această / acești, aceste'], ['those', 'acei, acele'],
  ['what', 'ce'], ['who whom whose', 'cine / pe cine / al cui'], ['which', 'care'], ['where', 'unde'], ['why', 'de ce'], ['how', 'cum'],
  ['there', 'acolo / there is = există, este'], ['here', 'aici'], ['in', 'în'], ['on', 'pe / în (zile)'], ['at', 'la'], ['to', 'la, spre / să (+ verb)'],
  ['of', 'de, al'], ['for', 'pentru / de (durată: for 2 years)'], ['from', 'de la, din'], ['with', 'cu'], ['without', 'fără'], ['about', 'despre / cam'],
  ['by', 'de către / lângă / până la'], ['into', 'în (spre interior)'], ['up', 'sus'], ['down', 'jos'], ['out', 'afară'], ['off', 'oprit / de pe'],
  ['very', 'foarte'], ['too', 'prea / și (la final)'], ['also', 'de asemenea'], ['only', 'doar'], ['just', 'tocmai / doar'], ['still', 'încă'],
  ['already', 'deja'], ['yet', 'încă (în negații) / deja (în întrebări)'], ['some', 'niște, câțiva'], ['any', 'vreun, niciun (în negații), orice'],
  ['all', 'toți, toate'], ['every', 'fiecare'], ['many', 'mulți (numărabile)'], ['much', 'mult (nenumărabile)'], ['more', 'mai mult'], ['most', 'cel mai mult'],
  ['than', 'decât'], ['as', 'ca, cât / în timp ce'], ['then', 'apoi / atunci'], ['now', 'acum'], ['again', 'din nou'], ['never', 'niciodată'],
  ['always', 'mereu'], ['often', 'des'], ['one', 'unu / unul'], ['other another', 'alt / altul'], ['each', 'fiecare'], ['own', 'propriu'],
];
// contracții: forma din text → explicația
const CONTR = {
  "i'm": 'I am = eu sunt', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is / he has', "she's": 'she is / she has',
  "it's": 'it is / it has (≠ its = său)', "that's": 'that is', "there's": 'there is = există', "what's": 'what is', "who's": 'who is (≠ whose)',
  "where's": 'where is', "let's": 'let us = hai să', "i've": 'I have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'll": 'I will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "it'll": 'it will', "we'll": 'we will', "they'll": 'they will',
  "i'd": 'I would / I had', "you'd": 'you would / you had', "he'd": 'he would / he had', "she'd": 'she would / she had', "we'd": 'we would / we had', "they'd": 'they would / they had',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "won't": 'will not', "wouldn't": 'would not', "can't": 'cannot = nu pot', "couldn't": 'could not',
  "shouldn't": 'should not', "mustn't": 'must not = nu ai voie', "needn't": 'need not = nu e nevoie', "mightn't": 'might not',
};
const low = (s) => s.toLowerCase().replace(/’/g, "'");
function add(form, entry) {
  if (!form || /\s/.test(form)) return;
  const k = low(form); const a = IDX.get(k) || [];
  if (!a.includes(entry)) a.push(entry);
  IDX.set(k, a);
}
const cmp = (b) => {
  if (/e$/.test(b)) return [b + 'r', b + 'st'];
  if (/[^aeiou]y$/.test(b)) return [b.slice(0, -1) + 'ier', b.slice(0, -1) + 'iest'];
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b)) return [b + b.slice(-1) + 'er', b + b.slice(-1) + 'est'];
  return [b + 'er', b + 'est'];
};
function build() {
  IDX = new Map();
  const byInf = new Map();
  for (const w of WORDS) {
    const heads = [w.en, ...w.alts];
    for (const h of heads) {
      if (/\s/.test(h)) continue; // expresiile cu mai multe cuvinte (phrasal verbs) nu se caută după primul cuvânt
      add(h, w);
      if (w.type === 'n') {
        add(plural(h), w); add(h + "'s", w);
        for (const f of w.forms) if (/^pl\. /.test(f)) add(f.slice(4), w);
      } else if (w.type === 'v') {
        byInf.set(h, w);
        const v = C.VERB[h] || { base: h, past: [], pp: [] };
        add(C.s3(v), w); add(C.ing(v), w);
        for (const f of [...(v.past || []), ...(v.pp || []), ...w.forms]) add(f, w);
        if (!C.VERB[h]) { add(h.replace(/e$/, '') + 'ed', w); add(h.replace(/([^aeiou])y$/, '$1i') + 'ed', w); }
      } else if (w.pos === 'adj' && /^[a-z]+$/.test(h)) {
        for (const f of w.forms.length ? w.forms : cmp(h)) add(f, w);
        add(h + 'ly', w); add(h.replace(/y$/, 'i') + 'ly', w);
      }
    }
  }
  // cuvinte gramaticale frecvente + contracții
  for (const [forms, ro] of FW) { const e = { en: forms.split(' ')[0], ro, fw: true, forms }; for (const f of forms.split(' ')) add(f, e); }
  for (const [c, ro] of Object.entries(CONTR)) add(c, { en: c, ro, fw: true, forms: 'contracție' });
  // formele verbelor din motorul de conjugare (neregulate + regulate)
  for (const v of C.VERBS) {
    const w = byInf.get(v.base) || { en: v.base, ro: v.ro, level: v.level, type: 'v', verb: v };
    for (const f of [v.base, C.s3(v), C.ing(v), ...v.past, ...v.pp]) add(f, w);
  }
}
// tokenizare: cuvinte (cu apostrof și cratimă) și restul
export function tokens(text) { return text.match(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*|[^A-Za-z]+/g) || []; }
export const isWord = (t) => /^[A-Za-z]/.test(t);
export function lookup(token) {
  if (!IDX) build();
  const k = low(token);
  if (IDX.has(k)) return IDX.get(k).slice().sort((a, b) => /\s/.test(a.en) - /\s/.test(b.en));
  // genitivul saxon: Anna's → Anna
  if (/'s$/.test(k) && IDX.has(k.slice(0, -2))) return IDX.get(k.slice(0, -2));
  // rezervă: îndepărtăm terminații frecvente
  for (const e of ['ing', 'ed', 'es', 's', 'er', 'est', 'ly', 'd']) {
    if (k.length > e.length + 2 && k.endsWith(e)) {
      const b = k.slice(0, -e.length);
      for (const c of [b, b + 'e', b.replace(/i$/, 'y'), b.replace(/(.)\1$/, '$1')]) if (IDX.has(c)) return IDX.get(c);
    }
  }
  return [];
}
