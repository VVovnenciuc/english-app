// Motor de conjugare pentru timpurile verbale englezești + verbele neregulate.
import RAW, { GROUPS } from '../data/irregular.js';
import { V, alts } from './variant.js';

export { GROUPS };
export const PERS = ['I', 'you', 'he/she/it', 'we', 'you (pl.)', 'they'];
export const SUBJ = ['I', 'you', 'he', 'we', 'you', 'they']; // pentru audio
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];

const VOW = /[aeiou]/;
const cvc = (b) => /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b);
const split = (x) => (x ? [...new Set(alts(x).flatMap((y) => y.split('/')).map((y) => y.trim()).filter(Boolean))] : []);
export const VERBS = RAW.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l, i) => {
  const [base, ro, past = '', pp = '', level, group, ing = ''] = l.split(/\|(?![^{}]*\})/).map((x) => x.trim());
  const v = { id: base, inf: base, base, ro, level, group, i, ingOv: ing };
  v.past = split(past).length ? split(past) : [regPast(v)];
  v.pp = split(pp).length ? split(pp) : v.past;
  return v;
});
export const VERB = Object.fromEntries(VERBS.map((v) => [v.id, v]));
export const IRREG = VERBS.filter((v) => v.group !== 'R');
// la exersarea timpurilor nu intră verbele rare și nici derivatele de la C1 (rămân în antrenorul de neregulate)
export const forTenses = (v) => v.group !== 'rar' && !(v.group === 'pref' && v.level === 'C1');
export const lvOK = (v, maxLevel) => LV.indexOf(v.level) <= LV.indexOf(maxLevel || 'C1');
// verbe de stare: de regulă nu se folosesc la forma continuă
export const STATIVE = ['be', 'have', 'know', 'like', 'love', 'hate', 'want', 'need', 'prefer', 'understand', 'believe', 'mean', 'own', 'belong', 'seem', 'remember', 'forget', 'cost', 'contain', 'agree', 'hear', 'see', 'smell', 'taste', 'mind', 'matter', 'wish'];

export function s3(v) {
  const b = v.base;
  if (b === 'be') return 'is'; if (b === 'have') return 'has';
  if (/(s|sh|ch|x|z|o)$/.test(b)) return b + 'es';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ies';
  return b + 's';
}
export function ing(v) {
  if (v.ingOv) return V(v.ingOv);
  const b = v.base;
  if (b === 'be') return 'being';
  if (/ie$/.test(b)) return b.slice(0, -2) + 'ying';
  if (/[^aeiouy]e$/.test(b) && b !== 'be') return b.slice(0, -1) + 'ing';
  if (cvc(b)) return b + b.slice(-1) + 'ing';
  return b + 'ing';
}
function regPast(v) {
  const b = v.base;
  if (v.ingOv && /(\w)\1ing$/.test(V(v.ingOv))) return V(v.ingOv).replace(/ing$/, 'ed');
  if (/e$/.test(b)) return b + 'd';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
  if (cvc(b)) return b + b.slice(-1) + 'ed';
  return b + 'ed';
}
export { VOW };

// ---- formele pe persoane: fiecare element e o listă de variante acceptate (prima = cea afișată)
const six = (f) => [0, 1, 2, 3, 4, 5].map(f);
const BE = ['am', 'are', 'is', 'are', 'are', 'are'];
const BE_NEG = [['am not', "'m not"], ["aren't", 'are not'], ["isn't", 'is not'], ["aren't", 'are not'], ["aren't", 'are not'], ["aren't", 'are not']];
const WAS = ['was', 'were', 'was', 'were', 'were', 'were'];
const HAVE = (k) => (k === 2 ? 'has' : 'have');
const neg = (a, b) => [`${a}n't ${b}`, `${a} not ${b}`];

export function presSimple(v) {
  if (v.base === 'be') return BE.map((x) => [x]);
  return six((k) => [k === 2 ? s3(v) : v.base]);
}
export function presSimpleNeg(v) {
  if (v.base === 'be') return BE_NEG;
  return six((k) => neg(k === 2 ? 'does' : 'do', v.base));
}
export const presCont = (v) => six((k) => [`${BE[k]} ${ing(v)}`]);
export const presContNeg = (v) => six((k) => BE_NEG[k].map((x) => `${x} ${ing(v)}`));
export function pastSimple(v) {
  if (v.base === 'be') return WAS.map((x) => [x]);
  return six(() => [...v.past]);
}
export function pastSimpleNeg(v) {
  if (v.base === 'be') return WAS.map((x) => [`${x}n't`, `${x} not`]);
  return six(() => neg('did', v.base));
}
export const pastCont = (v) => six((k) => [`${WAS[k]} ${ing(v)}`]);
export const pastContNeg = (v) => six((k) => neg(WAS[k], ing(v)));
export const presPerf = (v) => six((k) => v.pp.map((p) => `${HAVE(k)} ${p}`));
export const presPerfNeg = (v) => six((k) => v.pp.flatMap((p) => neg(HAVE(k), p)));
export const presPerfCont = (v) => six((k) => [`${HAVE(k)} been ${ing(v)}`]);
export const presPerfContNeg = (v) => six((k) => neg(HAVE(k), `been ${ing(v)}`));
export const pastPerf = (v) => six(() => v.pp.map((p) => `had ${p}`));
export const pastPerfNeg = (v) => six(() => v.pp.flatMap((p) => neg('had', p)));
export const willF = (v) => six(() => [`will ${v.base}`]);
export const willNeg = (v) => six(() => [`won't ${v.base}`, `will not ${v.base}`]);
export const goingTo = (v) => six((k) => [`${BE[k]} going to ${v.base}`]);
export const goingToNeg = (v) => six((k) => BE_NEG[k].map((x) => `${x} going to ${v.base}`));
export const futCont = (v) => six(() => [`will be ${ing(v)}`]);
export const futContNeg = (v) => six(() => [`won't be ${ing(v)}`, `will not be ${ing(v)}`]);
export const futPerf = (v) => six(() => v.pp.map((p) => `will have ${p}`));
export const futPerfNeg = (v) => six(() => v.pp.flatMap((p) => [`won't have ${p}`, `will not have ${p}`]));
export const cond = (v) => six(() => [`would ${v.base}`]);
export const condNeg = (v) => six(() => neg('would', v.base));
export const condPerf = (v) => six(() => v.pp.map((p) => `would have ${p}`));
export const condPerfNeg = (v) => six(() => v.pp.flatMap((p) => neg('would', `have ${p}`)));
// imperativ: [afirmativ, negativ, let's]
export const imperativ = (v) => [[v.base], [`don't ${v.base}`, `do not ${v.base}`], [`let's ${v.base}`, `let us ${v.base}`]];

const PASS = ['make', 'build', 'write', 'send', 'sell', 'buy', 'pay', 'take', 'give', 'find', 'see', 'tell', 'speak', 'eat', 'drink', 'steal', 'break', 'choose', 'teach', 'bring', 'hold', 'keep', 'leave', 'show', 'know', 'grow', 'cut', 'put', 'read', 'open', 'close', 'clean', 'use', 'check', 'install', 'update', 'save', 'delete', 'print', 'test', 'fix', 'invite', 'cook', 'wash', 'repair', 'deliver', 'produce', 'invent', 'discover', 'cancel', 'visit', 'paint', 'translate', 'store'];
export const PASSIVE = [
  ['Present Simple', (v) => `is ${v.pp[0]}`], ['Past Simple', (v) => `was ${v.pp[0]}`], ['Present Perfect', (v) => `has been ${v.pp[0]}`],
  ['Future (will)', (v) => `will be ${v.pp[0]}`], ['Present Continuous', (v) => `is being ${v.pp[0]}`], ['cu modal (must)', (v) => `must be ${v.pp[0]}`],
];

// ---------------------------------------------------------------- timpurile
export const TENSES = [
  { id: 'pres', name: 'Present Simple', ro: 'prezentul simplu', level: 'A1', group: 'Prezent', fn: presSimple, neg: presSimpleNeg, lessons: ['a1-07', 'a1-08', 'a1-09'],
    use: 'Obiceiuri, rutine, adevăruri generale, programe fixe: <i>I work in an office. Water boils at 100°C. The train leaves at 7.</i>',
    form: 'forma de bază · la <b>he/she/it + -s</b> · negația și întrebarea cu <b>do / does</b>',
    notes: ['La he/she/it: <b>-s</b> (works), <b>-es</b> după s, sh, ch, x, o (watches, goes), consoană + y → <b>-ies</b> (studies). <i>have → has</i>.', 'Negația: <b>don\'t / doesn\'t + forma de bază</b>: <i>She doesn\'t work</i> (nu „doesn\'t works”).', 'Întrebarea: <b>Do / Does + subiect + verb</b>: <i>Does he speak English?</i>', 'Greșeala tipică a românilor: <i>He work</i> ✗ → <b>He works</b> ✓.', 'Adverbele de frecvență stau <b>înaintea verbului</b>, dar <b>după be</b>: <i>I always get up early. I am always late.</i>'],
    signal: 'always, usually, often, sometimes, never, every day, on Mondays' },
  { id: 'cont', name: 'Present Continuous', ro: 'prezentul continuu', level: 'A1', group: 'Prezent', fn: presCont, neg: presContNeg, cont: true, lessons: ['a1-15', 'a1-16'],
    use: 'Ce se întâmplă <b>acum</b> sau în perioada asta, situații temporare și <b>planuri fixate</b>: <i>I\'m reading. She\'s working from home this week. We\'re meeting at 6 tomorrow.</i>',
    form: '<b>am / is / are + verb-ing</b>',
    notes: ['-ing: <i>make → making</i> (cade e), <i>stop → stopping</i> (se dublează consoana), <i>lie → lying</i>.', '<b>Verbele de stare</b> nu stau de obicei la -ing: know, like, love, want, need, understand, believe, own: <i>I know</i> (nu „I am knowing”).', 'Româna nu are formă continuă — de aceea întreabă-te: e un obicei (Present Simple) sau se întâmplă acum (Continuous)?'],
    signal: 'now, right now, at the moment, today, this week, Look!, Listen!' },
  { id: 'past', name: 'Past Simple', ro: 'trecutul simplu', level: 'A1', group: 'Trecut', fn: pastSimple, neg: pastSimpleNeg, lessons: ['a1-18', 'a1-19'],
    use: 'Acțiuni <b>încheiate</b> la un moment precizat din trecut: <i>I visited London last year. She called me yesterday.</i>',
    form: 'regulate: <b>+ -ed</b> (worked) · neregulate: forma a 2-a (went, saw) · negația / întrebarea cu <b>did + forma de bază</b>',
    notes: ['<b>did</b> poartă trecutul: <i>Did you see it?</i> (nu „Did you saw”) · <i>I didn\'t go</i> (nu „didn\'t went”).', 'be: <b>was</b> (I, he/she/it) / <b>were</b> (you, we, they).', 'Ortografie: <i>stop → stopped, study → studied, live → lived</i>.', 'Pronunție -ed: /t/ (worked), /d/ (played), /ɪd/ după t și d (wanted, needed).'],
    signal: 'yesterday, last week, two days ago, in 2020, when I was a child' },
  { id: 'imp', name: 'Imperative', ro: 'imperativul', level: 'A1', group: 'Imperativ și viitor', fn: imperativ, imp: true, lessons: ['a1-13'],
    use: 'Instrucțiuni, rugăminți, sfaturi: <i>Open the window, please. Don\'t worry! Let\'s go!</i>',
    form: 'forma de bază (Sit down!) · negativ: <b>Don\'t</b> + verb · invitație: <b>Let\'s</b> + verb',
    notes: ['Aceeași formă pentru o persoană și pentru mai multe.', 'Cu <b>please</b> sună politicos; și mai politicos: <i>Could you open the window, please?</i>'],
    signal: 'please, don\'t, let\'s' },
  { id: 'going', name: 'be going to', ro: 'viitorul planificat', level: 'A1', group: 'Imperativ și viitor', fn: goingTo, neg: goingToNeg, lessons: ['a1-20'],
    use: '<b>Intenții și planuri</b> deja hotărâte și predicții pe baza a ce vezi: <i>I\'m going to learn English. Look at the sky — it\'s going to rain.</i>',
    form: '<b>am / is / are + going to + forma de bază</b>',
    notes: ['În vorbire: <i>gonna</i> (= going to) — nu se scrie în texte formale.', 'Pentru întâlniri fixate se folosește des Present Continuous: <i>I\'m seeing the doctor tomorrow.</i>'],
    signal: 'tomorrow, next week, soon, this weekend' },
  { id: 'will', name: 'Future Simple (will)', ro: 'viitorul cu will', level: 'A2', group: 'Imperativ și viitor', fn: willF, neg: willNeg, lessons: ['a2-06'],
    use: 'Decizii luate <b>pe loc</b>, promisiuni, oferte, predicții (opinii): <i>I\'ll help you. I think it will be fine.</i>',
    form: '<b>will + forma de bază</b> (la toate persoanele) · negativ: <b>won\'t</b>',
    notes: ['Nu folosi will după <b>when, if, before, after, as soon as</b> când vorbești despre viitor: <i>When I arrive, I\'ll call you</i> (nu „when I will arrive”).'],
    signal: 'I think, probably, maybe, tomorrow, in the future' },
  { id: 'pastc', name: 'Past Continuous', ro: 'trecutul continuu', level: 'A2', group: 'Trecut', fn: pastCont, neg: pastContNeg, cont: true, lessons: ['a2-02'],
    use: 'O acțiune <b>în desfășurare</b> într-un moment din trecut, adesea întreruptă: <i>I was cooking when the phone rang.</i>',
    form: '<b>was / were + verb-ing</b>',
    notes: ['Acțiunea lungă = Past Continuous, cea scurtă care o întrerupe = Past Simple.', 'while + Past Continuous: <i>While I was working, he was sleeping.</i>'],
    signal: 'while, when, at 8 o\'clock yesterday, all evening' },
  { id: 'pperf', name: 'Present Perfect', ro: 'prezentul perfect', level: 'A2', group: 'Trecut', fn: presPerf, neg: presPerfNeg, lessons: ['a2-03', 'a2-04', 'a2-05'],
    use: 'Trecut <b>legat de prezent</b>: experiențe (ever/never), rezultate vizibile acum, perioade care continuă: <i>I have lived here for five years. Have you ever been to London?</i>',
    form: '<b>have / has + participiul trecut</b> (worked, been, seen)',
    notes: ['<b>Nu</b> se folosește cu un moment precizat din trecut: <i>I saw him yesterday</i> (nu „I have seen him yesterday”).', '<b>for</b> + durată (for 5 years), <b>since</b> + punct de început (since 2020). Româna „de 5 ani” → <i>for 5 years</i>, nu „since 5 years”.', 'Româna „locuiesc aici de 5 ani” (prezent) → engleză Present Perfect: <i>I have lived here for 5 years</i>.'],
    signal: 'ever, never, already, yet, just, for, since, so far, recently' },
  { id: 'pperfc', name: 'Present Perfect Continuous', ro: 'prezentul perfect continuu', level: 'B1', group: 'Trecut', fn: presPerfCont, neg: presPerfContNeg, cont: true, lessons: ['b1-01', 'b1-02'],
    use: 'O activitate care a început în trecut și <b>continuă</b> (accent pe durată): <i>I have been waiting for an hour.</i>',
    form: '<b>have / has been + verb-ing</b>',
    notes: ['Cu verbele de stare se folosește Present Perfect simplu: <i>I have known her for years.</i>'],
    signal: 'for, since, how long, all day, lately' },
  { id: 'pastp', name: 'Past Perfect', ro: 'mai mult ca perfectul', level: 'B1', group: 'Trecut', fn: pastPerf, neg: pastPerfNeg, lessons: ['b1-03', 'b1-04'],
    use: 'O acțiune trecută <b>înaintea altei acțiuni trecute</b>: <i>When we arrived, the film had already started.</i>',
    form: '<b>had + participiul trecut</b>',
    notes: ['Apare des cu <b>already, by the time, before, after</b> și în reported speech.'],
    signal: 'already, by the time, before, after, never … before' },
  { id: 'cond', name: 'Conditional (would)', ro: 'condiționalul prezent', level: 'B1', group: 'Condițional', fn: cond, neg: condNeg, lessons: ['b1-07', 'b1-08'],
    use: 'Situații imaginare, politețe, sfaturi: <i>I would buy a house if I had money. I\'d like a coffee.</i>',
    form: '<b>would + forma de bază</b> (\'d)',
    notes: ['În propoziția cu <b>if</b> nu pui would: <i>If I had time, I would come</i> (nu „if I would have”).'],
    signal: 'if, I\'d like, I wish' },
  { id: 'futc', name: 'Future Continuous', ro: 'viitorul continuu', level: 'B2', group: 'Imperativ și viitor', fn: futCont, neg: futContNeg, cont: true, lessons: ['b2-02'],
    use: 'O acțiune în desfășurare la un moment din viitor: <i>This time tomorrow I will be flying to New York.</i>',
    form: '<b>will be + verb-ing</b>', notes: ['Și pentru întrebări politicoase despre planuri: <i>Will you be using the car tonight?</i>'],
    signal: 'this time tomorrow, at 10 tomorrow, all day tomorrow' },
  { id: 'futp', name: 'Future Perfect', ro: 'viitorul anterior', level: 'B2', group: 'Imperativ și viitor', fn: futPerf, neg: futPerfNeg, lessons: ['b2-02'],
    use: 'O acțiune <b>încheiată până la</b> un moment din viitor: <i>By Friday I will have finished the report.</i>',
    form: '<b>will have + participiul trecut</b>', notes: ['Cuvântul-cheie: <b>by</b> (by Monday, by the time …).'],
    signal: 'by then, by Friday, by the time, before' },
  { id: 'condp', name: 'Conditional Perfect', ro: 'condiționalul trecut', level: 'B1', group: 'Condițional', fn: condPerf, neg: condPerfNeg, lessons: ['b1-10'],
    use: 'Situații ireale în trecut, regrete: <i>If I had known, I would have helped you.</i>',
    form: '<b>would have + participiul trecut</b>', notes: ['În propoziția cu if: <b>had + participiu</b> (Past Perfect).'],
    signal: 'if … had …, otherwise' },
  { id: 'passive', name: 'Passive', ro: 'diateza pasivă', level: 'B1', group: 'Pasiv', passive: true, lessons: ['a2-20', 'b1-13', 'b2-09', 'c1-12'],
    use: 'Când contează <b>acțiunea</b>, nu cine o face: <i>The database is backed up every night. The bridge was built in 1900.</i>',
    form: '<b>be</b> (în timpul dorit) + <b>participiul trecut</b>',
    notes: ['is built · was built · has been built · will be built · is being built · must be built.', 'Cine face acțiunea: <b>by</b> + persoană: <i>written by Shakespeare</i>.'],
    signal: 'by, (alternativa activă: they / people / someone)' },
];
export const TENSE = Object.fromEntries(TENSES.map((t) => [t.id, t]));

// verbele potrivite pentru un timp (exersare)
export function poolFor(t, maxLevel) {
  let vs = VERBS.filter((v) => forTenses(v) && lvOK(v, maxLevel));
  if (t.passive) return vs.filter((v) => PASS.includes(v.id));
  if (t.cont) vs = vs.filter((v) => !STATIVE.includes(v.base));
  if (t.imp) vs = vs.filter((v) => v.base !== 'be' || true);
  return vs;
}
export const isImpers = () => false;
