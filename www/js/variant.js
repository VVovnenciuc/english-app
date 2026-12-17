// Engleza britanică (GB) sau americană (US): în conținut, {GB|US} marchează variantele.
// Varianta aleasă se citește din setări la pornire (schimbarea ei repornește aplicația).
export const KEY = 'english_state_v1';
let cur = 'GB';
try { cur = JSON.parse(globalThis.localStorage?.getItem(KEY) || '{}')?.settings?.variant || 'GB'; } catch (e) { /* implicit GB */ }
export const VARIANT = cur === 'US' ? 'US' : 'GB';
const RE = /\{([^|{}]*)\|([^|{}]*)\}/g;
export const hasVar = (s) => typeof s === 'string' && /\{[^|{}]*\|[^|{}]*\}/.test(s);
// textul în varianta aleasă
export function V(s, v = VARIANT) { return typeof s === 'string' ? s.replace(RE, (m, gb, us) => (v === 'US' ? us : gb)) : s; }
// ambele variante (prima = cea aleasă)
export function alts(s) { if (typeof s !== 'string') return [s]; const a = V(s), b = V(s, VARIANT === 'US' ? 'GB' : 'US'); return a === b ? [a] : [a, b]; }
// aplică varianta pe tot conținutul; în listele de răspunsuri („a”) păstrează ambele variante
export function localize(x) {
  if (typeof x === 'string') return V(x);
  if (Array.isArray(x)) return x.map(localize);
  if (x && typeof x === 'object') {
    for (const k of Object.keys(x)) {
      if (k === 'a' && Array.isArray(x[k])) x[k] = [...new Set(x[k].flatMap((y) => (typeof y === 'string' ? alts(y) : [y])))];
      else x[k] = localize(x[k]);
    }
  }
  return x;
}
