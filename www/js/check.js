// Verificarea răspunsurilor tastate (engleză): contracții, ortografie GB/US, a/an, majuscule.

export function norm(s) {
  return String(s || '')
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/[éèê]/g, 'e').replace(/[ÉÈÊ]/g, 'E') // café = cafe
    .replace(/[„“”"«»]/g, '')
    .replace(/(^|\s)'|'(\s|$)/g, '$1$2') // ghilimele simple, nu apostrof
    .replace(/[.,!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// ortografie britanică → americană (ambele sunt corecte)
const GBUS = {
  colour: 'color', colours: 'colors', coloured: 'colored', colourful: 'colorful', favourite: 'favorite', favourites: 'favorites', favour: 'favor',
  neighbour: 'neighbor', neighbours: 'neighbors', neighbourhood: 'neighborhood', flavour: 'flavor', honour: 'honor', humour: 'humor', labour: 'labor',
  behaviour: 'behavior', harbour: 'harbor', rumour: 'rumor', centre: 'center', centres: 'centers', theatre: 'theater', theatres: 'theaters',
  metre: 'meter', metres: 'meters', litre: 'liter', litres: 'liters', kilometre: 'kilometer', kilometres: 'kilometers', fibre: 'fiber',
  travelled: 'traveled', travelling: 'traveling', traveller: 'traveler', travellers: 'travelers', cancelled: 'canceled', cancelling: 'canceling',
  labelled: 'labeled', modelling: 'modeling', modelled: 'modeled', programme: 'program', programmes: 'programs', grey: 'gray', catalogue: 'catalog',
  dialogue: 'dialog', analogue: 'analog', defence: 'defense', licence: 'license', offence: 'offense', practise: 'practice', practised: 'practiced',
  practising: 'practicing', tyre: 'tire', tyres: 'tires', jewellery: 'jewelry', aluminium: 'aluminum', mum: 'mom', mums: 'moms', maths: 'math',
  pyjamas: 'pajamas', enrol: 'enroll', fulfil: 'fulfill', skilful: 'skillful', cheque: 'check', storey: 'story', plough: 'plow', cosy: 'cozy',
  learnt: 'learned', dreamt: 'dreamed', spelt: 'spelled', burnt: 'burned', smelt: 'smelled', spoilt: 'spoiled', leant: 'leaned', leapt: 'leaped',
  gotten: 'got', fitted: 'fit', whilst: 'while', amongst: 'among', judgement: 'judgment', ageing: 'aging', sceptical: 'skeptical', mould: 'mold',
};
const ISE = /\b(organi|reali|recogni|apologi|speciali|prioriti|customi|optimi|summari|minimi|categori|finali|memori|critici|visuali|authori|synchroni|normali|initiali|utili|standardi|characteri|familiari|sympathi|moderni|civili|globali|maximi|personali|digiti|emphasi|anal|paraly|cataly)(s)(e|ed|es|ing|ation|ations|er|ers)\b/g;
export function fold(s) {
  return s.toLowerCase().replace(ISE, (m, a, z, e) => a + 'z' + e).replace(/\b[a-z]+\b/g, (w) => GBUS[w] || w);
}
// contracțiile → forma lungă (variante pentru 's = is/has și 'd = would/had)
export function expand(s) {
  let x = s.toLowerCase()
    .replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
    .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/\blet's\b/g, 'let us');
  const S = /\b(it|he|she|that|what|there|here|who|where|how|when|everything|nothing|everyone|someone|this)'s\b/g;
  const out = new Set();
  for (const s1 of ['is', 'has']) for (const d1 of ['would', 'had']) out.add(x.replace(S, `$1 ${s1}`).replace(/'d\b/g, ` ${d1}`));
  return [...out];
}
const loose = (a, b) => { const A = expand(fold(a)), B = new Set(expand(fold(b))); return A.some((x) => B.has(x)); };
const ART = /^(a|an|the|to) /i;
const AN_EXC = /^(hour|honest|honour|honor|heir|herb)/i; // h mut → an
const A_EXC = /^(uni|use|usu|euro|one|once|u[a-z]?e\b|user)/i; // sunet /j/ sau /w/ → a
export function anOf(word) {
  const w = String(word).trim();
  if (AN_EXC.test(w)) return 'an';
  if (A_EXC.test(w)) return 'a';
  return /^[aeiou]/i.test(w) ? 'an' : 'a';
}

function typo(i, a) {
  if (a.length < 4 || i.length !== a.length) return false;
  const d = []; for (let k = 0; k < a.length; k++) if (i[k] !== a[k]) d.push(k);
  // două litere vecine inversate (tabel → table)
  if (d.length === 2 && d[1] === d[0] + 1 && i[d[0]] === a[d[1]] && i[d[1]] === a[d[0]] && a[d[0]] !== ' ' && a[d[1]] !== ' ') return true;
  if (a.length < 5 || d.length !== 1) return false;
  const pos = d[0];
  // nu în terminație (acolo e gramatică: -s, -ed, -ing)
  const end = a.indexOf(' ', pos); const wEnd = end < 0 ? a.length : end;
  return wEnd - pos > 2;
}
// propoziție scrisă cu literă mică la început: acceptat (dar nu „i” în loc de „I” și nu la cuvinte izolate: Monday)
const firstCapOnly = (i, a) => i.slice(1) === a.slice(1) && i[0].toLowerCase() === a[0].toLowerCase()
  && (i[0] !== i[0].toLowerCase() || (a.includes(' ') && !/^I\b/.test(a))); // literă mare pusă de tastatură: mereu OK

// Returnează {res: 'ok'|'almost'|'wrong', why, expected}
export function check(input, answers) {
  const list = (Array.isArray(answers) ? answers : [answers]).filter(Boolean);
  const i = norm(input);
  const expected = list[0] || '';
  if (!i) return { res: 'wrong', why: 'Niciun răspuns.', expected };
  let best = { res: 'wrong', why: '', expected };
  for (const ans of list) {
    const a = norm(ans);
    if (i === a || firstCapOnly(i, a)) return { res: 'ok', expected: ans };
    // contracții (I'm = I am), ortografie GB/US (colour = color); majusculele contează puțin
    if (i.toLowerCase() === a.toLowerCase()) {
      return { res: 'almost', why: 'Atenție la majuscule: I, zilele, lunile, limbile, naționalitățile și numele se scriu cu literă mare.', expected: ans };
    }
    if (loose(i, a)) return { res: 'ok', expected: ans };
    // „a book” / „to work” când se cere doar „book” / „work”
    if (ART.test(i) && !ART.test(a)) {
      const art = i.split(' ')[0].toLowerCase(); const rest = i.slice(art.length + 1);
      if (rest.toLowerCase() === a.toLowerCase() || loose(rest, a)) {
        if ((art === 'a' || art === 'an') && art !== anOf(rest)) return { res: 'almost', why: `Atenție: „${anOf(rest)} ${rest}” (an înainte de sunet vocalic: an apple, an hour; a înainte de consoană: a car, a university).`, expected: ans };
        return { res: 'ok', expected: ans };
      }
    }
    // „a” / „an” greșit în fața unui cuvânt
    const aw = a.split(' '), iw = i.split(' ');
    if (aw.length === iw.length && aw.length >= 2) {
      const k = aw.findIndex((x, j) => x.toLowerCase() !== iw[j].toLowerCase());
      if (k >= 0 && aw.every((x, j) => j === k || x.toLowerCase() === iw[j].toLowerCase()) && ['a', 'an'].includes(aw[k].toLowerCase()) && ['a', 'an'].includes(iw[k].toLowerCase())) {
        best = { res: 'wrong', why: `„${aw[k]}”, nu „${iw[k]}”: an înainte de sunet vocalic (an apple, an hour), a înainte de consoană (a car, a university).`, expected: ans };
        continue;
      }
    }
    // o singură literă greșită în interiorul cuvântului (nu în terminație — acolo e gramatică)
    if (best.res === 'wrong' && !best.why && typo(i.toLowerCase(), a.toLowerCase())) {
      best = { res: 'almost', why: 'Aproape — o literă greșită.', expected: ans };
    }
  }
  return best;
}

export function grade(res) { return res === 'ok' ? 3 : res === 'almost' ? 2 : 1; }

// Dictare: compară propoziția cuvânt cu cuvânt (aliniere tip Levenshtein pe cuvinte).
// Greșelile doar de literă mare/mică sau de ortografie GB/US contează „mici”; contracțiile = forma lungă.
export function dictCheck(input, expected) {
  const raw = (s) => norm(s).replace(/\bcan't\b/gi, 'cannot').replace(/\bwon't\b/gi, 'will not').replace(/n't\b/gi, ' not').replace(/'(m|re|ve|ll)\b/gi, (m, x) => ' ' + { m: 'am', re: 'are', ve: 'have', ll: 'will' }[x.toLowerCase()])
    .replace(/\b(it|he|she|that|what|there|here|who|where|how|when|this)'s\b/gi, '$1 is').replace(/\b(I|you|he|she|it|we|they)'d\b/gi, '$1 would');
  const A = raw(input).split(' ').filter(Boolean), B = raw(expected).split(' ').filter(Boolean);
  const m = A.length, n = B.length;
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  const SOFT = { 'is|has': 1, 'has|is': 1, 'would|had': 1, 'had|would': 1 }; // 's / 'd pot fi oricare
  const cost = (x, y) => (x === y ? 0 : x.toLowerCase() === y.toLowerCase() ? 0.5 : fold(x) === fold(y) ? 0 : SOFT[x.toLowerCase() + '|' + y.toLowerCase()] ? 0.5 : 1);
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cost(A[i - 1], B[j - 1]));
  }
  const errs = []; let minor = 0, major = 0;
  for (let i = m, j = n; i > 0 || j > 0;) {
    if (i > 0 && j > 0) {
      const c = cost(A[i - 1], B[j - 1]);
      if (D[i][j] === D[i - 1][j - 1] + c) {
        if (c) { errs.unshift(`„${A[i - 1]}” → „${B[j - 1]}”`); c < 1 ? minor++ : major++; }
        i--; j--; continue;
      }
    }
    if (j > 0 && (i === 0 || D[i][j] === D[i][j - 1] + 1)) { errs.unshift(`lipsește „${B[j - 1]}”`); major++; j--; }
    else { errs.unshift(`în plus „${A[i - 1]}”`); major++; i--; }
  }
  const res = !errs.length ? 'ok' : major === 0 || (major === 1 && n >= 6) ? 'almost' : 'wrong';
  return { res, expected, why: errs.length ? `Greșeli (${errs.length}): ${errs.slice(0, 6).join(', ')}${errs.length > 6 ? '…' : ''}` : '' };
}
