// Compararea a ceea ce a spus elevul (recunoaștere vocală) cu propoziția-țintă: cuvânt cu cuvânt.
const NUM = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 20: 'twenty' };
const CONTR = { "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "he's": 'he is', "she's": 'she is', "that's": 'that is', "there's": 'there is', "what's": 'what is', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "it'll": 'it will', "i'd": 'i would', "you'd": 'you would', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "can't": 'can not', "cannot": 'can not', "won't": 'will not', "wouldn't": 'would not', "couldn't": 'could not', "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "let's": 'let us' };
// GB/US: aceeași rostire → același cuvânt
const SP = [[/our\b/g, 'or'], [/ise(s|d)?\b/g, 'ize$1'], [/tre\b/g, 'ter'], [/ll(ed|ing)\b/g, 'l$1']];
export function words(s) {
  const t = String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' -]+/g, ' ').replace(/-/g, ' ');
  const out = [];
  for (let w of t.split(/\s+/)) {
    w = w.replace(/^'+|'+$/g, ''); if (!w) continue;
    if (NUM[w]) w = NUM[w];
    const c = CONTR[w]; if (c) { out.push(...c.split(' ')); continue; }
    w = w.replace(/'s$/, '').replace(/'/g, '');
    for (const [re, r] of SP) w = w.replace(re, r);
    out.push(w);
  }
  return out;
}
// aliniere (cea mai lungă subsecvență comună) → ce cuvinte din țintă au fost spuse
function align(target, said) {
  const n = target.length, m = said.length;
  const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = target[i] === said[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const hit = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (target[i] === said[j]) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
  return { hit, extra: m - hit.filter(Boolean).length };
}
// tokens: cuvintele țintei, așa cum sunt scrise, fiecare cu ok true/false; score 0–100
export function compareSpeech(target, matches) {
  const raw = String(target || '').split(/\s+/).filter(Boolean);
  const norm = raw.map((w) => words(w));
  const flat = norm.flat();
  let best = null;
  for (const said of (Array.isArray(matches) ? matches : [matches])) {
    const sw = words(said); if (!flat.length) break;
    const { hit, extra } = align(flat, sw);
    const ok = hit.filter(Boolean).length;
    const score = Math.round(100 * Math.max(0, ok - Math.max(0, extra - 1) * 0.5) / flat.length);
    if (!best || score > best.score) {
      let k = 0; const tokens = raw.map((w, i) => { const part = hit.slice(k, k + norm[i].length); k += norm[i].length; return { w, ok: part.length ? part.every(Boolean) : true }; });
      best = { score: Math.max(0, Math.min(100, score)), tokens, said };
    }
  }
  return best || { score: 0, tokens: raw.map((w) => ({ w, ok: false })), said: '' };
}
