// Teste de integritate: conținut, FSRS, verificarea răspunsurilor, generatoare.
globalThis.localStorage = { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = String(v); } };
globalThis.structuredClone ??= (x) => JSON.parse(JSON.stringify(x));
const { WORDS, LESSONS, GITEM, POS, pluralOf, clozeOf, CHAPTERS, LESSON_CH, WORD_CH, TEXTS, CHAPTER, EXAMS, EXAM_TESTS, LESSON, WRITING, FRIENDS, TRAP_LESSONS, CULTURE, REGIONAL, PRON, PHRASAL, MINI, COLLOCATIONS, ROLEPLAYS, SPEAKING, DOM_WORDS, DOM_MISSING } = await import('../www/js/data.js');
const D = await import('../www/js/domains.js');
const { schedule, retrievability } = await import('../www/js/fsrs.js');
const { check, dictCheck, norm } = await import('../www/js/check.js');
const Gen = await import('../www/js/gen.js');
const St = await import('../www/js/store.js');

let fail = 0, warn = 0;
const err = (m) => { fail++; console.log('❌', m); };
const wrn = (m) => { warn++; if (process.env.V) console.log('⚠️', m); };

// vocabular
const ids = new Set();
for (const w of WORDS) {
  if (ids.has(w.id)) err('id duplicat ' + w.id); ids.add(w.id);
  if (!w.ex || !w.exRo) err('fără exemplu: ' + w.id);
  if (!POS[w.pos]) err('parte de vorbire necunoscută: ' + w.id + ' ' + w.pos);
  if (/[{}|]/.test(w.en + w.ex + w.ex2 + w.forms.join())) err('marcaj GB/US rămas: ' + w.id);
  if (w.type === 'n' && !/\s/.test(w.en) && !pluralOf(w)) err('substantiv fără plural: ' + w.id);
}
const dupEn = {}; WORDS.forEach((w) => { const k = w.en.toLowerCase() + '|' + w.pos; (dupEn[k] ||= []).push(w.dom || 'general'); });
Object.entries(dupEn).filter(([, v]) => v.length > 1).forEach(([k, v]) => wrn(`cuvânt repetat: ${k} (${v})`));
const noIpa = WORDS.filter((w) => !w.ipa); if (noIpa.length) err(`cuvinte fără transcriere (rulează tools/ipa.py): ${noIpa.slice(0, 10).map((w) => w.en).join(', ')}`);
const badIpa = WORDS.filter((w) => /[^a-zæɑɒɔəɜɪʊʌθðʃʒŋɡːˈˌ\u0303 ]/.test(w.ipa) || /[ˈˌ]($|[ ˈˌ])/.test(w.ipa)); if (badIpa.length) err(`transcriere cu semne greșite: ${badIpa.slice(0, 10).map((w) => `${w.en} /${w.ipa}/`).join(', ')}`);
const cz = WORDS.filter((w) => clozeOf(w)).length;
const noEx2 = WORDS.filter((w) => !w.ex2 || !w.ex2Ro);
if (noEx2.length) err(`${noEx2.length} cuvinte fără a doua propoziție: ` + noEx2.slice(0, 15).map((w) => w.id).join(', '));
console.log(`Cuvinte: ${WORDS.length} (${WORDS.filter((w) => w.dom).length} specifice domeniilor), cu exercițiu în context: ${cz}`);

// lecții
for (const l of LESSONS) {
  if (!l.exercises.length) err('lecție fără exerciții ' + l.id);
  l.exercises.forEach((e, i) => {
    const tag = `${l.id}#${i}`;
    if (!e.a || !e.a.length || !e.a[0]) err('fără răspuns ' + tag);
    if (e.t === 'mc' && !e.opts.includes(e.a[0])) err('răspuns MC lipsă din opțiuni ' + tag);
    if (e.t === 'order' && e.a[0].split(' ').length < 2) err('order prea scurt ' + tag);
    if (e.t === 'type') for (const a of e.a) if (check(a, e.a).res !== 'ok') err('răspunsul propriu nu trece verificarea ' + tag);
  });
}
// conținut suplimentar pe lecții: regulă, exemple, exerciții
let nEx = 0, nIt = 0;
for (const l of LESSONS) {
  if (!l.gold?.rule || !l.gold.bad || !l.gold.good) err('extra: fără regulă pe scurt ' + l.id);
  if ((l.examples || []).length < 6) err('extra: sub 6 exemple ' + l.id);
  if ((l.extra || []).length < 8) err('extra: sub 8 exerciții ' + l.id);
  const seenQ = new Set(l.exercises.map((e) => norm(e.q).toLowerCase()));
  for (const x of l.examples || []) { nEx++; if (!x.en || !x.ro || /[{}|]/.test(x.en)) err(`extra: exemplu greșit ${l.id}: ${x.en}`); }
  for (const e of l.extra || []) {
    nIt++; const tag = `extra ${l.id}: ${e.q}`;
    if (/[{}|]/.test(e.q + e.a.join() + e.ex + (e.opts || []).join())) err('marcaj rămas ' + tag);
    if (seenQ.has(norm(e.q).toLowerCase())) err('exercițiu repetat ' + tag); seenQ.add(norm(e.q).toLowerCase());
    if (e.t === 'mc' && (e.opts.length !== 3 || e.opts.some((o) => !o) || new Set(e.opts).size !== 3 || !e.opts.includes(e.a[0]))) err('variante greșite ' + tag);
    if (e.t === 'type') {
      if (e.a.some((a) => !a || check(a, e.a).res !== 'ok')) err('răspunsul propriu nu trece ' + tag);
      const bad = e.q.match(/^Corectează[^:]*: (.+)$/); if (bad && check(bad[1], e.a).res === 'ok') err('propoziția greșită e acceptată ' + tag);
    }
  }
}
console.log(`Suplimentar: ${nEx} exemple, ${nIt} exerciții`);
console.log(`Lecții: ${LESSONS.length}, exerciții gramatică: ${Object.keys(GITEM).length}`);

// capitole
const lessonUse = {};
for (const ch of CHAPTERS) {
  for (const id of ch.lessons) { if (!LESSONS.find((l) => l.id === id)) err(`capitol ${ch.id}: lecție inexistentă ${id}`); lessonUse[id] = (lessonUse[id] || 0) + 1; }
  if (ch.words.some((w) => w.dom)) err('cuvinte de domeniu în capitolul ' + ch.id);
  const topicsHere = new Set(WORDS.filter((w) => w.level === ch.level).map((w) => w.topic));
  for (const tp of ch.topics) if (!topicsHere.has(tp)) wrn(`capitol ${ch.id}: temă fără cuvinte „${tp}”`);
  if (!ch.phrases.length) err('capitol fără fraze ' + ch.id);
  for (const p of ch.phrases) { if (!p.ro || !p.en) err('frază incompletă ' + ch.id); if (/[{}|]/.test(p.en)) err('marcaj rămas în frază ' + p.en); }
}
for (const l of LESSONS) if (!lessonUse[l.id]) err('lecție în niciun capitol: ' + l.id); else if (lessonUse[l.id] > 1) err('lecție în mai multe capitole: ' + l.id);
const orphan = WORDS.filter((w) => !w.dom && WORD_CH[w.id] === undefined);
if (orphan.length) err(`${orphan.length} cuvinte în niciun capitol, ex: ` + [...new Set(orphan.map((w) => w.level + ':' + w.topic))].slice(0, 10).join(', '));
for (const lv of new Set(CHAPTERS.map((c) => c.level))) {
  const n = LESSONS.filter((l) => l.level === lv).length, w = WORDS.filter((x) => x.level === lv).length;
  if (n < 20 || w < 500) err(`nivel ${lv} incomplet: ${n} lecții, ${w} cuvinte`);
}
console.log(`Capitole: ${CHAPTERS.length}`);

// texte de citit / ascultat
const txIds = new Set();
for (const t of TEXTS) {
  if (txIds.has(t.id)) err('text duplicat ' + t.id); txIds.add(t.id);
  if (!CHAPTER[t.ch]) err('text cu capitol inexistent ' + t.id);
  else if (CHAPTER[t.ch].level !== t.level) err('text cu nivel diferit de capitol ' + t.id);
  if (!t.en || !t.ro || !t.title || !t.kind) err('text incomplet ' + t.id);
  if (t.en.split('\n').length !== t.ro.split('\n').length) wrn('paragrafe EN/RO diferite ' + t.id);
  if (t.en.length > 3900) err('text prea lung pentru TTS ' + t.id);
  if (t.q.length < 4) err('prea puține întrebări ' + t.id);
  for (const q of t.q) {
    if (q[0] === 'tf' && typeof q[3] !== 'boolean') err('tf fără boolean ' + t.id + ': ' + q[1]);
    if (q[0] === 'mc' && (!Array.isArray(q[3]) || q[3].length < 3 || new Set(q[3]).size !== q[3].length)) err('mc greșit ' + t.id + ': ' + q[1]);
    if (!q[2]) err('întrebare fără traducere ' + t.id);
  }
  const body = ' ' + norm(t.en).toLowerCase() + ' ';
  for (const d of t.dict) {
    if (!body.includes(' ' + norm(d).toLowerCase() + ' ')) err(`dictare care nu apare în text ${t.id}: ${d}`);
    if (dictCheck(d, d).res !== 'ok') err('dictCheck identic ≠ ok ' + d);
  }
  const tfs = t.q.filter((q) => q[0] === 'tf'); if (tfs.length && tfs.every((q) => q[3]) ) wrn('toate T/F sunt „true” ' + t.id);
}
for (const c of CHAPTERS) if (TEXTS.filter((t) => t.ch === c.id).length < 2) err('capitol cu mai puțin de două texte: ' + c.id);
for (const t of TEXTS) if (/[{}|]/.test(t.en + t.dict.join())) err('marcaj rămas în text ' + t.id);
const chNoText = CHAPTERS.filter((c) => !TEXTS.some((t) => t.ch === c.id));
if (chNoText.length) wrn('capitole fără text: ' + chNoText.map((c) => c.id).join(', '));
const dc = [['i live in london', 'I live in London.', 'almost'], ['I live', 'I live in London.', 'wrong'], ['I do not know where he lives', 'I don\'t know where he lives.', 'ok'], ['My favorite color is blue', 'My favourite colour is blue.', 'ok'], ['She is a nurse', 'She\'s a nurse.', 'ok']];
for (const [i, a, exp] of dc) { const r = dictCheck(i, a).res; if (r !== exp) err(`dictCheck("${i}") = ${r}, așteptat ${exp}`); }
// examene (Cambridge)
for (const [lv, X] of Object.entries(EXAM_TESTS).flatMap(([l, xs]) => xs.map((x, i) => [`${l}/${i + 1}`, x]))) {
  if (!X.name || !X.mins || !X.plays || !X.reading?.length || !X.listening?.length || !X.writing?.model) err('examen incomplet ' + lv);
  for (const t of [...X.reading, ...X.listening]) {
    if (TEXTS.some((x) => x.id === t.id)) err('id examen duplicat cu text ' + t.id);
    if (!t.en || !t.ro || t.q.length < 3) err('text examen incomplet ' + t.id);
    for (const q of t.q) if ((q[0] === 'tf' && typeof q[3] !== 'boolean') || (q[0] === 'mc' && (q[3].length < 3 || new Set(q[3]).size !== q[3].length)) || !q[2]) err('întrebare examen greșită ' + t.id + ': ' + q[1]);
  }
}
for (const [lv, X] of Object.entries(EXAM_TESTS).flatMap(([l, xs]) => xs.map((x, i) => [`${l}/${i + 1}`, x]))) {
  if (!X.use || X.use.length < 12) err('prea puține exerciții Use of English în examen ' + lv);
  if (!X.writing.en || !X.writing.ro || !X.writing.points?.length || X.writing.words?.length !== 2) err('sarcină de scriere examen incompletă ' + lv);
  const mw = X.writing.model.split(/\s+/).length;
  if (mw < X.writing.words[0] * 0.8 || mw > X.writing.words[1] * 1.35) wrn(`model examen ${lv}: ${mw} cuvinte (cerut ${X.writing.words})`);
  if (X.reading.length < 3 || X.listening.length < 2) err('examen cu prea puține texte ' + lv);
  for (const u of X.use) {
    if (!u.part || !u.q || !u.a?.length || !['type', 'mc'].includes(u.t)) err('exercițiu examen incomplet ' + lv + ': ' + u.q);
    if (u.t === 'mc' && (!u.opts.includes(u.a[0]) || new Set(u.opts).size !== u.opts.length)) err('exercițiu examen mc greșit ' + lv + ': ' + u.q);
    if (u.t === 'type' && /<b>[A-Z]+<\/b>/.test(u.q) && !u.a.every((x) => x.toLowerCase().includes(u.q.match(/<b>([A-Z]+)<\/b>/)[1].toLowerCase()))) err('key word transformation fără cuvântul-cheie ' + lv + ': ' + u.q);
  }
  const ids = [...X.reading, ...X.listening].map((t) => t.id); if (new Set(ids).size !== ids.length) err('id-uri de text duplicate în examen ' + lv);
}
{
  const ids = Object.values(EXAM_TESTS).flat().flatMap((X) => [...X.reading, ...X.listening].map((t) => t.id)); if (new Set(ids).size !== ids.length) err('același text în două simulări');
  for (const [lv, xs] of Object.entries(EXAM_TESTS)) {
    if (xs.length !== 2) err('trebuie două simulări la ' + lv);
    const qs = xs.flatMap((X) => X.use.map((u) => u.q)); if (new Set(qs).size !== qs.length) err('exercițiu repetat între simulări la ' + lv);
    if (/\{[^{}"]*\|[^{}"]*\}/.test(JSON.stringify(xs))) err('marcaj {GB|US} rămas în simulările ' + lv);
    for (const X of xs) for (const t of [...X.reading, ...X.listening]) if (t.en.split('\n').length !== t.ro.split('\n').length) err('traducere cu alt număr de paragrafe ' + t.id);
  }
}
if (Object.keys(EXAMS).join() !== 'A2,B1,B2,C1') err('examenele Cambridge lipsesc: ' + Object.keys(EXAMS));
for (const lv of new Set(LESSONS.map((l) => l.level))) {
  const gp = Object.values(GITEM).filter((e) => LESSON[e.id.split(':')[1]]?.level === lv && (e.t === 'mc' || e.t === 'type'));
  if (gp.length < 20) err(`prea puține exerciții de gramatică pentru examen/plasare ${lv}: ${gp.length}`);
}
// sarcini de scriere
const wIds = new Set();
for (const w of WRITING) {
  if (wIds.has(w.id)) err('sarcină duplicat ' + w.id); wIds.add(w.id);
  if (!CHAPTER[w.ch] || CHAPTER[w.ch].level !== w.level) err('sarcină cu capitol/nivel greșit ' + w.id);
  if (!w.en || !w.ro || !w.title || !w.points?.length || !w.model || w.words?.length !== 2) err('sarcină incompletă ' + w.id);
  const mw = w.model.split(/\s+/).length;
  if (mw < w.words[0] * 0.8 || mw > w.words[1] * 1.35) wrn(`text model ${w.id}: ${mw} cuvinte (cerut ${w.words})`);
}
const chNoW = CHAPTERS.filter((c) => !WRITING.some((w) => w.ch === c.id));
if (chNoW.length) err('capitole fără sarcină de scriere: ' + chNoW.map((c) => c.id).join(', '));
console.log(`Sarcini de scriere: ${WRITING.length}`);
// capcane
const ffSeen = new Set();
for (const f of FRIENDS) {
  if (ffSeen.has(f.en)) err('fals prieten duplicat ' + f.en); ffSeen.add(f.en);
  if (!f.right || !f.wrong || !f.instead?.length || !f.ex || !f.exRo || !['RO', 'EN'].includes(f.src)) err('fals prieten incomplet ' + f.en);
  if (f.instead.includes(f.en)) err('instead = en ' + f.en);
}
for (const l of TRAP_LESSONS) {
  if (!l.sections?.length || l.exercises.length < 6) err('capcană incompletă ' + l.id);
  for (const e of l.exercises) {
    if (e.t === 'mc' && !e.opts.includes(e.a[0])) err(`capcană ${l.id}: răspuns lipsă din opțiuni: ${e.q}`);
    if (e.t === 'mc' && new Set(e.opts).size !== e.opts.length) err(`capcană ${l.id}: opțiuni duplicate: ${e.q}`);
    if (e.t === 'type' && check(e.a[0], e.a).res !== 'ok') err(`capcană ${l.id}: răspuns care nu trece check: ${e.q}`);
  }
}
for (const c of CULTURE) {
  if (!c.sections?.length || c.quiz.length < 4 || !c.flag) err('cultură incompletă ' + c.id);
  for (const e of c.quiz) {
    if (e.t === 'mc' && (!e.opts.includes(e.a[0]) || new Set(e.opts).size !== e.opts.length)) err(`cultură ${c.id}: opțiuni greșite: ${e.q}`);
    if (e.t === 'type' && check(e.a[0], e.a).res !== 'ok') err(`cultură ${c.id}: răspuns invalid: ${e.q}`);
  }
}
for (const r of REGIONAL) if (!r.ro || !r.uk || !r.us) err('regional incomplet ' + r.ro);
if (REGIONAL.length && REGIONAL.filter((r) => r.uk !== r.us).length < 15) err('prea puține cuvinte UK/US diferite');
console.log(`Cultură: ${CULTURE.length} teme, ${CULTURE.reduce((n, c) => n + c.quiz.length, 0)} întrebări, ${REGIONAL.length} cuvinte regionale`);
for (const l of PRON) {
  if (!l.sections?.length || l.exercises.length + l.pairs.length < 4) err('pronunție incompletă ' + l.id);
  for (const p of l.pairs) if (p.length !== 4 || p[0] === p[1]) err('pereche greșită ' + l.id + ' ' + p);
  for (const e of l.exercises) if (!e.opts.includes(e.a[0]) || new Set(e.opts).size !== e.opts.length) err(`pronunție ${l.id}: opțiuni greșite: ${e.q}`);
}
console.log(`Pronunție: ${PRON.length} lecții, ${PRON.reduce((n, l) => n + l.pairs.length, 0)} perechi minimale, ${PRON.reduce((n, l) => n + l.exercises.length, 0)} exerciții`);
console.log(`Capcane: ${FRIENDS.length} falși prieteni, ${TRAP_LESSONS.length} lecții, ${TRAP_LESSONS.reduce((n, l) => n + l.exercises.length, 0)} exerciții`);
console.log(`Texte: ${TEXTS.length}, întrebări: ${TEXTS.reduce((n, t) => n + t.q.length, 0)}, dictări: ${TEXTS.reduce((n, t) => n + t.dict.length, 0)}`);

// verificare răspunsuri
const cases = [
  ['table', 'table', 'ok'], ['Table', 'table', 'ok'], ['tabel', 'table', 'almost'], ['chair', 'table', 'wrong'],
  ['color', 'colour', 'ok'], ['organize', 'organise', 'ok'], ['to work', 'work', 'ok'], ['a apple', 'apple', 'almost'], ['a apple', 'an apple', 'wrong'], ['an car', 'car', 'almost'],
  ['I\'m a teacher', 'I am a teacher.', 'ok'], ['I am a teacher', 'I\'m a teacher.', 'ok'], ['She doesn\'t like tea.', 'She does not like tea.', 'ok'],
  ['  is ', 'is', 'ok'], ['', 'is', 'wrong'], ['works', 'work', 'wrong'], ['i live in London', 'I live in London.', 'almost'],
  ['They\'re at home!', 'They are at home.', 'ok'], ['monday', 'Monday', 'almost'], ['He works in a hospital', 'He works in a hospital.', 'ok'],
];
for (const [i, a, exp] of cases) { const r = check(i, [a]).res; if (r !== exp) err(`check("${i}","${a}") = ${r}, așteptat ${exp}`); }

// trainers: phrasal verbs + mini
const pvSeen = new Set();
for (const p of PHRASAL) {
  if (pvSeen.has(p.id)) err('phrasal duplicat ' + p.id); pvSeen.add(p.id);
  if (!p.verb || !p.part || !p.ro || !p.ex || !p.exRo || !p.hl || !p.level) err('phrasal incomplet ' + p.id);
  if (!p.ex.includes(p.hl)) err('hl nu apare în exemplu ' + p.id);
  if (!new RegExp(`\\b${p.part}\\b`).test(p.hl)) err('particula nu apare în hl ' + p.id);
}
for (const [k, list] of Object.entries(MINI)) for (const e of list) {
  if (!e.opts.includes(e.a[0]) || new Set(e.opts).size !== e.opts.length) err(`mini ${k}: opțiuni greșite: ${e.q} ${e.opts}`);
  if (!e.level) err(`mini ${k}: fără nivel: ${e.q}`);
}
console.log(`Phrasal verbs: ${PHRASAL.length} · mini-antrenori: ${Object.entries(MINI).map(([k, v]) => k + ' ' + v.length).join(', ')}`);

// colocații
{
  const seen = new Set();
  for (const x of COLLOCATIONS) {
    if (seen.has(x.id)) err('colocație dublată ' + x.id); seen.add(x.id);
    for (const k of ['key', 'form', 'ro', 'ex', 'exRo']) if (!x[k]) err(`colocație incompletă ${x.id}: ${k}`);
    if (x.bad.length !== 3 || new Set([x.key, ...x.bad].map((b) => b.toLowerCase())).size !== 4) err('colocație: variante greșite ' + x.id);
    if (!x.gap.includes('_____') || !x.exGap.includes('_____') || /[{}|\[\]]/.test(x.phrase + x.ex + x.gap + x.exGap + x.form)) err('colocație: marcaj greșit ' + x.id);
  }
  for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) if (COLLOCATIONS.filter((x) => x.level === lv).length < 25) err('colocații: sub 25 la ' + lv);
  console.log(`Colocații: ${COLLOCATIONS.length}`);
}
// FSRS
let c = schedule(null, 3); if (c.ivl < 1 || c.ivl > 5) err('FSRS interval inițial ciudat ' + c.ivl);
let t = Date.now(), ivls = [];
for (let k = 0; k < 6; k++) { t += c.ivl * 86400000; c = schedule(c, 3, t); ivls.push(c.ivl); }
for (let k = 1; k < ivls.length; k++) if (ivls[k] < ivls[k - 1]) err('FSRS intervale descrescătoare ' + ivls);
const lapse = schedule(c, 1, t + c.ivl * 86400000);
if (lapse.s >= c.s || lapse.lapses !== 1) err('FSRS lapse greșit');
if (Math.abs(retrievability(10, 10) - 0.9) > 0.001) err('R(S,S) != 0.9');
console.log('FSRS intervale „Știu” succesive:', [schedule(null, 3).ivl, ...ivls].join(' → '), 'zile');

// generatoare (cu toate cuvintele învățate)
WORDS.forEach((w) => St.S().cards[w.id] = schedule(null, 3));
const gens = [...Gen.articleItems(50), ...Gen.pluralItems(50), ...Gen.conjItems(50)];
for (const g of gens) { if (!g.a[0]) err('generator fără răspuns'); if (g.t === 'mc' && !g.opts.includes(g.a[0])) err('art greșit ' + g.q); }
for (const w of WORDS) { const it = Gen.vocabTypingItem(w); if (check(w.en, it.a).res !== 'ok') err('tastare imposibilă ' + w.id); }
console.log(`Generate OK: ${gens.length}`);

// verbe neregulate + timpuri
{
  const C = await import('../www/js/conj.js');
  const gids = new Set(C.GROUPS.map((g) => g.id)); const seen = new Set();
  for (const v of C.VERBS) {
    if (seen.has(v.id)) err(`verb dublat: ${v.id}`); seen.add(v.id);
    if (v.group !== 'R' && !gids.has(v.group)) err(`grup necunoscut: ${v.id} ${v.group}`);
    if (!['A1', 'A2', 'B1', 'B2', 'C1'].includes(v.level)) err(`nivel greșit: ${v.id}`);
    if (!v.past?.length || !v.pp?.length || !v.ro) err(`verb incomplet: ${v.id}`);
    for (const t of C.TENSES) {
      if (t.passive) continue;
      for (const fn of [t.fn, t.neg].filter(Boolean)) {
        const f = fn(v);
        if (!f || f.some((x) => !x || !x.length || x.some((y) => !y || /undefined|[{}|]/.test(y)))) err(`formă lipsă: ${v.id} ${t.id}`);
      }
    }
  }
  // orice verb neregulat din vocabular trebuie să fie și în lista de verbe neregulate, cu aceleași forme
  for (const w of WORDS.filter((x) => x.type === 'v' && !/\s/.test(x.en) && x.forms.length)) {
    if (w.forms.every((f) => /(ed|ing)$/.test(f)) && !C.VERB[w.en]) continue; // regulate cu ortografie specială (emitted, vying)
    const v = C.VERB[w.en];
    if (!v || v.group === 'R') { err(`verb neregulat lipsă din listă: ${w.en}`); continue; }
    for (const f of w.forms.flatMap((x) => x.split('/'))) if (![...v.past, ...v.pp].includes(f.trim())) err(`formă diferită față de vocabular: ${w.en} ${f}`);
  }
  const ex = (id, fn, k) => fn(C.VERB[id])[k][0];
  const want = [['go', C.presSimple, 2, 'goes'], ['study', C.presSimple, 2, 'studies'], ['play', C.presSimple, 2, 'plays'], ['watch', C.presSimple, 2, 'watches'], ['have', C.presSimple, 2, 'has'], ['be', C.presSimple, 0, 'am'],
    ['run', C.presCont, 0, 'am running'], ['make', C.presCont, 2, 'is making'], ['lie', C.presCont, 5, 'are lying'], ['stop', C.pastSimple, 0, 'stopped'], ['study', C.pastSimple, 0, 'studied'], ['go', C.pastSimple, 3, 'went'],
    ['be', C.pastSimple, 2, 'was'], ['be', C.pastSimple, 3, 'were'], ['go', C.presPerf, 2, 'has gone'], ['work', C.presSimpleNeg, 2, 'doesn\'t work'],
    ['work', C.presPerfCont, 2, 'has been working'], ['go', C.pastPerf, 0, 'had gone'], ['go', C.cond, 0, 'would go'], ['see', C.condPerf, 0, 'would have seen']];
  for (const [id, fn, k, exp] of want) { if (!C.VERB[id]) { err('verb lipsă ' + id); continue; } const got = ex(id, fn, k); if (got !== exp) err(`${id}[${k}] = ${got}, așteptat ${exp}`); }
  console.log(`Verbe: ${C.IRREG.length} neregulate + ${C.VERBS.length - C.IRREG.length} regulate · ${C.TENSES.length} timpuri`);
}
// dicționarul la atingere
{
  const L = await import('../www/js/lexicon.js');
  for (const [tok, exp] of [['went', 'go'], ['children', 'child'], ['studies', 'study'], ['bigger', 'big'], ['I\'m', null], ['doesn\'t', null], ['running', 'run']]) {
    const r = L.lookup(tok); if (!r) { err('dicționar: nimic pentru ' + tok); continue; }
    if (exp && !JSON.stringify(r).includes(`"${exp}`)) err(`dicționar: ${tok} → ${JSON.stringify(r).slice(0, 120)}`);
  }
  let miss = 0; for (const t of TEXTS) for (const tok of L.tokens(t.en).filter(L.isWord)) if (!L.lookup(tok)) { miss++; wrn('dicționar: necunoscut ' + tok); }
  console.log(`Dicționar: ${miss} cuvinte din texte fără intrare`);
}
// vorbire: role-play-uri, sarcini Speaking, compararea rostirii
{
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1']; const ids2 = new Set();
  for (const r of ROLEPLAYS) {
    if (ids2.has(r.id)) err('role-play duplicat ' + r.id); ids2.add(r.id);
    for (const k of ['level', 'icon', 'title', 'setting', 'role', 'start']) if (!r[k]) err(`role-play ${r.id}: lipsește ${k}`);
    if (!LV.includes(r.level)) err('role-play nivel greșit ' + r.id);
    if (r.goals.length < 3 || r.phrases.length < 4) err(`role-play ${r.id}: prea puține obiective/fraze`);
    if (/[{}|]/.test([r.title, r.setting, r.role, r.start, ...r.goals, ...r.phrases].join(' '))) err('marcaj GB/US rămas în ' + r.id);
  }
  for (const lv of LV) if (ROLEPLAYS.filter((r) => r.level === lv).length < 4) err('role-play: sub 4 la nivelul ' + lv);
  for (const t of SPEAKING) {
    if (ids2.has(t.id)) err('sarcină duplicată ' + t.id); ids2.add(t.id);
    for (const k of ['level', 'title', 'teil', 'en', 'ro', 'model']) if (!t[k]) err(`speaking ${t.id}: lipsește ${k}`);
    if (t.points.length < 3 || t.phrases.length < 4) err(`speaking ${t.id}: prea puține puncte/fraze`);
    const n = t.model.split(/\s+/).length; if (n < 40) err(`speaking ${t.id}: model prea scurt (${n})`);
    if (/[{}|]/.test([t.title, t.en, t.ro, t.model, ...t.points, ...t.phrases].join(' '))) err('marcaj GB/US rămas în ' + t.id);
  }
  for (const lv of ['A2', 'B1', 'B2', 'C1']) if (SPEAKING.filter((t) => t.level === lv).length < 3) err('speaking: sub 3 sarcini la ' + lv);
  const { compareSpeech } = await import('../www/js/speech.js');
  const cases = [["I'm going to the centre at 5 o'clock.", 'I am going to the center at five o clock', 1], ['Could we have the bill, please?', 'could we have the bill please', 1], ['Could we have the bill, please?', 'could you have a pill please', 0.8]];
  for (const [t, said, min] of cases) { const r = compareSpeech(t, [said]); if (min === 1 ? r.score < 1 : r.score >= min) err(`compareSpeech „${t}” / „${said}” = ${r.score}`); }
  if (compareSpeech('I live in London.', ['xyz', 'I live in London']).score !== 1) err('compareSpeech: nu alege cea mai bună variantă');
  console.log(`Vorbire: ${ROLEPLAYS.length} role-play-uri, ${SPEAKING.length} sarcini Speaking`);
}
// test de plasare adaptiv
{
  const { PLACEMENT, PL_SKILLS } = await import('../www/js/data.js');
  const PE = await import('../www/js/placement.js');
  if (PLACEMENT.length < 300) err('plasare: sub 300 de întrebări');
  for (const lv of PE.LEVELS) {
    const L = PLACEMENT.filter((p) => p.lv === lv);
    if (L.length < 60) err('plasare: sub 60 de întrebări la ' + lv);
    const c = { g: 0, v: 0, r: 0, l: 0 }; L.forEach((p) => c[p.k]++);
    if (c.g < 20 || c.v < 12 || c.r < 10 || c.l < 8) err(`plasare ${lv}: proporții greșite ${JSON.stringify(c)}`);
  }
  const pids = new Set();
  for (const p of PLACEMENT) {
    if (pids.has(p.id)) err('plasare: id duplicat ' + p.id); pids.add(p.id);
    if (!['g', 'v', 'r', 'l'].includes(p.k)) err('plasare: tip necunoscut ' + p.id);
    if (!PL_SKILLS[p.sk]) err('plasare: abilitate necunoscută ' + p.id + ' ' + p.sk);
    if (p.opts.length !== 4 || new Set(p.opts).size !== 4 || p.opts[0] !== p.a) err('plasare: variante greșite ' + p.id);
    if (p.k === 'r' && !p.text) err('plasare: text lipsă ' + p.id);
    if (p.k === 'l' && !p.audio) err('plasare: audio lipsă ' + p.id);
    if (/[{}|]/.test([p.q, p.text, p.audio, ...p.opts].join(' '))) err('plasare: marcaj GB/US rămas ' + p.id);
  }
  // ascultarea: rar, propoziție cu propoziție, fără text pierdut, niciodată peste viteza din Setări
  const { testSpeech } = await import('../www/js/speech.js');
  for (const p of PLACEMENT.filter((x) => x.k === 'l')) {
    const n = testSpeech(p.audio, p.li, { max: 0.9 }), s = testSpeech(p.audio, p.li, { max: 0.9, slow: true });
    if (n.map((x) => x.text).join(' ') !== p.audio) err('plasare: audio împărțit greșit ' + p.id);
    if (n.some((x) => x.rate > 0.85) || s[0].rate >= n[0].rate || testSpeech(p.audio, p.li, { max: 0.6 })[0].rate > 0.6) err('plasare: viteza vocii ' + p.id);
  }
  // simulare: un elev „B1” și unul „C1” ajung aproape de nivelul lor, în 35–50 de întrebări
  let seed = 7; const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const [t, want] of [[3.6, 'B1'], [5.8, 'C1'], [0.3, '< A1']]) {
    const lvs = {}; let qmin = 99, qmax = 0;
    for (let r = 0; r < 60; r++) {
      const P = PE.createPlacement(PLACEMENT, { rng });
      while (!P.done()) { const it = P.next(); if (!it) break; P.answer(it, rng() < 0.1 + 0.9 / (1 + Math.exp(-2 * (t - 0.3 - it.li)))); }
      const R = P.result(); lvs[R.level] = (lvs[R.level] || 0) + 1; qmin = Math.min(qmin, R.n); qmax = Math.max(qmax, R.n);
      const k = P.st.cnt; if (R.n >= 35 && Math.abs(k.g / R.n - 0.4) > 0.06) err('plasare: proporția de gramatică ' + JSON.stringify(k));
    }
    if ((lvs[want] || 0) < 36) err(`plasare: elev ${t} → ${JSON.stringify(lvs)}`);
    if (qmin < PE.MIN_Q || qmax > PE.MAX_Q) err(`plasare: număr de întrebări ${qmin}–${qmax}`);
  }
  const P = PE.createPlacement(PLACEMENT, { rng });
  for (let i = 0; i < 40; i++) { const it = P.next(); P.answer(it, it.sk !== 'perfect' && it.li <= 3); }
  { const R = P.result(); const li = Math.max(1, ['A1', 'A2', 'B1', 'B2', 'C1'].indexOf(R.level) + 1); if (!R.weak.includes('perfect') && P.st.log.filter((e) => e.sk === 'perfect' && e.li <= li).length >= 2) err('plasare: „perfect” nu apare ca punct slab'); }
  console.log(`Test de plasare: ${PLACEMENT.length} întrebări, adaptiv ${PE.MIN_Q}–${PE.MAX_Q}`);
}
// domenii de vocabular
{
  if (DOM_MISSING.length) err('legături de domeniu fără cuvânt: ' + DOM_MISSING.join(', '));
  for (const d of D.DOMAINS) {
    const ws = DOM_WORDS[d.id]; const own = ws.filter((w) => w.dom);
    if (own.length < 30 || ws.length < 80) err(`domeniul ${d.id}: prea puține cuvinte (${own.length}/${ws.length})`);
    for (const lv of ['A2', 'B1', 'B2', 'C1']) if (!ws.some((w) => w.level === lv)) err(`domeniul ${d.id}: nimic la ${lv}`);
  }
  // progresul vechi se păstrează: id-urile „it:…” rămân, iar cuvintele IT de bază sunt acum generale
  const { WORD } = await import('../www/js/data.js');
  if (!WORD['it:computer'] || WORD['it:computer'].dom || WORD['it:server']?.dom !== 'it') err('domeniul IT: id-uri sau împărțire greșită');
  St.resetAll();
  if (D.activeDomains().length || WORDS.filter(D.wordOn).some((w) => w.dom)) err('fără domenii bifate trebuie doar vocabular general');
  St.importData(JSON.stringify({ cards: {}, settings: { packs: { daily: true, it: true } } }));
  if (!D.wordOn(WORD['it:server'])) err('alegerea veche „Pachet IT” nu s-a păstrat');
  St.settings().packs.med = true;
  const doms = D.activeDomains().map((d) => d.id); const sp = (w) => w.doms.some((x) => doms.includes(x)); const on = WORDS.filter(D.wordOn);
  const mix = D.mixNew(on.filter((w) => !sp(w)), on.filter(sp), 25, doms);
  const first = mix.slice(0, 80);
  if (mix.length !== on.length || new Set(mix).size !== on.length) err('mixNew pierde sau repetă cuvinte');
  if (first.filter(sp).length !== 20) err('mixNew: proporția domeniilor ' + first.filter(sp).length + '/80');
  if (first.some((w) => !['A1', 'A2'].includes(w.level))) err('mixNew: domeniul o ia înaintea nivelului');
  if (!first.some((w) => w.doms.includes('it')) || !first.some((w) => w.doms.includes('med'))) err('mixNew: domeniile nu alternează');
  St.resetAll();
  console.log('Domenii: ' + D.DOMAINS.map((d) => `${d.id} ${DOM_WORDS[d.id].length}`).join(', '));
}
// verificarea vocabularului RO → EN
{
  const VC = await import('../www/js/vcheck.js');
  const a1 = VC.vcPool('A1', 'all'); const [w1, w2, w3] = a1;
  if (a1.length < 500 || VC.vcPool().length !== WORDS.filter((w) => !w.dom).length || VC.vcPool('all', 'med').length !== DOM_WORDS.med.length) err('vcheck: lista de cuvinte greșită');
  if (VC.vcTodo(a1).length !== a1.filter((w) => !St.S().cards[w.id]?.known).length) err('vcheck: neverificate greșit la început');
  VC.vcRecord(w1.id, 'sure'); VC.vcRecord(w2.id, 'bad'); VC.vcRecord(w3.id, 'review');
  const s = VC.vcStats(a1);
  if (!St.S().cards[w1.id].known || s.known < 1) err('vcheck: „știu sigur” nu marchează cuvântul');
  const c2 = St.S().cards[w2.id]; if (!c2.reps || c2.known || c2.due > Date.now() + 86400000) err('vcheck: greșeala nu pune cuvântul la repetare curând');
  if (!St.S().cards[w3.id].reps || St.S().cards[w3.id].known) err('vcheck: „îl repet” nu pune cuvântul la repetare');
  if (VC.vcUnknown(a1).map((w) => w.id).join() !== w2.id) err('vcheck: necunoscutele greșite');
  if (VC.vcTodo(a1).some((w) => [w1.id, w2.id, w3.id].includes(w.id))) err('vcheck: cuvintele verificate apar iar');
  VC.vcRecord(w2.id, 'review'); if (VC.vcUnknown(a1).length) err('vcheck: cuvântul știut la exersare rămâne necunoscut');
  if (VC.vcCheck(w1, w1.en).res !== 'ok' || VC.vcCheck(w1, 'zzzz').res !== 'wrong') err('vcheck: verificarea răspunsului');
  const syn = WORDS.find((w) => WORDS.some((x) => x.id !== w.id && x.ro === w.ro && x.en.toLowerCase() !== w.en.toLowerCase() && !w.alts.includes(x.en)));
  if (syn) { const x = WORDS.find((y) => y.id !== syn.id && y.ro === syn.ro && y.en.toLowerCase() !== syn.en.toLowerCase()); const r = VC.vcCheck(syn, x.en); if (r.res === 'wrong') err(`vcheck: sinonimul ${x.en} pentru ${syn.en} respins`); }
  const broke = WORDS.find((w) => w.en === 'be broke'); if (!/a fi falit, a nu avea niciun ban/.test(broke.ro)) err('traducere: be broke');
  { const g = (en) => WORDS.find((w) => w.en === en); const r = VC.vcCheck(g('thorough'), 'meticulous'); if (r.res !== 'wrong') err('vcheck: cuvinte fără traducere comună'); const q = VC.vcCheck(g('hermit'), 'recluse'); if (q.res !== 'wrong') err('vcheck: cuvânt inexistent'); const z = VC.vcCheck(g('rebuke'), 'reprimand'); if (z.res === 'wrong') err('vcheck: un sinonim comun trebuie să fie „aproape corect”'); }
  VC.vcReset(a1); if (VC.vcStats(a1).bad || Object.keys(VC.vc()).length) err('vcheck: resetarea');
  St.resetAll();
  console.log(`Verificare vocabular OK (${a1.length} cuvinte A1)`);
}
// încurajări și „Despre aplicație”
{
  const M = await import('../www/js/milestone.js'); const { HOWTO, STORY, CONTACT } = await import('../www/data/about.js');
  const eq = (a, b, m) => { if (a !== b) err(`milestone: ${m}: „${a}” în loc de „${b}”`); };
  eq([1, 0, 12, 20, 101, 119, 120, 340].map((n) => M.count(n, 'cuvânt', 'cuvinte')).join('; '), '1 cuvânt; 0 cuvinte; 12 cuvinte; 20 de cuvinte; 101 cuvinte; 119 cuvinte; 120 de cuvinte; 340 de cuvinte', 'count');
  eq(M.compareScore(0.85, undefined), '', 'prima încercare');
  const ex = (test, r, l, u, w) => ({ level: 'B1', test, sec: { reading: r, listening: l, use: u, writing: w } });
  const rd = (...h) => M.readiness(h, 'B1').v;
  eq(rd(), 'none', 'fără simulări'); eq(rd(ex(0, 50, 55, 40, 60)), 'not', 'sub prag'); eq(rd(ex(0, 70, 70, 62, 70)), 'close', 'fără rezervă');
  eq(rd(ex(undefined, 85, 80, 80, 75)), 'confirm', 'o singură simulare'); eq(rd(ex(0, 85, 80, 80, 75), ex(1, 80, 80, 80, 80)), 'ready', 'pregătit');
  eq(rd(ex(0, 95, 95, 95, 40), ex(1, 95, 95, 95, 50)), 'close', 'o parte slabă'); eq(rd(ex(0, 40, 40, 40, 40), ex(0, 85, 85, 85, 85), ex(1, 85, 85, 85, 85)), 'ready', 'contează ultimul rezultat');
  if (!/62% data trecută la 85%.*cel mai bun/.test(M.compareScore(0.85, 0.62, 0.7))) err('milestone: creștere');
  if (/cel mai bun/.test(M.compareScore(0.85, 0.62, 0.9))) err('milestone: record fals');
  if (!/ai avut 80%.*rămâne 90%/.test(M.compareScore(0.5, 0.8, 0.9))) err('milestone: scădere');
  const bw = M.bestAndWorst({ reading: 72, listening: 40, use: 60 }); eq(bw.best + bw.worst, 'readinglistening', 'examen');
  const now = new Date(2026, 5, 10, 9).getTime(); const act = (d) => !!d;
  eq(M.daysAway({ '2026-06-09': 1 }, act, St.dayKey, now), 0, 'ieri'); eq(M.daysAway({ '2026-06-05': 1 }, act, St.dayKey, now), 4, 'pauză'); eq(M.daysAway({}, act, St.dayKey, now), 0, 'fără istoric');
  eq(M.feedbackLink({ email: 'a@b.c' }, 'greșeală', 'v1 & A1'), 'mailto:a@b.c?subject=VV%20English%20%E2%80%93%20gre%C8%99eal%C4%83&body=%0A%0A%0A%E2%80%94%0Av1%20%26%20A1', 'mailto');
  if (HOWTO.length < 5 || !STORY || !(CONTACT.email || CONTACT.issues)) err('about: conținut lipsă');
}
// conținutul vorbirii: 3 texte pe capitol, 2 întrebări orale cu model, fraze, perechi de sunete, limba vocii
{
  const D = await import('../www/js/data.js'); const { langOf, roSpoken } = await import('../www/js/lang.js'); const SP = await import('../www/js/speech.js');
  for (const c of D.CHAPTERS) {
    if (D.TEXTS.filter((t) => t.ch === c.id || c.texts?.includes(t.id)).length < 3) err(`${c.id}: sub 3 texte`);
    if (c.oral.length !== 2 || c.oral.some((q) => !/\?$|\.$/.test(q.en) || !q.ro || q.model.split(/\s+/).length < 12)) err(`${c.id}: întrebări orale incomplete`);
    if (c.phrases.length < 9 || new Set(c.phrases.map((p) => p.en)).size !== c.phrases.length || c.phrases.some((p) => !p.en || !p.ro)) err(`${c.id}: fraze lipsă sau repetate`);
  }
  const pairs = D.PRON.flatMap((l) => l.pairs); if (pairs.length < 110) err('pronunție: sub 110 perechi');
  const seen = new Set(); for (const p of pairs) { if (p.length !== 4 || p.some((x) => !x)) err('pereche greșită: ' + p); const k = [p[0], p[1]].sort().join('/'); if (seen.has(k)) err('pereche repetată: ' + k); seen.add(k); }
  const dl = D.TEXTS.filter((t) => t.kind === 'Dialog'); if (dl.length < 50) err('sub 50 de dialoguri');
  for (const t of dl) { const w = new Set((SP.dialogLines(t.en) || []).map((x) => x.who)); if (w.size < 2) err(`${t.id}: dialog fără două voci`); if (t.ro && t.en.split('\n').length !== t.ro.split('\n').length) err(`${t.id}: rânduri EN ≠ RO`); }
  if (langOf('Bună ziua, ce mai faci?') !== 'ro' || langOf('How are you today?') !== 'en') err('langOf');
  if (/[()„”]/.test(roSpoken('a pleca (undeva) „acum”'))) err('roSpoken');
}
// susținere: inactivă fără link; felicitările la serii și la primul examen
{
  const Sup = await import('../www/js/support.js'); const D = await import('../www/data/support.js');
  if (!D.KOFI && Sup.available()) err('Ko-fi: apare fără link');
  if (await Sup.tierByCode('VV-GRESIT-0000')) err('Ko-fi: acceptă un cod greșit');
  const ids = (o) => JSON.stringify(Sup.milestones(o));
  if (ids({ streak: 6 }) !== '[]' && Sup.milestones({ streak: 6 }).length) err('felicitare la 6 zile');
  for (const n of [7, 30, 100, 365]) if (!Sup.milestones({ streak: n }).length) err('fără felicitare la ' + n);
}
// aspectul: implicit machetă 3D; fiecare oraș există în 2D, în 3D și în Setări
{
  const { CITY, scene2d } = await import('../www/js/look/scene2d.js'); const fs = await import('node:fs');
  St.resetAll(); const L = St.settings().look; if (L.scene !== '3d' || !L.town || L.color !== 'negru') err('aspect implicit: ' + JSON.stringify(L));
  const src = fs.readFileSync(new URL('../tools/scene3d.src.js', import.meta.url), 'utf8'); const look = fs.readFileSync(new URL('../www/js/look.js', import.meta.url), 'utf8');
  for (const city of Object.keys(CITY)) {
    if (!src.includes(`    ${city}() {`) || !look.includes(`['${city}',`)) err('oraș incomplet: ' + city);
    for (const style of ['ilustratie', 'hartie', 'neon']) for (const [time, weather] of [['zi', 'senin'], ['noapte', 'craciun'], ['seara', 'ploua']]) {
      const { svg } = scene2d({ city, time, weather, style, done: 2, n: 5 }); if (/NaN|undefined/.test(svg)) err(`scena ${city}/${style}/${time}: valori greșite`);
    }
  }
  const html = fs.readFileSync(new URL('../www/index.html', import.meta.url), 'utf8'); for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) if (!fs.existsSync(new URL('../www/' + m[1], import.meta.url))) err('index.html: lipsește ' + m[1]);
}
// backup: fișier nou, text vechi, fișiere greșite
{
  const throws = (t) => { try { St.readBackup(t); return false; } catch (e) { return true; } };
  St.resetAll(); St.setCard('x:1', { reps: 3 }); St.S().game.xp = 77; St.settings().aiKey = 'cheie-secreta'; St.settings().variant = 'US';
  const legacy = JSON.stringify(St.S()); const file = St.exportData('1.0.20');
  if (file.includes('cheie-secreta')) err('backup: cheia AI a ajuns în fișier');
  if (St.settings().aiKey !== 'cheie-secreta') err('backup: exportul a șters cheia din aplicație');
  const info = St.readBackup('\uFEFF' + file); if (info.words !== 1 || info.xp !== 77 || !info.savedAt) err('backup: rezumat greșit');
  St.importData(file); if (St.settings().aiKey !== 'cheie-secreta') err('backup: restaurarea a șters cheia din aplicație');
  for (const [n, t] of [['fișier', file], ['text vechi', legacy]]) {
    St.resetAll(); St.importData(t);
    if (St.S().cards['x:1']?.reps !== 3 || St.S().game.xp !== 77 || St.settings().variant !== 'US' || St.S().app || St.S().state) err(`backup: restaurare din ${n}`);
  }
  // tot istoricul învățării trece prin fișier: orice secțiune a stării, neschimbată
  {
    St.resetAll(); const s = St.S();
    for (let i = 0; i < 400; i++) s.days[St.dayKey(Date.now() - i * 864e5)] = { time: 600, rev: i, newc: 1, ok: 2, bad: 1, steps: {}, xp: 20 };
    Object.assign(s, { exams: [{ level: 'A2', total: 80 }], placement: { level: 'B1' }, texts: { a: 1 }, writing: { w: 'text' }, vcheck: { x: { r: 'ok' } }, irv: { go: 1 } });
    s.cards['x:1'] = { reps: 5, lapses: 1, due: 1, last: 2 }; St.recordAttempt('r1', false, { q: 'q', given: 'a', exp: 'b' });
    const full = JSON.stringify(s); const f = St.exportData(); St.resetAll(); St.importData(f);
    const sorted = (x) => JSON.stringify(x, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
    if (sorted(St.S()) !== sorted(JSON.parse(full))) err('backup: istoricul învățării nu se restaurează complet');
    if (St.readBackup(f).days !== 400) err('backup: numărul de zile');
  }
  const before = JSON.stringify(St.S());
  for (const t of ['', 'abc', 'null', '[]', '{}', '{"cards":[]}', '{"cards":{},"days":5}', file.slice(0, -20), JSON.stringify({ app: 'alta', state: { cards: {} } })]) {
    if (!throws(t)) err(`backup: acceptat greșit: ${t.slice(0, 30)}`);
    try { St.importData(t); } catch (e) { /* așteptat */ }
  }
  if (JSON.stringify(St.S()) !== before) err('backup: un fișier greșit a schimbat progresul');
  if (St.backupName(new Date(2026, 0, 5).getTime()) !== 'VV-English-backup-2026-01-05.json') err('backup: numele fișierului');
  St.resetAll();
}
console.log(fail ? `\n${fail} ERORI` : '\n✅ Toate testele au trecut', warn ? `(${warn} avertismente, V=1 pentru detalii)` : '');
process.exit(fail ? 1 : 0);
