import * as St from './store.js';
import { schedule, preview } from './fsrs.js';
import { check, grade, dictCheck } from './check.js';
import { WORDS, WORD, LESSONS, LESSON, GITEM, LEVELS, pluralOf, ruleTitle, clozeOf, lessonItems, COLLOCATIONS, CHAPTERS, CHAPTER, WORD_CH, LESSON_CH, TEXTS, TEXT, EXAMS, EXAM_TESTS, WRITING, WRITE, FRIENDS, TRAP_LESSONS, TRAP, CULTURE, REGIONAL, CULT, PRON, PRONL, PHRASAL, MINI, POS, irregularPlural, answersOf, ROLEPLAYS, SPEAKING, PLACEMENT, PL_SKILLS, DOM_WORDS } from './data.js';
import { createPlacement, MIN_Q, MAX_Q } from './placement.js';
import { VARIANT } from './variant.js';
import { speak, speakSeq, stopSpeech, englishVoices, canRecord, startRecording, stopRecording, playRecording, stopPlayback, canListen, checkRecording, listen, stopListening, keepAwake, onBackButton, openVoiceInstall, isNative, scheduleReminders, reminderPermission, saveFile, openFile, onRestoredFile, whenNoVoice } from './native.js';
import { compareSpeech, dialogLines, plainLines, testSpeech } from './speech.js';
import { TIPS, WEEK, HOURS } from '../data/tips.js';
import { CONTACT, STORY, HOWTO, CREDITS } from '../data/about.js';
import { count, compareScore, bestAndWorst, readiness, READY, daysAway, feedbackLink, period, accOf, accGain, wordsMonthAgo, duration } from './milestone.js';
import { langOf, roSpoken } from './lang.js';
import { watchIcons } from './icons.js';
import { initLook, lookCard } from './look.js';
import * as AI from './ai.js';
import * as Gen from './gen.js';
import * as VC from './vcheck.js';
import { DOMAINS, DOM, domOn, activeDomains, wordOn, inPack, tagOf, mixNew } from './domains.js';
import * as C from './conj.js';
import * as Lex from './lexicon.js';
import TABLES from '../data/tables.js';
import APP_VERSION from './version.js';
import * as Sup from './support.js';
import { TITLES, CHEERS } from '../data/cheers.js';
import { STORY_ASK, STORY_SHORT, TIERS, KOFI, NEXT_FEATURE, THANKS, LABS } from '../data/support.js';
const { IRREG } = C;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function toast(msg) {
  let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 3500);
}
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = (h) => String(h || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const view = $('#view');
const say = (t, lang) => sayAt(t, St.settings().ttsRate || 0.9, lang);
// Dialogurile („Nume: replică”) se aud cu voci diferite, fără numele vorbitorilor; restul, cu vocea obișnuită.
// Textul românesc se citește cu voce românească; lang lipsă = se deduce din text.
async function sayAt(t, rate, lang = langOf(t)) {
  if (lang === 'ro') return speakSeq([{ text: roSpoken(t), lang: 'ro-RO', rate: 1, pause: 0 }]);
  const d = dialogLines(t);
  if (!d) return speak(t, rate);
  const v = await dialogVoices();
  const ps = $$('.tx p'); const mark = ps.length === d.length;
  const ok = await speakSeq(d.map((l) => ({ text: l.text, rate, ...v[l.n] })), (i) => { if (mark) ps.forEach((x, k) => x.classList.toggle('now', k === i)); });
  if (mark && ok) ps.forEach((x) => x.classList.remove('now'));
  return ok;
}
// Vocile pentru vorbitorul 1, 2, 3: cele alese în Setări, altfel două voci engleze diferite; dacă telefonul are una singură, schimbăm înălțimea.
async function dialogVoices() {
  const st = St.settings(); const all = await englishVoices();
  const loc = all.filter((v) => v.local && !/language$/i.test(v.name)); const pool = loc.length > 1 ? loc : all;
  const byName = (n) => all.find((v) => v.name === n);
  const a = byName(st.voiceA) || pool.find((v) => /gba|gbc|iob|sfg|tpc/i.test(v.name)) || pool[0] || null;
  const b = byName(st.voiceB) || pool.find((v) => v !== a && /gbb|gbd|iol|iom|tpd/i.test(v.name)) || pool.find((v) => v !== a) || null;
  if (!a || !b || a === b) return [{ pitch: 1.12 }, { pitch: 0.82 }, { pitch: 1.3 }];
  return [{ voice: a }, { voice: b }, { voice: a, pitch: 0.8 }];
}
let toldNoVoice = false;
whenNoVoice(() => { if (!toldNoVoice) { toldNoVoice = true; toast('Telefonul nu are voce românească. O poți instala din Setări → Voce.'); } });
const sayAuto = (t, lang) => { if (St.settings().autoAudio !== false) say(t, lang); };
// Ce se aude la un exercițiu și în ce limbă: la „Ce înseamnă?” răspunsul corect e în română.
const answerLang = (item) => (item.say || item.t !== 'mc' ? 'en' : item.aLang || langOf(item.a[0], item.opts));
const { shuffle } = Gen;
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];

// ---------------------------------------------------------------- navigare
let stack = [];
let navToken = 0;
function go(fn, ...args) { stack.push({ fn, args }); draw(); }
function root(fn, ...args) { stack = [{ fn, args }]; draw(); }
function draw() {
  navToken++; hushAll();
  const top = stack[stack.length - 1];
  $('#back').hidden = stack.length < 2;
  view.innerHTML = '';
  window.scrollTo(0, 0);
  $$('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.tab === (top.fn.tab || stack[0].fn.tab)));
  top.fn(...top.args);
  if ([Home, Cards, Lessons, Stats, Chapter].includes(top.fn)) celebrate(); // doar între activități, niciodată în lecție
}
// la părăsirea ecranului: oprește vocea, înregistrarea și ascultarea
function micOff() { stopRecording(); stopPlayback(); stopListening(); }
function hushAll() { stopSpeech(); micOff(); }
function back() { stopSpeech(); if (stack.length > 1) { stack.pop(); draw(); return true; } return false; }
function setTitle(t) { $('#title').textContent = t; }
// Glisare stânga/dreapta: ecranul curent setează view._swipe = (dir) => …  ('prev' = glisare spre dreapta, 'next' = spre stânga)
(() => {
  let sx = 0, sy = 0, st = 0, skip = false;
  view.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); skip = !!e.target.closest('input, textarea, select, .chips, .order'); }, { passive: true });
  view.addEventListener('touchend', (e) => {
    if (!view._swipe || skip) return;
    const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy) && Date.now() - st < 900) {
      const dir = dx < 0 ? 'next' : 'prev';
      const card = $('.flash', view); if (card) card.classList.add(dir === 'next' ? 'out-l' : 'out-r');
      setTimeout(() => view._swipe && view._swipe(dir), card ? 120 : 0);
    }
  }, { passive: true });
})();
let slideIn = '';
function navHTML(canPrev, canNext, nextLabel = 'Următor') {
  return `<div class="navrow"><button id="nprev" class="ghost small" ${canPrev ? '' : 'disabled'}>‹ Anterior</button>
    <span class="muted small">glisează ← →</span><button id="nnext" class="ghost small" ${canNext ? '' : 'disabled'}>${nextLabel} ›</button></div>`;
}
function bindNav(onPrev, onNext) {
  const p = $('#nprev'), n = $('#nnext');
  if (p) p.onclick = () => { if (onPrev) { slideIn = 'in-r'; onPrev(); } };
  if (n) n.onclick = () => { if (onNext) { slideIn = 'in-l'; onNext(); } };
  view._swipe = (dir) => {
    if (dir === 'prev' && onPrev) { slideIn = 'in-r'; onPrev(); } else if (dir === 'next' && onNext) { slideIn = 'in-l'; onNext(); }
    else { const c = $('.flash', view); if (c) c.classList.remove('out-l', 'out-r'); }
  };
}
function screen(tok, html, setup) {
  if (tok !== navToken) return new Promise(() => {}); // ecran părăsit
  view._swipe = null; micOff();
  view.innerHTML = html;
  if (slideIn) { const c = $('.flash', view); if (c) c.classList.add(slideIn); slideIn = ''; }
  window.scrollTo(0, 0);
  return new Promise((res) => setup(res));
}

// ---------------------------------------------------------------- utilitare cuvinte
function wordHTML(w, big = true) {
  const cls = big ? 'word' : 'w-sm';
  const to = w.type === 'v' && !/^to /.test(w.en) ? '<span class="to">to </span>' : '';
  return `<span class="${cls}">${to}${esc(w.en)}${w.sense ? ` <span class="sense">(${esc(w.sense)})</span>` : ''}</span>${big ? ipaHTML(w) : ''}`;
}
// transcrierea fonetică, ca în dicționar (se poate ascunde din Setări)
const ipaHTML = (w) => (w.ipa && St.settings().ipa !== false ? `<span class="ipa"> /${esc(w.ipa)}/</span>` : '');
function infoHTML(w) {
  const parts = [];
  if (POS[w.pos]) parts.push(`<i>${POS[w.pos]}</i>`);
  if (w.type === 'n') {
    const pl = pluralOf(w);
    if (pl === 'nenumărabil') parts.push('<b>nenumărabil</b> (fără a/an, fără plural)');
    else if (pl === 'doar plural') parts.push('<b>doar plural</b>');
    else if (pl) parts.push(`plural: <b>${esc(pl)}</b>${irregularPlural(w) ? ' (neregulat)' : ''}`);
  } else if (w.type === 'v') {
    const v = C.VERB[w.en.replace(/^to /, '')];
    if (v && v.group !== 'R') parts.push(`neregulat: <b>${esc(v.past.join('/'))} · ${esc(v.pp.join('/'))}</b>`);
    else if (w.forms.length) parts.push(`<b>${esc(w.forms.join(' · '))}</b>`);
    else if (v) parts.push(`regulat: ${esc(v.past[0])}`);
  } else if (w.forms.length) parts.push(`<b>${esc(w.forms.join(' · '))}</b>`);
  return parts.length ? `<div class="info">${parts.join(' · ')}</div>` : '';
}
function exampleHTML(w) {
  const one = (de, ro) => `<div class="example say" data-say="${esc(de)}">🔊 ${esc(de)}<div class="muted">${esc(ro)}</div></div>`;
  return (w.ex ? one(w.ex, w.exRo) : '') + (w.ex2 ? one(w.ex2, w.ex2Ro) : '');
}
// lista „Vocabular” din filtre: ce înveți, doar general sau un domeniu
const packOptions = (sel) => `<option value="all">Ce învăț eu${activeDomains().length ? ' (general + domeniile mele)' : ''}</option><option value="daily" ${sel === 'daily' ? 'selected' : ''}>Doar general</option>
  <optgroup label="Domenii">${DOMAINS.map((d) => `<option value="${d.id}" ${sel === d.id ? 'selected' : ''}>${d.icon} ${esc(d.name)}</option>`).join('')}</optgroup>`;
const now = () => Date.now();

function dueWords() {
  const c = St.S().cards; const t = now();
  return WORDS.filter((w) => wordOn(w) && c[w.id] && c[w.id].reps && !c[w.id].known && c[w.id].due <= t)
    .sort((a, b) => c[a.id].due - c[b.id].due);
}
function dueGrammar() {
  const c = St.S().cards; const t = now();
  return Object.keys(GITEM).filter((id) => c[id] && c[id].reps && c[id].due <= t);
}
// Cuvinte noi rămase azi. Când se adună repetări, cele noi se reduc (sau se opresc) până le recuperezi.
const REV_MANY = 60, REV_STOP = 120, REV_CHUNK = 50;
function newWordsPlan() {
  const st = St.settings(); const base = Math.max(0, st.newPerDay - St.today().newc);
  const due = dueWords().length;
  if (st.smartNew === false || due < REV_MANY) return { left: base, base, due, cut: false };
  return { left: due >= REV_STOP ? 0 : Math.ceil(base / 2), base, due, cut: base > 0 };
}
// where: nimic = cuvintele noi ale zilei; id de capitol; 'dom:<id>' = doar un domeniu
function unseenWords(where) {
  const c = St.S().cards;
  const avail = LEVELS.filter((l) => l.vocab).map((l) => l.id);
  const dom = where?.startsWith('dom:') ? where.slice(4) : null;
  const ch = where && !dom ? CHAPTER[where] : null;
  const inCh = ch ? new Set(ch.words.map((w) => w.id)) : null;
  const si = ch || dom ? 0 : startIdx();
  // cuvintele specifice unui domeniu se învață de la început, oricare ar fi nivelul de pornire la vocabularul general
  const list = WORDS.filter((w) => (dom ? w.doms.includes(dom) : wordOn(w)) && avail.includes(w.level) && (w.dom || LEVEL_ORDER.indexOf(w.level) >= si) && (!inCh || inCh.has(w.id)) && !(c[w.id] && (c[w.id].reps || c[w.id].known)));
  // ordinea: nivel → capitol (ca în manual) → ordinea din listă
  const chi = (w) => (WORD_CH[w.id] ?? 999);
  const byLevel = (a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || chi(a) - chi(b) || a.order - b.order;
  list.sort(byLevel);
  if (ch || dom) return list;
  const doms = activeDomains().map((d) => d.id);
  const special = (w) => w.doms.some((d) => doms.includes(d));
  const share = Math.max(0, Math.min(100, St.settings().itShare ?? 25));
  return share ? mixNew(list.filter((w) => !special(w)), list.filter(special), share, doms) : [...list.filter((w) => !w.dom), ...list.filter((w) => w.dom)];
}
// lecțiile în ordinea capitolelor
function orderedLessons() {
  const seen = new Set(); const out = [];
  for (const ch of CHAPTERS) for (const id of ch.lessons) if (LESSON[id] && !seen.has(id)) { seen.add(id); out.push(LESSON[id]); }
  for (const l of LESSONS) if (!seen.has(l.id)) out.push(l);
  return out.sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
}
function startIdx() { return Math.max(0, LEVEL_ORDER.indexOf(St.settings().startLevel || 'A1')); }
function nextLesson() {
  const ls = St.S().lessons; const si = startIdx();
  return orderedLessons().find((l) => LEVEL_ORDER.indexOf(l.level) >= si && !(ls[l.id] && ls[l.id].done))
    || orderedLessons().find((l) => !(ls[l.id] && ls[l.id].done)) || null;
}
function currentLevel() {
  const nl = nextLesson();
  return nl ? nl.level : 'C1';
}

// ---------------------------------------------------------------- componente exerciții
function progressHTML(p) {
  if (!p) return '';
  const pct = Math.round(100 * p.i / Math.max(1, p.n));
  return `<div class="prog"><div class="prog-label">${esc(p.label || '')}<span>${p.i}/${p.n}</span></div><div class="bar"><div style="width:${pct}%"></div></div></div>`;
}

async function explainMistake(item, given, expected, btn) {
  btn.disabled = true; btn.textContent = 'Profesorul se gândește…';
  try {
    const txt = await AI.ask('Ești profesor de engleză pentru vorbitori de română. Explică pe scurt (3–6 propoziții, în română) de ce răspunsul elevului e greșit și care e regula, cu un exemplu nou. Fără introduceri, fără laude. Poți folosi **bold**.',
      [{ role: 'user', content: `Exercițiu: ${strip(item.q)}${item.ro ? `\nTraducere: ${item.ro}` : ''}${item.rule ? `\nTemă: ${ruleTitle(item.rule)}` : ''}\nRăspunsul elevului: ${given || '(gol)'}\nRăspunsul corect: ${expected}${item.ex ? `\nExplicație existentă: ${strip(item.ex)}` : ''}` }], { maxTokens: 500 });
    const box = $('#xplres'); if (box) box.innerHTML = `<div class="expl ai">${md(txt)}</div>`;
    btn.remove();
  } catch (e) { btn.disabled = false; btn.textContent = '🧑‍🏫 Explică-mi greșeala'; toast('⚠️ ' + e.message); }
}
function askItem(tok, item, prog) {
  return screen(tok, `
    ${progressHTML(prog)}
    ${item.canPrev ? navHTML(true, false) : ''}
    <div class="card ex">
      ${item.tag ? `<div class="tag">${esc(item.tag)}</div>` : ''}
      <div class="q">${item.q}</div>
      ${item.ro ? `<div class="muted q-ro">${esc(item.ro)}</div>` : ''}
      ${item.ctx ? `<details class="ctx" ${item.ctxOpen ? 'open' : ''}><summary>📄 Vezi textul</summary>${item.ctx}</details>` : ''}
      <div id="ans"></div>
      <div id="fb"></div>
    </div>`, (done) => {
    const ans = $('#ans'); const fb = $('#fb');
    let finished = false;
    item._hinted = false;
    if (item.play) item.play();
    else if (item.sayFirst) (item.forceSay ? say : sayAuto)(item.sayFirst);

    if (item.canPrev) bindNav(() => { if (!finished) { finished = true; done({ prev: true }); } }, null);
    const finish = (given, r) => {
      if (finished) return; finished = true;
      view._swipe = null;
      if (item.exam) { done({ res: r.res, given }); return; }
      const label = r.res === 'ok' ? '✅ Corect!' : r.res === 'almost' ? '🟡 Aproape corect' : '❌ Greșit';
      fb.innerHTML = `
        <div class="fb ${r.res}">
          <div class="fb-h">${label}</div>
          ${r.res !== 'ok' || item.t !== 'mc' ? `<div>Corect: <b class="say" data-say="${esc(item.say || r.expected)}" data-lang="${answerLang(item)}">${esc(r.expected)}</b> 🔊</div>` : ''}
          ${r.why ? `<div class="why">${esc(r.why)}</div>` : ''}
          ${item.ex ? `<div class="expl">${esc(item.ex)}</div>` : ''}
          ${r.res !== 'ok' && LESSON[item.rule]?.gold ? `<div class="goldfb">📌 ${esc(LESSON[item.rule].gold.rule)}</div>` : ''}
        </div>
        ${r.res !== 'ok' && AI.configured() ? '<button id="xpl" class="ghost wide">🧑‍🏫 Explică-mi greșeala</button><div id="xplres"></div>' : ''}
        <div class="row">
          <button id="cont" class="primary">Continuă →</button>
        </div>
        ${r.res !== 'ok' && item.t !== 'mc' ? '<button id="right" class="linkbtn">Răspunsul meu era tot corect (ex. sinonim)…</button>' : ''}`;
      if (item.say || r.res !== 'ok') sayAuto(item.say || r.expected, answerLang(item));
      $('#cont').onclick = () => done({ res: r.res, given });
      const xpl = $('#xpl');
      if (xpl) xpl.onclick = () => explainMistake(item, given, r.expected, xpl);
      const right = $('#right');
      // „Am avut dreptate” cere confirmare (2 atingeri), ca să nu fie apăsat din greșeală.
      // Nu modifică niciodată cuvântul / răspunsul corect — doar nota acestui răspuns,
      // și cu prudență: se notează „Greu”, deci cuvântul revine mai curând.
      if (right) {
        let armed = false, tm = null;
        right.onclick = () => {
          if (!armed) {
            armed = true;
            right.classList.add('armed');
            right.textContent = 'Sigur? Atinge din nou pentru a confirma';
            tm = setTimeout(() => { armed = false; right.classList.remove('armed'); right.textContent = 'Răspunsul meu era tot corect (ex. sinonim)…'; }, 4000);
            return;
          }
          clearTimeout(tm);
          done({ res: 'almost', given, override: true });
        };
      }
      $('#cont').focus();
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    // „Nu știu” la alegere și ordonare (item.dunno): se notează ca greșit, fără să fie nevoie să ghicești
    const dkBtn = item.dunno ? '<button id="dk" class="ghost wide">🤷 Nu știu</button>' : '';
    const bindDk = (lock) => {
      const b = $('#dk'); if (!b) return;
      b.onclick = () => { if (finished) return; b.disabled = true; if (!item.exam) lock(); finish('', { res: 'wrong', expected: item.a[0] }); };
    };
    if (item.t === 'mc') {
      const opts = item.fixedOrder ? item.opts : shuffle(item.opts);
      ans.innerHTML = `<div class="opts">${opts.map((o) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>${dkBtn}`;
      $$('.opt', ans).forEach((b) => b.onclick = () => {
        if (finished) return;
        const o = b.dataset.o; const ok = o === item.a[0];
        if (!item.exam) {
          if ($('#dk')) $('#dk').disabled = true;
          $$('.opt', ans).forEach((x) => { x.disabled = true; if (x.dataset.o === item.a[0]) x.classList.add('good'); });
          if (!ok) b.classList.add('bad');
        }
        finish(o, { res: ok ? 'ok' : 'wrong', expected: item.a[0] });
      });
      bindDk(() => $$('.opt', ans).forEach((x) => { x.disabled = true; if (x.dataset.o === item.a[0]) x.classList.add('good'); }));
    } else if (item.t === 'order') {
      const words = shuffle(item.a[0].replace(/[.!?]$/, '').split(' '));
      const chosen = [];
      ans.innerHTML = `<div class="built" id="built"><span class="muted">Atinge cuvintele în ordinea corectă</span></div>
        <div class="chips" id="chips">${words.map((w, i) => `<button class="chip" data-i="${i}">${esc(w)}</button>`).join('')}</div>
        <div class="row"><button id="clr" class="ghost">Șterge</button><button id="chk" class="primary">Verifică</button></div>${dkBtn}`;
      bindDk(() => { $('#chk').disabled = true; $('#clr').disabled = true; });
      const renderBuilt = () => {
        $('#built').innerHTML = chosen.length ? chosen.map((i, k) => `<button class="chip in" data-k="${k}">${esc(words[i])}</button>`).join('') : '<span class="muted">Atinge cuvintele în ordinea corectă</span>';
        $$('#chips .chip').forEach((b) => b.hidden = chosen.includes(+b.dataset.i));
        $$('#built .chip').forEach((b) => b.onclick = () => { if (finished) return; chosen.splice(+b.dataset.k, 1); renderBuilt(); });
      };
      $$('#chips .chip').forEach((b) => b.onclick = () => { if (finished) return; chosen.push(+b.dataset.i); renderBuilt(); });
      $('#clr').onclick = () => { if (finished) return; chosen.length = 0; renderBuilt(); };
      $('#chk').onclick = () => {
        if (finished || !chosen.length) return;
        const given = chosen.map((i) => words[i]).join(' ');
        const r = check(given, item.a);
        if (r.res === 'almost' && !/mari\/mici/.test(r.why || '')) r.res = 'wrong';
        $('#chk').disabled = true; $('#clr').disabled = true; if ($('#dk')) $('#dk').disabled = true;
        finish(given, r);
      };
    } else { // type
      ans.innerHTML = `
        <input id="inp" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Scrie răspunsul…">
        ${item.hint ? `<div id="hintbox" class="hint" hidden>${esc(item.hint)}</div>` : ''}
        <div class="row">
          ${item.hint ? '<button id="hint" class="ghost">💡 Indiciu</button>' : ''}
          <button id="skip" class="ghost">Nu știu</button>
          <button id="chk" class="primary">Verifică</button>
        </div>`;
      const inp = $('#inp');
      setTimeout(() => inp.focus(), 50);
      if (item.hint) $('#hint').onclick = () => { $('#hintbox').hidden = false; item._hinted = true; };
      const doCheck = (skip) => {
        if (finished) return;
        const given = skip ? '' : inp.value;
        if (!skip && !given.trim()) { inp.focus(); return; }
        const r = skip ? { res: 'wrong', expected: item.a[0] } : item.checker ? item.checker(given) : check(given, item.a);
        if (item._hinted && r.res === 'ok') r.res = 'almost', r.why = 'Corect, cu indiciu.';
        inp.disabled = true; $('#chk').disabled = true; $('#skip').disabled = true;
        inp.blur();
        finish(given, r);
      };
      $('#chk').onclick = () => doCheck(false);
      $('#skip').onclick = () => doCheck(true);
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doCheck(false); } };
    }
  });
}

// Alte exerciții pentru același lucru (același cuvânt, aceeași regulă, același text).
function siblings(it) {
  if (it.mk || it.exam) return [];
  const tag = (e) => ({ ...e, tag: it.tag });
  const others = (list) => list.filter((e) => e.id !== it.id).map(tag);
  if (it.wid && WORD[it.wid]) return it.rule === 'vocab' ? roEnForms(WORD[it.wid]) : meaningForms(WORD[it.wid]);
  if (it.nid && WORD[it.nid]) return it.rule === 'gen-pl' ? Gen.pluralForms(WORD[it.nid]) : Gen.articleForms(WORD[it.nid]);
  if (it.vinf) return Gen.conjForms(it.vinf);
  if (it.vid && C.VERB[it.vid]) return irvForms(C.VERB[it.vid]);
  if (it.ph) return phraseForms(CHAPTER[it.ph[0]], CHAPTER[it.ph[0]].phrases[it.ph[1]]);
  if (it.id && GITEM[it.id]) return others(lessonItems(LESSON[GITEM[it.id].rule] || LESSON[it.id.split(':')[1]]));
  if (it.cid || it.pvid) return []; // colocațiile și phrasal verbs au propria repetare
  const [k, id] = String(it.rule || '').split(/:(.*)/);
  if (k === 'ff') return FRIENDS.filter((f) => f.en === it.fid).flatMap(friendForms);
  if (k === 'rg') return REGIONAL.filter((r) => r.ro === it.rid).flatMap(regionalForms);
  if (k === 'mp' || k === 'ms') return allPairs().map(({ p }) => pairItem(p, 'mp'));
  if (k === 'pr' && PRONL[id]) return it.id ? others(PRONL[id].exercises) : PRONL[id].pairs.map((p) => pairItem(p, it.rule));
  if (k === 'tr' && TRAP[id]) return others(TRAP[id].exercises);
  if (k === 'cu' && CULT[id]) return others(CULT[id].quiz);
  if (k === 'mini' && MINI[id]) return others(MINI[id]);
  if (k === 'tp') return tenseItems(id, 6);
  if (k === 'tx' && TEXT[id]) return textQuestions(TEXT[id], !!it.ctx);
  if (k === 'dc' && TEXT[id]) return TEXT[id].dict.map((x) => dictItem(TEXT[id], x, it.tag));
  return [];
}

// Rulează o serie de exerciții. Ce ai greșit revine peste câteva întrebări (până la 2 reîncercări),
// dar în altă variantă; exercițiul identic se repetă doar când nu există altul.
// La fel între sesiuni: un exercițiu greșit data trecută e înlocuit cu altul pe aceeași temă.
async function runSession(tok, items, { label = '', onFirst, exam = false } = {}) {
  const used = new Set(items.map(Gen.itemKey));
  const variant = (it, strict) => {
    const v = Gen.pickVariant(siblings(it), used, strict);
    if (v) used.add(Gen.itemKey(v));
    return v;
  };
  const queue = items.map((it) => {
    const v = !exam && St.isMissed(Gen.itemKey(it)) ? variant(it, true) : null;
    return { it: v ? { ...v, orig: it } : it, tries: 0 };
  });
  const sum = { total: items.length, ok: 0, almost: 0, wrong: 0, mist: [] };
  let done = 0;
  while (queue.length) {
    const q = queue.shift();
    const r = await askItem(tok, q.it, { i: done, n: done + queue.length + 1, label: label + (q.tries ? (q.alt ? ' · altă variantă' : ' · din nou') : '') });
    done++;
    const bad = r.res === 'wrong';
    if (!exam && (bad || q.tries === 0)) St.noteMiss(Gen.itemKey(q.it), bad);
    if (q.tries === 0) {
      sum[r.res]++;
      if (!bad) { sum.xp = (sum.xp || 0) + 1; St.addXP(1); }
      if (bad) sum.mist.push({ it: q.it, given: r.given });
      St.recordAttempt(q.it.rule, !bad, bad ? { q: strip(q.it.q), given: r.given || '(gol)', exp: q.it.a[0] } : null);
      if (onFirst) onFirst(q.it, r.res);
      const o = q.it.orig;
      if (o) { // varianta ține locul exercițiului programat: îi mută și lui scadența
        if (!bad) St.noteMiss(Gen.itemKey(o), false);
        const oc = o.id && GITEM[o.id] && St.card(o.id);
        if (oc && oc.due <= now()) St.setCard(o.id, schedule(oc, grade(r.res)));
      }
    }
    if (!exam && bad && q.tries < 2) {
      const v = variant(q.it, false);
      queue.splice(Math.min(queue.length, 3), 0, { it: v || q.it, tries: q.tries + 1, alt: !!v });
    }
  }
  St.save();
  return sum;
}

// confetti din CSS (oprit dacă telefonul cere mai puține animații)
const confettiHTML = () => `<div class="confetti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 7) * 0.12}s;background:var(--c${i % 4})"></i>`).join('')}</div>`;
const tilesHTML = (xs) => `<div class="tiles stiles">${xs.map(([n, t]) => `<div class="tile"><span class="tn">${n}</span>${t}</div>`).join('')}</div>`;

function endScreen(tok, sum, { title = 'Gata!', note = '', againItems = true, party = false, cmp = '', extra = '', next = null } = {}) {
  const pct = sum.total ? Math.round(100 * (sum.ok + sum.almost * 0.5) / sum.total) : 100;
  return screen(tok, `${party ? confettiHTML() : ''}
    <div class="card center">
      <div class="big-emoji">${pct >= 85 ? '🏆' : pct >= 60 ? '👍' : '💪'}</div>
      <h2>${esc(title)}</h2>
      <div class="score">${pct}%</div>
      <div class="muted">✅ ${sum.ok} · 🟡 ${sum.almost} · ❌ ${sum.wrong} din ${sum.total}</div>
      ${cmp ? `<p class="cmp">${esc(cmp)}</p>` : ''}
      ${sum.xp ? `<div class="xpwin">⭐ +${sum.xp} puncte</div>` : ''}
      ${note ? `<p>${note}</p>` : ''}
    </div>
    ${extra}
    ${sum.mist.length ? `<div class="card"><h3>De reținut</h3>${sum.mist.map((m) => `
      <div class="mist"><div class="muted">${esc(strip(m.it.q))}</div>
      <div><s>${esc(m.given || '—')}</s> → <b class="say" data-say="${esc(m.it.say || m.it.a[0])}" data-lang="${answerLang(m.it)}">${esc(m.it.a[0])}</b></div></div>`).join('')}</div>` : ''}
    <div class="row">
      ${sum.mist.length && againItems ? '<button id="again" class="ghost">Repetă greșelile</button>' : ''}
      <button id="fin" class="${next ? 'ghost' : 'primary'}">Gata</button>
    </div>
    ${next ? `<button id="nextgo" class="primary wide">${esc(next.label)}</button>` : ''}`, (done) => {
    $('#fin').onclick = () => done('fin');
    const a = $('#again'); if (a) a.onclick = () => done('again');
    const nx = $('#nextgo'); if (nx) nx.onclick = () => done('next');
  });
}

// opts.next = { label, run }: butonul pentru pasul următor
async function finishWithEnd(tok, sum, opts) {
  let s = sum;
  if (sum.total >= 5) {
    const pct = (sum.ok + sum.almost * 0.5) / sum.total;
    let b = 5; if (pct >= 1) { b += 5; St.S().game.perfect++; }
    St.addXP(b, pct >= 1 ? 'sesiune perfectă' : ''); sum.xp = (sum.xp || 0) + b;
  }
  for (;;) {
    const r = await endScreen(tok, s, opts);
    if (r === 'again') { s = await runSession(tok, s.mist.map((m) => m.it), { label: 'Greșeli' }); opts = { title: 'Greșeli repetate', next: opts?.next }; continue; }
    back(); if (r === 'next') opts.next.run(); return;
  }
}

// ---------------------------------------------------------------- AZI
const GOALS = [15, 30, 60, 90];
function sessionBlocks() {
  const st = St.settings(); const t = St.today();
  const goal = st.dailyGoal || 60;
  const dueV = dueWords().length, dueG = dueGrammar().length;
  const plan = newWordsPlan(); const newLeft = plan.left; const unseen = unseenWords().length;
  const paused = plan.cut && !newLeft && unseen > 0;
  const revEnough = t.rev >= 100; // după 100 de repetări într-o zi trecem la restul sesiunii, chiar dacă au mai rămas
  const nl = nextLesson(); const nt = nextText();
  const mist = openMistakes((r) => /^(wr|dc|sp):/.test(r)).length; const weak = weakRules();
  const wNext = WRITING.find((w) => w.level === currentLevel() && wrStat(w.id).best === undefined) || WRITING.find((w) => wrStat(w.id).best === undefined);
  const lesToday = !!t.steps.lesson || !nl;
  // echilibru: înțelegere, vorbire, scriere — pe rând la 30 min, toate la 60+ min
  const turn = ['in', 'say', 'out'][Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5) % 3];
  const blocks = [
    { k: 'rev', ic: '🔁', t: 'Repetă', s: dueV || dueG ? [dueV ? `${dueV} cuvinte` : '', dueG ? `${dueG} exerciții de gramatică` : ''].filter(Boolean).join(' + ') : 'nimic de repetat acum',
      done: (!dueV && !dueG) || revEnough, run: () => go(dueV ? VocabReview : GrammarReview) },
    { k: 'new', ic: '✨', t: 'Învață ceva nou', s: [paused ? 'cuvinte noi: după ce scad repetările' : newLeft && unseen ? `${newLeft} cuvinte noi${plan.cut ? ' (mai puține: ai multe de repetat)' : ''}` : '', goal >= 30 && !lesToday ? `lecția „${nl.title}”` : ''].filter(Boolean).join(' + ') || 'gata pentru azi',
      done: (paused ? revEnough : !(newLeft && unseen)) && (goal < 30 || lesToday), run: () => (newLeft && unseen || goal < 30 || lesToday ? go(NewWords, 0) : go(Lesson, nl.id)) },
    { k: 'in', ic: '📰', t: 'Înțelege', s: nt ? `${nt.level} · ${nt.title} — ascultă, apoi citește` : 'alege un text', min: 30, turn: 1,
      done: !!t.steps.text, run: () => (nt ? go(TextView, nt.id) : go(TextList)) },
    { k: 'say', ic: '🗣️', t: 'Vorbește', s: 'vorbirea de azi: 4 propoziții și o întrebare', min: 30, turn: 1,
      done: !!t.steps.speak || !!t.steps.say, run: () => go(DailySpeak) },
    { k: 'out', ic: '✍️', t: 'Exprimă-te', s: weak.length || mist ? `antrenament țintit${mist ? ` · ${mist} greșeli de recuperat` : ''}` : wNext ? `scriere: ${wNext.title}` : 'antrenament țintit', min: 30, turn: 1,
      done: !!t.steps.targeted || !!t.steps.write, run: () => (weak.length || mist || !wNext ? go(Targeted, null) : go(WritingTask, wNext.id)) },
  ];
  return blocks.filter((b) => (!b.min || goal >= b.min) && (!b.turn || goal >= 60 || b.k === turn));
}
const st0 = () => St.settings();
function Home(keepTip = false) {
  setTitle('VV English');
  const fresh = !Object.keys(St.S().cards).length;
  if (!st0().variantAsked) { VariantChoice(); return; }
  if (!st0().domAsked && fresh) { DomainChoice(); return; }
  if (!st0().startAsked && fresh) { StartChoice(); return; }
  if (!st0().planAsked && fresh) { PlanChoice(); return; }
  if (St.S().game.party) { LevelDone(St.S().game.party); return; }
  const st = St.settings(); const t = St.today();
  const goal = st.dailyGoal || 60;
  const mins = Math.round(t.time / 60);
  const blocks = sessionBlocks();
  const doneN = blocks.filter((b) => b.done).length;
  const next = blocks.find((b) => !b.done);
  const started = mins > 2;
  if (!next && started) St.bonusOnce('session', 25, 'sesiunea zilei terminată 🎉');
  const sk = skillProfile().filter((x) => x.v !== null).sort((a, b) => a.v - b.v)[0];
  const nWords = Gen.learnedWords().length; const lost = !St.streak() && !St.isActive(t) && nWords && daysAway(St.S().days, St.isActive, St.dayKey) >= 1;
  const plan = planText();
  // alt sfat la fiecare deschidere a paginii Azi (pe rând, ca să apară toate); schimbarea obiectivului nu îl schimbă
  if (!keepTip) { St.S().tipN = ((St.S().tipN ?? -1) + 1) % TIPS.length; St.save(); }
  const tip = TIPS[(St.S().tipN || 0) % TIPS.length];
  view.innerHTML = `
    <div class="card hero">
      <div class="hero-row">
        ${lost ? `<div><div class="muted">Cuvinte învățate</div><div class="hero-n">📚 ${nWords}</div></div>` : `<div><div class="muted">Serie${St.S().game.freezes ? ` · 🧊${St.S().game.freezes}` : ''}</div><div class="hero-n">${flame()} ${St.streak()} ${St.streak() === 1 ? 'zi' : 'zile'}</div></div>`}
        <div class="right"><div class="muted">Azi · ⏱ ${mins} min</div><div class="hero-n">⭐ ${t.xp || 0} / ${xpGoal()}</div></div>
      </div>
      <div class="bar"><div style="width:${Math.min(100, Math.round((t.xp || 0) / xpGoal() * 100))}%"></div></div>
      ${lost ? `<p class="small center streakwarn">👋 Bine ai revenit! ${nWords === 1 ? 'Cuvântul învățat a rămas' : `Cele ${count(nWords, 'cuvânt', 'cuvinte')} învățate au rămas`}.${dueWords().length ? ' Începe cu o repetare scurtă.' : ' Continuă de unde ai rămas.'}</p>` : !St.isActive(t) ? `<p class="small center streakwarn">${St.streak() ? `🔥 Adună 10 puncte azi ca să-ți păstrezi seria de ${St.streak()} zile.` : '🔥 Adună 10 puncte azi și începi o serie nouă.'}</p>` : ''}
      ${next ? `<button id="go" class="primary wide big">▶ ${started ? 'Continuă' : 'Începe'} sesiunea<span class="sub">pasul ${blocks.indexOf(next) + 1}/${blocks.length} · ${esc(next.t)}</span></button>`
    : `<div class="center"><p>🎉 Sesiunea de azi e gata!</p><button id="more" class="primary wide">+ Încă puțin: următoarea lecție</button></div>`}
      <div class="chips goal">${GOALS.map((g) => `<button class="chip ${g === goal ? 'on' : ''}" data-g="${g}">${g} min</button>`).join('')}</div>
      ${plan && !St.isActive(t) ? `<p class="muted small center">🕗 Planul tău: ${esc(plan)}</p>` : ''}
    </div>
    ${st.startAsked === 'explore' && !St.S().placement && !Object.keys(St.S().lessons).length ? '<button class="step" id="plhome"><span class="ic">🧭</span><span class="st"><b>Nu știi de unde să începi?</b><span class="muted">Fă testul de plasare, ~25 min</span></span><span class="chev">›</span></button>' : ''}
    ${st.domAsked ? '' : `<button class="step next" id="domnew"><span class="ic">🧭</span><span class="st"><b>Alege-ți domeniile</b><span class="muted">${DOMAINS.length} domenii de vocabular: medicină, afaceri, construcții…</span></span><span class="chev">›</span></button>`}
    <h3 class="sec">Sesiunea de azi <span class="muted small">${doneN}/${blocks.length}</span></h3>
    ${blocks.map((b, i) => `<button class="step ${b.done ? 'done' : ''} ${b === next ? 'next' : ''}" data-b="${i}"><span class="ic">${b.done ? '✅' : b.ic}</span>
      <span class="st"><b>${i + 1}. ${esc(b.t)}</b><span class="muted">${esc(b.s)}</span></span><span class="chev">›</span></button>`).join('')}
    ${sk && sk.v < 0.8 ? `<button class="step" id="weak"><span class="ic">🎯</span><span class="st"><b>Punctul tău slab: ${esc(sk.name)}</b><span class="muted">${Math.round(sk.v * 100)}% — atinge ca să exersezi</span></span><span class="chev">›</span></button>` : ''}
    ${mixDue() ? '<button class="step" id="mix"><span class="ic">🔀</span><span class="st"><b>Recapitularea săptămânii</b><span class="muted">20 de exerciții amestecate din lecțiile făcute</span></span><span class="chev">›</span></button>' : ''}
    <button class="card tipday" id="tips"><b>${tip.ic} ${esc(tip.t)}</b><span>${esc(tip.how)}</span><span class="muted small">Cum înveți eficient: toate regulile ›</span></button>
    <p class="muted small center">Restul exercițiilor: 🗺️ Curs (capitolele) · 💪 Antrenament (pe abilități)</p>
    <button id="about" class="linkbtn wide center">ℹ️ Despre aplicație · trimite o sugestie</button>`;
  $$('[data-b]').forEach((el) => el.onclick = () => blocks[+el.dataset.b].run());
  if (next) $('#go').onclick = () => next.run();
  else $('#more').onclick = () => { const l = nextLesson(); if (l) go(Lesson, l.id); else go(NewWords, 10); };
  $$('[data-g]').forEach((b) => b.onclick = () => { st.dailyGoal = +b.dataset.g; St.save(); Home(true); });
  const w = $('#weak'); if (w) w.onclick = () => sk.go();
  const mx = $('#mix'); if (mx) mx.onclick = () => go(MixedReview);
  $('#tips').onclick = () => go(LearnTips);
  $('#about').onclick = () => go(About);
  const ph = $('#plhome'); if (ph) ph.onclick = () => go(Placement);
  const dn = $('#domnew'); if (dn) dn.onclick = () => go(DomainHub);
}
Home.tab = 'home';

// Prima pornire: de unde încep?
function StartChoice() {
  setTitle('VV English');
  view.innerHTML = `<div class="card"><h2>🧭 De unde începi?</h2>
      <div class="modes">
        <button class="mode" data-s="zero"><b>🌱 Încep de la zero</b><span>Pornești cu primul capitol din A1</span></button>
        <button class="mode" data-s="test"><b>🧭 Fac testul de plasare</b><span>Știi deja ceva engleză? ${MIN_Q}–${MAX_Q} de întrebări, ~25 min, și afli nivelul tău</span></button>
        <button class="mode" data-s="explore"><b>👀 Explorez singur aplicația</b><span>Te uiți liber prin ea; testul îl găsești oricând în Antrenament</span></button>
      </div></div>`;
  $$('[data-s]').forEach((b) => b.onclick = () => { st0().startAsked = b.dataset.s; St.save(true); draw(); });
}

// Prima pornire: când înveți? (un plan concret, cu oră și loc, se ține mai ușor)
const HOURS_DAY = [7, 8, 9, 12, 13, 17, 18, 19, 20, 21, 22];
const planText = () => { const st = st0(); return st.planOn ? `${st.remindHour ?? 19}:00${st.planWhere ? ' · ' + st.planWhere : ''}` : ''; };
function PlanChoice() {
  setTitle('VV English'); const st = st0();
  view.innerHTML = `<div class="card form"><h2>🕗 Când vrei să înveți?</h2>
      <p>Dacă hotărăști de pe acum ora și locul, îți va fi mai ușor să te ții de învățat.</p>
      <label>Ora <select id="ph">${HOURS_DAY.map((h) => `<option value="${h}" ${h === 19 ? 'selected' : ''}>${h}:00</option>`).join('')}</select></label>
      <label>Unde sau după ce? (opțional) <input id="pw" type="text" maxlength="60" placeholder="ex.: în autobuz, după cină"></label>
      ${isNative ? '<label class="chk"><input id="pr" type="checkbox"> Trimite-mi o reamintire dacă n-am învățat în ziua aceea</label>' : ''}
      <button id="ok" class="primary wide">Salvează planul</button>
      <button id="skip" class="ghost wide">Sar peste</button>
      <p class="muted small center">Poți schimba oricând din ⚙ Setări.</p></div>`;
  const finish = () => {
    st.planAsked = true; St.save(true); rescheduleReminders();
    root(Home);
    if (st.startAsked === 'zero') go(Chapter, CHAPTERS[0].id);
    else if (st.startAsked === 'test') go(Placement);
  };
  $('#skip').onclick = finish;
  $('#ok').onclick = async () => {
    st.planOn = true; st.remindHour = +$('#ph').value; st.planWhere = $('#pw').value.trim();
    if ($('#pr')?.checked) { st.remind = await reminderPermission(); if (!st.remind) toast('Notificările sunt oprite. Le poți permite din setările telefonului.'); }
    finish();
  };
}

// Nivel terminat (80%): se arată o dată, la următoarea vizită pe „Azi”
function LevelDone(lv) {
  setTitle(`Nivelul ${lv}`);
  const s = St.S(); const p = levelProgress().find((x) => x.lv === lv); const up = LEVEL_ORDER[LEVEL_ORDER.indexOf(lv) + 1];
  const mins = Object.values(s.days).reduce((a, d) => a + (d.time || 0), 0) / 60;
  const active = Object.values(s.days).filter((d) => St.isActive(d) && !d.frozen).length;
  view.innerHTML = `${confettiHTML()}<div class="card center"><div class="big-emoji">${LV_NAMES[lv]}</div><h2>Ai parcurs nivelul ${lv}!</h2>
      <p>Ai ajuns aici în ${count(active, 'zi', 'zile')} de învățat.</p></div>
    ${tilesHTML([[Gen.learnedWords().length, 'cuvinte învățate'], [LESSONS.filter((l) => s.lessons[l.id]?.done).length, 'lecții terminate'], [mins >= 120 ? `${Math.round(mins / 60)} h` : `${Math.round(mins)} min`, 'timp total'], [`${Math.round(p.tot * 100)}%`, `din nivelul ${lv}`]])}
    ${EXAMS[lv] ? `<button id="ex" class="primary wide">🎓 Verifică-te: simulare ${esc(EXAMS[lv].name || lv)}</button>` : ''}
    <button id="ok" class="${EXAMS[lv] ? 'ghost' : 'primary'} wide">${up ? `Mai departe spre ${up}` : 'Continuă'}</button>`;
  const close = () => { s.game.party = ''; St.save(true); };
  $('#ok').onclick = () => { close(); draw(); };
  const ex = $('#ex'); if (ex) ex.onclick = () => { close(); go(ExamLevel, lv); };
}

// Despre aplicație: cum o folosești, testul de plasare, cine a creat-o, sugestii
function About() {
  setTitle('Despre aplicație');
  const pl = St.S().placement;
  const info = `Versiunea ${APP_VERSION} · engleza ${VARIANT === 'US' ? 'americană' : 'britanică'} · nivelul ${currentLevel()}`;
  view.innerHTML = `
    <h3 class="sec">Cum folosești aplicația</h3>
    ${HOWTO.map(([ic, t, x], i) => `<div class="card tip1"><h3>${i + 1}. ${ic} ${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}
    <button class="step" id="tips"><span class="ic">💡</span><span class="st"><b>Cum înveți eficient</b><span class="muted">reguli de învățare, săptămâna-model, cât durează un nivel</span></span><span class="chev">›</span></button>
    <h3 class="sec">Testul de plasare</h3>
    <div class="card"><p>Dacă știi deja ceva engleză, testul îți arată de unde să începi. Are ${MIN_Q}–${MAX_Q} de întrebări (~25 min), care devin mai grele sau mai ușoare după cum răspunzi. La final vezi nivelul, punctele forte și ce ai de lucrat.</p>
      <p class="muted small">Dacă nu știi un răspuns, alege „Nu știu”: ghicitul strică rezultatul.</p>
      ${pl ? `<p>Ultimul tău rezultat: <b>${pl.level === '< A1' ? 'sub A1' : esc(pl.level)}</b> (${new Date(pl.date).toLocaleDateString('ro-RO')})</p>` : ''}
      <button id="plc" class="primary wide">${pl ? 'Refă testul' : 'Fă testul de plasare'}</button></div>
    <h3 class="sec">Sugestii și contact</h3>
    <div class="card"><p>Ai găsit o greșeală, ai o idee sau îți trebuie un modul anume? Scrie-mi.</p>
      <div class="modes">${[['💡', 'sugestie', 'Trimite o sugestie'], ['🐞', 'greșeală', 'Semnalează o greșeală'], ['🧩', 'modul nou', 'Cere un modul nou']].map(([ic, k, t]) => `<a class="mode" href="${esc(feedbackLink(CONTACT, k, info))}" target="_blank" rel="noopener"><b>${ic} ${t}</b></a>`).join('')}</div>
      ${CONTACT.email ? `<div class="row-sb mailrow"><b>${esc(CONTACT.email)}</b><button id="cpm" class="ghost small">Copiază adresa</button></div>
      <p class="muted small">Se deschide aplicația ta de email. Versiunea și nivelul sunt completate deja, ca să înțeleg mai ușor problema.</p>` : '<p class="muted small">Se deschide GitHub; ai nevoie de un cont gratuit.</p>'}</div>
    <h3 class="sec">Cine a creat-o</h3>
    <div class="card">${STORY.map((p) => `<p>${p}</p>`).join('')}<p>— Victor</p>${Sup.available() ? `<p>${esc(STORY_ASK)}</p><button id="sup" class="primary wide">☕ Susține aplicația</button>` : ''}
      <p class="muted small">VV English ${APP_VERSION} · ${WORDS.length} cuvinte · ${LESSONS.length} lecții. Progresul tău rămâne doar pe telefon; fă din când în când un backup din ⚙ Setări.</p></div>
    ${THANKS.length ? `<div class="card"><h3>❤️ Mulțumiri</h3><p>${THANKS.map(esc).join(' · ')}</p></div>` : ''}
    <p class="muted small center">${esc(CREDITS)}</p>`;
  const sb = $('#sup'); if (sb) sb.onclick = () => go(Support);
  $('#tips').onclick = () => go(LearnTips);
  $('#plc').onclick = () => go(Placement);
  const cp = $('#cpm'); if (cp) cp.onclick = async () => { try { await navigator.clipboard.writeText(CONTACT.email); toast('✅ Adresa a fost copiată'); } catch (e) { toast('Ține apăsat pe adresă ca s-o copiezi'); } };
}
About.tab = 'home';

// Prima pornire: engleza britanică sau americană?
function VariantChoice() {
  setTitle('VV English');
  view.innerHTML = `<div class="card center"><h2>Ce engleză vrei să înveți?</h2>
      <div class="modes">
        <button class="mode" data-v="GB"><b>🇬🇧 Britanică (UK)</b><span>colour, flat, holiday · voce en-GB · ca la examenele Cambridge</span></button>
        <button class="mode" data-v="US"><b>🇺🇸 Americană (US)</b><span>color, apartment, vacation · voce en-US</span></button>
      </div>
      <p class="muted small">Se poate schimba oricând din ⚙ Setări. La verificare sunt acceptate ambele variante.</p></div>`;
  $$('[data-v]').forEach((b) => b.onclick = () => { const st = St.settings(); st.variantAsked = true; const ch = st.variant !== b.dataset.v; st.variant = b.dataset.v; St.save(true); if (ch) location.reload(); else Home(); });
}
VariantChoice.tab = 'home';

// ---------------------------------------------------------------- DOMENII DE VOCABULAR
const domStats = (id) => { const c = St.S().cards; const ws = DOM_WORDS[id]; return { total: ws.length, seen: ws.filter((w) => c[w.id]?.reps || c[w.id]?.known).length }; };
const domChecks = () => DOMAINS.map((d) => `<label class="chk dom"><input type="checkbox" data-dom="${d.id}" ${domOn(d.id) ? 'checked' : ''}> <span>${d.icon} <b>${esc(d.name)}</b><br><span class="muted small">${esc(d.sub)} · ${DOM_WORDS[d.id].length} cuvinte</span></span></label>`).join('');
function bindDomChecks(after) {
  $$('[data-dom]').forEach((el) => el.onchange = () => { const st = St.settings(); st.packs[el.dataset.dom] = el.checked; st.domAsked = true; St.save(); if (after) after(); });
}
// Prima pornire: ce domenii te interesează?
function DomainChoice() {
  setTitle('VV English');
  view.innerHTML = `<div class="card"><h2>🧭 Ce domenii te interesează?</h2>
      <p>Vocabularul general îl înveți oricum. Bifează, dacă vrei, și domeniile în care ai nevoie de cuvinte de specialitate.</p>
      <div class="form">${domChecks()}</div>
      <button id="ok" class="primary wide">Continuă</button>
      <p class="muted small center">Poți schimba oricând din ⚙ Setări.</p></div>`;
  bindDomChecks();
  $('#ok').onclick = () => { St.settings().domAsked = true; St.save(true); Home(); };
}
DomainChoice.tab = 'home';
function DomainHub() {
  setTitle('Vocabular pe domenii');
  const st = St.settings(); st.domAsked = true; St.save();
  const row = (d) => { const s = domStats(d.id); return `<button class="step" data-d="${d.id}"><span class="ic">${d.icon}</span><span class="st"><b>${esc(d.name)}${domOn(d.id) ? ' ✓' : ''}</b><span class="muted">${s.seen}/${s.total} cuvinte · ${esc(d.sub)}</span>
      <span class="bar thin"><span style="width:${Math.round(100 * s.seen / s.total)}%"></span></span></span><span class="chev">›</span></button>`; };
  const on = activeDomains(), off = DOMAINS.filter((d) => !domOn(d.id));
  view.innerHTML = `
    <div class="card"><p>Vocabularul general îl înveți mereu. Din domeniile bifate vin <b>${st.itShare}%</b> dintre cuvintele noi ale zilei.</p>
      <p class="muted small">Atinge un domeniu ca să-l adaugi, să-i vezi cuvintele sau să-l exersezi separat.</p></div>
    ${on.length ? `<h3 class="sec">Domeniile mele</h3>${on.map(row).join('')}` : ''}
    <h3 class="sec">${on.length ? 'Alte domenii' : 'Domenii'}</h3>${off.map(row).join('')}`;
  $$('[data-d]').forEach((b) => b.onclick = () => go(DomainView, b.dataset.d));
}
DomainHub.tab = 'cards';
function DomainView(id) {
  const d = DOM[id]; const c = St.S().cards; const words = DOM_WORDS[id]; const s = domStats(id); const on = domOn(id);
  setTitle(d.name);
  const per = LEVEL_ORDER.map((l) => ({ l, ws: words.filter((w) => w.level === l) })).filter((x) => x.ws.length);
  const left = unseenWords('dom:' + id).length;
  view.innerHTML = `
    <div class="card"><h2>${d.icon} ${esc(d.name)}</h2><p class="muted">${esc(d.sub)}</p>
      <div class="row-sb"><b>Învățate</b><span class="muted">${s.seen}/${s.total}</span></div><div class="bar"><div style="width:${Math.round(100 * s.seen / s.total)}%"></div></div>
      <label class="chk"><input id="don" type="checkbox" ${on ? 'checked' : ''}> <span>Adaugă cuvintele din acest domeniu în planul zilnic</span></label>
      <p class="muted small">${on ? 'Dacă îl debifezi, cuvintele lui specifice nu mai apar la repetare. Progresul se păstrează.' : 'Îl poți exersa și fără să-l bifezi, dar cuvintele specifice vin la repetare doar dacă e bifat.'}</p></div>
    <button id="dnew" class="primary wide" ${left ? '' : 'disabled'}>✨ ${left ? 'Învață 10 cuvinte din domeniu' : 'Ai parcurs toate cuvintele'}</button>
    <div class="row"><button id="ddeck" class="ghost">🃏 Cartonașe</button><button id="dchk" class="ghost">🔎 Verifică RO → EN</button></div>
    ${per.map(({ l, ws }) => `<details class="card" ${l === per[0].l ? 'open' : ''}><summary><b>${l}</b> <span class="muted small">(${ws.filter((w) => c[w.id]?.reps || c[w.id]?.known).length}/${ws.length})</span></summary>
      ${ws.map((w) => { const cc = c[w.id]; const stt = cc?.known ? '<span class="badge known">știut</span>' : cc?.reps ? '<span class="badge learn">învăț</span>' : '';
        return `<div class="wrow" data-id="${esc(w.id)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span>${stt}</div>`; }).join('')}</details>`).join('')}`;
  $('#don').onchange = (e) => { St.settings().packs[id] = e.target.checked; St.save(); DomainView(id); };
  $('#dnew').onclick = () => { if (!domOn(id)) { St.settings().packs[id] = true; St.save(); } go(NewWords, 10, 'dom:' + id); };
  $('#ddeck').onclick = () => go(DeckRun, shuffle(words.filter((w) => !c[w.id]?.known)).slice(0, 30).map((w) => w.id));
  $('#dchk').onclick = () => { const o = vcOpts(); o.pack = id; o.level = 'all'; St.save(); go(VocabCheck); };
  $$('.wrow').forEach((r) => r.onclick = () => wordSheet(WORD[r.dataset.id], () => DomainView(id)));
}
DomainView.tab = 'cards';

// ---------------------------------------------------------------- ANTRENAMENT
function practiceRow(id, ic, t, s) { return `<button class="step" id="${id}"><span class="ic">${ic}</span><span class="st"><b>${t}</b><span class="muted">${s}</span></span><span class="chev">›</span></button>`; }
function Cards() {
  setTitle('Antrenament');
  const c = St.S().cards;
  const dueV = dueWords().length, dueG = dueGrammar().length;
  const t = St.today(); const st = St.settings();
  const lv = LEVELS.filter((l) => l.vocab).map((l) => {
    const ws = WORDS.filter((w) => w.level === l.id && wordOn(w));
    const known = ws.filter((w) => c[w.id]?.known).length;
    const learning = ws.filter((w) => c[w.id]?.reps && !c[w.id]?.known).length;
    return { id: l.id, total: ws.length, known, learning };
  });
  const iv = irvStats(); const lastExam = (St.S().exams || []).slice(-1)[0];
  const weak = weakRules(); const mist = openMistakes((r) => /^(wr|dc|sp):/.test(r)).length;
  view.innerHTML = `
    ${practiceRow('tips', '💡', 'Cum înveți eficient', `${TIPS.length} reguli de învățare · săptămâna-model · cât durează până la fiecare nivel`)}
    <h3 class="sec">📚 Vocabular</h3>
    <div class="tiles">
      <button class="tile" id="rev"><span class="tn">${dueV}</span>🔁 Repetare</button>
      <button class="tile" id="new"><span class="tn">${newWordsPlan().left}</span>✨ Cuvinte noi</button>
      <button class="tile" id="typ"><span class="tn">⌨️</span>Tastare liberă</button>
      <button class="tile" id="art"><span class="tn">${pvTodo()}</span>🧲 Phrasal verbs</button>
      <button class="tile" id="deck"><span class="tn">🃏</span>Cartonașe libere</button>
      <button class="tile" id="gen"><span class="tn">🧩</span>a/an · plural · verbe</button>
    </div>
    ${practiceRow('vchk', '🔎', 'Verifică vocabularul RO → EN', `${vcSummary()} · scrii în engleză, marchezi ce știi`)}
    ${practiceRow('col', '🔗', 'Colocații', `make a mistake · heavy rain · ${COLLOCATIONS.length} de perechi${colDue().length ? ` · ${colDue().length} de repetat` : ''}`)}
    ${practiceRow('doms', '🧭', 'Vocabular pe domenii', activeDomains().map((d) => d.icon + ' ' + esc(d.name)).join(' · ') || `${DOMAINS.length} domenii: medicină, afaceri, drept, construcții…`)}
    ${practiceRow('list', '📋', 'Lista cuvintelor', 'caută, ascultă, marchează „Știu sigur”')}
    <details class="card"><summary><b>Progres vocabular pe niveluri</b></summary>
    ${lv.map((l) => `<div class="lvp"><div class="row-sb"><b>${l.id}</b><span class="muted">${l.known + l.learning}/${l.total}</span></div>
        <div class="bar2"><div class="b-known" style="width:${100 * l.known / Math.max(1, l.total)}%"></div><div class="b-learn" style="width:${100 * l.learning / Math.max(1, l.total)}%"></div></div>
        <div class="muted small">✓ știute sigur: ${l.known} · în învățare: ${l.learning}</div></div>`).join('')}</details>
    <h3 class="sec">🧩 Gramatică</h3>
    ${practiceRow('allgram', '📘', 'Lecții de gramatică', `${LESSONS.filter((l) => St.S().lessons[l.id]?.done).length}/${LESSONS.length} făcute · alege orice lecție`)}
    ${practiceRow('grev', '🔁', 'Repetă gramatica', dueG ? `${dueG} exerciții de repetat` : 'nimic de repetat acum')}
    ${practiceRow('mixr', '🔀', 'Recapitulare mixtă', 'reguli și cuvinte amestecate din lecțiile făcute')}
    ${practiceRow('mini', '🎯', 'Mini-antrenori', 'a / an / the / – · in / on / at · ordinea adjectivelor')}
    ${practiceRow('gtab', '📋', 'Tabele de gramatică', `${TABLES.length} tabele: be, have, articole, Present Perfect, viitor, comparativ, modale…`)}
    ${practiceRow('tenses', '⏱️', 'Timpurile verbale', 'reguli de formare · tabele · exerciții')}
    ${practiceRow('irv', '🔤', 'Verbe neregulate', `${iv.mastered}/${IRREG.length} stăpânite${iv.due ? ` · ${iv.due} de repetat` : ''}`)}
    <h3 class="sec">👂 Înțelegere</h3>
    ${practiceRow('alltx', '📚', 'Biblioteca: citire și ascultare', `${TEXTS.length} texte + textele tale · atingi un cuvânt → traducere`)}
    ${practiceRow('drive', '🚗', 'Ascultare pe drum', 'fără mâini: română → pauză → engleză')}
    ${practiceRow('pron', '👂', 'Pronunție și auz', `${PRON.length} lecții · ${allPairs().length} perechi minimale · te înregistrezi`)}
    <h3 class="sec">✍️ Exprimare</h3>
    ${practiceRow('allwr', '📝', 'Scriere', `${WRITING.length} sarcini + scriere liberă${AI.configured() ? ' · corectare AI' : ''}`)}
    ${practiceRow('speak', '🗣️', 'Vorbire', `vorbirea de azi · întrebări orale · dialoguri pe roluri · ${ROLEPLAYS.length} role-play-uri · examen oral`)}
    ${practiceRow('tchr', '🧑‍🏫', 'Conversație cu Profesorul AI', AI.configured() ? 'zi cu zi sau din domeniul tău, cu corectură' : 'necesită cheie API (Setări)')}
    <h3 class="sec">🎯 Puncte slabe</h3>
    ${practiceRow('tgt', '🎯', 'Antrenament țintit', weak.length ? `${esc(ruleTitle(weak[0].rule))}${mist ? ` · ${mist} greșeli din scriere/dictare` : ''}` : 'exerciții alese după greșelile tale')}
    ${FRIENDS.length || TRAP_LESSONS.length ? practiceRow('traps', '🪤', 'Capcane RO→EN', `falși prieteni + ${TRAP_LESSONS.length} greșeli tipice ale românilor`) : ''}
    ${Object.keys(EXAMS).length || CULTURE.length ? '<h3 class="sec">🎓 Examen și cultură</h3>' : ''}
    ${Object.keys(EXAMS).length ? practiceRow('exams', '🎓', 'Examen și test de plasare', lastExam ? `ultima simulare: ${lastExam.level} · ${lastExam.total}% ${lastExam.pass ? '✅' : '❌'}` : 'simulare Cambridge A2 Key → C1 Advanced · află-ți nivelul') : ''}
    ${CULTURE.length ? practiceRow('cult', '🇬🇧', 'Cultură UK · US', `${CULTURE.length} teme practice + cuvinte UK/US`) : ''}`;
  const on = { doms: () => go(DomainHub), col: () => go(ColHub), tips: () => go(LearnTips), mixr: () => go(MixedReview), rev: () => go(VocabReview), new: () => go(NewWords, 0), typ: () => go(TypingPractice), art: () => go(PhrasalTrainer), mini: () => go(MiniHub), deck: () => go(DeckSetup), vchk: () => go(VocabCheck), gen: () => go(GenPractice), list: () => go(WordList),
    allgram: () => go(GrammarList), gtab: () => go(GrammarTables), grev: () => go(GrammarReview), tenses: () => go(TenseHub), irv: () => go(IrregHub), alltx: () => go(TextList), drive: () => go(DriveHub), pron: () => go(PronHub),
    allwr: () => go(WritingList), speak: () => go(SpeakHub), tchr: () => root(Teacher), tgt: () => go(Targeted, null), traps: () => go(TrapHub), exams: () => go(ExamHub), cult: () => go(CultureHub) };
  for (const [id, fn] of Object.entries(on)) { const el = $('#' + id); if (el) el.onclick = fn; }
}
Cards.tab = 'cards';

function flashcard(tok, w, c, prog, canPrev) {
  const pv = preview(c);
  const roDe = (St.settings().reviewDir || 'roen') === 'roen';
  const front = roDe
    ? `<div class="ro ro-front">${esc(w.ro)}</div><div class="muted small">${POS[w.pos] || ''}${w.sense ? ` · ${esc(w.sense)}` : ''}</div>`
    : wordHTML(w, true);
  const back = roDe
    ? `${wordHTML(w)}${infoHTML(w)}${exampleHTML(w)}`
    : `${wordHTML(w)}<div class="ro">${esc(w.ro)}</div>${infoHTML(w)}${exampleHTML(w)}`;
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash" id="fc">
      <button class="spk say" data-say="${esc(w.en)}" ${roDe ? 'hidden' : ''}>🔊</button>
      <div class="lvl muted">${w.level} · ${esc(tagOf(w))} · ${roDe ? 'RO → EN' : 'EN → RO'}</div>
      ${front}
      <div id="backside" hidden>
        <hr>
        ${back}
      </div>
    </div>
    <div id="act"><button id="show" class="primary wide">Arată răspunsul</button></div>
    ${navHTML(canPrev, false)}`, (done) => {
    if (!roDe) sayAuto(w.en);
    const reveal = () => {
      if (!$('#backside').hidden) return;
      $('#backside').hidden = false;
      const spk = $('.spk'); if (spk) spk.hidden = false;
      if (roDe) sayAuto(w.en);
      $('#act').innerHTML = `
        <div class="rate">
          <button data-g="1" class="r1">Nu știu<small>${pv[1]}</small></button>
          <button data-g="2" class="r2">Greu<small>${pv[2]}</small></button>
          <button data-g="3" class="r3">Știu<small>${pv[3]}</small></button>
          <button data-g="4" class="r4">Ușor<small>${pv[4]}</small></button>
        </div>
        <button id="known" class="ghost wide">✓ Știu sigur — nu mai arăta</button>`;
      $$('.rate button').forEach((b) => b.onclick = () => done(+b.dataset.g));
      $('#known').onclick = () => done('known');
    };
    $('#show').onclick = reveal;
    bindNav(canPrev ? () => done('prev') : null, () => { reveal(); const c = $('.flash'); if (c) c.classList.remove('out-l'); });
  });
}

// Cartonaș deja parcurs (din istoric): răspunsul e vizibil și poate fi schimbat
const GRADE_LABEL = { 1: 'Nu știu', 2: 'Greu', 3: 'Știu', 4: 'Ușor', known: 'Știu sigur', no: 'Nu știu', yes: 'Știu', sure: 'Știu sigur' };
function historyCard(tok, w, cur, choices, prog, canPrev) {
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash hist">
      <button class="spk say" data-say="${esc(w.en)}">🔊</button>
      <div class="lvl muted">↩ Cuvânt anterior · ${w.level} · ${esc(tagOf(w))}</div>
      ${wordHTML(w)}<div class="ro">${esc(w.ro)}</div>${infoHTML(w)}${exampleHTML(w)}
    </div>
    <div class="card"><div class="muted small">Răspunsul tău: <b>${esc(GRADE_LABEL[cur] || '—')}</b> · îl poți schimba:</div>
      <div class="rate hist-rate">${choices.map(([v, l, cls]) => `<button data-v="${v}" class="${cls} ${String(v) === String(cur) ? 'cur' : ''}">${l}</button>`).join('')}</div></div>
    ${navHTML(canPrev, true, 'Înainte')}`, (done) => {
    $$('.hist-rate button').forEach((b) => b.onclick = () => { const v = b.dataset.v; done({ change: /^\d$/.test(v) ? +v : v }); });
    bindNav(canPrev ? () => done({ nav: 'prev' }) : null, () => done({ nav: 'next' }));
  });
}

function learnScreen(tok, w, prog, canPrev) {
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash">
      <button class="spk say" data-say="${esc(w.en)}">🔊</button>
      <div class="lvl muted">Cuvânt nou · ${w.level} · ${esc(tagOf(w))}</div>
      ${wordHTML(w)}
      <hr>
      <div class="ro">${esc(w.ro)}</div>
      ${infoHTML(w)}
      ${exampleHTML(w)}
    </div>
    <div class="row">
      <button id="known" class="ghost">✓ Știu deja</button>
      <button id="next" class="primary">Am reținut →</button>
    </div>
    ${navHTML(canPrev, true)}`, (done) => {
    sayAuto(w.en);
    $('#next').onclick = () => done('next');
    $('#known').onclick = () => done('known');
    bindNav(canPrev ? () => done('prev') : null, () => done('next'));
  });
}

function meaningItem(w) {
  const pool = WORDS.filter((x) => x.level === w.level && x.ro !== w.ro && x.id !== w.id);
  const same = pool.filter((x) => x.topic === w.topic);
  const distract = shuffle(same.length >= 3 ? same : pool).slice(0, 3).map((x) => x.ro);
  return { t: 'mc', rule: null, wid: w.id, q: `Ce înseamnă?<br>${wordHTML(w)}`, opts: [w.ro, ...distract], a: [w.ro], aLang: 'ro', sayFirst: w.en };
}
// Același cuvânt, întrebat altfel (EN → RO)
function meaningForms(w) {
  const m = meaningItem(w);
  const ctx = (ex, ro) => ex && { ...m, sayFirst: ex, q: `Ce înseamnă <b>${esc(w.en)}</b> aici?<br><span class="big">${esc(ex)}</span>`, ex: `${ex} — ${ro}` };
  return [m, ctx(w.ex, w.exRo), ctx(w.ex2, w.ex2Ro),
    { ...m, forceSay: true, key: `aud|${w.id}`, ex: w.en, q: `Ascultă. Ce înseamnă?<div class="row playbar"><button class="primary say" data-say="${esc(w.en)}">▶ Din nou</button></div>` }].filter(Boolean);
}
// Același cuvânt, întrebat altfel (RO → EN): tastare, două propoziții cu spațiu liber, ascultare, alegere, ordonare
function typedForms(w) {
  return [Gen.vocabTypingItem(w), clozeItem(w, false), clozeItem(w, true),
    { t: 'type', rule: 'vocab', wid: w.id, key: `lis|${w.id}`, sayFirst: w.en, forceSay: true, a: answersOf(w), say: w.en, ex: `${w.en} = ${w.ro}`,
      q: `Ascultă și scrie:<div class="row playbar"><button class="primary say" data-say="${esc(w.en)}">▶ Redă</button><button class="ghost say" data-say="${esc(w.en)}" data-rate="0.6">🐢 Încet</button></div>` }].filter(Boolean);
}
function roEnForms(w) {
  const short = (ex) => ex && ex.split(' ').length <= 9;
  return [...typedForms(w), mcEnItem(w), short(w.ex) && orderItem(w), short(w.ex2) && orderItem(w, true)].filter(Boolean);
}
const oneOf = (a) => a[Math.floor(Math.random() * a.length)];
// second = care exemplu; lipsă = la întâmplare, ca să se fixeze cuvântul în contexte diferite
function clozeItem(w, second) {
  let cz = null;
  if (second === undefined) { second = !!w.ex2 && Math.random() < 0.5; cz = clozeOf(w, second); if (!cz) second = !second; }
  cz = cz || clozeOf(w, second); if (!cz) return null;
  const ex = second ? w.ex2 : w.ex, exRo = second ? w.ex2Ro : w.exRo;
  return {
    t: 'type', rule: 'vocab', wid: w.id,
    q: `Completează propoziția <span class="muted">(${esc(w.ro)})</span>:<br><span class="big">${esc(cz.q)}</span>`,
    ro: exRo, a: [cz.answer], hint: w.en, say: ex, ex: `${ex} — ${exRo}`,
  };
}

// Alegerea exercițiului RO → EN după cartonașele noi
const MODE_LABEL = { type: 'Scrie în engleză', mc: 'Alege traducerea', sentence: 'Tradu propoziția', mix: 'RO → EN (mix)' };
function chooseMode(tok) {
  const st = St.settings();
  if (st.newModeRemember && st.newMode) return Promise.resolve(st.newMode);
  return screen(tok, `
    <div class="card"><h2>Exersează acum RO → EN</h2>
      <p class="muted">Cum vrei să exersezi cuvintele pe care tocmai le-ai văzut?</p>
      <div class="modes">
        <button class="mode" data-m="type"><b>⌨️ Tastare</b><span>Scrii cuvântul în engleză</span></button>
        <button class="mode" data-m="mc"><b>☑️ Alegere multiplă</b><span>Alegi varianta corectă în engleză</span></button>
        <button class="mode" data-m="sentence"><b>🔤 Traducere propoziție</b><span>Construiești propoziția în engleză din cuvinte</span></button>
        <button class="mode" data-m="mix"><b>🔀 Mix</b><span>Câte puțin din toate</span></button>
      </div>
      <label class="chk rem"><input id="rem" type="checkbox"> Ține minte alegerea (se schimbă din Setări)</label>
    </div>`, (done) => {
    $$('.mode').forEach((b) => { if (b.dataset.m === st.newMode) b.classList.add('on'); b.onclick = () => {
      st.newMode = b.dataset.m; st.newModeRemember = $('#rem').checked; St.save(); done(b.dataset.m);
    }; });
  });
}
function mcEnItem(w) {
  const pool = WORDS.filter((x) => x.id !== w.id && x.level === w.level && x.en !== w.en && x.type === w.type);
  const same = pool.filter((x) => x.topic === w.topic);
  const opts = new Set([w.en]);
  for (const x of shuffle(same.length >= 3 ? same : pool)) { if (opts.size >= 4) break; opts.add(x.en); }
  return { t: 'mc', rule: 'vocab', wid: w.id, q: `Cum se spune în engleză?<br><span class="big">${esc(w.ro)}</span>${w.sense ? ` <span class="muted">(${esc(w.sense)})</span>` : ''}`, opts: [...opts], a: [w.en], say: w.en,
    ex: w.ex ? `${w.ex} — ${w.exRo}` : '' };
}
function orderItem(w, second) {
  const de = second && w.ex2 ? w.ex2 : w.ex; const ro = second && w.ex2 ? w.ex2Ro : w.exRo;
  if (!de || de.split(' ').length < 2) return Gen.vocabTypingItem(w);
  return { t: 'order', rule: 'vocab', wid: w.id, q: `Tradu în engleză <span class="muted">(${esc(w.en)} = ${esc(w.ro)})</span>:<br><span class="big">${esc(ro)}</span>`, a: [de], say: de };
}
function roEnItem(w, mode, final) {
  const m = mode === 'mix' ? ['type', 'mc', 'sentence'][Math.floor(Math.random() * 3)] : mode;
  if (m === 'mc') return mcEnItem(w);
  if (m === 'sentence') return orderItem(w, final);
  return final ? (clozeItem(w) || Gen.vocabTypingItem(w)) : Gen.vocabTypingItem(w);
}

// Repetarea cuvintelor în modul ales în Setări (settings.reviewMode); „cards” = cartonașe + o parte tastate.
const REVIEW_MODES = [['cards', 'Cartonașe + tastare'], ['type', 'Tastare'], ['mc', 'Alegere multiplă'], ['sentence', 'Traducere propoziție'], ['mix', 'Mix']];
const REVIEW_LABEL = { type: 'tastare', mc: 'alegere multiplă', order: 'propoziție' };
// Ce ai greșit revine în același mod, dar altfel întrebat; la alegere multiplă varianta de rezervă e EN → RO.
function reviewItem(w, mode, used) {
  const m = mode === 'mix' ? oneOf(['type', 'mc', 'sentence']) : mode;
  const main = m === 'mc' ? [mcEnItem(w)] : m === 'sentence' ? [orderItem(w), orderItem(w, true)] : typedForms(w);
  const spare = m === 'mc' ? meaningForms(w) : [];
  const it = Gen.pickVariant(main, used, true) || Gen.pickVariant(spare, used, true) || Gen.pickVariant([...main, ...spare], used) || oneOf(main);
  return { ...it, dunno: true, mainKey: m === 'mc' ? Gen.itemKey(main[0]) : null };
}

async function NewWords(extra, chapterId) {
  setTitle('Cuvinte noi');
  const tok = navToken; const st = St.settings(); const t = St.today();
  const plan = newWordsPlan(); const target = extra || plan.left;
  const cands = unseenWords(chapterId);
  if (!target || !cands.length) {
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div>
      <p>${cands.length && plan.cut ? `Ai ${plan.due} cuvinte de repetat. Fă întâi repetările: cuvintele noi revin când coboară sub ${REV_STOP}. (Se poate opri din Setări.)` : cands.length ? `Ai învățat azi ${t.newc} cuvinte noi — ținta zilei e atinsă.` : 'Ai parcurs tot vocabularul disponibil. Repetă ce ai învățat!'}</p>
      ${cands.length ? '<button id="more" class="primary wide">+ Încă 10 cuvinte</button>' : ''}</div>`;
    const m = $('#more'); if (m) m.onclick = () => { stack.pop(); go(NewWords, 10, chapterId); };
    return;
  }
  const learned = []; let ci = 0;
  while (learned.length < target && ci < cands.length) {
    const batch = []; const hist = [];
    while (batch.length < 5 && learned.length + batch.length < target && ci < cands.length) {
      const w = cands[ci];
      const r = await learnScreen(tok, w, { i: learned.length + batch.length, n: target, label: 'Cuvinte noi' }, hist.length > 0);
      if (r === 'prev') { // înapoi la cartonașul anterior din grupul curent
        const h = hist.pop(); ci = h.ci;
        if (h.r === 'known') St.markKnown(h.w.id, false); else batch.pop();
        continue;
      }
      hist.push({ w, r, ci }); ci++;
      if (r === 'known') { St.markKnown(w.id); continue; }
      batch.push(w);
    }
    if (!batch.length) break;
    await runSession(tok, shuffle(batch.map(meaningItem)), { label: 'Ce înseamnă?' });
    const mode = await chooseMode(tok);
    const grades = {};
    await runSession(tok, shuffle(batch.map((w) => roEnItem(w, mode, false))), {
      label: MODE_LABEL[mode] || 'RO → EN',
      onFirst: (it, res) => { grades[it.wid] = grade(res); },
    });
    for (const w of batch) { St.setCard(w.id, schedule(null, grades[w.id] || 1)); t.newc++; }
    St.addXP(2 * batch.length, 'cuvinte noi');
    learned.push(...batch);
    St.save();
  }
  let sum = { total: 0, ok: 0, almost: 0, wrong: 0, mist: [] };
  if (learned.length >= 2) {
    const mode = St.settings().newMode || 'type';
    const final = shuffle(learned.map((w) => roEnItem(w, mode, true)));
    sum = await runSession(tok, final, {
      label: 'Recapitulare în context',
      onFirst: (it, res) => { const c = St.card(it.wid); if (c) St.setCard(it.wid, schedule(c, grade(res))); },
    });
  }
  await finishWithEnd(tok, sum, { title: `${learned.length} cuvinte noi învățate`, note: 'Cuvintele greșite revin la repetare mai devreme.' });
}

async function VocabReview() {
  setTitle('Repetare');
  const tok = navToken; const st = St.settings(); const t = St.today();
  const allDue = dueWords(); const queue = shuffle(allDue.slice(0, REV_CHUNK)); // în tranșe, ca sesiunea să rămână scurtă
  if (!queue.length) {
    const c = St.S().cards;
    const nextDue = WORDS.map((w) => c[w.id]).filter((x) => x && x.reps && !x.known).map((x) => x.due).sort((a, b) => a - b)[0];
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><p>Nimic de repetat acum.</p>
      ${nextDue ? `<p class="muted">Următoarea repetare: ${new Date(nextDue).toLocaleString('ro-RO', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}</p>` : ''}
      <button id="typ" class="primary wide">⌨️ Exersează tastarea</button></div>`;
    $('#typ').onclick = () => { stack.pop(); go(TypingPractice); };
    return;
  }
  const total = queue.length; const hist = [];
  const REV_CH = [[1, 'Nu știu', 'r1'], [2, 'Greu', 'r2'], [3, 'Știu', 'r3'], [4, 'Ușor', 'r4'], ['known', '✓ Sigur', 'r5']];
  const applyGrade = (h, g) => {
    if (g === 'known') { St.setCard(h.w.id, { ...h.before }); St.markKnown(h.w.id); } else St.setCard(h.w.id, schedule(h.before, g));
    const inQ = queue.indexOf(h.w);
    if (h.g === 1 && g !== 1 && inQ >= 0) queue.splice(inQ, 1);
    if (h.g !== 1 && g === 1 && inQ < 0 && hist.filter((x) => x.w === h.w && x.g === 1).length < 2) queue.splice(Math.min(queue.length, 4), 0, h.w);
    if (h.key) St.noteMiss(h.key, g === 1);
    h.g = g;
  };
  const used = new Set();
  const browse = async () => { // istoric: glisare spre dreapta
    let hi = hist.length - 1;
    while (hi >= 0 && hi < hist.length) {
      const h = hist[hi];
      const r = await historyCard(tok, h.w, h.g, REV_CH, { i: hi, n: total, label: 'Repetare · istoric' }, hi > 0);
      if (r.change !== undefined) { applyGrade(h, r.change); St.save(); continue; }
      hi += r.nav === 'prev' ? -1 : 1;
    }
  };
  while (queue.length) {
    const w = queue[0]; const c = St.card(w.id);
    // cartonașul la care ai apăsat „Nu știu” nu revine identic: data viitoare cuvântul vine ca exercițiu
    const failed = St.isMissed('fc|' + w.id);
    const mode = REVIEW_MODES.some(([v]) => v === st.reviewMode) ? st.reviewMode : 'cards';
    const picked = mode !== 'cards' ? reviewItem(w, mode, used) : null;
    const typing = !!picked || failed || (c.reps >= 2 && Math.random() * 100 < (st.typingInReview ?? 35));
    let g; let key;
    const prog = { i: Math.min(hist.length, total), n: total, label: picked ? `Repetare · ${REVIEW_LABEL[picked.t]}` : failed ? 'Repetare · altă variantă' : typing ? 'Repetare · tastare' : 'Repetare' };
    if (typing) {
      const it = { ...(picked || Gen.pickVariant(failed ? roEnForms(w) : typedForms(w), used) || Gen.vocabTypingItem(w)), canPrev: hist.length > 0 };
      const r = await askItem(tok, it, prog);
      if (r.prev) { await browse(); continue; }
      key = Gen.itemKey(it); used.add(key);
      g = grade(r.res);
      if (failed && g !== 1) St.noteMiss('fc|' + w.id, false);
      if (it.mainKey && g !== 1) St.noteMiss(it.mainKey, false);
      St.recordAttempt('vocab', r.res !== 'wrong', r.res === 'wrong' ? { q: w.ro, given: r.given || '(gol)', exp: it.a[0] } : null);
    } else {
      g = await flashcard(tok, w, c, prog, hist.length > 0);
      if (g === 'prev') { await browse(); continue; }
      key = 'fc|' + w.id;
    }
    queue.shift();
    const h = { w, before: { ...c }, g: null, key };
    hist.push(h); t.rev++;
    applyGrade(h, g); if (g !== 1) St.addXP(1);
  }
  St.save();
  const sum = { total: 0, ok: 0, almost: 0, wrong: 0, mist: [] }; const seenMist = new Set();
  for (const h of hist) {
    if (h.g === 'known') continue;
    sum.total++; sum[h.g === 1 ? 'wrong' : h.g === 2 ? 'almost' : 'ok']++;
    if (h.g === 1 && !seenMist.has(h.w.id)) { seenMist.add(h.w.id); sum.mist.push({ it: { q: h.w.ro, a: answersOf(h.w), say: h.w.en }, given: '' }); }
  }
  await finishWithEnd(tok, sum, { title: 'Repetare terminată', againItems: false, note: allDue.length > REV_CHUNK ? `Mai ai ${allDue.length - REV_CHUNK} de repetat. Continuă acum sau după o pauză.` : '' });
}

async function TypingPractice() {
  setTitle('Tastare liberă');
  const tok = navToken; const c = St.S().cards;
  const learned = Gen.learnedWords().filter((w) => !c[w.id]?.known && wordOn(w));
  if (!learned.length) { view.innerHTML = '<div class="card center"><p>Învață întâi câteva cuvinte noi.</p></div>'; return; }
  // cuvintele mai slabe au prioritate
  const weighted = learned.map((w) => ({ w, k: (c[w.id].lapses || 0) * 3 + 10 / Math.max(0.5, c[w.id].s || 1) + Math.random() * 2 }))
    .sort((a, b) => b.k - a.k).slice(0, 20).map((x) => x.w);
  const items = shuffle(weighted.map((w) => Gen.pickVariant(typedForms(w), new Set()) || Gen.vocabTypingItem(w)));
  const sum = await runSession(tok, items, {
    label: 'Tastare',
    onFirst: (it, res) => { if (res === 'wrong') { const cc = St.card(it.wid); if (cc) St.setCard(it.wid, schedule(cc, 1)); } },
  });
  await finishWithEnd(tok, sum, { title: 'Tastare terminată', note: 'Cuvintele greșite au fost puse înapoi la repetare.' });
}

async function GenPractice() {
  setTitle('a/an · plural · verbe');
  const tok = navToken;
  const items = shuffle([...Gen.articleItems(8), ...Gen.pluralItems(5), ...Gen.conjItems(8, unlockedLevels())]);
  if (!items.length) { view.innerHTML = '<div class="card center"><p>Învață întâi câteva cuvinte noi.</p></div>'; return; }
  const sum = await runSession(tok, items, { label: 'Exerciții generate' });
  await finishWithEnd(tok, sum, { title: 'Exerciții terminate' });
}
function unlockedLevels() { return LEVELS.filter((l) => l.lessons).map((l) => l.id); }

function WordList(level = 'A1', pack = 'all', q = '') {
  setTitle('Lista cuvintelor');
  const c = St.S().cards;
  const levels = [...new Set(WORDS.map((w) => w.level))];
  const draw = () => {
    const ql = q.trim().toLowerCase();
    const ws = WORDS.filter((w) => (level === 'all' || w.level === level) && (ql || inPack(w, pack)) &&
      (!ql || w.en.toLowerCase().includes(ql) || w.alts.some((x) => x.toLowerCase().includes(ql)) || w.ro.toLowerCase().includes(ql)));
    const topics = [...new Set(ws.map((w) => tagOf(w)))];
    $('#wl').innerHTML = topics.map((tp) => {
      const tw = ws.filter((w) => (tagOf(w)) === tp);
      return `<div class="topic"><div class="row-sb"><h3>${esc(tp)} <span class="muted small">(${tw.length})</span></h3>
        <button class="ghost small" data-all="${esc(tp)}">✓ toate știute</button></div>
        ${tw.map((w) => {
          const cc = c[w.id];
          const stt = cc?.known ? '<span class="badge known">știut</span>' : cc?.reps ? '<span class="badge learn">învăț</span>' : '';
          return `<div class="wrow" data-id="${esc(w.id)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span>${stt}</div>`;
        }).join('')}</div>`;
    }).join('') || '<p class="muted center">Nimic găsit.</p>';
    $$('.wrow').forEach((r) => r.onclick = () => wordSheet(WORD[r.dataset.id], draw));
    $$('[data-all]').forEach((b) => b.onclick = (e) => {
      e.stopPropagation();
      if (!confirm('Marchezi toate cuvintele din această temă ca „știute sigur”? Nu vor mai apărea la repetare.')) return;
      ws.filter((w) => (tagOf(w)) === b.dataset.all).forEach((w) => St.markKnown(w.id));
      draw();
    });
  };
  view.innerHTML = `
    <div class="filters">
      <select id="lv">${levels.map((l) => `<option ${l === level ? 'selected' : ''}>${l}</option>`).join('')}<option value="all">Toate</option></select>
      <select id="pk">${packOptions(pack)}</select>
      <input id="q" placeholder="Caută…" value="${esc(q)}" autocomplete="off">
    </div>
    <div id="wl"></div>`;
  $('#lv').onchange = (e) => { level = e.target.value; draw(); };
  $('#pk').onchange = (e) => { pack = e.target.value; if (DOM[pack]) $('#lv').value = level = 'all'; else if (level === 'all') $('#lv').value = level = 'A1'; draw(); };
  $('#q').oninput = (e) => { q = e.target.value; draw(); };
  draw();
}

function wordSheet(w, onChange) {
  const c = St.card(w.id);
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet card flash">
    <button class="spk say" data-say="${esc(w.en)}">🔊</button>
    <div class="lvl muted">${w.level} · ${esc(tagOf(w))}</div>
    ${wordHTML(w)}<hr><div class="ro">${esc(w.ro)}</div>${infoHTML(w)}${exampleHTML(w)}
    ${c?.reps ? `<div class="muted small">Repetat de ${c.reps} ori · greșeli: ${c.lapses || 0} · următoarea: ${new Date(c.due).toLocaleDateString('ro-RO')}</div>` : ''}
    <div class="row">
      ${c?.known ? '<button id="unk" class="ghost">↺ Pune înapoi la învățat</button>' : '<button id="kn" class="ghost">✓ Știu sigur</button>'}
      <button id="cl" class="primary">Închide</button>
    </div></div>`;
  document.body.appendChild(ov);
  say(w.en);
  const close = () => { ov.remove(); onChange && onChange(); };
  ov.onclick = (e) => { if (e.target === ov) close(); };
  $('#cl', ov).onclick = close;
  const kn = $('#kn', ov); if (kn) kn.onclick = () => { St.markKnown(w.id); close(); };
  const un = $('#unk', ov); if (un) un.onclick = () => { St.markKnown(w.id, false); close(); };
}


// ---------------------------------------------------------------- ANTRENOR PHRASAL VERBS
// Verb + particulă (turn on, get up, look for…): alegi particula potrivită în propoziție; repetare spațiată.
const pvId = (p) => 'pv:' + p.id;
function pvPool() {
  const avail = LEVELS.filter((l) => l.vocab).map((l) => l.id);
  return PHRASAL.filter((p) => avail.includes(p.level));
}
function pvTodo() {
  const c = St.S().cards; const t = St.today();
  const fresh = pvPool().filter((p) => !c[pvId(p)]).length;
  return duePV().length + Math.min(fresh, Math.max(0, (St.settings().pvPerDay ?? 15) - (t.pvNew || 0)));
}
function duePV() {
  const c = St.S().cards; const t = now();
  return pvPool().filter((p) => { const x = c[pvId(p)]; return x && x.reps && !x.known && x.due <= t; });
}
const PARTS = ['up', 'down', 'on', 'off', 'in', 'out', 'away', 'back', 'over', 'after', 'for', 'at', 'to', 'into', 'around', 'along', 'through', 'across', 'by', 'with'];
function pvOpts(p) {
  const same = shuffle(PARTS.filter((x) => x !== p.part)).slice(0, 3);
  return shuffle([p.part, ...same]);
}
async function PhrasalTrainer() {
  setTitle('Phrasal verbs');
  const tok = navToken; const st = St.settings(); const t = St.today();
  const c = St.S().cards;
  const due = shuffle(duePV()).slice(0, 50);
  const fresh = pvPool().filter((p) => !c[pvId(p)]).sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  const newCount = Math.max(0, (st.pvPerDay ?? 15) - (t.pvNew || 0));
  const queue = shuffle([...due, ...fresh.slice(0, newCount)]);
  if (!queue.length) {
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><p>Nimic de repetat la phrasal verbs acum.</p>
      ${fresh.length ? '<button id="more" class="primary wide">+ Încă 10 phrasal verbs</button>' : ''}
      <button id="pvl" class="ghost wide">📋 Lista (${pvPool().length})</button></div>`;
    const m = $('#more'); if (m) m.onclick = () => { t.pvNew = (t.pvNew || 0) - 10; St.save(); stack.pop(); go(PhrasalTrainer); };
    $('#pvl').onclick = () => go(PhrasalList);
    return;
  }
  const sum = { total: 0, ok: 0, almost: 0, wrong: 0, mist: [] };
  const seenFirst = new Set(); const reps = new Map();
  let i = 0; const total = queue.length;
  while (queue.length) {
    const p = queue.shift();
    const first = !seenFirst.has(p.id); seenFirst.add(p.id);
    const r = await pvCard(tok, p, { i: i++, n: total, label: first ? 'Phrasal verbs' : 'Phrasal verbs · din nou' });
    const cc = St.card(pvId(p));
    if (first) {
      if (!cc) t.pvNew = (t.pvNew || 0) + 1;
      sum.total++; sum[r.correct ? (r.g >= 3 ? 'ok' : 'almost') : 'wrong']++;
      if (!r.correct) sum.mist.push({ it: { q: `${p.verb} ___ (${p.ro})`, a: [`${p.verb} ${p.part}`], say: p.ex }, given: `${p.verb} ${r.chosen}` });
      St.recordAttempt('pv', r.correct, r.correct ? null : { q: `${p.verb} ___ (${p.ro})`, given: r.chosen, exp: p.part });
    }
    St.setCard(pvId(p), schedule(cc, r.g));
    const rep = (reps.get(p.id) || 0);
    if (r.g === 1 && rep < 2) { reps.set(p.id, rep + 1); queue.splice(Math.min(queue.length, r.guessed ? 6 : 3), 0, p); }
  }
  St.save();
  await finishWithEnd(tok, sum, { title: 'Phrasal verbs exersate', againItems: false, note: 'Cele marcate „Am ghicit” sau greșite revin curând.' });
}
function pvCard(tok, p, prog) {
  const blank = p.ex.replace(p.hl, p.hl.replace(new RegExp(`\\b${p.part}\\b`), '<b class="gap">___</b>'));
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash art-card">
      <div class="lvl muted">${p.level} · phrasal verb</div>
      <div class="word">${esc(p.verb)} <span class="gap">___</span></div>
      <div class="muted">${esc(p.ro)}</div>
      <div class="example">${blank}</div>
      <div id="afb"></div>
    </div>
    <div id="aact" class="art-btns pv-btns">${pvOpts(p).map((o) => `<button class="ab ab-p" data-a="${o}">${o}</button>`).join('')}</div>`, (done) => {
    $$('.ab').forEach((b) => b.onclick = () => {
      const chosen = b.dataset.a; const correct = chosen === p.part;
      say(p.ex);
      $('#afb').innerHTML = `<div class="fb ${correct ? 'ok' : 'wrong'}"><div class="fb-h">${correct ? '✅ Corect!' : `❌ Greșit — ai ales „${chosen}”`}</div>
        <div><b class="say" data-say="${esc(p.verb + ' ' + p.part)}">${esc(p.verb)} ${esc(p.part)}</b> = ${esc(p.ro)}</div>
        <div class="example say" data-say="${esc(p.ex)}">🔊 ${esc(p.ex)}<div class="muted">${esc(p.exRo)}</div></div>
        ${p.note ? `<div class="expl">💡 ${esc(p.note)}</div>` : ''}</div>`;
      if (correct) {
        $('#aact').innerHTML = `
          <button class="ab-r r3" data-g="4">✓ Știu<small>nu repeta curând</small></button>
          <button class="ab-r r2" data-g="1" data-guess="1">🎲 Am ghicit<small>repetă</small></button>
          <button class="ab-r r1" data-g="1">✗ Nu cunosc<small>repetă</small></button>`;
      } else {
        $('#aact').innerHTML = `<button class="ab-r primary wide-btn" data-g="1">Continuă → (revine curând)</button>`;
      }
      $$('.ab-r').forEach((x) => x.onclick = () => done({ correct, chosen, g: +x.dataset.g, guessed: !!x.dataset.guess }));
    });
  });
}
PhrasalTrainer.tab = 'cards';
function PhrasalList() {
  setTitle('Phrasal verbs · listă');
  const c = St.S().cards;
  view.innerHTML = `<div class="card"><p class="small">Un <b>phrasal verb</b> = verb + particulă (up, down, on, off…), cu un sens adesea nou: <i>look</i> = a privi, <i>look for</i> = a căuta, <i>look after</i> = a avea grijă de. Se învață ca un singur cuvânt.</p></div>
    ${LEVEL_ORDER.filter((l) => pvPool().some((p) => p.level === l)).map((l) => `<h3 class="sec">${l}</h3><div class="card">${pvPool().filter((p) => p.level === l).map((p) => { const x = c[pvId(p)];
      return `<div class="phrase say" data-say="${esc(p.ex)}"><b>${esc(p.verb)} ${esc(p.part)}</b> — ${esc(p.ro)} ${x?.known ? '<span class="badge known">știut</span>' : x?.reps ? '<span class="badge learn">învăț</span>' : ''}<div class="muted small">${esc(p.ex)}</div></div>`; }).join('')}</div>`).join('')}
    <button id="go" class="primary wide">🧲 Exersează</button>`;
  $('#go').onclick = () => { stack.pop(); go(PhrasalTrainer); };
}
PhrasalList.tab = 'cards';

// ---------------------------------------------------------------- MINI-ANTRENORI (a/an/the/–, in/on/at, ordinea adjectivelor)
const MINI_INFO = {
  art: ['📰', 'a / an / the / –', 'articolul nehotărât, hotărât sau deloc', 'a = un/o (prima dată, oricare) · the = cel cunoscut, unic · – = la plural și nenumărabile în sens general (I like music), la nume de țări, orașe, mese, sporturi.'],
  prep: ['📍', 'in / on / at', 'prepoziții de timp și de loc', 'Timp: at + oră (at 7), on + zi/dată (on Monday), in + lună/an/anotimp/parte a zilei (in May, in the morning). Loc: at = punct (at the station), on = suprafață (on the table), in = interior (in the room).'],
  adj: ['🧱', 'Ordinea adjectivelor', 'opinie → mărime → vârstă → culoare → origine → material', 'Opinie (nice) → mărime (big) → vârstă (old) → formă (round) → culoare (red) → origine (Italian) → material (wooden) → substantiv: a nice big old red car.'],
};
function miniStat(k) { return (St.S().mini || {})[k] || {}; }
function MiniHub() {
  setTitle('Mini-antrenori');
  view.innerHTML = `<p class="muted small">Exerciții scurte pe punctele unde româna te încurcă. Greșelile intră în „Antrenament țintit”.</p>
    ${Object.entries(MINI_INFO).filter(([k]) => MINI[k]?.length).map(([k, [ic, t, sub]]) => { const s = miniStat(k); const acc = St.ruleAcc('mini:' + k);
      return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-mini="${k}"><span class="ic">${ic}</span><span class="st"><b>${t}</b><span class="muted">${sub} · ${MINI[k].length} exerciții${acc !== null ? ` · stăpânire ${Math.round(acc * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}
    <div class="card">${Object.values(MINI_INFO).map(([ic, t, , tip]) => `<p class="small">${ic} <b>${t}</b>: ${tip}</p>`).join('')}</div>`;
  $$('[data-mini]').forEach((b) => b.onclick = () => go(MiniRun, b.dataset.mini));
}
MiniHub.tab = 'cards';
async function MiniRun(k) {
  const [ic, t, , tip] = MINI_INFO[k]; setTitle(`${ic} ${t}`); const tok = navToken;
  const lv = LEVEL_ORDER.indexOf(currentLevel());
  const pool = MINI[k].filter((e) => LEVEL_ORDER.indexOf(e.level || 'A1') <= Math.max(lv, 0) + 1);
  const items = shuffle(pool).slice(0, 12).map((e) => ({ ...e, tag: t, ex: e.ex || tip }));
  const sum = await runSession(tok, items, { label: t });
  const all = St.S().mini || (St.S().mini = {}); const sc = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  all[k] = { best: Math.max(all[k]?.best || 0, sc), last: sc, t: Date.now() }; St.save();
  await finishWithEnd(tok, sum, { title: t });
}
MiniRun.tab = 'cards';

// ---------------------------------------------------------------- VERIFICARE VOCABULAR RO → EN
// Treci prin tot vocabularul scriind cuvintele în engleză; corect → „Știu sigur” sau „Pune la repetare”,
// greșit → intră la învățare / repetare. Apoi exersezi doar cuvintele necunoscute.
function vcSummary() {
  const s = VC.vcStats(VC.vcPool('all', 'all'));
  return s.done ? `${s.done}/${s.total} verificate${s.bad ? ` · ${s.bad} necunoscute` : ''}` : `${s.total} cuvinte`;
}
function vcOpts() {
  const st = St.settings();
  return st.vcheck || (st.vcheck = { level: 'A1', pack: 'all', count: 20, shuffle: false });
}
function VocabCheck() {
  setTitle('Verifică vocabularul');
  const o = vcOpts();
  const levels = LEVEL_ORDER.filter((l) => WORDS.some((w) => w.level === l));
  const render = () => {
    const list = VC.vcPool(o.level, o.pack);
    const s = VC.vcStats(list); const unk = s.bad;
    const per = levels.map((l) => ({ l, s: VC.vcStats(VC.vcPool(l, o.pack)) }));
    view.innerHTML = `
      <div class="card">
        <h2>🔎 Verifică-ți vocabularul</h2>
        <p class="muted">Apare cuvântul în română, tu îl scrii în engleză. Dacă știi, îl marchezi „știu sigur”; dacă greșești, intră la învățare și repetare. La final exersezi doar cuvintele necunoscute.</p>
      </div>
      <div class="card form">
        <label>Nivel <select id="lv"><option value="all" ${o.level === 'all' ? 'selected' : ''}>Toate nivelurile</option>${levels.map((l) => `<option ${l === o.level ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label>Vocabular <select id="pk">${packOptions(o.pack)}</select></label>
        <label>Câte odată <select id="cnt">${[10, 20, 50, 100, 0].map((n) => `<option value="${n}" ${n === o.count ? 'selected' : ''}>${n || 'Toate'}</option>`).join('')}</select></label>
        <label class="chk"><input id="shf" type="checkbox" ${o.shuffle ? 'checked' : ''}> Ordine aleatorie (altfel: ca în manual)</label>
        <div class="lvp"><div class="row-sb"><b>${o.level === 'all' ? 'Tot vocabularul' : o.level}</b><span class="muted">${s.done}/${s.total} verificate</span></div>
          <div class="bar2"><div class="b-known" style="width:${100 * (s.known + s.ok) / Math.max(1, s.total)}%"></div><div class="b-bad" style="width:${100 * s.bad / Math.max(1, s.total)}%"></div></div>
          <div class="muted small">✓✓ știute sigur: ${s.known} · ✓ știute (la repetare): ${s.ok} · ✗ necunoscute: ${s.bad} · rămase: ${s.todo}</div></div>
        <button id="go" class="primary wide" ${s.todo ? '' : 'disabled'}>${s.todo ? `▶ ${s.done ? 'Continuă' : 'Începe'} verificarea (${s.todo} rămase)` : '✓ Ai verificat tot'}</button>
        <button id="unk" class="ghost wide" ${unk ? '' : 'disabled'}>🔁 Exersează doar necunoscutele (${unk})</button>
      </div>
      <details class="card"><summary><b>Progres pe niveluri</b></summary>
        ${per.map(({ l, s: x }) => `<div class="lvp"><div class="row-sb"><b>${l}</b><span class="muted">${x.done}/${x.total}</span></div>
          <div class="bar2"><div class="b-known" style="width:${100 * (x.known + x.ok) / Math.max(1, x.total)}%"></div><div class="b-bad" style="width:${100 * x.bad / Math.max(1, x.total)}%"></div></div>
          <div class="muted small">✓ ${x.known + x.ok} · ✗ ${x.bad} · rămase ${x.todo}</div></div>`).join('')}
      </details>
      ${s.done ? '<button id="rst" class="linkbtn">↺ Ia verificarea de la capăt (pentru selecția de mai sus)</button>' : ''}
      <p class="muted small">„Știute sigur” nu mai apar nici aici, nici la repetare. Le poți pune înapoi din Lista cuvintelor.</p>`;
    $('#lv').onchange = (e) => { o.level = e.target.value; St.save(); render(); };
    $('#pk').onchange = (e) => { o.pack = e.target.value; if (DOM[o.pack]) o.level = 'all'; St.save(); render(); };
    $('#cnt').onchange = (e) => { o.count = +e.target.value; St.save(); };
    $('#shf').onchange = (e) => { o.shuffle = e.target.checked; St.save(); };
    $('#go').onclick = () => {
      let todo = VC.vcTodo(list); if (!todo.length) return;
      if (o.shuffle) todo = shuffle(todo);
      if (o.count) todo = todo.slice(0, o.count);
      go(VocabCheckRun, todo.map((w) => w.id), 'check');
    };
    $('#unk').onclick = () => {
      let u = shuffle(VC.vcUnknown(list)); if (!u.length) return;
      if (o.count) u = u.slice(0, o.count);
      go(VocabCheckRun, u.map((w) => w.id), 'unknown');
    };
    const rst = $('#rst');
    if (rst) rst.onclick = () => { if (confirm('Iei verificarea de la capăt pentru această selecție? Repetările și cuvintele „știute sigur” rămân cum sunt.')) { VC.vcReset(list); render(); } };
  };
  render();
}
VocabCheck.tab = 'cards';

function vcCard(tok, w, prog) {
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="card flash">
      <div class="lvl muted">${w.level} · ${esc(tagOf(w))} · RO → EN</div>
      <div class="ro ro-front">${esc(w.ro)}</div>
      <div class="muted small">${POS[w.pos] || ''}${w.sense ? ` · ${esc(w.sense)}` : ''}${w.type === 'v' ? ' · scrie verbul' : ''}</div>
      <div id="ans">
        <input id="inp" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Scrie în engleză…">
        <div class="row"><button id="skip" class="ghost">Nu știu</button><button id="chk" class="primary">Verifică</button></div>
      </div>
      <div id="fb"></div>
    </div>`, (done) => {
    const inp = $('#inp'); setTimeout(() => inp.focus(), 50);
    let checked = false;
    const result = (r, given) => {
      const ok = r.res !== 'wrong';
      sayAuto(w.en);
      $('#ans').innerHTML = given ? `<div class="muted small">Ai scris: <b>${esc(given)}</b></div>` : '';
      $('#fb').innerHTML = `
        <div class="fb ${r.res}">
          <div class="fb-h">${r.res === 'ok' ? '✅ Corect!' : r.res === 'almost' ? '🟡 Aproape corect' : '❌ Greșit'}</div>
          ${r.why ? `<div class="why">${esc(r.why)}</div>` : ''}
        </div>
        <hr>${wordHTML(w)} <button class="ghost small say" data-say="${esc(w.en)}">🔊</button>${infoHTML(w)}${exampleHTML(w)}
        <div id="act">${ok ? `
          <button id="sure" class="primary wide">✓✓ Știu sigur — marchează ca știut</button>
          <button id="rev" class="ghost wide">↻ Îl știu, dar vreau să-l repet</button>` : `
          <div class="muted small">Cuvântul a fost pus la învățare și repetare.</div>
          <button id="cont" class="primary wide">Continuă →</button>
          ${given ? '<button id="right" class="linkbtn">Răspunsul meu era tot corect (ex. sinonim)…</button>' : ''}`}
        </div>`;
      const b = (id, fn) => { const el = $('#' + id); if (el) el.onclick = fn; };
      b('sure', () => done({ res: r.res, how: 'sure', given }));
      b('rev', () => done({ res: r.res, how: 'review', given }));
      b('cont', () => done({ res: 'wrong', how: 'bad', given }));
      b('right', () => result({ res: 'almost', why: 'Ai considerat răspunsul corect.' }, given));
      const f = $('#sure') || $('#cont'); if (f) f.focus();
    };
    const doCheck = (skip) => {
      if (checked) return;
      const given = skip ? '' : inp.value.trim();
      if (!skip && !given) { inp.focus(); return; }
      checked = true; inp.blur();
      result(skip ? { res: 'wrong' } : VC.vcCheck(w, given), given);
    };
    $('#chk').onclick = () => doCheck(false);
    $('#skip').onclick = () => doCheck(true);
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doCheck(false); } };
  });
}

async function VocabCheckRun(ids, mode) {
  const unknownMode = mode === 'unknown';
  setTitle(unknownMode ? 'Necunoscutele' : 'Verifică vocabularul');
  const tok = navToken;
  const queue = ids.map((id) => ({ w: WORD[id], tries: 0 })).filter((q) => q.w);
  const total = queue.length;
  const res = { sure: 0, review: 0, bad: [] };
  let n = 0;
  while (queue.length) {
    const q = queue.shift();
    const r = await vcCard(tok, q.w, { i: n, n: n + queue.length + 1, label: (unknownMode ? 'Necunoscute' : 'Verificare RO → EN') + (q.tries ? ' · din nou' : '') });
    n++;
    if (q.tries === 0) {
      VC.vcRecord(q.w.id, r.how);
      St.recordAttempt('vocab', r.how !== 'bad', r.how === 'bad' ? { q: q.w.ro, given: r.given || '(gol)', exp: q.w.en } : null);
      if (r.how === 'bad') res.bad.push({ it: { q: q.w.ro, a: answersOf(q.w), say: q.w.en }, given: r.given }); else { res[r.how]++; St.addXP(1); }
    } else if (r.how === 'sure') St.markKnown(q.w.id);
    // la exersarea necunoscutelor, greșelile revin în aceeași sesiune (de max. 2 ori)
    if (unknownMode && r.how === 'bad' && q.tries < 2) queue.splice(Math.min(queue.length, 3), 0, { w: q.w, tries: q.tries + 1 });
  }
  const o = vcOpts(); const list = VC.vcPool(o.level, o.pack);
  const left = VC.vcTodo(list).length, unk = VC.vcUnknown(list).length;
  const pct = total ? Math.round(100 * (res.sure + res.review) / total) : 100;
  const r = await screen(tok, `
    <div class="card center">
      <div class="big-emoji">${pct >= 85 ? '🏆' : pct >= 60 ? '👍' : '💪'}</div>
      <h2>${unknownMode ? 'Exersare terminată' : 'Verificare terminată'}</h2>
      <div class="score">${pct}%</div>
      <div class="muted">✓✓ știu sigur: ${res.sure} · ✓ la repetare: ${res.review} · ✗ de învățat: ${res.bad.length} din ${total}</div>
      <p class="muted small">${unknownMode ? 'Cuvintele știute acum au ieșit din lista necunoscutelor.' : 'Cuvintele greșite au fost puse la învățare și repetare.'} ${left ? `Mai ai ${left} de verificat.` : 'Ai verificat toată selecția.'}</p>
    </div>
    ${res.bad.length ? `<div class="card"><h3>De învățat</h3>${res.bad.map((m) => `
      <div class="mist"><div class="muted">${esc(m.it.q)}</div><div>${m.given ? `<s>${esc(m.given)}</s> → ` : ''}<b class="say" data-say="${esc(m.it.say)}">${esc(m.it.a[0])}</b></div></div>`).join('')}</div>` : ''}
    <div class="row-col">
      ${left && !unknownMode ? `<button id="more" class="primary wide">▶ Următoarele ${o.count ? Math.min(o.count, left) : left}</button>` : ''}
      ${unk ? `<button id="unk" class="${left && !unknownMode ? 'ghost' : 'primary'} wide">🔁 Exersează necunoscutele (${unk})</button>` : ''}
      <button id="fin" class="ghost wide">Gata</button>
    </div>`, (done) => {
    $('#fin').onclick = () => done('fin');
    const m = $('#more'); if (m) m.onclick = () => done('more');
    const u = $('#unk'); if (u) u.onclick = () => done('unk');
  });
  stack.pop();
  if (r === 'more') {
    let todo = VC.vcTodo(list); if (o.shuffle) todo = shuffle(todo); if (o.count) todo = todo.slice(0, o.count);
    go(VocabCheckRun, todo.map((w) => w.id), 'check');
  } else if (r === 'unk') {
    let u = shuffle(VC.vcUnknown(list)); if (o.count) u = u.slice(0, o.count);
    go(VocabCheckRun, u.map((w) => w.id), 'unknown');
  } else draw();
}
VocabCheckRun.tab = 'cards';

// ---------------------------------------------------------------- CARTONAȘE LIBERE (deck)
function ensureDeck() {
  const st = St.settings();
  return st.deck || (st.deck = { level: 'A1', pack: 'all', topic: 'all', set: 'all', dir: 'enro', count: 20, shuffle: true });
}
function DeckSetup() {
  setTitle('Cartonașe libere');
  const st = St.settings(); const c = St.S().cards;
  const d = st.deck || (st.deck = { level: 'A1', pack: 'all', topic: 'all', set: 'all', dir: 'enro', count: 20, shuffle: true });
  const levels = [...new Set(WORDS.map((w) => w.level))];
  const pool = () => WORDS.filter((w) => (d.level === 'all' || w.level === d.level) && inPack(w, d.pack));
  const topics = () => [...new Set(pool().map((w) => w.topic))];
  const filtered = () => pool().filter((w) => (d.topic === 'all' || w.topic === d.topic) && (
    d.set === 'all' ? !c[w.id]?.known :
    d.set === 'new' ? !(c[w.id]?.reps || c[w.id]?.known) :
    d.set === 'learning' ? (c[w.id]?.reps && !c[w.id]?.known) :
    d.set === 'hard' ? ((c[w.id]?.lapses || 0) >= 1 && !c[w.id]?.known) :
    d.set === 'known' ? c[w.id]?.known : true));
  const render = () => {
    if (d.topic !== 'all' && !topics().includes(d.topic)) d.topic = 'all';
    view.innerHTML = `
      <div class="card form">
        <div class="seg" id="dir">
          <button data-v="enro" class="${d.dir === 'enro' ? 'on' : ''}">EN → RO</button>
          <button data-v="roen" class="${d.dir === 'roen' ? 'on' : ''}">RO → EN</button>
        </div>
        <label>Nivel <select id="lv"><option value="all">Toate</option>${levels.map((l) => `<option ${l === d.level ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label>Vocabular <select id="pk">${packOptions(d.pack)}</select></label>
        <label>Temă <select id="tp"><option value="all">Toate temele</option>${topics().map((t) => `<option ${t === d.topic ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
        <label>Ce cuvinte <select id="set">
          <option value="all" ${d.set === 'all' ? 'selected' : ''}>Toate (fără cele „știute sigur”)</option>
          <option value="new" ${d.set === 'new' ? 'selected' : ''}>Doar cele încă neînvățate</option>
          <option value="learning" ${d.set === 'learning' ? 'selected' : ''}>Doar cele în învățare</option>
          <option value="hard" ${d.set === 'hard' ? 'selected' : ''}>Cele pe care le-am greșit</option>
          <option value="known" ${d.set === 'known' ? 'selected' : ''}>Cele „știute sigur”</option></select></label>
        <label>Câte <select id="cnt">${[10, 20, 50, 100, 0].map((n) => `<option value="${n}" ${n === d.count ? 'selected' : ''}>${n || 'Toate'}</option>`).join('')}</select></label>
        <label class="chk"><input id="shf" type="checkbox" ${d.shuffle ? 'checked' : ''}> Ordine aleatorie</label>
        <div class="muted small">${filtered().length} cuvinte disponibile</div>
        <button id="go" class="primary wide">▶ Începe</button>
      </div>
      <p class="muted small">Aici exersezi liber, fără să schimbi programul de repetare. „✓ Știu sigur” scoate totuși cuvântul din repetări.</p>`;
    $$('#dir button').forEach((b) => b.onclick = () => { d.dir = b.dataset.v; St.save(); render(); });
    $('#lv').onchange = (e) => { d.level = e.target.value; St.save(); render(); };
    $('#pk').onchange = (e) => { d.pack = e.target.value; if (DOM[d.pack]) d.level = 'all'; St.save(); render(); };
    $('#tp').onchange = (e) => { d.topic = e.target.value; St.save(); render(); };
    $('#set').onchange = (e) => { d.set = e.target.value; St.save(); render(); };
    $('#cnt').onchange = (e) => { d.count = +e.target.value; St.save(); };
    $('#shf').onchange = (e) => { d.shuffle = e.target.checked; St.save(); };
    $('#go').onclick = () => {
      let list = filtered();
      if (!list.length) return;
      if (d.shuffle) list = shuffle(list);
      if (d.count) list = list.slice(0, d.count);
      go(DeckRun, list.map((w) => w.id));
    };
  };
  render();
}
DeckSetup.tab = 'cards';

async function DeckRun(ids) {
  setTitle('Cartonașe libere');
  const tok = navToken; const d = ensureDeck();
  const queue = ids.map((id) => WORD[id]).filter(Boolean);
  const total = queue.length; const hist = [];
  const DECK_CH = [['no', '✗ Nu știu', 'r1'], ['yes', '✓ Știu', 'r3'], ['sure', '✓✓ Sigur', 'r5']];
  const apply = (h, r) => {
    if (h.r === 'sure' && r !== 'sure') St.markKnown(h.w.id, false);
    if (r === 'sure') St.markKnown(h.w.id);
    const inQ = queue.indexOf(h.w);
    if (h.r === 'no' && r !== 'no' && inQ >= 0) queue.splice(inQ, 1);
    if (h.r !== 'no' && r === 'no' && inQ < 0 && hist.filter((x) => x.w === h.w && x.r === 'no').length < 3) queue.splice(Math.min(queue.length, 4), 0, h.w);
    h.r = r;
  };
  while (queue.length) {
    const w = queue[0];
    const r = await deckCard(tok, w, { i: Math.min(hist.length, total), n: total, label: `Cartonașe · ${d.dir === 'enro' ? 'EN → RO' : 'RO → EN'}` }, hist.length > 0);
    if (r === 'flip') { d.dir = d.dir === 'enro' ? 'roen' : 'enro'; St.save(); continue; }
    if (r === 'prev') {
      let hi = hist.length - 1;
      while (hi >= 0 && hi < hist.length) {
        const h = hist[hi];
        const x = await historyCard(tok, h.w, h.r, DECK_CH, { i: hi, n: total, label: 'Cartonașe · istoric' }, hi > 0);
        if (x.change !== undefined) { apply(h, x.change); St.save(); continue; }
        hi += x.nav === 'prev' ? -1 : 1;
      }
      continue;
    }
    queue.shift();
    const h = { w, r: null }; hist.push(h); apply(h, r);
  }
  const missed = new Set(hist.filter((h) => h.r === 'no').map((h) => h.w.id));
  const again = hist.filter((h) => h.r === 'no').length;
  const sum = { total, ok: total - missed.size, almost: 0, wrong: missed.size, mist: [...missed].map((id) => ({ it: { q: WORD[id].ro, a: answersOf(WORD[id]), say: WORD[id].en }, given: '' })) };
  await finishWithEnd(tok, sum, { title: 'Cartonașe terminate', againItems: false, note: again ? `Ai întors de ${again} ori „Nu știu”. Cuvintele de mai jos merită repetate.` : 'Le-ai știut pe toate!' });
}
function deckCard(tok, w, prog, canPrev) {
  const roDe = ensureDeck().dir === 'roen';
  const front = roDe
    ? `<div class="ro ro-front">${esc(w.ro)}</div><div class="muted small">${POS[w.pos] || ''}${w.sense ? ` · ${esc(w.sense)}` : ''}</div>`
    : `${wordHTML(w, true)}`;
  return screen(tok, `
    ${progressHTML(prog)}
    <div class="row-sb"><span></span><button id="flipdir" class="ghost small">⇄ ${roDe ? 'RO → EN' : 'EN → RO'}</button></div>
    <div class="card flash deck" id="fc">
      <button class="spk say" data-say="${esc(w.en)}" ${roDe ? 'hidden' : ''}>🔊</button>
      <div class="lvl muted">${w.level} · ${esc(tagOf(w))}</div>
      ${front}
      <div id="backside" hidden><hr>
        ${roDe ? wordHTML(w) : wordHTML(w) + `<div class="ro">${esc(w.ro)}</div>`}
        ${infoHTML(w)}${exampleHTML(w)}
      </div>
      <div id="tapflip" class="muted small tapflip">atinge cartonașul ca să-l întorci</div>
    </div>
    <div id="act"><button id="show" class="primary wide">Întoarce</button></div>
    ${navHTML(canPrev, false)}`, (done) => {
    if (!roDe) sayAuto(w.en);
    const reveal = () => {
      if (!$('#backside').hidden) return;
      $('#backside').hidden = false; $('#tapflip').remove();
      const front = $('#fc > .word'); if (front) front.remove();
      const spk = $('.spk'); if (spk) spk.hidden = false;
      if (roDe) sayAuto(w.en);
      $('#act').innerHTML = `<div class="row">
          <button id="no" class="r1 big-btn">✗ Nu știu</button>
          <button id="yes" class="r3 big-btn">✓ Știu</button></div>
        <button id="sure" class="ghost wide">✓✓ Știu sigur — scoate din repetări</button>`;
      $('#no').onclick = () => done('no'); $('#yes').onclick = () => done('yes'); $('#sure').onclick = () => done('sure');
    };
    $('#show').onclick = reveal;
    $('#fc').onclick = (e) => { if (!e.target.closest('.say')) reveal(); };
    $('#flipdir').onclick = () => done('flip');
    bindNav(canPrev ? () => done('prev') : null, () => { reveal(); const c = $('.flash'); if (c) c.classList.remove('out-l'); });
  });
}
DeckRun.tab = 'cards';

// ---------------------------------------------------------------- LECȚII

// ---------------------------------------------------------------- CAPITOLE TEMATICE
function chStats(ch) {
  const c = St.S().cards; const ls = St.S().lessons;
  const words = ch.words.filter(wordOn);
  const learned = words.filter((w) => c[w.id]?.reps || c[w.id]?.known).length;
  const les = ch.lessons.filter((id) => LESSON[id]);
  const lesDone = les.filter((id) => ls[id]?.done).length;
  const test = St.S().chapters?.[ch.id];
  return { words: words.length, learned, les: les.length, lesDone, test };
}
function chPct(ch) { const s = chStats(ch); return (s.words ? s.learned / s.words : 1) * 0.5 + (s.les ? s.lesDone / s.les : 1) * 0.3 + (s.test ? s.test.best : 0) * 0.2; }
// Recapitulare după fiecare 3 capitole (ultimul grup poate avea 4): cheia = ultimul capitol din grup
function recapGroup(lastId) {
  const last = CHAPTER[lastId]; const chs = CHAPTERS.filter((c) => c.level === last.level); const i = chs.indexOf(last);
  const n = Math.floor(chs.length / 3); const g = Math.min(n - 1, Math.floor(i / 3));
  const grp = chs.slice(g * 3, g === n - 1 ? chs.length : g * 3 + 3);
  return grp[grp.length - 1] === last ? grp : null;
}
function recapHTML(ch) {
  const g = recapGroup(ch.id); if (!g) return '';
  const r = St.S().recap?.[ch.id]; const chs = CHAPTERS.filter((c) => c.level === ch.level);
  return `<button class="step recap ${r?.best >= 0.8 ? 'done' : ''}" data-rc="${ch.id}"><span class="ic">${r?.best >= 0.8 ? '✅' : '🔄'}</span><span class="st"><b>Recapitulare · capitolele ${chs.indexOf(g[0]) + 1}–${chs.indexOf(ch) + 1}</b><span class="muted">24 de întrebări amestecate${r ? ` · cel mai bun ${Math.round(r.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`;
}
async function RecapTest(lastId) {
  const g = recapGroup(lastId); setTitle('🔄 Recapitulare'); const tok = navToken; const c = St.S().cards;
  const words = g.flatMap((ch) => ch.words).filter(wordOn);
  const seen = shuffle(words.filter((w) => c[w.id]?.reps || c[w.id]?.known)); const rest = shuffle(words.filter((w) => !seen.includes(w)));
  const vocab = [...seen.slice(0, 10).map((w) => roEnItem(w, 'mix', true)), ...rest.map(meaningItem)].slice(0, 10);
  const gram = g.flatMap((ch) => shuffle(ch.lessons.filter((x) => LESSON[x]).flatMap((x) => lessonItems(LESSON[x]))).slice(0, 4)).map((e) => ({ ...e, tag: ruleTitle(e.rule) }));
  const phr = shuffle(g.flatMap((ch) => phraseItems(ch, 4)));
  const base = [...vocab, ...shuffle(gram).slice(0, 9)]; const items = shuffle([...base, ...phr.slice(0, 24 - base.length)]);
  const sum = await runSession(tok, items, { label: 'Recapitulare', onFirst: (it, res) => { if (it.id && GITEM[it.id]) St.setCard(it.id, schedule(St.card(it.id), grade(res))); } });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  const all = St.S().recap || (St.S().recap = {}); const prev = all[lastId] || {}; all[lastId] = { best: Math.max(all[lastId]?.best || 0, score), last: score, t: Date.now() };
  if (score >= 0.8) St.bonusOnce('rc:' + lastId, 30, 'recapitulare trecută'); St.save();
  await finishWithEnd(tok, sum, { title: 'Recapitulare', cmp: compareScore(score, prev.last, prev.best), note: score >= 0.8 ? 'Capitolele vechi sunt încă proaspete.' : 'Ce ai greșit a intrat la repetare. Mai încearcă peste câteva zile.' });
}
RecapTest.tab = 'lessons';
function Lessons(lvArg) {
  setTitle('Curs');
  const st = St.settings();
  const levels = LEVELS.filter((l) => CHAPTERS.some((c) => c.level === l.id));
  const nextCh = CHAPTERS.find((c) => LEVEL_ORDER.indexOf(c.level) >= startIdx() && chPct(c) < 0.8) || CHAPTERS.find((c) => chPct(c) < 0.8);
  let lv = lvArg || st.courseLevel || nextCh?.level || levels[0].id;
  const L = levels.find((l) => l.id === lv) || levels[0];
  const chs = CHAPTERS.filter((c) => c.level === L.id);
  const lvPct = chs.reduce((a, c) => a + chPct(c), 0) / Math.max(1, chs.length);
  view.innerHTML = `
    ${nextCh ? `<button class="step next" id="cont"><span class="ic">▶</span><span class="st"><b>Continuă cursul</b><span class="muted">${nextCh.level} · ${esc(nextCh.title)}</span></span><span class="chev">›</span></button>` : ''}
    <div class="chips lvchips">${levels.map((l) => `<button class="chip ${l.id === L.id ? 'on' : ''}" data-lv="${l.id}">${l.id}</button>`).join('')}</div>
    <div class="card"><div class="row-sb"><b>${L.id} — ${esc(L.name)}</b><span>${Math.round(lvPct * 100)}%</span></div><div class="bar"><div style="width:${Math.round(lvPct * 100)}%"></div></div>
      <p class="muted small">Ca în manuale: fiecare capitol are vocabularul temei, gramatica, fraze utile, trei texte, vorbire, scriere și un test. După câteva capitole urmează o recapitulare amestecată.</p></div>
    <div class="path">${chs.map((ch, i) => {
      const s = chStats(ch); const pct = chPct(ch); const done = pct >= 0.8;
      return `<button class="step chap ${done ? 'done' : ''} ${ch === nextCh ? 'next' : ''}" data-id="${ch.id}">
          <span class="ic">${done ? '✅' : ch.icon || i + 1}</span>
          <span class="st"><b>${i + 1}. ${esc(ch.title)}</b>
            <span class="muted">${s.words ? `📚 ${s.learned}/${s.words}` : ''}${s.les ? `${s.words ? ' · ' : ''}📘 ${s.lesDone}/${s.les}` : ''}${s.test ? ` · 🏁 ${Math.round(s.test.best * 100)}%` : ''}</span>
            <span class="bar thin"><span style="width:${Math.round(pct * 100)}%"></span></span></span>
          <span class="chev">›</span></button>${recapHTML(ch)}`;
    }).join('')}
    ${EXAMS[L.id] ? `<button class="step" id="lvexam"><span class="ic">🎓</span><span class="st"><b>Examenul de nivel ${L.id}</b><span class="muted">${EXAM_TESTS[L.id].length} simulări Cambridge ${esc(EXAMS[L.id].name || L.id)} + verdict</span></span><span class="chev">›</span></button>` : ''}</div>
    <p class="muted small center">Exersarea pe abilități (gramatică, verbe, texte, scriere, examen) e în 💪 Antrenament.</p>`;
  if (nextCh) $('#cont').onclick = () => go(Chapter, nextCh.id);
  $$('.chap').forEach((b) => b.onclick = () => go(Chapter, b.dataset.id));
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.courseLevel = b.dataset.lv; St.save(); Lessons(b.dataset.lv); });
  const ex = $('#lvexam'); if (ex) ex.onclick = () => go(ExamLevel, L.id);
  $$('[data-rc]').forEach((b) => b.onclick = () => go(RecapTest, b.dataset.rc));
}
Lessons.tab = 'lessons';

function Chapter(id) {
  const ch = CHAPTER[id]; const cando = St.S().cando[id] || {}; const s = chStats(ch); const ls = St.S().lessons;
  setTitle(`${ch.level} · ${ch.title}`);
  const newLeft = newWordsPlan().left;
  let secN = 0; const N = () => ++secN;
  view.innerHTML = `
    <div class="card"><h2>${ch.icon || ''} ${esc(ch.title)}</h2>
      <div class="muted small">În acest capitol înveți:</div>
      <ul class="goals">${ch.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
    ${s.words ? `<h3 class="sec">${N()} · Vocabular <span class="muted small">${s.learned}/${s.words}</span></h3>
    <div class="card"><div class="bar"><div style="width:${s.words ? Math.round(100 * s.learned / s.words) : 0}%"></div></div>
      <div class="muted small">Teme: ${ch.topics.map(esc).join(' · ')}</div>
      <div class="row"><button id="cnew" class="primary">✨ Cuvinte noi</button><button id="cdeck" class="ghost">🃏 Cartonașe</button><button id="clist" class="ghost">📚 Listă</button></div></div>` : ''}
    ${s.les ? `<h3 class="sec">${N()} · Gramatică <span class="muted small">${s.lesDone}/${s.les}</span></h3>` : ''}
    ${ch.lessons.filter((x) => LESSON[x]).map((lid) => { const l = LESSON[lid]; const r = ls[lid];
      return `<button class="step ${r?.done ? 'done' : ''}" data-l="${lid}"><span class="ic">${r?.done ? '✅' : '📘'}</span>
        <span class="st"><b>${esc(l.title)}</b><span class="muted">${r ? `cel mai bun: ${Math.round(r.best * 100)}%` : esc(l.sub || '')}</span></span><span class="chev">›</span></button>`; }).join('')}
    <h3 class="sec">${N()} · Fraze utile <span class="muted small">${ch.phrases.length}</span></h3>
    <div class="card">${ch.phrases.map((p) => `<div class="phrase say" data-say="${esc(p.en)}">🔊 <b>${esc(p.en)}</b><div class="muted">${esc(p.ro)}</div></div>`).join('')}
      <button id="cph" class="primary wide">💬 Exersează frazele</button></div>
    ${ch.texts.length ? `<h3 class="sec">${N()} · Citire și ascultare</h3>${ch.texts.map(textStepHTML).join('')}` : ''}
    ${ch.oral.length ? `<h3 class="sec">${N()} · Vorbire</h3><button class="step ${oralItems(ch).every((q) => oralStat()[q.key]) ? 'done' : ''}" id="coral"><span class="ic">🎤</span><span class="st"><b>${ch.oral.length} întrebări orale</b><span class="muted">${esc(ch.oral[0].en)}</span></span><span class="chev">›</span></button>` : ''}
    ${ch.writing.length ? `<h3 class="sec">${N()} · Scriere</h3>${ch.writing.map(writeStepHTML).join('')}` : ''}
    <h3 class="sec">${N()} · Test de capitol</h3>
    <div class="card"><p class="muted small">Vocabular + gramatică + fraze din acest capitol.${s.test ? ` Cel mai bun rezultat: <b>${Math.round(s.test.best * 100)}%</b>.` : ''}</p>
      <button id="ctest" class="primary wide">🏁 Începe testul</button></div>
    <h3 class="sec">✔ Pot deja…</h3>
    <div class="card form"><p class="muted small">Bifează ce știi să faci fără ajutor. Ce rămâne nebifat îți arată ce să reiei.</p>
      ${ch.goals.map((g, i) => `<label class="chk"><input type="checkbox" data-can="${i}" ${cando[i] ? 'checked' : ''}> <span>${esc(g)}</span></label>`).join('')}</div>`;
  $$('[data-can]').forEach((b) => b.onchange = () => { const all = St.S().cando; (all[id] || (all[id] = {}))[b.dataset.can] = b.checked ? 1 : 0; St.save(); });
  const co = $('#coral'); if (co) co.onclick = () => go(OralRun, id);
  $('#cnew').onclick = () => go(NewWords, newLeft ? 0 : 10, id);
  $('#cdeck').onclick = () => { const ids = shuffle(ch.words.filter(wordOn)).slice(0, 30).map((w) => w.id); if (ids.length) go(DeckRun, ids); };
  $('#clist').onclick = () => go(ChapterWords, id);
  $$('[data-l]').forEach((b) => b.onclick = () => go(Lesson, b.dataset.l));
  $('#cph').onclick = () => go(PhrasePractice, id);
  $('#ctest').onclick = () => go(ChapterTest, id);
  $$('[data-tx]').forEach((b) => b.onclick = () => go(TextView, b.dataset.tx));
  $$('[data-wr]').forEach((b) => b.onclick = () => go(WritingTask, b.dataset.wr));
}
Chapter.tab = 'lessons';

function ChapterWords(id) {
  const ch = CHAPTER[id]; const c = St.S().cards;
  setTitle(`Cuvinte · ${ch.title}`);
  const draw = () => {
    view.innerHTML = ch.topics.map((tp) => {
      const tw = ch.words.filter((w) => w.topic === tp && wordOn(w));
      if (!tw.length) return '';
      return `<div class="topic"><h3>${esc(tp)} <span class="muted small">(${tw.length})</span></h3>${tw.map((w) => {
        const cc = c[w.id];
        const stt = cc?.known ? '<span class="badge known">știut</span>' : cc?.reps ? '<span class="badge learn">învăț</span>' : '';
        return `<div class="wrow" data-id="${esc(w.id)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span>${stt}</div>`; }).join('')}</div>`;
    }).join('');
    $$('.wrow').forEach((r) => r.onclick = () => wordSheet(WORD[r.dataset.id], draw));
  };
  draw();
}
ChapterWords.tab = 'lessons';

function phraseForms(ch, p) {
  const ph = [ch.id, ch.phrases.indexOf(p)]; const rule = 'ph:' + ch.id;
  const others = shuffle(CHAPTERS.filter((x) => x.level === ch.level).flatMap((x) => x.phrases).filter((x) => x.en !== p.en && x.ro !== p.ro)).slice(0, 3);
  const out = [
    { t: 'mc', rule, ph, q: `Care e fraza potrivită?<br><span class="big">${esc(p.ro)}</span>`, opts: [p.en, ...others.map((x) => x.en)], a: [p.en], say: p.en },
    { t: 'mc', rule, ph, q: `Ce înseamnă?<br><span class="big">${esc(p.en)}</span>`, opts: [p.ro, ...others.map((x) => x.ro)], a: [p.ro], say: p.en },
  ];
  if (p.en.split(' ').length >= 3) out.unshift({ t: 'order', rule, ph, q: `Spune în engleză:<br><span class="big">${esc(p.ro)}</span>`, a: [p.en.replace(/…/g, '').trim()], say: p.en });
  return out;
}
function phraseItems(ch, n) {
  return shuffle(ch.phrases).slice(0, n).map((p) => oneOf(phraseForms(ch, p)));
}
async function PhrasePractice(id) {
  const ch = CHAPTER[id]; setTitle(`Fraze · ${ch.title}`);
  const tok = navToken;
  const sum = await runSession(tok, phraseItems(ch, ch.phrases.length), { label: 'Fraze utile' });
  await finishWithEnd(tok, sum, { title: 'Fraze exersate' });
}
PhrasePractice.tab = 'lessons';

async function ChapterTest(id) {
  const ch = CHAPTER[id]; setTitle(`Test · ${ch.title}`);
  const tok = navToken; const c = St.S().cards;
  const words = ch.words.filter(wordOn);
  const learned = shuffle(words.filter((w) => c[w.id]?.reps || c[w.id]?.known));
  const hasGram = ch.lessons.some((x) => LESSON[x]); const nv = hasGram ? 6 : 12;
  const vocab = learned.slice(0, hasGram ? 10 : 14).map((w) => roEnItem(w, 'mix', true));
  if (vocab.length < nv) vocab.push(...shuffle(words.filter((w) => !learned.includes(w))).slice(0, nv - vocab.length).map(meaningItem));
  const gram = Gen.pickFresh(ch.lessons.filter((x) => LESSON[x]).flatMap((x) => lessonItems(LESSON[x])), 8).map((e) => ({ ...e, tag: ruleTitle(e.rule) }));
  const items = shuffle([...vocab, ...gram, ...phraseItems(ch, 4)]);
  await screen(tok, `<div class="card"><h2>🏁 Test: ${esc(ch.title)}</h2><p>${items.length} întrebări: ${[vocab.length && `${vocab.length} vocabular`, gram.length && `${gram.length} gramatică`, '4 fraze'].filter(Boolean).join(', ')}.</p>
    <p class="muted small">Greșelile revin la „Antrenament țintit”.</p></div><button id="go" class="primary wide">Începe</button>`, (d) => { $('#go').onclick = d; });
  const sum = await runSession(tok, items, {
    label: 'Test de capitol',
    onFirst: (it, res) => { if (it.id && GITEM[it.id]) St.setCard(it.id, schedule(St.card(it.id), grade(res))); if (it.wid && res === 'wrong') { const cc = St.card(it.wid); if (cc) St.setCard(it.wid, schedule(cc, 1)); } },
  });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  const all = St.S().chapters || (St.S().chapters = {});
  const prev = all[id] || {};
  all[id] = { best: Math.max(prev.best || 0, score), last: score, t: Date.now() };
  const passed = score >= 0.8;
  if (passed) St.bonusOnce('ch:' + id, 30, 'test de capitol trecut');
  St.save();
  const cs = chStats(ch); const lp = levelProgress().find((l) => l.lv === ch.level); const nx = CHAPTERS[CHAPTERS.indexOf(ch) + 1];
  const weak = [...new Set(sum.mist.map((m) => m.it.rule).filter((x) => LESSON[x]))].slice(0, 3);
  await finishWithEnd(tok, sum, {
    title: passed ? 'Capitol trecut!' : `Test: ${ch.title}`, party: passed && (prev.best || 0) < 0.8,
    cmp: compareScore(score, prev.last, prev.best),
    note: passed ? `${ch.icon || ''} ${esc(ch.title)}` : 'Capitolul e trecut de la 80%. Greșelile de mai jos îți arată ce să repeți.',
    extra: passed ? `<div class="card"><h3>Acum poți:</h3><ul class="goals">${ch.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
      ${tilesHTML([[`${cs.learned}/${cs.words}`, 'cuvinte din capitol'], [`${cs.lesDone}/${cs.les}`, 'lecții din capitol'], [Gen.learnedWords().length, 'cuvinte învățate în total'], [`${Math.round(lp.tot * 100)}%`, `din nivelul ${ch.level}`]])}`
      : weak.length ? `<div class="card"><h3>De repetat</h3><ul class="goals">${weak.map((x) => `<li>${esc(ruleTitle(x))}</li>`).join('')}</ul></div>` : '',
    next: passed ? (nx ? { label: `Capitolul următor: ${nx.title} ›`, run: () => { back(); go(Chapter, nx.id); } } : null)
      : weak.length ? { label: `📘 Repetă lecția: ${ruleTitle(weak[0])}`, run: () => go(Lesson, weak[0]) } : { label: '🃏 Repetă cuvintele capitolului', run: () => go(DeckRun, shuffle(words).slice(0, 30).map((w) => w.id)) },
  });
}
ChapterTest.tab = 'lessons';

// ---- lectură cu dicționar: atingi un cuvânt → traducere, adaugi în cartonașe
function wStatus(token) {
  const ms = Lex.lookup(token).filter((w) => w.id);
  if (!ms.length) return Lex.lookup(token).length ? 'k' : '';
  const c = St.S().cards;
  if (ms.some((w) => c[w.id]?.known || (c[w.id]?.reps && (c[w.id].s || 0) >= 7))) return 'k';
  if (ms.some((w) => c[w.id])) return 'l';
  return 'n';
}
function knownPct(text) {
  let n = 0, k = 0;
  for (const tk of Lex.tokens(text)) { if (!Lex.isWord(tk)) continue; const s = wStatus(tk); if (!s) continue; n++; if (s !== 'n') k++; }
  return n ? k / n : null;
}
function richSentence(x) {
  return Lex.tokens(x).map((tk) => (Lex.isWord(tk) ? `<span class="w ${wStatus(tk)}" data-w="${esc(tk)}">${esc(tk)}</span>` : esc(tk))).join('');
}
function bindWords(root = view) {
  $$('.w', root).forEach((el) => el.onclick = (e) => { e.stopPropagation(); lookupSheet(el.dataset.w, el.closest('.sent')?.dataset.s || ''); });
  const hl = $('#hl'); if (hl) hl.onclick = () => { const st = St.settings(); st.hlNew = st.hlNew === false; St.save(); $$('.tx').forEach((t) => t.classList.toggle('hl', st.hlNew !== false)); hl.textContent = st.hlNew !== false ? '🖍 Evidențiere: pornită' : '🖍 Evidențiere: oprită'; };
}
const hlBtn = () => `<button id="hl" class="linkbtn">${St.settings().hlNew !== false ? '🖍 Evidențiere: pornită' : '🖍 Evidențiere: oprită'}</button>`;
function lookupSheet(token, sentence) {
  const ms = Lex.lookup(token).slice(0, 3);
  const c = St.S().cards;
  const ov = document.createElement('div'); ov.className = 'overlay';
  const entry = (w, i) => {
    if (w.fw) return `<div class="lk"><div class="row-sb"><b class="big">${esc(token)}</b><button class="ghost small say" data-say="${esc(token)}">🔊</button></div><div class="ro">${esc(w.ro)}</div><div class="muted small">cuvânt gramatical · forme: ${esc(w.forms)}</div></div>`;
    if (w.verb) { const v = w.verb; return `<div class="lk"><div class="row-sb"><b class="big">to ${esc(v.base)}</b><button class="ghost small say" data-say="${esc(v.base)}">🔊</button></div>
      <div class="ro">${esc(v.ro)}</div><div class="muted small">${esc(v.base)} – ${esc(v.past.join('/'))} – ${esc(v.pp.join('/'))} · ${v.level}</div></div>`; }
    const cd = c[w.id]; const stt = cd?.known ? '✓ știut sigur' : cd?.reps ? '📗 în învățare' : cd ? '🆕 adăugat, de învățat' : '';
    return `<div class="lk"><div class="row-sb"><b class="big">${esc(w.en)}</b><button class="ghost small say" data-say="${esc(w.en)}">🔊</button></div>${ipaHTML(w)}
      <div class="ro">${esc(w.ro)}</div>
      <div class="muted small">${[POS[w.pos] || '', w.type === 'n' && pluralOf(w) ? 'pl. ' + pluralOf(w) : '', w.forms.filter((f) => !/^(pl|unc)/.test(f)).join(', '), w.level, tagOf(w)].filter(Boolean).map(esc).join(' · ')}</div>
      ${w.ex ? `<div class="small ex1"><i>${esc(w.ex)}</i></div>` : ''}
      <div class="row lkb">${stt ? `<span class="muted small">${stt}</span>` : `<button class="primary" data-add="${i}">➕ Învață-l</button>`}${!cd?.known ? `<button class="ghost" data-known="${i}">✓ Îl știu</button>` : ''}</div></div>`;
  };
  ov.innerHTML = `<div class="sheet card">
    <div class="muted small">în text: <b>${esc(token)}</b></div>
    ${ms.length ? ms.map(entry).join('<hr>') : `<p>Nu e în dicționarul aplicației.</p><button class="ghost say" data-say="${esc(token)}">🔊 Ascultă cuvântul</button>`}
    ${sentence ? `<hr><button class="ghost wide say" data-say="${esc(sentence)}">🔊 Ascultă propoziția</button>` : ''}
    <button class="primary wide" id="lkclose">Închide</button></div>`;
  document.body.appendChild(ov);
  const close = () => { ov.remove(); refreshWords(); };
  ov.onclick = (e) => { if (e.target === ov) close(); };
  $('#lkclose', ov).onclick = close;
  $$('[data-add]', ov).forEach((b) => b.onclick = () => {
    const w = ms[+b.dataset.add]; St.setCard(w.id, schedule(null, 1));
    St.S().readAdded = (St.S().readAdded || 0) + 1; St.addXP(2, ''); toast(`➕ „${w.en}” intră în repetarea ta`); close();
  });
  $$('[data-known]', ov).forEach((b) => b.onclick = () => { const w = ms[+b.dataset.known]; St.markKnown(w.id); toast(`✓ „${w.en}” marcat ca știut`); close(); });
}
function refreshWords() { $$('.w').forEach((el) => { el.className = 'w ' + wStatus(el.dataset.w); }); }

// ---- textele proprii (lipite de utilizator)
const myTexts = () => St.S().mytexts || (St.S().mytexts = []);
function MyTextNew() {
  setTitle('Adaugă un text');
  view.innerHTML = `<div class="card form"><p class="small">Lipește orice text în engleză — un articol, o știre, un e-mail, versurile unui cântec pe care le ai. În el poți atinge orice cuvânt pentru traducere și poți asculta textul.</p>
      <label>Titlu <input id="mtt" placeholder="ex.: Articol din BBC News"></label>
      <label>Textul (engleză) <textarea id="mtx" rows="12" placeholder="Lipește aici textul…"></textarea></label>
      <button id="save" class="primary wide">Salvează și citește</button><p class="muted small" id="mres"></p></div>`;
  $('#save').onclick = () => {
    const de = $('#mtx').value.replace(/\r/g, '').replace(/\n{2,}/g, '\n').trim();
    if (de.length < 20) { $('#mres').textContent = 'Textul e prea scurt.'; return; }
    const id = 'my-' + Date.now();
    myTexts().unshift({ id, title: $('#mtt').value.trim() || de.slice(0, 40) + '…', en: de, t: Date.now() }); St.save(true);
    back(); go(MyTextRead, id);
  };
}
MyTextNew.tab = 'cards';
function readerHTML(t) {
  return `${playBarHTML(t)}<p class="muted small">Atinge un cuvânt pentru traducere. <span class="hlk n">galben</span> = nou pentru tine · <span class="hlk l">subliniat</span> = în învățare. ${hlBtn()}</p>${textBodyHTML(t, false, true)}`;
}
function MyTextRead(id) {
  const t = myTexts().find((x) => x.id === id); if (!t) { back(); return; }
  const tok = navToken;
  setTitle('📋 ' + t.title);
  const kp = knownPct(t.en);
  view.innerHTML = `<div class="card"><h2>${esc(t.title)}</h2>${kp !== null ? `<p class="muted small">📗 ${Math.round(kp * 100)}% din cuvintele din dicționar le știi deja</p>` : ''}${readerHTML(t)}</div>
    <div id="gl">${myGlossHTML(t)}</div>
    ${AI.configured() ? `<button id="mkgl" class="primary wide">🧑‍🏫 ${t.gloss ? 'Refă' : 'Fă'} glosarul și întrebările (AI)</button>` : '<p class="muted small center">Cu cheia API, Profesorul AI îți poate face glosar, rezumat și întrebări pentru acest text.</p>'}
    ${t.q?.length ? '<button id="myq" class="primary wide">❓ Răspunde la întrebări</button>' : ''}
    <button id="del" class="ghost wide">🗑 Șterge textul</button>`;
  bindReader(); bindGloss(t);
  const mk = $('#mkgl');
  if (mk) mk.onclick = async () => {
    mk.disabled = true; mk.textContent = 'Se pregătește…';
    try {
      const raw = await AI.ask('Ești profesor de engleză pentru vorbitori de română. Răspunde doar cu JSON valid.', [{ role: 'user', content: `Text:\n${t.en.slice(0, 6000)}\n\nFă: 1) un rezumat în română (2–3 propoziții); 2) glosar cu 10–20 de cuvinte/expresii importante sau dificile din text (forma de dicționar: verbe la infinitiv, substantive la singular; phrasal verbs întregi; traducerea în română; o notă scurtă dacă e utilă); 3) 5 întrebări de înțelegere în engleză, cu traducere în română: tipul „mc” cu 3 variante (prima e cea corectă) sau „tf” (true/false). JSON: {"summary":"…","glossary":[{"en":"…","ro":"…","note":"…"}],"q":[["mc","întrebare en","traducere ro",["corect","greșit","greșit"]],["tf","afirmație en","traducere ro",true]]}` }], { json: true, maxTokens: 3000 });
      const j = AI.parseJSON(raw);
      t.gloss = { summary: j.summary || '', items: (j.glossary || []).slice(0, 25) };
      t.q = (j.q || []).filter((x) => Array.isArray(x) && (x[0] === 'tf' || (x[0] === 'mc' && Array.isArray(x[3]) && x[3].length >= 2))).slice(0, 8);
      St.save(true); if (tok !== navToken) return; MyTextRead(id);
    } catch (e) { mk.disabled = false; mk.textContent = '🧑‍🏫 Fă glosarul și întrebările (AI)'; toast('⚠️ ' + e.message); }
  };
  const myq = $('#myq'); if (myq) myq.onclick = () => go(MyTextQuiz, id);
  $('#del').onclick = () => { if (!confirm('Ștergi acest text?')) return; St.S().mytexts = myTexts().filter((x) => x.id !== id); St.save(true); back(); };
}
MyTextRead.tab = 'cards';
function myGlossHTML(t) {
  if (!t.gloss) return '';
  return `<div class="card">${t.gloss.summary ? `<h3>Rezumat</h3><p>${esc(t.gloss.summary)}</p>` : ''}<h3>Glosar</h3>
    ${t.gloss.items.map((g, i) => { g.en = g.en || g.de || ''; const w = Lex.lookup(String(g.en).replace(/^(to|a|an|the) /, '').split(' ')[0]).find((x) => x.id && fold(x.en) === fold(String(g.en).replace(/^to /, ''))); const cd = w && St.S().cards[w.id];
      return `<div class="gl row-sb"><span><b class="say" data-say="${esc(g.en)}">${esc(g.en)}</b> — ${esc(g.ro)}${g.note ? `<br><span class="muted small">${esc(g.note)}</span>` : ''}</span>${w ? (cd ? '<span class="muted small">în cartonașe</span>' : `<button class="ghost small" data-gw="${esc(w.id)}">➕</button>`) : ''}</div>`; }).join('')}
    <p class="muted small">➕ apare la cuvintele care există în vocabularul aplicației.</p></div>`;
}
function bindGloss() {
  $$('[data-gw]').forEach((b) => b.onclick = () => { const w = WORD[b.dataset.gw]; St.setCard(w.id, schedule(null, 1)); St.S().readAdded = (St.S().readAdded || 0) + 1; St.addXP(2); toast(`➕ „${w.en}” intră în repetarea ta`); b.replaceWith(Object.assign(document.createElement('span'), { className: 'muted small', textContent: 'adăugat' })); });
}
async function MyTextQuiz(id) {
  const t = myTexts().find((x) => x.id === id); setTitle('❓ ' + t.title); const tok = navToken;
  const items = textQuestions({ ...t, id: 'my' }, true).map((it) => ({ ...it, rule: '' }));
  const sum = await runSession(tok, items, { label: 'Textul tău' });
  await finishWithEnd(tok, sum, { title: t.title });
}
MyTextQuiz.tab = 'cards';
function bindReader() { const st = $('#stop'); if (st) st.onclick = () => stopSpeech(); bindWords(); }

// ---------------------------------------------------------------- CITIRE ȘI ASCULTARE
function txStat(id) { return (St.S().texts || {})[id] || {}; }
function txSave(id, mode, score) {
  const all = St.S().texts || (St.S().texts = {});
  const r = all[id] || (all[id] = {});
  r[mode] = Math.max(r[mode] || 0, score); r.t = Date.now();
  St.bonusOnce('tx:' + id + mode, 10, 'text terminat');
  St.today().steps.text = 1; St.save();
}
function nextText() {
  const lv = currentLevel(); const max = LEVEL_ORDER.indexOf(lv);
  const open = TEXTS.filter((t) => LEVEL_ORDER.indexOf(t.level) <= max && !Object.keys(txStat(t.id)).some((k) => k !== 't'));
  return open.find((t) => t.level === lv) || open[0] || null; // întâi nivelul la care lucrezi
}
const pctTag = (v, ic) => (v === undefined ? '' : `${ic} ${Math.round(v * 100)}%`);
function textStepHTML(t) {
  const s = txStat(t.id); const any = s.read !== undefined || s.listen !== undefined || s.dict !== undefined;
  return `<button class="step ${any ? 'done' : ''}" data-tx="${t.id}"><span class="ic">${any ? '✅' : '📰'}</span>
    <span class="st"><b>${esc(t.title)}</b><span class="muted">${esc(t.kind)} · 📗 ${Math.round((knownPct(t.en) || 0) * 100)}%${any ? ' · ' + [pctTag(s.read, '📖'), pctTag(s.listen, '🎧'), pctTag(s.dict, '✍️')].filter(Boolean).join(' ') : ''}</span></span><span class="chev">›</span></button>`;
}
function TextList(lvArg) {
  setTitle('Biblioteca');
  const levels = LEVEL_ORDER.filter((l) => TEXTS.some((t) => t.level === l));
  const nt = nextText();
  const st = St.S().settings;
  let lv = lvArg || st.txLevel || nt?.level || levels[0];
  if (lv !== 'all' && !levels.includes(lv)) lv = levels[0];
  const list = lv === 'all' ? levels : [lv];
  const mine = myTexts();
  view.innerHTML = `<p class="muted small">Texte ca la examenele Cambridge. Fiecare se poate <b>citi</b> (atingi orice cuvânt pentru traducere), <b>asculta</b> sau folosi pentru <b>dictare</b>. 📗 = cât din vocabularul textului știi deja.</p>
    <h3 class="sec">📋 Textele tale</h3>
    ${mine.map((t) => `<button class="step" data-my="${t.id}"><span class="ic">📋</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${new Date(t.t).toLocaleDateString('ro-RO')} · 📗 ${Math.round((knownPct(t.en) || 0) * 100)}%</span></span><span class="chev">›</span></button>`).join('')}
    <button class="step" id="addmy"><span class="ic">➕</span><span class="st"><b>Adaugă textul tău</b><span class="muted">lipește un articol sau o știre și citește-l cu dicționarul${St.S().readAdded ? ` · ${St.S().readAdded} cuvinte adăugate din lectură` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">📚 Textele aplicației</h3>
    ${nt ? `<button class="step" id="cont"><span class="ic">▶</span><span class="st"><b>Continuă de unde ai rămas</b><span class="muted">${nt.level} · ${esc(nt.title)}</span></span><span class="chev">›</span></button>` : ''}
    <div class="chips lvchips">${[...levels, 'all'].map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l === 'all' ? 'Toate' : l}</button>`).join('')}</div>
    ${list.map((l) => `<h3 class="sec">${l}</h3>${TEXTS.filter((t) => t.level === l).map(textStepHTML).join('')}`).join('')}`;
  if (nt) $('#cont').onclick = () => go(TextView, nt.id);
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.txLevel = b.dataset.lv; St.save(); TextList(b.dataset.lv); });
  $$('[data-tx]').forEach((b) => b.onclick = () => go(TextView, b.dataset.tx));
  $$('[data-my]').forEach((b) => b.onclick = () => go(MyTextRead, b.dataset.my));
  $('#addmy').onclick = () => go(MyTextNew);
}
TextList.tab = 'lessons';

function sentences(p) { return p.match(/[^.!?]+[.!?]+["“”»]*\s*|[^.!?]+$/g) || [p]; }
function textBodyHTML(t, withRo, lookup = false) {
  const dlg = dialogLines(t.en); const paras = plainLines(t.en);
  return `<div class="tx ${lookup ? 'rich' : ''} ${lookup && St.settings().hlNew !== false ? 'hl' : ''}">${paras.map((p, i) => `<p>${dlg ? `<b class="who w${dlg[i].n}">${esc(dlg[i].who)}</b> ` : ''}${sentences(p).map((x) => (lookup
    ? `<span class="sent" data-s="${esc(x.trim())}">${richSentence(x)}</span>`
    : `<span class="sent say" data-say="${esc(x.trim())}">${esc(x)}</span>`)).join('')}</p>`).join('')}</div>
    ${withRo ? `<div class="tx-ro" hidden>${t.ro.split('\n').map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}`;
}
function playBarHTML(t) {
  return `<div class="row playbar"><button class="primary say" data-say="${esc(t.en)}">▶ Ascultă</button>
    <button class="ghost say" data-say="${esc(t.en)}" data-rate="0.65" title="încet">🐢</button><button class="ghost say" data-say="${esc(t.en)}" data-rate="1.15" title="viteză normală">⚡ Normal</button><button class="ghost" id="stop">⏹</button></div>${dialogLines(t.en) ? '<p class="muted small center">Dialogul se aude cu voci diferite.</p>' : ''}`;
}
function TextView(id) {
  const t = TEXT[id]; const s = txStat(id);
  setTitle(`${t.level} · ${t.kind}`);
  view.innerHTML = `<div class="card"><div class="tag">${esc(t.kind)} · ${t.level}${CHAPTER[t.ch] ? ' · ' + esc(CHAPTER[t.ch].title) : ''}</div>
      <h2>${esc(t.title)}</h2>
      <p class="muted small">${t.q.length} întrebări · ${t.dict.length} propoziții de dictare${(() => { const k = knownPct(t.en); return k === null ? '' : ` · 📗 știi ${Math.round(k * 100)}% din cuvinte`; })()}</p></div>
    <button class="step" id="m-read"><span class="ic">📖</span><span class="st"><b>Citește</b><span class="muted">textul + traducere la cerere, apoi întrebări${s.read !== undefined ? ` · cel mai bun ${Math.round(s.read * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <button class="step" id="m-listen"><span class="ic">🎧</span><span class="st"><b>Ascultă</b><span class="muted">fără text, ca la examen; textul apare la final${s.listen !== undefined ? ` · cel mai bun ${Math.round(s.listen * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <button class="step" id="m-dict"><span class="ic">✍️</span><span class="st"><b>Dictare</b><span class="muted">asculți propoziția și o scrii${s.dict !== undefined ? ` · cel mai bun ${Math.round(s.dict * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    ${dialogLines(t.en) ? `<button class="step" id="m-role"><span class="ic">🎭</span><span class="st"><b>Joacă un rol</b><span class="muted">telefonul spune celelalte replici, tu le spui pe ale tale${s.role ? ' · ✓ jucat' : ''}</span></span><span class="chev">›</span></button>` : ''}
    <p class="muted small">Sfat: întâi 🎧 Ascultă (înțelegere globală), apoi 📖 Citește (detalii și cuvinte noi), la final ✍️ Dictare.</p>`;
  const mr = $('#m-role'); if (mr) mr.onclick = () => go(DialogRole, id);
  $('#m-read').onclick = () => go(TextRead, id);
  $('#m-listen').onclick = () => go(TextListen, id);
  $('#m-dict').onclick = () => go(TextDictation, id);
}
TextView.tab = 'lessons';

function textQuestions(t, withCtx) {
  const ctx = withCtx ? textBodyHTML(t, false) : '';
  return t.q.map(([type, de, ro, x]) => type === 'tf'
    ? { t: 'mc', rule: 'tx:' + t.id, fixedOrder: true, tag: t.title, q: `<span class="muted small">True or false?</span><br>${esc(de)}`, ro, opts: ['true', 'false'], a: [x ? 'true' : 'false'], ctx }
    : { t: 'mc', rule: 'tx:' + t.id, tag: t.title, q: esc(de), ro, opts: x, a: [x[0]], ctx });
}
function bindTextScreen(done) {
  bindWords();
  const st = $('#stop'); if (st) st.onclick = () => stopSpeech();
  const tr = $('#tr'); if (tr) tr.onclick = () => { const r = $('.tx-ro'); r.hidden = !r.hidden; tr.textContent = r.hidden ? '🇷🇴 Arată traducerea' : '🇷🇴 Ascunde traducerea'; };
  $('#go').onclick = () => { stopSpeech(); done(); };
}
async function textQuiz(tok, t, mode, withCtx) {
  const sum = await runSession(tok, textQuestions(t, withCtx), { label: mode === 'read' ? '📖 Citire' : '🎧 Ascultare' });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  txSave(t.id, mode, score);
  return { sum, score };
}
// Înainte de citit: cuvintele din text pe care nu le știi încă (cel mult 8, întâi cele de nivelul textului)
function newWordsOf(t) {
  const c = St.S().cards; const seen = new Set(); const out = [];
  const lvl = LEVEL_ORDER.indexOf(t.level);
  for (const tk of plainLines(t.en).flatMap((p) => Lex.tokens(p))) {
    if (!Lex.isWord(tk)) continue;
    const w = Lex.lookup(tk).find((x) => x.id); if (!w || seen.has(w.id)) continue;
    seen.add(w.id); if (!c[w.id]) out.push(w);
  }
  return out.sort((a, b) => Math.abs(LEVEL_ORDER.indexOf(a.level) - lvl) - Math.abs(LEVEL_ORDER.indexOf(b.level) - lvl)).slice(0, 8);
}
async function preTeach(tok, t) {
  const ws = newWordsOf(t); if (ws.length < 3) return;
  const r = await screen(tok, `<div class="card"><h2>Cuvinte de știut înainte</h2><p class="muted small">Apar în text și nu le-ai învățat încă. Ascultă-le o dată, spune-le cu voce tare.</p>
      ${ws.map((w) => `<div class="wrow say" data-say="${esc(w.en)}">${wordHTML(w, false)}<span class="wro">${esc(w.ro)}</span><span class="muted">🔊</span></div>`).join('')}</div>
    <button id="fix" class="primary wide">🎯 Fixează-le rapid (${ws.length})</button>
    <div class="row"><button id="addall" class="ghost">➕ La repetare</button><button id="go" class="ghost">Direct la text →</button></div>`, (done) => {
    $('#fix').onclick = () => done('fix'); $('#go').onclick = () => done('go');
    $('#addall').onclick = (e) => { ws.forEach((w) => St.setCard(w.id, schedule(null, 1))); St.save(); toast(`➕ ${ws.length} cuvinte intră în repetarea ta`); e.target.disabled = true; };
  });
  if (r === 'fix') await runSession(tok, ws.map(meaningItem), { label: 'Cuvintele textului' });
}
async function TextRead(id) {
  const t = TEXT[id]; setTitle(`📖 ${t.title}`); const tok = navToken;
  await preTeach(tok, t);
  await screen(tok, `<div class="card"><div class="tag">${esc(t.kind)}</div><h2>${esc(t.title)}</h2>
      <p class="muted small">Atinge un cuvânt pentru traducere. <span class="hlk n">galben</span> = nou pentru tine · <span class="hlk l">subliniat</span> = în învățare. ${hlBtn()}</p>${playBarHTML(t)}${textBodyHTML(t, true, true)}
      <button id="tr" class="linkbtn">🇷🇴 Arată traducerea</button></div>
    <button id="go" class="primary wide">Răspunde la întrebări →</button>`, bindTextScreen);
  const { sum } = await textQuiz(tok, t, 'read', true);
  await finishWithEnd(tok, sum, { title: `📖 ${t.title}` });
}
TextRead.tab = 'lessons';
async function TextListen(id) {
  const t = TEXT[id]; setTitle(`🎧 ${t.title}`); const tok = navToken;
  await screen(tok, `<div class="card center"><div class="big-emoji">🎧</div><h2>${esc(t.kind)}</h2>
      <p>Ascultă textul de 1–2 ori, fără să-l citești. Citește întâi întrebările — așa se face și la examen.</p>${playBarHTML(t)}</div>
    <div class="card"><h3>Întrebările</h3><ol class="qlist">${t.q.map(([type, de]) => `<li>${type === 'tf' ? '<span class="muted small">T/F:</span> ' : ''}${esc(de)}</li>`).join('')}</ol></div>
    <button id="go" class="primary wide">Am ascultat → răspund</button>`, bindTextScreen);
  const { sum } = await textQuiz(tok, t, 'listen', false);
  await screen(tok, `<div class="card"><h3>Textul ascultat</h3><p class="muted small">Atinge un cuvânt pentru traducere.</p>${playBarHTML(t)}${textBodyHTML(t, true, true)}<button id="tr" class="linkbtn">🇷🇴 Arată traducerea</button></div>
    <button id="go" class="primary wide">Vezi rezultatul →</button>`, bindTextScreen);
  await finishWithEnd(tok, sum, { title: `🎧 ${t.title}` });
}
TextListen.tab = 'lessons';
function dictItem(t, x, tag = 'Dictare') {
  return {
    t: 'type', rule: 'dc:' + t.id, key: `dc:${t.id}|${x}`, tag, a: [x], say: x, sayFirst: x, forceSay: true,
    q: `Ascultă și scrie propoziția:<div class="row playbar"><button class="primary say" data-say="${esc(x)}">▶ Redă</button><button class="ghost say" data-say="${esc(x)}" data-rate="0.6">🐢 Încet</button></div>`,
    hint: x.split(' ').map((w, i) => (i === 0 ? w : w[0] + '…')).join(' '),
    checker: (g) => dictCheck(g, x),
  };
}
async function TextDictation(id) {
  const t = TEXT[id]; setTitle(`✍️ ${t.title}`); const tok = navToken;
  const items = t.dict.map((x) => dictItem(t, x));
  const sum = await runSession(tok, items, { label: '✍️ Dictare' });
  txSave(id, 'dict', (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: `✍️ Dictare: ${t.title}`, note: 'În engleză se scriu cu majusculă: I, zilele, lunile, limbile, naționalitățile și numele proprii. Contracțiile (don\'t = do not) sunt acceptate în ambele forme.' });
}
TextDictation.tab = 'lessons';

// ---------------------------------------------------------------- EXAMEN ȘI TEST DE PLASARE
const EX_SECT = { reading: '📖 Reading', listening: '🎧 Listening', use: '🧩 Use of English', writing: '✍️ Writing', speaking: '🗣️ Speaking' };
function ExamHub() {
  setTitle('Examen și test de plasare');
  const hist = (St.S().exams || []).slice().reverse();
  const pl = St.S().placement;
  view.innerHTML = `
    <button class="step" id="plc"><span class="ic">🧭</span><span class="st"><b>Test de plasare</b><span class="muted">~25 min · adaptiv, 35–50 întrebări: gramatică, vocabular, citire, ascultare${pl ? ` · ultimul rezultat: <b>${pl.level}${pl.close ? ' (aproape de ' + pl.close + ')' : ''}</b>` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Simulare examen (model Cambridge English)</h3>
    <p class="muted small">5 părți: Reading, Listening, Use of English (cloze, word formation, key word transformation, gramatică, vocabular), Writing cu text model și Speaking (vorbești, te asculți și te notezi). Fără feedback pe parcurs, cu cronometru; rezultatul la final. Promovat: ≥ 60% la fiecare parte.</p>
    ${Object.keys(EXAMS).map((l) => { const rd = readiness(St.S().exams || [], l, EXAM_TESTS[l].length); return `<button class="step" data-ex="${l}"><span class="ic">🎓</span><span class="st"><b>${esc(EXAMS[l].name || l)}</b><span class="muted">${EXAM_TESTS[l].length} simulări · ${EXAMS[l].mins} min fiecare${rd.done ? ` · ${VERDICT[rd.v][0]} ${VERDICT[rd.v][1]} (${rd.total}%)` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}
    ${hist.length ? `<h3 class="sec">Istoric</h3><div class="card">${hist.slice(0, 10).map((h) => `<div class="row-line"><b>${h.level}</b> · simularea ${(h.test || 0) + 1} · ${new Date(h.date).toLocaleDateString('ro-RO')} · ${h.total}% ${h.pass ? '✅' : '❌'} <span class="muted small">(${Object.entries(h.sec).map(([k, v]) => `${EX_SECT[k].split(' ')[0]} ${v}%`).join(' · ')})</span></div>`).join('')}</div>` : ''}`;
  $('#plc').onclick = () => go(Placement);
  $$('[data-ex]').forEach((b) => b.onclick = () => go(ExamLevel, b.dataset.ex));
}
ExamHub.tab = 'lessons';
// „Ești pregătit?”: verdictul din milestone.js, pe înțelesul elevului
const VERDICT = { none: ['❔', 'încă nu știm'], not: ['🔴', 'încă nu'], close: ['🟡', 'aproape'], confirm: ['🟡', 'mai ai de confirmat'], ready: ['🟢', 'pregătit'] };
function verdictHTML(level) {
  const n = EXAM_TESTS[level].length; const r = readiness(St.S().exams || [], level, n); const name = esc(EXAMS[level].name || level);
  const title = { none: 'Ești pregătit pentru examen?', not: 'Încă nu ești pregătit', close: 'Ești aproape', confirm: 'Arată bine, confirmă', ready: 'Ești pregătit' }[r.v];
  const part = r.sec ? `<b>${EX_SECT[r.worst]}</b> (${r.sec[r.worst]}%)` : '';
  const text = {
    none: `Fă cele ${n} simulări ${name}. Din rezultate afli dacă te poți înscrie sau ce mai ai de lucrat.`,
    not: `Media ta e ${r.total}%, sub pragul de trecere de aproximativ ${READY.pass}%. Lucrează întâi la ${part}, apoi reia o simulare.`,
    close: `Media ta e ${r.total}%${r.total >= READY.total ? '' : ', peste pragul de trecere, dar fără rezervă'}. Te trage în jos ${part}. Ținta: media ${READY.total}% și minimum ${READY.part}% la fiecare parte.`,
    confirm: `Media ta e ${r.total}%, peste ținta de ${READY.total}%. Fă și cealaltă simulare, ca să fii sigur că n-a fost doar un test potrivit.`,
    ready: `Media ta e ${r.total}%, peste ținta de ${READY.total}%, și ai minimum ${READY.part}% la fiecare parte. La examenul ${name} ai șanse bune să treci.`,
  }[r.v];
  return `<div class="card verdict v-${r.v}"><h3>${VERDICT[r.v][0]} ${title}</h3><p>${text}</p>
    ${r.sec ? Object.entries(r.sec).map(([k, v]) => `<div class="row-line"><span>${EX_SECT[k]}</span><b class="${v >= READY.part ? 'okc' : 'badc'}">${v}%</b></div>`).join('') : ''}
    ${r.sec ? `<p class="muted small">Estimare din ultimul rezultat la fiecare simulare făcută (${r.done} din ${n}), nu un rezultat oficial. Dacă repeți o simulare la scurt timp, scorul iese mai mare decât nivelul tău real.${r.sec.speaking === undefined ? ' Rezultatele de până acum nu au proba de Speaking.' : ' La Speaking te notezi singur, deci fii strict.'}</p>` : ''}</div>`;
}
function ExamLevel(level) {
  setTitle(`🎓 ${EXAMS[level].name || level}`);
  const hist = (St.S().exams || []).filter((e) => e.level === level);
  const fresh = EXAM_TESTS[level].findIndex((x, i) => !hist.some((e) => (e.test || 0) === i));
  view.innerHTML = `${verdictHTML(level)}
    ${EXAM_TESTS[level].map((X, i) => { const mine = hist.filter((e) => (e.test || 0) === i); const last = mine[mine.length - 1];
      return `<button class="step ${i === fresh ? 'next' : ''}" data-t="${i}"><span class="ic">${last ? (last.pass ? '✅' : '🔁') : '📝'}</span><span class="st"><b>Simularea ${i + 1}</b><span class="muted">${X.mins} min${last ? ` · ultima dată ${last.total}%, pe ${new Date(last.date).toLocaleDateString('ro-RO')}${mine.length > 1 ? ` · cel mai bine ${Math.max(...mine.map((e) => e.total))}%` : ''}` : ' · nefăcută'}</span></span><span class="chev">›</span></button>`; }).join('')}
    <button class="step" id="spk"><span class="ic">🎤</span><span class="st"><b>Exersează doar Speaking</b><span class="muted">sarcini Cambridge, cu răspuns-model</span></span><span class="chev">›</span></button>`;
  $$('[data-t]').forEach((b) => b.onclick = () => go(ExamRun, level, +b.dataset.t));
  $('#spk').onclick = () => go(SpeakHub);
}
ExamLevel.tab = 'lessons';

let examTimer = null;
function examClock(deadline, tok) {
  clearInterval(examTimer);
  let el = $('#examclock'); if (!el) { el = document.createElement('div'); el.id = 'examclock'; document.body.appendChild(el); }
  const tick = () => {
    if (tok !== navToken) { stopExamClock(); return; }
    const left = Math.round((deadline - Date.now()) / 1000); const a = Math.abs(left);
    el.textContent = `⏱ ${left < 0 ? '-' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
    el.classList.toggle('late', left < 300);
  };
  tick(); examTimer = setInterval(tick, 1000);
}
function stopExamClock() { clearInterval(examTimer); examTimer = null; const el = $('#examclock'); if (el) el.remove(); }

function grammarPool(level) {
  return Object.values(GITEM).filter((e) => LESSON[e.id.split(':')[1]] && LESSON[e.id.split(':')[1]].level === level && (e.t === 'mc' || e.t === 'type'));
}
function examGrammarItems(level, n) {
  const lv = grammarPool(level).length >= n ? level : [...LEVEL_ORDER].reverse().find((l) => grammarPool(l).length >= n) || 'A1';
  return shuffle(grammarPool(lv)).slice(0, n).map((e) => ({ ...e, exam: true, tag: 'Use of English' }));
}
function examVocabItems(level, n) {
  return shuffle(WORDS.filter((w) => w.level === level && !w.dom)).slice(0, n).map((w) => ({ ...mcEnItem(w), exam: true, tag: 'Vocabulary', rule: 'ex:' + level }));
}
// exerciții în formatul examenului (cloze, word formation, key word transformation)
function examUseItems(level, test = 0) {
  return shuffle(EXAM_TESTS[level][test].use.map((e, i) => ({ ...e, id: `x${test ? test + 1 : ''}:${level}:${i}`, rule: 'ex:' + level, exam: true, tag: e.part })));
}
function examTextItems(t, level, withCtx) {
  return textQuestions(t, withCtx).map((it) => ({ ...it, rule: 'ex:' + level, exam: true, tag: t.kind }));
}
const pctOf = (sum) => (sum.total ? Math.round(100 * (sum.ok + sum.almost * 0.5) / sum.total) : 0);
function addSum(a, b) { return { total: a.total + b.total, ok: a.ok + b.ok, almost: a.almost + b.almost, wrong: a.wrong + b.wrong, mist: a.mist.concat(b.mist) }; }
const emptySum = () => ({ total: 0, ok: 0, almost: 0, wrong: 0, mist: [] });

function listenOnce(tok, t, plays, idx, total) {
  let used = 0;
  return screen(tok, `<div class="card center"><div class="tag">Listening · Part ${idx}/${total}</div><div class="big-emoji">🎧</div><h2>${esc(t.kind)}</h2>
      <p>Citește întâi întrebările. Poți asculta textul de <b>${plays === 1 ? 'o singură dată' : plays + ' ori'}</b>.</p>
      <button id="play" class="primary">▶ Ascultă (<span id="left">${plays}</span>)</button></div>
    <div class="card"><h3>Întrebările</h3><ol class="qlist">${t.q.map(([type, de]) => `<li>${type === 'tf' ? '<span class="muted small">T/F:</span> ' : ''}${esc(de)}</li>`).join('')}</ol></div>
    <button id="go" class="primary wide">Răspund →</button>`, (done) => {
    $('#play').onclick = () => {
      if (used >= plays) return; used++; $('#left').textContent = plays - used;
      if (used >= plays) $('#play').disabled = true;
      sayAt(t.en, Math.min(0.95, St.settings().ttsRate || 0.9));
    };
    $('#go').onclick = () => { stopSpeech(); done(); };
  });
}

async function ExamRun(level, test = 0) {
  const X = EXAM_TESTS[level][test]; setTitle(`🎓 Examen ${level}`); const tok = navToken;
  await screen(tok, `<div class="card"><h2>${esc(X.name || level)} — simularea ${test + 1}</h2>
      <ol class="qlist">
        <li><b>Reading</b>: ${X.reading.length} texte, ${X.reading.reduce((n, t) => n + t.q.length, 0)} întrebări</li>
        <li><b>Listening</b>: ${X.listening.length} texte, ascultare de ${X.plays === 1 ? 'o dată' : X.plays + ' ori'}</li>
        <li><b>Use of English</b>: ${X.use?.length ? `${X.use.length} exerciții în formatul examenului (${[...new Set(X.use.map((u) => u.part))].join(', ')}) + ` : ''}6 gramatică + 6 vocabular</li>
        <li><b>Writing</b>: ${X.writing.words[0]}–${X.writing.words[1]} cuvinte${AI.configured() ? ', corectat de AI' : ', autoevaluare cu text model'}</li>
        <li><b>Speaking</b>: 2 sarcini, vorbești, te asculți și te notezi după puncte</li>
      </ol>
      <p class="muted small">Timp recomandat: ${X.mins} min. Nu primești feedback pe parcurs. Nu ieși din aplicație în timpul ascultării.</p></div>
    <button id="go" class="primary wide">Încep examenul</button>`, (done) => { $('#go').onclick = () => done(); });
  const t0 = Date.now(); examClock(t0 + X.mins * 60000, tok);
  const sec = {}; let all = emptySum();
  // Reading
  let s = emptySum();
  for (const [i, t] of X.reading.entries()) {
    await screen(tok, `<div class="card"><div class="tag">Reading · Part ${i + 1}/${X.reading.length} · ${esc(t.kind)}</div><h2>${esc(t.title)}</h2>${textBodyHTML(t, false)}</div>
      <button id="go" class="primary wide">Întrebări →</button>`, (done) => { $('#go').onclick = () => done(); });
    s = addSum(s, await runSession(tok, examTextItems(t, level, true), { label: '📖 Reading', exam: true }));
  }
  sec.reading = pctOf(s); all = addSum(all, s);
  // Listening
  s = emptySum();
  for (const [i, t] of X.listening.entries()) {
    await listenOnce(tok, t, X.plays, i + 1, X.listening.length);
    s = addSum(s, await runSession(tok, examTextItems(t, level, false), { label: '🎧 Listening', exam: true }));
  }
  sec.listening = pctOf(s); all = addSum(all, s);
  // Use of English
  s = await runSession(tok, [...examUseItems(level, test), ...shuffle([...examGrammarItems(level, 6), ...examVocabItems(level, 6)])], { label: '🧩 Use of English', exam: true });
  sec.use = pctOf(s); all = addSum(all, s);
  // Writing
  sec.writing = await examWriting(tok, level, X.writing);
  // Speaking
  sec.speaking = await examSpeaking(tok, speakTasks(level, test));
  const mins = Math.round((Date.now() - t0) / 60000);
  stopExamClock();
  const vals = Object.values(sec); const total = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  const pass = vals.every((v) => v >= 60);
  const before = (St.S().exams || []).filter((e) => e.level === level && (e.test || 0) === test); const last = before[before.length - 1];
  const bw = bestAndWorst(sec);
  const fix = { reading: () => go(TextList, level), listening: () => go(TextList, level), use: () => go(Targeted, null), writing: () => go(WritingList), speaking: () => go(SpeakHub) };
  (St.S().exams || (St.S().exams = [])).push({ level, test, date: Date.now(), sec, total, pass, mins });
  St.bonusOnce('exam:' + level, pass ? 70 : 40, pass ? 'examen promovat' : 'examen terminat');
  St.today().steps.text = 1; St.save();
  const ans = await screen(tok, `${pass && !before.some((e) => e.pass) ? confettiHTML() : ''}<div class="card center"><div class="big-emoji">${pass ? '🏆' : '💪'}</div>
      <h2>${pass ? 'Promovat!' : 'Încă nu — dar ești pe drum'}</h2><div class="score">${total}%</div>
      <div class="muted">${mins} min (recomandat ${X.mins})</div>
      ${last ? `<p class="cmp">${esc(compareScore(total / 100, last.total / 100, Math.max(...before.map((e) => e.total)) / 100))}</p>` : ''}
      <p>Cel mai bine: <b>${EX_SECT[bw.best]}</b> (${sec[bw.best]}%).${sec[bw.worst] < sec[bw.best] ? ` De lucrat: <b>${EX_SECT[bw.worst]}</b> (${sec[bw.worst]}%).` : ''}</p></div>
    <div class="card">${Object.entries(sec).map(([k, v]) => `<div class="row-line"><span>${EX_SECT[k]}</span><b class="${v >= 60 ? 'okc' : 'badc'}">${v}% ${v >= 60 ? '✅' : '❌'}</b></div><div class="bar thin"><i style="width:${v}%"></i></div>`).join('')}
      <p class="muted small">În simulare: promovat cu minimum 60% pe fiecare parte.</p></div>
    ${verdictHTML(level)}
    ${all.mist.length ? `<div class="card"><h3>Greșeli (${all.mist.length})</h3>${all.mist.slice(0, 25).map((m) => `<div class="mist"><div class="muted">${esc(strip(m.it.q))}</div><div><s>${esc(m.given || '—')}</s> → <b>${esc(m.it.a[0])}</b></div></div>`).join('')}</div>` : ''}
    <button id="fix" class="primary wide">Exersează: ${EX_SECT[bw.worst]}</button>
    <button id="fin" class="ghost wide">Gata</button>`, (done) => { $('#fin').onclick = () => done(); $('#fix').onclick = () => done('fix'); });
  back(); if (ans === 'fix') fix[bw.worst]();
}
ExamRun.tab = 'lessons';

// două sarcini orale, altele la fiecare simulare
function speakTasks(level, test) { const l = SPEAKING.filter((x) => x.level === level); return [0, 1].map((i) => l[(test * 2 + i) % l.length].id); }
// Speaking: vorbești, te asculți, apoi te notezi după punctele sarcinii (fără AI)
async function examSpeaking(tok, ids) {
  const scores = [];
  for (const [i, t] of ids.map((id) => SPEAKING.find((x) => x.id === id)).entries()) {
    const url = await screen(tok, `<div class="card"><div class="tag">Speaking · ${i + 1}/${ids.length} · ${esc(t.teil)}</div><p><b>${esc(t.en)}</b></p><p class="muted small">${esc(t.ro)}</p>
        <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <p class="muted small">Pregătește-te 1–2 minute, apoi vorbește liber. La sarcinile cu partener spune ambele roluri.</p><div id="vb"></div></div>
      <button id="go" class="primary wide">Am terminat de vorbit</button>`, (done) => { const vb = voiceBox($('#vb')); $('#go').onclick = async () => { const last = await stopRecording(); done(last || vb.url()); }; });
    const sc = await screen(tok, `<div class="card"><h2>Cum a fost?</h2>${url ? '<button id="me" class="ghost wide">▶ Ascultă-te</button>' : ''}
        <h4>Ce ai atins?</h4><div class="form">${t.points.map((p, k) => `<label class="chk"><input type="checkbox" data-p="${k}"> ${esc(p)}</label>`).join('')}</div>
        ${[['flu', 'Ai vorbit fără pauze lungi?'], ['cor', 'A fost corect (timpuri, articole, ordinea cuvintelor)?']].map(([k, q]) => `<h4>${q}</h4><div class="seg s3" data-k="${k}"><button data-v="30">puțin</button><button data-v="65">destul</button><button data-v="100">da</button></div>`).join('')}</div>
      <details class="card"><summary><b>Răspuns-model</b></summary>${t.model.split('\n').map((p) => `<p class="say" data-say="${esc(p)}">${esc(p)}</p>`).join('')}</details>
      <button id="go" class="primary wide">Mai departe →</button>`, (done) => {
      const v = {};
      const me = $('#me'); if (me) me.onclick = () => { stopSpeech(); playRecording(url); };
      $$('.s3 button').forEach((b) => b.onclick = () => { v[b.parentNode.dataset.k] = +b.dataset.v; $$('button', b.parentNode).forEach((x) => x.classList.toggle('on', x === b)); });
      $('#go').onclick = () => { if (!v.flu || !v.cor) { toast('Răspunde la cele două întrebări.'); return; } const hit = $$('[data-p]').filter((x) => x.checked).length; done(hit ? Math.round(50 * hit / t.points.length + 0.25 * v.flu + 0.25 * v.cor) : 0); };
    });
    scores.push(sc); spStat()[t.id] = { ...(spStat()[t.id] || {}), done: 1, t: Date.now() };
  }
  St.today().steps.speak = 1;
  return Math.round(scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length));
}

async function examWriting(tok, level, W) {
  const text = await screen(tok, `<div class="card"><div class="tag">Writing</div>
      <p><b>${esc(W.en)}</b></p><p class="muted small">${esc(W.ro)}</p>
      <ul>${W.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <p class="muted small">${W.words[0]}–${W.words[1]} cuvinte.</p>
      <textarea id="wr" rows="10" placeholder="Scrie aici…" spellcheck="false" autocapitalize="sentences"></textarea>
      <div class="muted small" id="wc">0 cuvinte</div></div>
    <button id="go" class="primary wide">Predau textul</button>`, (done) => {
    const ta = $('#wr');
    const upd = () => { $('#wc').textContent = `${ta.value.trim().split(/\s+/).filter(Boolean).length} cuvinte`; };
    ta.oninput = upd;
    $('#go').onclick = () => done(ta.value.trim());
  });
  const nWords = text.split(/\s+/).filter(Boolean).length;
  if (nWords < 5) return 0;
  if (AI.configured()) {
    try {
      const r = await aiGradeWriting(tok, level, W, text);
      if (r) return r;
    } catch (e) { /* trece la autoevaluare */ }
  }
  return selfGradeWriting(tok, W, text, nWords);
}
const WR_CATS = ['articol (a/an/the)', 'timp verbal', 'acord subiect–verb', 'ordinea cuvintelor', 'prepoziție', 'ortografie/majuscule', 'vocabular/expresie', 'fals prieten', 'altele'];
async function aiCorrect(level, W, text) {
  const sys = `Ești examinator Cambridge English (nivel ${level}) și profesor de engleză pentru un vorbitor de română. Accepți ca fiind corecte atât engleza britanică, cât și cea americană. Corectezi exigent, dar corect: nu marchezi ca greșeală variante corecte. Răspunzi DOAR cu JSON valid.`;
  const prompt = `Sarcina: ${W.en}\n${W.points?.length ? `Puncte de atins: ${W.points.join(' | ')}\n` : ''}Lungime cerută: ${W.words[0]}-${W.words[1]} cuvinte.\n\nTextul candidatului:\n"""${text}"""\n\nEvaluează după criteriile Cambridge pentru nivelul ${level}: îndeplinirea sarcinii, coerență, vocabular, gramatică (fiecare 0–25). Returnează JSON: {"task":0-25,"coherence":0-25,"vocab":0-25,"grammar":0-25,"feedback":"2-4 propoziții în română: ce e bine și ce trebuie îmbunătățit","errors":[{"wrong":"fragmentul greșit exact din text (2-6 cuvinte)","right":"același fragment corectat","rule":"explicație scurtă în română","cat":"una din: ${WR_CATS.join(' | ')}"}],"better":[{"from":"formulare corectă dar simplă din text","to":"formulare mai bună pentru nivelul ${level}"}],"corrected":"textul corectat integral în engleză"}. Maxim 10 erori (cele mai importante) și maxim 3 sugestii "better".`;
  const r = AI.parseJSON(await AI.ask(sys, [{ role: 'user', content: prompt }], { json: true, maxTokens: 3000 }));
  const crit = ['task', 'coherence', 'vocab', 'grammar'];
  r.score = Math.max(0, Math.min(100, crit.reduce((n, k) => n + (+r[k] || 0), 0)));
  r.errors = (r.errors || []).filter((e) => e && e.wrong && e.right && e.wrong !== e.right);
  r.better = (r.better || []).filter((b) => b && b.from && b.to);
  // statistici pe categorii de greșeli → „Antrenament țintit”
  for (const cat of WR_CATS.slice(0, -1)) {
    const errs = r.errors.filter((e) => (WR_CATS.includes(e.cat) ? e.cat : 'altele') === cat);
    if (!errs.length) St.recordAttempt('wr:' + cat, true);
    for (const e of errs) St.recordAttempt('wr:' + cat, false, { q: `Corectează: ${e.wrong}`, given: e.wrong, exp: e.right, why: e.rule || '' });
  }
  return r;
}
function correctionHTML(W, r, text) {
  const crit = [['task', 'Sarcina îndeplinită'], ['coherence', 'Coerență'], ['vocab', 'Vocabular'], ['grammar', 'Gramatică']];
  return `<div class="card"><h3>✍️ Rezultat — ${r.score}%</h3>
      ${crit.map(([k, l]) => `<div class="row-line"><span>${l}</span><b>${+r[k] || 0}/25</b></div><div class="bar thin"><i style="width:${4 * (+r[k] || 0)}%"></i></div>`).join('')}
      <p>${esc(r.feedback || '')}</p></div>
    ${r.errors.length ? `<div class="card"><h3>Greșeli (${r.errors.length})</h3>${r.errors.map((e) => `<div class="mist"><div><s>${esc(e.wrong)}</s> → <b class="say" data-say="${esc(e.right)}">${esc(e.right)}</b></div><div class="muted small">${e.cat ? `<span class="tag">${esc(e.cat)}</span> ` : ''}${esc(e.rule || '')}</div></div>`).join('')}
      <p class="muted small">Greșelile intră în „Antrenament țintit”, ca să le exersezi.</p></div>` : '<div class="card"><p>🎉 Nicio greșeală găsită!</p></div>'}
    ${r.better.length ? `<div class="card"><h3>Mai elegant</h3>${r.better.map((b) => `<div class="mist"><div class="muted">${esc(b.from)}</div><div>→ <b>${esc(b.to)}</b></div></div>`).join('')}</div>` : ''}
    ${r.corrected ? `<div class="card"><h3>Textul corectat</h3><p class="pre say" data-say="${esc(r.corrected)}">${esc(r.corrected)}</p><p class="muted small">Atinge textul ca să-l asculți.</p></div>` : ''}
    ${text ? `<details class="card"><summary>Textul tău</summary><p class="pre">${esc(text)}</p></details>` : ''}
    ${W.model ? `<details class="card"><summary>Text model</summary><p class="pre">${esc(W.model)}</p></details>` : ''}`;
}
async function aiGradeWriting(tok, level, W, text) {
  view.innerHTML = '<div class="card center"><div class="big-emoji">⏳</div><p>Profesorul AI corectează textul…</p></div>';
  const r = await aiCorrect(level, W, text);
  await screen(tok, `${correctionHTML(W, r, text)}<button id="go" class="primary wide">Continuă →</button>`, (done) => { $('#go').onclick = () => done(); });
  return r.score;
}

// ---------------------------------------------------------------- SCRIERE
function wrStat(id) { return (St.S().writing || {})[id] || {}; }
function wrSave(id, patch) { if (patch.last !== undefined) St.bonusOnce('wr:' + id, 20, 'text scris'); const all = St.S().writing || (St.S().writing = {}); all[id] = { ...(all[id] || {}), ...patch }; St.save(); }
function writeStepHTML(w) {
  const s = wrStat(w.id);
  return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-wr="${w.id}"><span class="ic">${s.best !== undefined ? '✅' : '✍️'}</span>
    <span class="st"><b>${esc(w.title)}</b><span class="muted">${w.words[0]}–${w.words[1]} cuvinte${s.best !== undefined ? ` · cel mai bun ${s.best}%` : s.draft ? ' · ciornă salvată' : ''}</span></span><span class="chev">›</span></button>`;
}
function WritingList() {
  setTitle('Scriere');
  const nk = !AI.configured();
  view.innerHTML = `${nk ? '<div class="card"><p class="small">ℹ️ Corectarea automată folosește Profesorul AI. Fără cheie API (Setări → Profesor AI) poți scrie și te poți autoevalua cu textul model.</p></div>' : ''}
    <button class="step" id="free"><span class="ic">📝</span><span class="st"><b>Scriere liberă</b><span class="muted">orice text: e-mail real, jurnal, mesaj — corectat de AI</span></span><span class="chev">›</span></button>
    ${LEVEL_ORDER.filter((l) => WRITING.some((w) => w.level === l)).map((l) => `<h3 class="sec">${l}</h3>${WRITING.filter((w) => w.level === l).map(writeStepHTML).join('')}`).join('')}`;
  $('#free').onclick = () => go(FreeWriting);
  $$('[data-wr]').forEach((b) => b.onclick = () => go(WritingTask, b.dataset.wr));
}
WritingList.tab = 'lessons';

function editorHTML(draft) {
  return `<textarea id="wr" rows="10" placeholder="Scrie aici…" spellcheck="false" autocapitalize="sentences">${esc(draft || '')}</textarea>
    <div class="muted small" id="wc"></div>`;
}
function bindEditor(words, onDraft) {
  const ta = $('#wr');
  const upd = () => {
    const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    $('#wc').textContent = `${n} cuvinte${words ? ` (cerut ${words[0]}–${words[1]})` : ''}`;
    $('#wc').className = 'small ' + (words && n >= words[0] && n <= words[1] * 1.2 ? 'okc' : 'muted');
    if (onDraft) onDraft(ta.value);
  };
  ta.oninput = upd; upd();
  return ta;
}
const nWordsOf = (t) => t.trim().split(/\s+/).filter(Boolean).length;
async function WritingTask(id) {
  const W = WRITE[id]; setTitle(`✍️ ${W.title}`); const tok = navToken;
  for (;;) {
    const st = wrStat(id);
    const act = await screen(tok, `<div class="card"><div class="tag">${W.level} · ${esc(CHAPTER[W.ch]?.title || '')}</div>
        <p><b>${esc(W.en)}</b></p><p class="muted small">${esc(W.ro)}</p>
        <ul>${W.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        ${editorHTML(st.draft)}</div>
      ${st.last !== undefined ? `<p class="muted small">Ultima evaluare: ${st.last}% · cel mai bun: ${st.best}%</p>` : ''}
      <div class="row"><button id="model" class="ghost">Text model</button><button id="go" class="primary">${AI.configured() ? 'Corectează cu AI' : 'Predau (autoevaluare)'}</button></div>`, (done) => {
      const ta = bindEditor(W.words, (v) => wrSave(id, { draft: v }));
      $('#model').onclick = () => done({ a: 'model' });
      $('#go').onclick = () => { if (nWordsOf(ta.value) < 5) { toast('Scrie măcar câteva propoziții.'); return; } done({ a: 'send', text: ta.value.trim() }); };
    });
    if (act.a === 'model') {
      await screen(tok, `<div class="card"><h3>Text model</h3><p class="pre say" data-say="${esc(W.model)}">${esc(W.model)}</p>
        <p class="muted small">Atinge textul ca să-l asculți. Apoi încearcă să scrii propriul text fără să te uiți.</p></div>
        <button id="go" class="primary wide">Înapoi la text</button>`, (done) => { $('#go').onclick = () => done(); });
      continue;
    }
    if (AI.configured()) {
      try {
        view.innerHTML = '<div class="card center"><div class="big-emoji">⏳</div><p>Profesorul AI corectează textul…</p></div>';
        const r = await aiCorrect(W.level, W, act.text);
        if (tok !== navToken) return;
        wrSave(id, { last: r.score, best: Math.max(r.score, st.best || 0), t: Date.now() });
        St.today().steps.write = 1; St.save();
        const next = await screen(tok, `${correctionHTML(W, r, act.text)}
          <div class="row"><button id="again" class="ghost">Rescriu textul</button><button id="fin" class="primary">Gata</button></div>`, (done) => {
          $('#again').onclick = () => done('again'); $('#fin').onclick = () => done('fin');
        });
        if (next === 'again') continue;
        back(); return;
      } catch (e) {
        if (tok !== navToken) return;
        toast('AI indisponibil: ' + e.message + ' — trec la autoevaluare.');
      }
    }
    const score = await selfGradeWriting(tok, W, act.text, nWordsOf(act.text));
    wrSave(id, { last: score, best: Math.max(score, st.best || 0), t: Date.now() });
    St.today().steps.write = 1; St.save();
    toast(`Autoevaluare: ${score}%`);
    back(); return;
  }
}
WritingTask.tab = 'lessons';

async function FreeWriting() {
  setTitle('📝 Scriere liberă'); const tok = navToken;
  if (!AI.configured()) {
    view.innerHTML = `<div class="card"><p>Scrierea liberă are nevoie de Profesorul AI pentru corectare (nu există text model).</p>
      <p class="muted small">Setări → Profesor AI → cheie API (Claude sau Gemini).</p></div><button id="set" class="primary wide">Deschide Setările</button>`;
    $('#set').onclick = () => go(Settings); return;
  }
  const lv = currentLevel();
  for (;;) {
    const st = St.S().freeDraft || {};
    const act = await screen(tok, `<div class="card"><p class="small">Scrie orice: un e-mail pe care chiar trebuie să-l trimiți, un jurnal al zilei, un mesaj. Profesorul îl corectează pentru nivelul <b>${lv}</b>.</p>
        <label>Tema / scopul (opțional) <input id="topic" type="text" value="${esc(st.topic || '')}" placeholder="ex.: e-mail către proprietar despre încălzire (poți scrie și în engleză)"></label>
        ${editorHTML(st.text)}</div>
      <div class="row"><button id="idea" class="ghost">💡 Dă-mi o temă</button><button id="go" class="primary">Corectează cu AI</button></div>`, (done) => {
      const save = () => { St.S().freeDraft = { topic: $('#topic').value, text: $('#wr').value }; St.save(); };
      const ta = bindEditor(null, save); $('#topic').oninput = save;
      $('#idea').onclick = () => {
        const pool = WRITING.filter((w) => w.level === lv); const w = pool[Math.floor(Math.random() * pool.length)];
        $('#topic').value = w.en; save();
      };
      $('#go').onclick = () => { if (nWordsOf(ta.value) < 5) { toast('Scrie măcar câteva propoziții.'); return; } done({ text: ta.value.trim(), topic: $('#topic').value.trim() }); };
    });
    try {
      view.innerHTML = '<div class="card center"><div class="big-emoji">⏳</div><p>Profesorul AI corectează textul…</p></div>';
      const W = { en: act.topic || 'Free writing (any topic). Assess mainly grammar, vocabulary and clarity.', points: [], words: [20, 400] };
      const r = await aiCorrect(lv, W, act.text);
      if (tok !== navToken) return;
      St.today().steps.write = 1; St.save();
      const next = await screen(tok, `${correctionHTML(W, r, act.text)}
        <div class="row"><button id="again" class="ghost">Scriu din nou</button><button id="fin" class="primary">Gata</button></div>`, (done) => {
        $('#again').onclick = () => done('again'); $('#fin').onclick = () => done('fin');
      });
      if (next === 'again') continue;
      back(); return;
    } catch (e) {
      if (tok !== navToken) return;
      toast('Eroare AI: ' + e.message);
    }
  }
}
FreeWriting.tab = 'lessons';

async function selfGradeWriting(tok, W, text, nWords) {
  const okLen = nWords >= W.words[0] * 0.8;
  return screen(tok, `<div class="card"><h3>✍️ Autoevaluare</h3>
      <p class="muted small">Fără cheie AI nu pot corecta automat. Compară cu textul model și bifează cinstit.</p>
      <h4>Textul tău (${nWords} cuvinte${okLen ? '' : ' — prea scurt'})</h4><p class="pre">${esc(text)}</p>
      <h4>Text model</h4><p class="pre">${esc(W.model)}</p></div>
    <div class="card"><h3>Am atins punctele:</h3>
      ${W.points.map((p, i) => `<label class="chk"><input type="checkbox" class="pt" data-i="${i}"> ${esc(p)}</label>`).join('')}
      <label>Greșeli de gramatică / ortografie <select id="lang"><option value="25">aproape deloc</option><option value="15" selected>câteva</option><option value="5">multe</option></select></label></div>
    <button id="go" class="primary wide">Calculează →</button>`, (done) => {
    $('#go').onclick = () => {
      const pts = $$('.pt').filter((c) => c.checked).length / W.points.length;
      const score = Math.round(pts * 50 + (+$('#lang').value) + (okLen ? 25 : 10));
      done(Math.min(100, score));
    };
  });
}

const PL_KIND = { g: 'Gramatică', v: 'Vocabular', r: 'Citire', l: 'Ascultare' };
const PL_DONT = 'Nu știu 🤷';
// Frazele de ascultat: rar și cu pauze, cu vocea 1 dacă e aleasă în Setări; lead = răgaz înainte, cât apare întrebarea
async function sayTest(text, li, { slow = false, lead = 0 } = {}) {
  const tok = navToken; const st = St.settings();
  const voice = st.voiceA ? (await englishVoices()).find((v) => v.name === st.voiceA) || null : null;
  if (tok !== navToken) return;
  speakSeq([{ text: '', pause: lead }, ...testSpeech(text, li, { max: st.ttsRate || 0.9, slow }).map((x) => ({ ...x, voice }))]);
}
function placementItem(it) {
  const q = esc(it.q).replace(/_{3,}/g, '<span class="gap">_____</span>');
  const base = { t: 'mc', exam: true, fixedOrder: true, a: [it.a], opts: [...shuffle(it.opts), PL_DONT], tag: `🧭 ${PL_KIND[it.k]}` };
  if (it.k === 'r') return { ...base, q: `<div class="pltext">${esc(it.text)}</div><div class="plq">${q}</div>` };
  if (it.k === 'l') return { ...base, q: `<div class="row plsays"><button class="ghost plsay">🔊 Din nou</button><button class="ghost plsay" data-slow="1">🐢 Mai rar</button></div><div class="plq">${q}</div>`, play: () => sayTest(it.audio, it.li, { lead: 900 }) };
  return { ...base, q };
}
async function Placement() {
  setTitle('🧭 Test de plasare'); const tok = navToken;
  await screen(tok, `<div class="card"><h2>Test de plasare adaptiv</h2>
      <p>Între ${MIN_Q} și ${MAX_Q} de întrebări (~25 min): gramatică, vocabular și colocații, texte scurte de citit și fraze de ascultat. Începe pe la A2–B1; după un răspuns corect întrebările devin mai grele, după unul greșit mai ușoare. Testul se oprește când nivelul tău e clar.</p>
      <p class="muted small">Fără feedback pe parcurs. Dacă nu știi, alege „Nu știu” — nu ghici, altfel rezultatul iese mai puțin exact. La ascultare fraza se citește o dată; o poți reasculta o dată normal și o dată mai rar.</p>
      <button id="plt" class="ghost wide">🔊 Probă de sunet</button>
      <p class="muted small">Dacă vocea nu se aude clar, alege alta la Setări → Audio → Vocea 1.</p></div>
    <button id="go" class="primary wide">Încep</button>`, (done) => {
    $('#plt').onclick = () => sayTest("Hello! My name is Emma. I'm from Canada and I work in a small bookshop.", 1);
    $('#go').onclick = () => { stopSpeech(); done(); };
  });
  const P = createPlacement(PLACEMENT);
  while (!P.done()) {
    const it = P.next(); if (!it) break;
    const n = P.st.n;
    const pr = askItem(tok, placementItem(it), { i: n, n: Math.max(MIN_Q, n + 1), label: '🧭 Test de plasare' });
    $$('.plsay').forEach((b) => b.onclick = () => { b.disabled = true; sayTest(it.audio, it.li, { slow: !!b.dataset.slow }); });
    const r = await pr;
    stopSpeech();
    P.answer(it, r.res === 'ok');
  }
  const R = P.result();
  const lvLabel = R.level === '< A1' ? 'începător (sub A1)' : R.level;
  const weakTxt = R.weak.map((k) => PL_SKILLS[k]).join(', ');
  const old = St.S().placement; const lvName = (l) => (l === '< A1' ? 'sub A1' : l); const ix = (l) => LEVEL_ORDER.indexOf(l);
  St.S().placement = { date: Date.now(), level: R.level, close: R.close, theta: R.theta, n: R.n, weak: R.weak, nextUp: R.nextUp, strong: R.strong, res: Object.fromEntries(Object.entries(R.per).map(([l, p]) => [l, Math.round(100 * p.ok / p.n)])), start: R.start };
  St.save();
  const lv = ['A1', 'A2', 'B1', 'B2', 'C1'].filter((l) => R.per[l]);
  await screen(tok, `${old && ix(R.level) > ix(old.level) ? confettiHTML() : ''}<div class="card center"><div class="big-emoji">🧭</div>
      <h2>Nivelul tău: ${lvLabel}</h2>
      ${old ? `<p class="cmp">${ix(R.level) > ix(old.level) ? `📈 Data trecută (${new Date(old.date).toLocaleDateString('ro-RO')}) aveai ${lvName(old.level)}. Ai urcat!` : `Data trecută (${new Date(old.date).toLocaleDateString('ro-RO')}): ${lvName(old.level)}.`}</p>` : ''}
      ${R.close ? `<p><b>Aproape de ${R.close}</b> — încă puțin și treci la nivelul următor.</p>` : ''}
      ${weakTxt ? `<p class="muted">${R.level !== '< A1' ? R.level : 'Începător'}, slab la ${esc(weakTxt)}</p>` : ''}
      <p class="muted small">${R.n} întrebări</p></div>
    ${R.weak.length ? `<div class="card"><h3>De lucrat</h3><ul>${R.weak.map((k) => `<li>${esc(PL_SKILLS[k])}</li>`).join('')}</ul></div>` : ''}
    ${R.nextUp.length ? `<div class="card"><h3>Pentru ${['A1', 'A2', 'B1', 'B2', 'C1'][Math.max(0, ['A1', 'A2', 'B1', 'B2', 'C1'].indexOf(R.level)) + 1] || 'nivelul următor'}</h3><p class="muted small">Ce ți-a dat cel mai mult de furcă la întrebările de nivelul următor:</p><ul>${R.nextUp.map((k) => `<li>${esc(PL_SKILLS[k])}</li>`).join('')}</ul></div>` : ''}
    ${R.strong.length ? `<div class="card"><h3>Puncte forte</h3><ul>${R.strong.map((k) => `<li>${esc(PL_SKILLS[k])}</li>`).join('')}</ul></div>` : ''}
    <div class="card"><h3>Răspunsuri corecte pe nivel</h3>${lv.map((l) => { const p = Math.round(100 * R.per[l].ok / R.per[l].n); return `<div class="row-line"><span>${l} <span class="muted small">(${R.per[l].n} întrebări)</span></span><b class="${p >= 60 ? 'okc' : 'badc'}">${p}%</b></div><div class="bar thin"><span style="width:${p}%"></span></div>`; }).join('')}
      <p class="muted small">Îți recomand să lucrezi de la <b>${R.start}</b>. Materialele de la nivelurile anterioare rămân accesibile oricând din Capitole.</p></div>
    ${R.start !== (St.settings().startLevel || 'A1') ? `<button id="set" class="primary wide">Lecțiile și cuvintele noi să înceapă de la ${R.start}</button>` : ''}
    <button id="fin" class="ghost wide">Gata</button>`, (done) => {
    const b = $('#set'); if (b) b.onclick = () => { St.settings().startLevel = R.start; St.save(); done(); };
    $('#fin').onclick = () => done();
  });
  back();
}
Placement.tab = 'lessons';

// ---------------------------------------------------------------- CAPCANE RO→EN
function trStat(id) { return (St.S().traps || {})[id] || {}; }
function TrapHub() {
  setTitle('🪤 Capcane RO→EN');
  const ff = trStat('ff');
  view.innerHTML = `<p class="muted small">Greșelile pe care le fac aproape toți vorbitorii de română când învață engleza. Scurt, la obiect, cu exerciții.</p>
    <h3 class="sec">Falși prieteni</h3>
    <button class="step" id="fflist"><span class="ic">🎭</span><span class="st"><b>${FRIENDS.length} falși prieteni</b><span class="muted">actual ≠ actual, eventually ≠ eventual, library ≠ librărie…</span></span><span class="chev">›</span></button>
    <button class="step ${ff.best !== undefined ? 'done' : ''}" id="ffgo"><span class="ic">${ff.best !== undefined ? '✅' : '🎯'}</span><span class="st"><b>Exersează falșii prieteni</b><span class="muted">12 întrebări aleatorii${ff.best !== undefined ? ` · cel mai bun ${Math.round(ff.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Greșeli tipice</h3>
    ${TRAP_LESSONS.map((l) => { const s = trStat(l.id); return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-tr="${l.id}"><span class="ic">${s.best !== undefined ? '✅' : '🪤'}</span><span class="st"><b>${esc(l.title)}</b><span class="muted">${esc(l.sub)}${s.best !== undefined ? ` · ${Math.round(s.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}`;
  $('#fflist').onclick = () => go(FriendsList);
  $('#ffgo').onclick = () => go(FriendsPractice);
  $$('[data-tr]').forEach((b) => b.onclick = () => go(TrapLesson, b.dataset.tr));
}
TrapHub.tab = 'lessons';

function FriendsList() {
  setTitle('🎭 Falși prieteni');
  const card = (f) => `<div class="card ff"><div class="row-line"><b class="say big" data-say="${esc(f.en)}">${esc(f.en)}</b></div>
      <div>✅ <b>${esc(f.right)}</b></div>
      <div class="muted">❌ nu „${esc(f.wrong)}” → pentru asta: <b>${esc(f.instead.join(' / '))}</b></div>
      <div class="ex-line say" data-say="${esc(f.ex)}">${esc(f.ex)} <span class="muted">— ${esc(f.exRo)}</span></div></div>`;
  view.innerHTML = `<div id="fl"></div>
    <button id="go" class="primary wide">🎯 Exersează</button>`;
  $('#fl').innerHTML = FRIENDS.map(card).join('');
  $('#go').onclick = () => go(FriendsPractice);
}
FriendsList.tab = 'lessons';

function friendForms(f) {
  const others = shuffle(FRIENDS.filter((x) => x !== f)).slice(0, 2);
  const base = { rule: 'ff', tag: 'Fals prieten', fid: f.en };
  const wrongRo = esc(f.wrong.replace(/ \(.*\)$/, ''));
  return [
    { ...base, t: 'mc', q: `Ce înseamnă <span class="big">${esc(f.en)}</span>?`, opts: [...new Set([f.right, f.wrong, ...others.map((x) => x.right)])], a: [f.right], say: f.en,
      ex: `${f.ex} — ${f.exRo}. „${f.wrong}” = ${f.instead.join(' / ')}.` },
    { ...base, t: 'type', q: `Cum spui în engleză <span class="big">„${wrongRo}”</span>?<br><span class="muted small">Atenție: nu „${esc(f.en)}” (= ${esc(f.right)})</span>`,
      a: f.instead, say: f.instead[0], hint: f.instead[0].split(' ').map((w, k) => (k === 0 && /^(a|an|the|to)$/.test(w) ? w : w[0] + '…')).join(' ') },
    { ...base, t: 'mc', q: `Alege varianta engleză pentru <span class="big">„${wrongRo}”</span>`, opts: [...new Set([f.instead[0], f.en, ...others.map((x) => x.instead[0])])], a: [f.instead[0]], say: f.instead[0],
      ex: `„${f.en}” = ${f.right}. ${f.ex} — ${f.exRo}` },
  ];
}
function friendItems(n) {
  return shuffle(FRIENDS).slice(0, n).map((f) => oneOf(friendForms(f)));
}
async function FriendsPractice() {
  setTitle('🎯 Falși prieteni'); const tok = navToken;
  const sum = await runSession(tok, friendItems(12), { label: '🎭 Falși prieteni' });
  const all = St.S().traps || (St.S().traps = {}); const sc = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  all.ff = { best: Math.max(all.ff?.best || 0, sc), last: sc, t: Date.now() }; St.save();
  await finishWithEnd(tok, sum, { title: 'Falși prieteni' });
}
FriendsPractice.tab = 'lessons';

function TrapLesson(id) {
  const l = TRAP[id];
  setTitle(`🪤 ${l.title}`);
  view.innerHTML = `<div class="lesson">${l.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}</div>
    <div class="sticky"><button id="start" class="primary wide">✍️ Exerciții (${l.exercises.length})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => { li.classList.add('tap'); li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0]); });
  $('#start').onclick = () => go(TrapEx, id);
}
TrapLesson.tab = 'lessons';
async function TrapEx(id) {
  const l = TRAP[id]; setTitle(`Exerciții · ${l.title}`); const tok = navToken;
  const sum = await runSession(tok, l.exercises.map((e) => ({ ...e, tag: l.title })), { label: '🪤 ' + l.title });
  const all = St.S().traps || (St.S().traps = {}); const sc = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  all[id] = { best: Math.max(all[id]?.best || 0, sc), last: sc, t: Date.now() }; St.save();
  await finishWithEnd(tok, sum, { title: l.title });
}
TrapEx.tab = 'lessons';


// ---------------------------------------------------------------- CULTURĂ UK / US
function cuStat(id) { return (St.S().culture || {})[id] || {}; }
function cuSave(id, sc) { const all = St.S().culture || (St.S().culture = {}); all[id] = { best: Math.max(all[id]?.best || 0, sc), last: sc, t: Date.now() }; St.save(); }
function CultureHub() {
  setTitle('🇬🇧🇺🇸 Cultură');
  const rg = cuStat('rg');
  view.innerHTML = `<p class="muted small">Ce trebuie să știi despre viața, munca și obiceiurile din Marea Britanie și SUA — plus diferențele de vocabular dintre engleza britanică și cea americană.</p>
    ${REGIONAL.length ? `<h3 class="sec">Engleză britanică și americană</h3>
    <button class="step" id="rglist"><span class="ic">🗺️</span><span class="st"><b>${REGIONAL.length} cuvinte UK · US</b><span class="muted">flat · apartment, lift · elevator, biscuit · cookie…</span></span><span class="chev">›</span></button>
    <button class="step ${rg.best !== undefined ? 'done' : ''}" id="rggo"><span class="ic">${rg.best !== undefined ? '✅' : '🎯'}</span><span class="st"><b>Quiz: UK sau US?</b><span class="muted">10 întrebări${rg.best !== undefined ? ` · cel mai bun ${Math.round(rg.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>` : ''}
    <h3 class="sec">Teme</h3>
    ${CULTURE.map((c) => { const s = cuStat(c.id); return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-cu="${c.id}"><span class="ic">${s.best !== undefined ? '✅' : c.flag}</span><span class="st"><b>${esc(c.title)}</b><span class="muted">${esc(c.sub)}${s.best !== undefined ? ` · ${Math.round(s.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}`;
  const a = $('#rglist'); if (a) a.onclick = () => go(RegionalList);
  const b = $('#rggo'); if (b) b.onclick = () => go(RegionalQuiz);
  $$('[data-cu]').forEach((x) => x.onclick = () => go(CultureTopic, x.dataset.cu));
}
CultureHub.tab = 'lessons';

function RegionalList() {
  setTitle('🗺️ UK · US');
  const cell = (flag, w, mine) => `<div class="rgc say ${mine ? 'diff' : ''}" data-say="${esc(w)}"><span>${flag}</span> ${esc(w)}</div>`;
  view.innerHTML = `<div class="card">${REGIONAL.map((r) => `<div class="rgrow"><div class="muted small">${esc(r.ro)}</div>
      <div class="rgcells">${cell('🇬🇧', r.uk, VARIANT === 'GB')}${cell('🇺🇸', r.us, VARIANT === 'US')}</div></div>`).join('')}
    <p class="muted small">Evidențiată: varianta aleasă în Setări. La examenele Cambridge ambele variante sunt corecte — important e să fii consecvent.</p></div>
    <button id="go" class="primary wide">🎯 Quiz</button>`;
  $('#go').onclick = () => go(RegionalQuiz);
}
RegionalList.tab = 'lessons';

const COUNTRY = { uk: 'engleza britanică 🇬🇧', us: 'engleza americană 🇺🇸' };
function regionalForms(r) {
  const others = (k) => shuffle(REGIONAL.filter((x) => x !== r)).slice(0, 2).map((x) => x[k]);
  return [['uk', 'us'], ['us', 'uk']].flatMap(([k, o]) => [
    { t: 'mc', rule: 'rg', rid: r.ro, tag: 'UK · US', q: `Cum se spune <b>${esc(r.ro)}</b> în <b>${COUNTRY[k]}</b>?`, opts: [...new Set([r[k], r[o], ...others(k)])], a: [r[k]], say: r[k], ex: `🇬🇧 ${r.uk} · 🇺🇸 ${r.us}` },
    { t: 'mc', rule: 'rg', rid: r.ro, tag: 'UK · US', q: `<span class="big">${esc(r[k])}</span><br>Cum se spune în ${COUNTRY[o]}?`, opts: [...new Set([r[o], ...others(o)])], a: [r[o]], say: r[k], ex: `${r[k]} = ${r[o]} = ${r.ro}` },
  ]);
}
const regionalItems = (n) => shuffle(REGIONAL).slice(0, n).map((r) => oneOf(regionalForms(r)));
async function RegionalQuiz() {
  setTitle('🎯 UK · US'); const tok = navToken;
  const sum = await runSession(tok, regionalItems(10), { label: '🗺️ UK · US' });
  cuSave('rg', (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: 'Cuvinte UK · US' });
}
RegionalQuiz.tab = 'lessons';

function CultureTopic(id) {
  const c = CULT[id];
  setTitle(`${c.flag} ${c.title}`);
  view.innerHTML = `<div class="lesson">${c.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}</div>
    <div class="sticky"><button id="start" class="primary wide">🎯 Quiz (${c.quiz.length})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => { li.classList.add('tap'); li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0]); });
  $('#start').onclick = () => go(CultureQuiz, id);
}
CultureTopic.tab = 'lessons';
async function CultureQuiz(id) {
  const c = CULT[id]; setTitle(`Quiz · ${c.title}`); const tok = navToken;
  const sum = await runSession(tok, c.quiz.map((e) => ({ ...e, tag: c.title })), { label: `${c.flag} ${c.title}` });
  cuSave(id, (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: c.title });
}
CultureQuiz.tab = 'lessons';


// ---------------------------------------------------------------- PRONUNȚIE
function prStat(id) { return (St.S().pron || {})[id] || {}; }
function prSave(id, sc) { const all = St.S().pron || (St.S().pron = {}); all[id] = { best: Math.max(all[id]?.best || 0, sc), last: sc, t: Date.now() }; St.save(); }
function pairItem(p, rule) {
  const k = Math.random() < 0.5 ? 0 : 1; const w = p[k];
  const opts = [`${p[0]} (${p[2]})`, `${p[1]} (${p[3]})`];
  return { t: 'mc', rule, key: `mp|${p[0]}|${p[1]}`, tag: '🎧 Pereche minimală', fixedOrder: true, sayFirst: w, forceSay: true,
    q: `Ce cuvânt auzi?<div class="row playbar"><button class="primary say" data-say="${esc(w)}">▶ Din nou</button><button class="ghost say" data-say="${esc(w)}" data-rate="0.6">🐢 Încet</button></div>`,
    opts, a: [opts[k]], ex: `${p[0]} = ${p[2]} · ${p[1]} = ${p[3]}` };
}
function allPairs() { return PRON.flatMap((l) => l.pairs.map((p) => ({ p, id: l.id }))); }
function pronItems(l) { return [...l.pairs.map((p) => pairItem(p, 'pr:' + l.id)), ...l.exercises.map((e) => ({ ...e, tag: l.title }))]; }
function PronHub() {
  setTitle('🗣️ Pronunție');
  const mp = prStat('mp');
  view.innerHTML = `<p class="muted small">Sunetele grele pentru vorbitorii de română. Atinge orice cuvânt subliniat ca să-l auzi, repetă cu voce tare, apoi testează-ți urechea pe perechi minimale (cuvinte care diferă printr-un singur sunet).</p>
    <button class="step ${mp.best !== undefined ? 'done' : ''}" id="mp"><span class="ic">${mp.best !== undefined ? '✅' : '🎧'}</span><span class="st"><b>Test de auz: ${allPairs().length} perechi minimale</b><span class="muted">15 aleatorii · ship/sheep, think/sink, west/vest…${mp.best !== undefined ? ` · cel mai bun ${Math.round(mp.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>
    ${canListen() ? (() => { const ms = prStat('ms'); return `<button class="step ${ms.best !== undefined ? 'done' : ''}" id="ms"><span class="ic">${ms.best !== undefined ? '✅' : '🎤'}</span><span class="st"><b>Test de rostire: spune cuvântul</b><span class="muted">10 cuvinte din perechi · microfonul verifică dacă s-a înțeles cuvântul corect${ms.best !== undefined ? ` · cel mai bun ${Math.round(ms.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; })() : ''}
    <h3 class="sec">Lecții</h3>
    ${PRON.map((l) => { const s = prStat(l.id); return `<button class="step ${s.best !== undefined ? 'done' : ''}" data-pr="${l.id}"><span class="ic">${s.best !== undefined ? '✅' : '🗣️'}</span><span class="st"><b>${esc(l.title)}</b><span class="muted">${esc(l.sub)}${s.best !== undefined ? ` · ${Math.round(s.best * 100)}%` : ''}</span></span><span class="chev">›</span></button>`; }).join('')}
    <p class="muted small">Sfat: dacă vocea sună robotic, instalează vocea engleză de calitate înaltă din Setări → Audio.</p>`;
  $('#mp').onclick = () => go(PairsPractice);
  if ($('#ms')) $('#ms').onclick = () => go(PairsSay);
  $$('[data-pr]').forEach((b) => b.onclick = () => go(PronLesson, b.dataset.pr));
}
PronHub.tab = 'lessons';
function PronLesson(id) {
  const l = PRONL[id];
  setTitle(`🗣️ ${l.title}`);
  view.innerHTML = `<div class="lesson">${l.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}
      ${l.pairs.length ? `<section class="card"><h2>Acum spune tu</h2><p class="muted small">Alege un cuvânt, ascultă-l, înregistrează-te și vezi dacă telefonul aude cuvântul corect, nu perechea lui.</p>
        <div class="chips" id="prw">${shuffle(l.pairs).slice(0, 4).flat().filter((_, i) => i % 4 < 2).map((w, i) => `<button class="chip ${i ? '' : 'on'}" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><div id="vb"></div></section>` : ''}
      ${l.pairs.length ? `<section class="card"><h2>Perechi minimale</h2><div class="pairs">${l.pairs.map((p) => `<div class="pair"><span class="say" data-say="${esc(p[0])}">🔊 ${esc(p[0])}</span><span class="muted small">${esc(p[2])}</span><span class="say" data-say="${esc(p[1])}">🔊 ${esc(p[1])}</span><span class="muted small">${esc(p[3])}</span></div>`).join('')}</div></section>` : ''}</div>
    <div class="sticky"><button id="start" class="primary wide">🎧 Exerciții (${l.pairs.length + l.exercises.length})</button></div>`;
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => { li.classList.add('tap'); li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0].replace(/^🔊 /, '')); });
  const chips = $$('#prw .chip');
  chips.forEach((b) => b.onclick = () => { chips.forEach((x) => x.classList.toggle('on', x === b)); micOff(); say(b.dataset.w); voiceBox($('#vb'), { text: b.dataset.w }); });
  if (chips.length) voiceBox($('#vb'), { text: chips[0].dataset.w });
  $('#start').onclick = () => go(PronEx, id);
}
PronLesson.tab = 'lessons';
async function PronEx(id) {
  const l = PRONL[id]; setTitle(`Exerciții · ${l.title}`); const tok = navToken;
  const sum = await runSession(tok, pronItems(l), { label: '🗣️ ' + l.title });
  prSave(id, (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: l.title });
}
PronEx.tab = 'lessons';
async function PairsPractice() {
  setTitle('🎧 Test de auz'); const tok = navToken;
  const sum = await runSession(tok, shuffle(allPairs()).slice(0, 15).map(({ p }) => pairItem(p, 'mp')), { label: '🎧 Perechi minimale' });
  prSave('mp', (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total));
  await finishWithEnd(tok, sum, { title: 'Test de auz' });
}
PairsPractice.tab = 'lessons';
// rostire: elevul spune un cuvânt dintr-o pereche minimală; e corect dacă microfonul aude cuvântul, nu perechea lui
async function PairsSay() {
  setTitle('🎤 Test de rostire'); const tok = navToken;
  const known = new Set(WORDS.map((w) => w.en.toLowerCase()));
  const items = shuffle(allPairs()).slice(0, 10).map(({ p }) => { const k = known.has(p[0]) !== known.has(p[1]) ? (known.has(p[0]) ? 0 : 1) : Math.random() < 0.5 ? 0 : 1; return { w: p[k], other: p[1 - k], ro: p[k + 2] }; });
  let ok = 0;
  for (let i = 0; i < items.length; i++) {
    const it = items[i]; let res = null;
    const r = await screen(tok, `${progressHTML({ i, n: items.length, label: '🎤 Rostire' })}
      <div class="card center"><div class="tag">Spune cuvântul</div><p class="word">${esc(it.w)}</p><p class="muted small">${esc(it.ro || '')} · nu: <i>${esc(it.other)}</i></p>
        <div class="row playbar"><button class="ghost say" data-say="${esc(it.w)}">🔊 Model</button>${micBtn('mic', '🎤 Spune')}</div><div id="spk"></div></div>
      <div class="row"><button id="skip" class="ghost">Sari peste</button><button id="nx" class="primary" disabled>Mai departe →</button></div>`, (done) => {
      bindSay();
      bindMic('mic', (m) => {
        const t = words1(it.w), o = words1(it.other);
        const heard = m.map(words1);
        const good = heard.slice(0, 3).some((h) => h.includes(t)) && !(heard[0].includes(o) && !heard[0].includes(t));
        res = res === null ? good : res || good;
        $('#spk').innerHTML = `<p class="big ${good ? 'okw' : 'badw'}">${good ? '✅ Corect!' : '❌ Am auzit altceva'}</p><p class="muted small">Am înțeles: „${esc(m[0])}”${good ? '' : ' — ascultă modelul și mai încearcă.'}</p>`;
        $('#nx').disabled = false;
      });
      $('#skip').onclick = () => done(false); $('#nx').onclick = () => done(!!res);
    });
    if (r === null || r === undefined) return;
    if (r) ok++;
    St.recordAttempt('ms', !!r, r ? null : { q: 'Rostire: ' + it.w, given: '', exp: it.w, why: `se confundă cu „${it.other}”` });
  }
  prSave('ms', ok / items.length); St.addXP(ok); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">${ok >= 8 ? '🏆' : ok >= 5 ? '👍' : '💪'}</div><h2>Test de rostire</h2><div class="score">${ok}/${items.length}</div>
    <p class="muted small">Recunoașterea vocală nu e perfectă: un cuvânt izolat se confundă ușor. Contează progresul de la o zi la alta.</p><div class="xpwin">⭐ +${ok} puncte</div></div>
    <button id="fin" class="primary wide">Gata</button>`, (d) => { $('#fin').onclick = d; });
  back();
}
PairsSay.tab = 'lessons';
const words1 = (s) => String(s || '').toLowerCase().replace(/[^a-z' ]+/g, ' ').trim().split(/\s+/).join(' ');


// ---------------------------------------------------------------- GRAMATICĂ: hub, timpuri, verbe neregulate
function lessonStepHTML(l, i) {
  const r = St.S().lessons[l.id]; const acc = St.ruleAcc(l.id);
  return `<button class="step ${r?.done ? 'done' : ''}" data-les="${l.id}">
    <span class="ic">${r?.done ? '✅' : i + 1}</span>
    <span class="st"><b>${esc(l.title)}</b><span class="muted">${r ? `cel mai bun: ${Math.round(r.best * 100)}%` : esc(l.sub || '')}${acc !== null ? ` · stăpânire: ${Math.round(acc * 100)}%` : ''}</span></span>
    <span class="chev">›</span></button>`;
}
function GrammarList(lvArg) {
  setTitle('Gramatică');
  const st = St.settings(); const ls = St.S().lessons;
  const levels = LEVEL_ORDER.filter((l) => LESSONS.some((x) => x.level === l));
  const nl = nextLesson();
  let lv = lvArg || st.gramLevel || nl?.level || levels[0];
  if (lv !== 'all' && !levels.includes(lv)) lv = levels[0];
  const dueG = dueGrammar().length; const ivs = irvStats();
  const ord = orderedLessons();
  view.innerHTML = `
    ${nl ? `<button class="step" id="cont"><span class="ic">▶</span><span class="st"><b>Continuă de unde ai rămas</b><span class="muted">${nl.level} · ${esc(nl.title)}</span></span><span class="chev">›</span></button>` : ''}
    <div class="gtiles">
      <button class="gtile" id="tenses"><span class="big-emoji">⏱️</span><b>Timpurile verbale</b><span class="muted small">reguli de formare · tabele · exerciții</span></button>
      <button class="gtile" id="irv"><span class="big-emoji">🔤</span><b>Verbe neregulate</b><span class="muted small">${ivs.mastered}/${IRREG.length} stăpânite${ivs.due ? ` · ${ivs.due} de repetat` : ''}</span></button>
    </div>
    <button class="step" id="gtabs"><span class="ic">📋</span><span class="st"><b>Tabele de gramatică</b><span class="muted">consultare rapidă: ${TABLES.length} tabele (A1–C1)</span></span><span class="chev">›</span></button>
    <button class="step" id="grev"><span class="ic">🧩</span><span class="st"><b>Repetă gramatica</b><span class="muted">${dueG ? `${dueG} exerciții de repetat` : 'nimic de repetat acum'}</span></span><span class="chev">›</span></button>
    <h3 class="sec">Lecții</h3>
    <div class="chips lvchips">${[...levels, 'all'].map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l === 'all' ? 'Toate' : l}</button>`).join('')}</div>
    ${(lv === 'all' ? levels : [lv]).map((l) => {
      const list = ord.filter((x) => x.level === l);
      const doneN = list.filter((x) => ls[x.id]?.done).length;
      return `<h3 class="sec">${l} — ${esc(LEVELS.find((x) => x.id === l)?.name || '')} <span class="muted small">${doneN}/${list.length}</span></h3>${list.map(lessonStepHTML).join('')}`;
    }).join('')}`;
  if (nl) $('#cont').onclick = () => go(Lesson, nl.id);
  $('#tenses').onclick = () => go(TenseHub);
  $('#irv').onclick = () => go(IrregHub);
  $('#grev').onclick = () => go(GrammarReview);
  $('#gtabs').onclick = () => go(GrammarTables);
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.gramLevel = b.dataset.lv; St.save(); GrammarList(b.dataset.lv); });
  $$('[data-les]').forEach((b) => b.onclick = () => go(Lesson, b.dataset.les));
}
GrammarList.tab = 'lessons';

// ---- timpurile verbale
const SAMPLE = { pres: ['work', 'go', 'be'], cont: ['work', 'stop', 'write'], past: ['work', 'go', 'be'], imp: ['open', 'sit', 'go'], going: ['work', 'go'],
  will: ['work', 'go', 'be'], pastc: ['work', 'go'], pperf: ['work', 'go', 'be'], pperfc: ['work', 'wait'], pastp: ['work', 'go'], cond: ['work', 'go', 'be'],
  futc: ['work', 'go'], futp: ['work', 'go'], condp: ['work', 'go'], passive: ['build', 'write'] };
const cellJoin = (a) => a.map(esc).join(' / ');
function tenseTableHTML(t) {
  const vs = (SAMPLE[t.id] || ['work', 'go']).map((id) => C.VERB[id]).filter(Boolean);
  const head = `<tr><th></th>${vs.map((v) => `<th>${esc(v.base)}</th>`).join('')}</tr>`;
  if (t.passive) {
    return `<table class="ctab">${head.replace('<th></th>', '<th>it …</th>')}${C.PASSIVE.map(([n, f]) => `<tr><td class="muted">${n}</td>${vs.map((v) => `<td class="say" data-say="it ${esc(f(v))}">${esc(f(v))}</td>`).join('')}</tr>`).join('')}</table>`;
  }
  if (t.imp) {
    return `<table class="ctab">${head}${['afirmativ', 'negativ', "let's"].map((p, k) => `<tr><td class="muted">${p}</td>${vs.map((v) => { const f = t.fn(v)[k]; return `<td class="say" data-say="${esc(f[0])}!">${esc(f[0])}!</td>`; }).join('')}</tr>`).join('')}</table>`;
  }
  const rows = C.PERS.map((p, k) => `<tr><td class="muted">${p}</td>${vs.map((v) => { const f = t.fn(v)[k]; return `<td class="say" data-say="${C.SUBJ[k]} ${esc(f[0])}">${cellJoin(f.slice(0, 1))}</td>`; }).join('')}</tr>`).join('');
  const negRow = t.neg ? `<tr><td class="muted">negativ (he)</td>${vs.map((v) => { const f = t.neg(v)[2]; return `<td class="say" data-say="he ${esc(f[0])}">${esc(f[0])}</td>`; }).join('')}</tr>` : '';
  return `<table class="ctab">${head}${rows}${negRow}</table>`;
}
const TROW = ['pres', 'cont', 'past', 'pastc', 'pperf', 'pperfc', 'pastp', 'going', 'will', 'futc', 'futp', 'cond', 'condp'];
function TenseHub() {
  setTitle('Timpurile verbale');
  const m = C.VERB.work, f = C.VERB.go;
  const groups = [...new Set(C.TENSES.map((t) => t.group))];
  view.innerHTML = `<div class="card"><h3>Imaginea de ansamblu</h3>
      <p class="muted small">Același verb (he/she/it) în toate timpurile. Atinge o formă ca s-o auzi.</p>
      <table class="ctab"><tr><th>Timp</th><th>work</th><th>go</th></tr>
      ${TROW.map((id) => { const t = C.TENSE[id]; return `<tr data-t="${id}" class="trow"><td><b>${t.name}</b><br><span class="muted small">${t.ro} · ${t.level}</span></td>${[m, f].map((v) => `<td class="say" data-say="he ${esc(t.fn(v)[2][0])}">${esc(t.fn(v)[2][0])}</td>`).join('')}</tr>`; }).join('')}
      </table>
      <div class="tip"><b>Ce folosești de fapt:</b> zilnic — <b>Present Simple</b> și <b>Continuous</b>, <b>Past Simple</b>, <b>Present Perfect</b> și viitorul cu <b>will / going to</b>. Româna are un singur prezent și un trecut „universal” (perfectul compus) — engleza le împarte după <b>durată</b> și după <b>legătura cu prezentul</b>.</div>
    </div>
    <button class="primary wide" id="mix">🎯 Exersează toate timpurile (amestec)</button>
    ${groups.map((g) => `<h3 class="sec">${g}</h3>${C.TENSES.filter((t) => t.group === g).map((t) => {
      const acc = St.ruleAcc('tp:' + t.id);
      return `<button class="step" data-tense="${t.id}"><span class="ic">${t.level}</span><span class="st"><b>${t.name} <span class="muted">· ${t.ro}</span></b><span class="muted">${t.form.replace(/<[^>]+>/g, '')}${acc !== null ? ` · stăpânire ${Math.round(acc * 100)}%` : ''}</span></span><span class="chev">›</span></button>`;
    }).join('')}`).join('')}`;
  $$('[data-tense]').forEach((b) => b.onclick = () => go(TenseView, b.dataset.tense));
  $$('.trow td:first-child').forEach((td) => td.onclick = () => go(TenseView, td.parentElement.dataset.t));
  bindSay();
  $('#mix').onclick = () => go(TensePractice, 'mix');
}
TenseHub.tab = 'lessons';
function bindSay() { $$('.say').forEach((el) => { el.classList.add('tap'); el.onclick = (e) => { e.stopPropagation(); say(el.dataset.say || el.textContent); }; }); }
function TenseView(id) {
  const t = C.TENSE[id]; setTitle(`${t.name} · ${t.ro}`);
  const les = t.lessons.filter((l) => LESSON[l]);
  view.innerHTML = `<div class="lesson">
      <section class="card"><div class="tag">${t.level} · ${esc(t.group)}</div><h2>${t.name}</h2><h4>Când îl folosești</h4><p>${t.use}</p>
        <h4>Cum se formează</h4><div class="formula">${t.form}</div></section>
      <section class="card"><h2>Tabel</h2>${tenseTableHTML(t)}<p class="muted small">Atinge o formă ca s-o auzi.</p></section>
      <section class="card"><h2>Atenție</h2><ul>${t.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
        <p><b>Cuvinte-semnal:</b> <i>${esc(t.signal)}</i></p></section>
      ${les.length ? `<section class="card"><h2>Lecții legate</h2>${les.map((l) => `<button class="step" data-les="${l}"><span class="ic">📘</span><span class="st"><b>${esc(LESSON[l].title)}</b><span class="muted">${LESSON[l].level} · ${esc(LESSON[l].sub || '')}</span></span><span class="chev">›</span></button>`).join('')}</section>` : ''}
    </div>
    <div class="sticky"><button id="start" class="primary wide">✍️ Exersează ${t.name}</button></div>`;
  bindSay();
  $$('[data-les]').forEach((b) => b.onclick = () => go(Lesson, b.dataset.les));
  $('#start').onclick = () => go(TensePractice, id);
}
TenseView.tab = 'lessons';

const PL_SUBJ = [['I'], ['you'], ['he', 'she', 'it', 'Tom', 'my sister'], ['we'], ['you (pl.)'], ['they', 'my friends']];
function tenseItem(t, v, k) {
  const tag = `${t.name}`;
  if (t.passive) {
    const [n, f] = C.PASSIVE[Math.floor(Math.random() * C.PASSIVE.length)];
    const a = f(v);
    return { t: 'type', rule: 'tp:passive', tag, q: `Pasiv · <b>${n}</b> · <b>${esc(v.base)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">it _____</span>`, a: [a], say: `it ${a}`,
      ex: C.PASSIVE.map(([nn, ff]) => `${nn}: ${ff(v)}`).join(' · ') };
  }
  if (t.imp) {
    k = k % 3; const forms = t.fn(v); const lbl = ['afirmativ', 'negativ', 'invitație (let\'s)'][k];
    return { t: 'type', rule: 'tp:' + t.id, tag, q: `Imperativ ${lbl} · <b>${esc(v.base)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">_____ !</span>`, a: forms[k], say: forms[k][0] + '!',
      ex: `${forms[0][0]}! · ${forms[1][0]}! · ${forms[2][0]}!` };
  }
  const negative = t.neg && Math.random() < 0.3;
  const forms = (negative ? t.neg : t.fn)(v);
  const subs = PL_SUBJ[k]; const pl = subs[Math.floor(Math.random() * subs.length)];
  return {
    t: 'type', rule: 'tp:' + t.id, tag,
    q: `${t.name}${negative ? ' · <b>negativ</b>' : ''} · <b>${esc(v.base)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">${pl} _____</span>`,
    a: forms[k], say: `${pl.replace(/ \(pl\.\)/, '')} ${forms[k][0]}`,
    ex: `${t.name} = ${t.form.replace(/<[^>]+>/g, '')} — ${C.PERS.map((p, i) => `${p} ${forms[i][0]}`).join(', ')}`,
  };
}
function tenseItems(id, n) {
  const maxL = LEVEL_ORDER[Math.max(LEVEL_ORDER.indexOf(currentLevel()), 0)];
  const ts = id === 'mix' ? C.TENSES.filter((t) => LEVEL_ORDER.indexOf(t.level) <= LEVEL_ORDER.indexOf(maxL)) : [C.TENSE[id]];
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = ts[i % ts.length];
    const pool = C.poolFor(t, LEVEL_ORDER[Math.max(LEVEL_ORDER.indexOf(maxL), LEVEL_ORDER.indexOf(t.level))]);
    out.push(tenseItem(t, pool[Math.floor(Math.random() * pool.length)], Math.floor(Math.random() * 6)));
  }
  return shuffle(out);
}
async function TensePractice(id) {
  const t = C.TENSE[id]; setTitle(t ? `✍️ ${t.name}` : '✍️ Toate timpurile');
  const tok = navToken;
  const sum = await runSession(tok, tenseItems(id, id === 'mix' ? 18 : 14), { label: t ? t.name : 'Timpuri' });
  await finishWithEnd(tok, sum, { title: t ? `${t.name} exersat` : 'Timpuri exersate', note: 'Greșelile revin la „Antrenament țintit”.' });
}
TensePractice.tab = 'lessons';

// ---- verbe neregulate
const IRV_DAYS = [0, 1, 3, 7, 16, 35];
function irv() { return St.S().irv || (St.S().irv = {}); }
function irvStats() {
  const s = irv(); const now = Date.now();
  return { mastered: C.IRREG.filter((v) => (s[v.id]?.b || 0) >= 3).length, due: C.IRREG.filter((v) => s[v.id] && s[v.id].due <= now).length,
    seen: C.IRREG.filter((v) => s[v.id]).length };
}
function irvDot(v) {
  const r = irv()[v.id];
  return !r ? '<span class="dot d0" title="nou"></span>' : r.b >= 3 ? '<span class="dot d3" title="stăpânit"></span>' : r.b >= 1 ? '<span class="dot d2"></span>' : '<span class="dot d1"></span>';
}
const irvLine = (v) => `${v.base} – ${v.past.join('/')} – ${v.pp.join('/')}`;
function irvRowHTML(v) {
  return `<div class="vrow v3 say" data-say="${esc(v.base + ', ' + v.past[0] + ', ' + v.pp[0])}">
    <div class="vinf"><b>${irvDot(v)}${esc(v.base)}</b><span class="muted small">${esc(v.ro)}</span></div>
    <div><b>${esc(v.past.join(' / '))}</b></div><div><b>${esc(v.pp.join(' / '))}</b></div></div>`;
}
function IrregHub(opt = {}) {
  setTitle('Verbe neregulate');
  const st = St.settings();
  const lv = opt.lv || st.irvLevel || 'all'; const mode = opt.mode || st.irvMode || 'grp'; const qs = (opt.q || '').trim().toLowerCase();
  const pool = C.IRREG.filter((v) => (lv === 'all' || v.level === lv) && (!qs || (v.base + ' ' + v.ro + ' ' + v.past.join(' ') + ' ' + v.pp.join(' ')).toLowerCase().includes(qs)));
  const s = irvStats();
  const head = '<div class="vrow v3 vhead"><div>Infinitive</div><div>Past Simple</div><div>Past Participle</div></div>';
  const body = mode === 'az'
    ? `<div class="vtab">${head}${pool.slice().sort((a, b) => a.inf.localeCompare(b.inf, 'en')).map(irvRowHTML).join('')}</div>`
    : C.GROUPS.map((g) => {
      const vs = pool.filter((v) => v.group === g.id); if (!vs.length) return '';
      return `<div class="card vgrp"><div class="row"><h3>${esc(g.title)}</h3><button class="ghost small" data-grp="${g.id}">Exersează</button></div>
        <p class="muted small"><b>${esc(g.pat)}</b> — ${esc(g.tip)}</p><div class="vtab">${head}${vs.map(irvRowHTML).join('')}</div></div>`;
    }).join('');
  view.innerHTML = `<div class="card"><p class="small">Pentru fiecare verb neregulat înveți <b>3 forme</b>: forma de bază, <b>Past Simple</b> (I went) și <b>Past Participle</b> (I have gone, it was written). Învățate pe <b>grupuri cu același tipar</b> (cut–cut–cut, buy–bought–bought, drink–drank–drunk…) se rețin mult mai ușor.</p>
      <p class="muted small">${C.IRREG.length} verbe · <span class="dot d3"></span> ${s.mastered} stăpânite · ${s.seen - s.mastered} în lucru · ${C.IRREG.length - s.seen} noi${s.due ? ` · <b>${s.due} de repetat azi</b>` : ''}</p>
      <button class="primary wide" id="prac">▶ Exersează ${s.due ? '(repetare + verbe noi)' : '(10 verbe)'}</button></div>
    <div class="chips lvchips">${[...LEVEL_ORDER.filter((l) => C.IRREG.some((v) => v.level === l)), 'all'].map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l === 'all' ? 'Toate' : l}</button>`).join('')}</div>
    <div class="chips"><button class="chip ${mode === 'grp' ? 'on' : ''}" data-mode="grp">Pe grupuri</button><button class="chip ${mode === 'az' ? 'on' : ''}" data-mode="az">Alfabetic A–Z</button></div>
    <input id="vq" type="search" placeholder="Caută verb (engleză sau română)…" value="${esc(opt.q || '')}" autocapitalize="off" spellcheck="false">
    ${pool.length ? body : '<div class="card muted">Niciun verb găsit.</div>'}
    <p class="muted small">Atinge un rând ca să auzi toate formele.</p>`;
  bindSay();
  $('#prac').onclick = () => go(IrregPractice, { lv });
  $$('[data-grp]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); go(IrregPractice, { lv, group: b.dataset.grp }); });
  $$('[data-lv]').forEach((b) => b.onclick = () => { st.irvLevel = b.dataset.lv; St.save(); IrregHub({ ...opt, lv: b.dataset.lv }); });
  $$('[data-mode]').forEach((b) => b.onclick = () => { st.irvMode = b.dataset.mode; St.save(); IrregHub({ ...opt, mode: b.dataset.mode }); });
  const q = $('#vq'); let tm;
  q.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { IrregHub({ ...opt, q: q.value }); const n = $('#vq'); n.focus(); n.selectionStart = n.selectionEnd = n.value.length; }, 250); };
}
IrregHub.tab = 'lessons';
function irvItems(v) {
  const base = { t: 'type', rule: 'iv', vid: v.id, ex: irvLine(v) };
  return [
    { ...base, tag: 'Past Simple', q: `Past Simple · <b>${esc(v.base)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">yesterday I _____</span>`, a: v.past, say: `${v.base}, ${v.past[0]}` },
    { ...base, tag: 'Past Participle', q: `Past Participle · <b>${esc(v.base)}</b> <span class="muted">(${esc(v.ro)})</span><br><span class="big">I have _____</span>`, a: v.pp, say: `I have ${v.pp[0]}` },
  ];
}
// + invers: de la forma de trecut înapoi la infinitiv
function irvForms(v) {
  const base = { t: 'type', rule: 'iv', vid: v.id, ex: irvLine(v), tag: 'Infinitiv', a: [v.base], say: v.base };
  return [...irvItems(v),
    { ...base, q: `Care e infinitivul? <span class="muted">(${esc(v.ro)})</span><br><span class="big">yesterday I ${esc(v.past[0])} → _____</span>` },
    { ...base, q: `Care e infinitivul? <span class="muted">(${esc(v.ro)})</span><br><span class="big">I have ${esc(v.pp[0])} → _____</span>` }];
}
function pickIrv(f, n) {
  const s = irv(); const now = Date.now();
  const pool = C.IRREG.filter((v) => (!f.lv || f.lv === 'all' || v.level === f.lv) && (!f.group || v.group === f.group));
  const due = pool.filter((v) => s[v.id] && s[v.id].due <= now).sort((a, b) => s[a.id].b - s[b.id].b);
  const fresh = pool.filter((v) => !s[v.id]).sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  const rest = shuffle(pool.filter((v) => s[v.id] && s[v.id].due > now)).sort((a, b) => s[a.id].b - s[b.id].b);
  const out = [...due.slice(0, n)];
  for (const v of [...fresh, ...rest]) { if (out.length >= n) break; if (!out.includes(v)) out.push(v); }
  return out;
}
async function IrregPractice(f = {}) {
  setTitle(f.group ? `🔤 ${C.GROUPS.find((g) => g.id === f.group).title}` : '🔤 Verbe neregulate');
  const tok = navToken;
  const verbs = pickIrv(f, f.group ? 12 : 10);
  if (!verbs.length) { view.innerHTML = '<div class="card muted">Niciun verb pentru acest filtru.</div>'; return; }
  const res = {};
  const sum = await runSession(tok, verbs.flatMap(irvItems), {
    label: 'Verbe',
    onFirst: (it, r) => { res[it.vid] = (res[it.vid] ?? true) && r !== 'wrong'; },
  });
  const s = irv(); const now = Date.now();
  for (const v of verbs) {
    const r = s[v.id] || { b: 0 }; const ok = res[v.id] !== false;
    r.b = ok ? Math.min(IRV_DAYS.length - 1, (s[v.id] ? r.b + 1 : 2)) : 0;
    r.due = now + IRV_DAYS[r.b] * 864e5 - 36e5; r.t = now; s[v.id] = r;
  }
  St.today().steps.irv = 1; St.save();
  const bad = verbs.filter((v) => res[v.id] === false);
  await finishWithEnd(tok, sum, { title: 'Verbe neregulate', note: bad.length ? `De revăzut: ${bad.map((v) => irvLine(v)).join(' · ')}` : 'Toate verbele corecte — revin la intervale tot mai mari. 🎉' });
}
IrregPractice.tab = 'lessons';


function Lesson(id) {
  const l = LESSON[id];
  setTitle(`${l.level} · ${l.title}`);
  view.innerHTML = `
    <div class="lesson">
      ${l.gold ? `<section class="card gold"><h2>📌 Regula pe scurt</h2><p>${esc(l.gold.rule)}</p><div class="gx">❌ <s>${esc(l.gold.bad)}</s></div><div class="gx">✅ <b>${esc(l.gold.good)}</b></div></section>` : ''}
      ${l.sections.map((s) => `<section class="card"><h2>${s.h}</h2>${s.html}</section>`).join('')}
      ${l.examples?.length ? `<section class="card"><h2>Mai multe exemple</h2><ul class="ex">${l.examples.map((x) => `<li>${esc(x.en)} — ${esc(x.ro)}</li>`).join('')}</ul>${l.extra?.length ? `<button id="more" class="ghost wide">➕ Exersare suplimentară (${extraSet(l).length})</button>` : ''}</section>` : ''}
    </div>
    <div class="sticky"><button id="start" class="primary wide">✍️ Exerciții (${l.exercises.length})</button></div>`;
  const mr = $('#more'); if (mr) mr.onclick = () => go(LessonExtra, id);
  $$('.lesson ul.ex li, .lesson .say').forEach((li) => {
    li.classList.add('tap');
    li.onclick = () => say(li.dataset.say || li.textContent.split(' — ')[0]);
  });
  $('#start').onclick = () => go(LessonEx, id);
}

async function LessonEx(id) {
  const l = LESSON[id];
  setTitle(`Exerciții · ${l.title}`);
  const tok = navToken;
  const items = l.exercises.map((e) => ({ ...e }));
  const sum = await runSession(tok, items, {
    label: l.title,
    onFirst: (it, res) => St.setCard(it.id, schedule(St.card(it.id), grade(res))),
  });
  const score = (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total);
  const prev = St.S().lessons[id] || {};
  St.S().lessons[id] = { best: Math.max(prev.best || 0, score), last: score, done: prev.done || score >= 0.7, t: Date.now() };
  if (score >= 0.7) St.bonusOnce('les:' + id, score >= 0.9 ? 25 : 15, 'lecție terminată');
  St.today().steps.lesson = id;
  St.save();
  const ch = CHAPTERS.find((c) => c.lessons.includes(id));
  const nl = ch?.lessons.find((x) => LESSON[x] && !St.S().lessons[x]?.done);
  await finishWithEnd(tok, sum, {
    title: l.title,
    cmp: compareScore(score, prev.last, prev.best),
    next: score < 0.7 ? { label: '📘 Recitește teoria', run: () => {} }
      : nl ? { label: `Lecția următoare: ${LESSON[nl].title} ›`, run: () => { back(); go(Lesson, nl); } }
        : ch ? { label: '🏁 Testul de capitol ›', run: () => { back(); go(ChapterTest, ch.id); } } : null,
    note: score >= 0.7 ? 'Lecție trecută! Exercițiile vor reveni la „Repetă gramatica”, ca regula să se fixeze.' : 'Sub 70% — recitește teoria și refă exercițiile. Greșelile revin la antrenamentul țintit.',
  });
}

// Exersare suplimentară: exerciții noi + propoziții de construit și de scris după auz (din exemplele lecției)
function extraSet(l) {
  const one = shuffle((l.examples || []).filter((x) => { const n = x.en.split(' ').length; return n >= 4 && n <= 10 && !/[.!?—].+/.test(x.en); }));
  const order = one.slice(0, 3).map((x) => ({ t: 'order', rule: l.id, tag: 'Construiește propoziția', q: `Spune în engleză:<br><span class="big">${esc(x.ro)}</span>`, a: [x.en], say: x.en }));
  const dict = one.slice(3, 5).map((x) => ({ ...dictItem({ id: l.id }, x.en), rule: l.id, ex: x.ro }));
  return [...shuffle(l.extra || []).map((e) => ({ ...e })), ...order, ...dict];
}
const saveGram = (it, res) => { const id = it.srcId || it.id; if (id && GITEM[id]) St.setCard(id, schedule(St.card(id), grade(res))); };
async function LessonExtra(id) {
  const l = LESSON[id]; setTitle(`Exersare · ${l.title}`);
  const tok = navToken;
  const sum = await runSession(tok, extraSet(l), { label: l.title, onFirst: saveGram });
  St.bonusOnce('lex:' + id, 10, 'exersare suplimentară');
  await finishWithEnd(tok, sum, { title: l.title, note: 'Și aceste exerciții revin la „Repetă gramatica”.' });
}

// Recapitulare mixtă: reguli din lecții diferite, amestecate, ca să exersezi alegerea regulii
const doneLessons = () => LESSONS.filter((l) => St.S().lessons[l.id]?.done);
function mixDue() { return doneLessons().length >= 3 && Date.now() - (St.S().mixed?.t || 0) > 7 * 864e5; }
function mixedItems() {
  const ls = shuffle(doneLessons()).map((l) => ({ l, k: (St.ruleAcc(l.id) ?? 0.5) + Math.random() * 0.4 })).sort((a, b) => a.k - b.k).slice(0, 8).map((x) => x.l);
  const per = Math.max(2, Math.min(5, Math.ceil(14 / Math.max(1, ls.length))));
  const gram = ls.flatMap((l) => shuffle(lessonItems(l)).slice(0, per)).slice(0, 14).map((e) => ({ ...e })); // fără numele lecției: regula o alegi tu
  const words = shuffle(Gen.learnedWords().filter((w) => wordOn(w) && !St.card(w.id)?.known)).slice(0, 6).map((w) => clozeItem(w) || Gen.vocabTypingItem(w));
  return shuffle([...gram, ...words]);
}
async function MixedReview() {
  setTitle('Recapitulare mixtă');
  const tok = navToken;
  if (!doneLessons().length) { view.innerHTML = '<div class="card center"><p>Termină întâi câteva lecții de gramatică. Apoi le recapitulezi aici amestecate.</p></div>'; return; }
  const sum = await runSession(tok, mixedItems(), { label: 'Recapitulare mixtă', onFirst: (it, res) => {
    saveGram(it, res); if (it.wid && res === 'wrong') { const c = St.card(it.wid); if (c) St.setCard(it.wid, schedule(c, 1)); }
  } });
  St.S().mixed = { t: Date.now(), last: (sum.ok + sum.almost * 0.5) / Math.max(1, sum.total) };
  St.bonusOnce('mix', 15, 'recapitulare mixtă'); St.save();
  await finishWithEnd(tok, sum, { title: 'Recapitulare mixtă', note: 'Regulile la care ai greșit apar mai des data viitoare.' });
}
MixedReview.tab = 'cards';

// Cum înveți eficient: reguli de învățare, săptămâna-model, timp estimat pe nivel
function LearnTips() {
  setTitle('Cum înveți eficient');
  const goal = St.settings().dailyGoal || 60; const lv = currentLevel(); const i = LEVEL_ORDER.indexOf(lv);
  const hrs = HOURS[lv] - (i ? HOURS[LEVEL_ORDER[i - 1]] : 0); const months = Math.max(1, Math.round(hrs * 60 / goal / 30));
  const acts = { rev: () => go(VocabReview), mix: () => go(MixedReview), shadow: () => go(ShadowRun, lv), text: () => { const t = nextText(); if (t) go(TextView, t.id); else go(TextList); },
    traps: () => go(TrapHub), target: () => go(Targeted, null), write: () => go(WritingList), col: () => go(ColHub), lib: () => go(TextList) };
  view.innerHTML = `
    ${TIPS.map((x, k) => `<div class="card tip1"><h3>${k + 1}. ${x.ic} ${esc(x.t)}</h3><p>${esc(x.why)}</p><p class="how">👉 ${esc(x.how)}</p>${x.go ? `<button class="ghost small" data-go="${x.go}">${esc(x.b)} ›</button>` : ''}</div>`).join('')}
    <div class="card"><h3>🗓️ Săptămâna-model</h3>${WEEK.map(([d, t]) => `<div class="row-line"><span>${d}</span><span>${esc(t)}</span></div>`).join('')}
      <p class="muted small">Plus repetările, în fiecare zi.</p></div>
    <div class="card"><h3>⏳ Cât durează?</h3>
      <p>Nivelul <b>${lv}</b> cere cam <b>${hrs} de ore</b> de studiu. La <b>${goal} min pe zi</b> înseamnă aproximativ <b>${months} ${months === 1 ? 'lună' : 'luni'}</b>.</p>
      <p class="muted small">Orientativ, după orele de studiu ghidat publicate de Cambridge English: A2 ≈ 180–200, B1 ≈ 350–400, B2 ≈ 500–600, C1 ≈ 700–800 de ore în total. Diferă mult de la om la om.</p></div>`;
  $$('[data-go]').forEach((b) => b.onclick = () => acts[b.dataset.go]());
}
LearnTips.tab = 'home';

async function GrammarReview() {
  setTitle('Repetă gramatica');
  const tok = navToken;
  const ids = shuffle(dueGrammar()).slice(0, 40);
  if (!ids.length) {
    view.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><p>Nimic de repetat acum.</p><p class="muted">Exercițiile din lecțiile făcute revin aici, la intervale tot mai mari.</p></div>`;
    return;
  }
  // jumătate revin ca alt exercițiu pe aceeași regulă: reții regula, nu propoziția
  const used = new Set(ids);
  const items = ids.map((id) => {
    const alt = Math.random() < 0.5 && shuffle(lessonItems(LESSON[id.split(':')[1]])).find((e) => !used.has(e.id));
    if (alt) used.add(alt.id);
    const e = alt || GITEM[id];
    return { ...e, srcId: id, tag: ruleTitle(e.rule) };
  });
  const sum = await runSession(tok, items, { label: 'Gramatică', onFirst: saveGram });
  St.today().rev += sum.total;
  await finishWithEnd(tok, sum, { title: 'Gramatică repetată' });
}

// ---------------------------------------------------------------- MOTOR ADAPTIV
function weakRules() {
  return Object.entries(St.S().rules)
    .filter(([rule, r]) => r.hist.length >= 3 && rule !== 'ai')
    .map(([rule, r]) => ({ rule, acc: r.hist.reduce((a, b) => a + b, 0) / r.hist.length, n: r.n }))
    .filter((x) => x.acc < 0.85)
    .sort((a, b) => a.acc - b.acc);
}
function leechWords() {
  const c = St.S().cards;
  return Gen.learnedWords().filter((w) => c[w.id] && !c[w.id].known && ((c[w.id].lapses || 0) >= 2 || (c[w.id].reps && c[w.id].ivl === 0)));
}
function itemsForRule(rule, n) {
  if (LESSON[rule]) return Gen.pickFresh(lessonItems(LESSON[rule]), n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule === 'gen-art') return Gen.articleItems(n);
  if (rule.startsWith('mini:') && MINI[rule.slice(5)]) return shuffle(MINI[rule.slice(5)]).slice(0, n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule === 'pv') return pvItems(n);
  if (rule === 'co') return colItems(n);
  if (rule === 'gen-pl') return Gen.pluralItems(n);
  if (rule === 'gen-conj') return Gen.conjItems(n, unlockedLevels());
  if (rule === 'vocab') return shuffle(leechWords()).slice(0, n).map((w) => Gen.vocabTypingItem(w));
  if (rule.startsWith('tx:') && TEXT[rule.slice(3)]) return textQuestions(TEXT[rule.slice(3)], true).slice(0, n);
  if (rule === 'ff') return friendItems(n);
  if (rule === 'rg') return regionalItems(n);
  if (rule === 'mp' || rule === 'ms') return shuffle(allPairs()).slice(0, n).map(({ p }) => pairItem(p, 'mp'));
  if (rule.startsWith('pr:') && PRONL[rule.slice(3)]) return shuffle(pronItems(PRONL[rule.slice(3)])).slice(0, n);
  if (rule.startsWith('cu:') && CULT[rule.slice(3)]) return Gen.pickFresh(CULT[rule.slice(3)].quiz, n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule.startsWith('tr:') && TRAP[rule.slice(3)]) return Gen.pickFresh(TRAP[rule.slice(3)].exercises, n).map((e) => ({ ...e, tag: ruleTitle(rule) }));
  if (rule.startsWith('wr:') || rule.startsWith('sp:')) return mistakeItems((r) => r === rule, n);
  if (rule === 'iv') { const s = irv(); return shuffle(C.IRREG.filter((v) => s[v.id] && s[v.id].b <= 1)).slice(0, Math.ceil(n / 2)).flatMap(irvItems).slice(0, n); }
  if (rule.startsWith('tp:') && (C.TENSE[rule.slice(3)])) return tenseItems(rule.slice(3), n);
  if (rule.startsWith('dc:') && TEXT[rule.slice(3)]) {
    const it = mistakeItems((r) => r === rule, n);
    return it.length ? it : shuffle(TEXT[rule.slice(3)].dict).slice(0, n).map((x) => dictItem(TEXT[rule.slice(3)], x, ruleTitle(rule)));
  }
  return [];
}

function markMistake(it, res) {
  for (const m of St.S().mistakes) if (m.rule === it.rule && m.exp === it.a[0]) m.fixed = res === 'wrong' ? 0 : (m.fixed || 0) + 1;
}
// greșeli concrete din scriere (corectate de AI) și din dictare, încă nereparate
function openMistakes(match) {
  const seen = new Set();
  return St.S().mistakes.filter((m) => match(m.rule) && m.exp && (m.fixed || 0) < 2 && !seen.has(m.rule + m.exp) && seen.add(m.rule + m.exp));
}
function mistakeItems(match, n) {
  return openMistakes(match).slice(0, n).map((m) => {
    if (m.rule.startsWith('dc:') && TEXT[m.rule.slice(3)]) return { ...dictItem(TEXT[m.rule.slice(3)], m.exp, ruleTitle(m.rule)), mk: m.t };
    return { t: 'type', rule: m.rule, tag: ruleTitle(m.rule), mk: m.t, q: `Corectează greșeala din textul tău:<br><span class="big">${esc(m.given)}</span>`, a: [m.exp], say: m.exp, ex: m.why || '' };
  });
}
async function Targeted(onlyRule) {
  setTitle('Antrenament țintit');
  const tok = navToken;
  let items = [];
  const weak = onlyRule ? [{ rule: onlyRule }] : weakRules().slice(0, 3);
  for (const w of weak) items.push(...itemsForRule(w.rule, onlyRule ? 12 : 6));
  const wrM = onlyRule ? [] : mistakeItems((r) => r.startsWith('wr:') || r.startsWith('sp:'), 5);
  const dcM = onlyRule ? [] : mistakeItems((r) => r.startsWith('dc:'), 4);
  items.push(...wrM, ...dcM);
  if (!onlyRule) {
    items.push(...shuffle(leechWords()).slice(0, 6).map((w) => Gen.vocabTypingItem(w)));
    const done = LESSONS.filter((l) => St.S().lessons[l.id]?.done);
    const fill = [...Gen.articleItems(3), ...Gen.conjItems(4, unlockedLevels()), ...Gen.pluralItems(3), ...pvItems(3),
      ...shuffle(done.flatMap(lessonItems)).slice(0, 6).map((e) => ({ ...e, tag: ruleTitle(e.rule) }))];
    items.push(...shuffle(fill).slice(0, Math.max(0, 22 - items.length)));
  }
  const seen = new Set();
  items = shuffle(items.filter((it) => { const k = it.id || it.q; if (seen.has(k)) return false; seen.add(k); return true; }));
  if (!items.length) {
    view.innerHTML = '<div class="card center"><p>Încă nu am destule date. Fă câteva lecții și cuvinte noi — apoi antrenamentul se adaptează la greșelile tale.</p></div>';
    return;
  }
  const intro = (weak.length ? `Lucrăm pe: <b>${weak.map((w) => esc(ruleTitle(w.rule))).join('</b>, <b>')}</b>` : 'Exerciții mixte din ce ai învățat.')
    + (wrM.length || dcM.length ? `<br>Plus greșelile tale: ${[wrM.length ? `✍️ ${wrM.length} din scriere` : '', dcM.length ? `🎧 ${dcM.length} din dictare` : ''].filter(Boolean).join(', ')}.` : '');
  await screen(tok, `<div class="card"><h2>🎯 Antrenament țintit</h2><p>${intro}</p><p class="muted">${items.length} exerciții, alese după greșelile tale recente.</p></div>
    <button id="go" class="primary wide">Începe</button>`, (d) => { $('#go').onclick = d; });
  const sum = await runSession(tok, items, {
    label: 'Țintit',
    onFirst: (it, res) => {
      if (it.id && GITEM[it.id]) St.setCard(it.id, schedule(St.card(it.id), grade(res)));
      if (it.wid && res === 'wrong') { const c = St.card(it.wid); if (c) St.setCard(it.wid, schedule(c, 1)); }
      if (it.mk) markMistake(it, res);
      if (it.cid) colSave(it, res);
    },
  });
  St.today().steps.targeted = 1; St.save();
  await finishWithEnd(tok, sum, { title: 'Antrenament terminat' });
}

// ---- colocații: cuvinte care merg împreună. Prima dată alegi cuvântul, la repetări îl scrii în propoziție.
// la scris, și alte cuvinte corecte în aceeași propoziție
const COL_ALSO = { 'have a shower': ['take'], 'have a break': ['take'], 'keep in touch': ['stay'], 'make a decision': ['take'], 'give a speech': ['made', 'delivered'], 'hold a meeting': ['have'], 'have a meeting': ['hold'], 'take an exam': ['sitting', 'doing'],
  'bear in mind': ['keep'], 'gain experience': ['got'], 'completely different': ['totally', 'entirely', 'very'], 'seriously injured': ['badly', 'severely'], 'deeply sorry': ['very', 'so', 'really'], 'highly unlikely': ['very', 'extremely'], 'strongly agree': ['completely', 'totally', 'fully'],
  'reach a compromise': ['made'], 'big family': ['large'], 'a big family': ['large'], 'have an argument': ['got into'], 'take responsibility': ['accept', 'assume'], 'take the bus': ['catch', 'get'], 'catch a train': ['take', 'get'], 'catch a cold': ['get'], 'spend money': ['waste'], 'harbour a grudge': ['hold', 'bear'], 'harbor a grudge': ['hold', 'bear'], 'raise awareness': ['increased'], 'wash the dishes': ['does'], 'express an opinion': ['voice', 'have'], 'face a problem': ['having'] };
const colLevels = () => LEVEL_ORDER.slice(0, Math.max(LEVEL_ORDER.indexOf(currentLevel()), startIdx()) + 1);
const colPool = () => { const lv = colLevels(); return COLLOCATIONS.filter((x) => lv.includes(x.level)); };
const colDue = () => { const c = St.S().cards, t = now(); return COLLOCATIONS.filter((x) => c[x.id]?.reps && c[x.id].due <= t); };
// noi: întâi nivelul la care lucrezi, apoi golurile de la nivelurile mai mici
const colFresh = () => { const c = St.S().cards; return colPool().filter((x) => !c[x.id]).sort((a, b) => LEVEL_ORDER.indexOf(b.level) - LEVEL_ORDER.indexOf(a.level)); };
function colItem(x) {
  const c = St.card(x.id); const base = { rule: 'co', cid: x.id, tag: `Colocații · ${x.level}`, say: x.ex, ex: `${x.phrase} = ${x.ro}. ${x.ex} — ${x.exRo}` };
  if (!c?.reps) return { ...base, t: 'mc', q: `${esc(x.ro)}<br><span class="big">${esc(x.gap)}</span>`, opts: [x.key, ...x.bad.map((b) => (/^[A-Z]/.test(x.key) ? b : b.charAt(0).toLowerCase() + b.slice(1)))], a: [x.key] };
  return { ...base, t: 'type', q: `Completează colocația <span class="muted">(${esc(x.ro)})</span>:<br><span class="big">${esc(x.exGap)}</span>`, ro: x.exRo, a: [x.form, ...(COL_ALSO[x.phrase] || [])], hint: Gen.hintOf(x.form) };
}
const colSave = (it, res) => St.setCard(it.cid, schedule(St.card(it.cid), grade(res)));
const colItems = (n) => { const c = St.S().cards; const seen = shuffle(COLLOCATIONS.filter((x) => c[x.id]?.reps)); return [...seen, ...colFresh()].slice(0, n).map(colItem); };
function ColHub() {
  setTitle('Colocații');
  const c = St.S().cards; const due = colDue().length, fresh = colFresh().length;
  view.innerHTML = `<div class="card"><h2>🔗 Cuvinte care merg împreună</h2>
      <p>În română „faci” o greșeală și „faci” temele. În engleză: <b>make</b> a mistake, dar <b>do</b> your homework. Regulă nu există, dar perechile se pot învăța.</p>
      <p class="muted small">Prima dată alegi cuvântul potrivit. La repetări îl scrii singur în propoziție.</p>
      <button id="go" class="primary wide" ${due + fresh ? '' : 'disabled'}>${due || fresh ? `Începe${due ? ` · ${due} de repetat` : ''}${fresh ? ` · ${Math.min(10, fresh)} noi` : ''}` : 'Nimic de repetat acum'}</button></div>
    ${LEVEL_ORDER.map((l) => { const xs = COLLOCATIONS.filter((x) => x.level === l); const n = xs.filter((x) => c[x.id]?.reps).length;
      return `<details class="card" ${l === currentLevel() ? 'open' : ''}><summary><b>${l}</b> <span class="muted small">${n}/${xs.length} exersate</span></summary>${xs.map((x) => `<div class="phrase say" data-say="${esc(x.ex)}">🔊 <b>${esc(x.phrase)}</b> <span class="muted">— ${esc(x.ro)}</span><div class="muted">${esc(x.ex)}</div></div>`).join('')}</details>`; }).join('')}`;
  $('#go').onclick = () => go(ColRun);
}
ColHub.tab = 'cards';
async function ColRun() {
  setTitle('Colocații'); const tok = navToken;
  const items = shuffle([...shuffle(colDue()).slice(0, 20), ...colFresh().slice(0, 10)]).map(colItem);
  if (!items.length) { back(); return; }
  const sum = await runSession(tok, items, { label: 'Colocații', onFirst: colSave });
  await finishWithEnd(tok, sum, { title: 'Colocații exersate', note: 'Revin la repetare la intervale tot mai mari. Spune-le cu voce tare ca pe un singur cuvânt.' });
}
ColRun.tab = 'cards';

// phrasal verbs ca exerciții obișnuite (antrenament țintit)
function pvItems(n) {
  const c = St.S().cards;
  const seen = pvPool().filter((p) => c[pvId(p)]);
  return shuffle(seen.length >= n ? seen : pvPool()).slice(0, n).map((p) => ({ t: 'mc', rule: 'pv', tag: 'Phrasal verbs', q: `${esc(p.ro)}<br><span class="big">${esc(p.ex.replace(p.hl, p.hl.replace(new RegExp(`\\b${p.part}\\b`), '___')))}</span>`,
    opts: pvOpts(p), a: [p.part], say: p.ex, ex: `${p.verb} ${p.part} = ${p.ro}. ${p.ex} — ${p.exRo}` }));
}

// ---------------------------------------------------------------- PROFESOR AI
function progressSummary() {
  const s = St.S(); const c = s.cards;
  const learned = Gen.learnedWords();
  const doneL = LESSONS.filter((l) => s.lessons[l.id]?.done).map((l) => `${l.level} ${l.title} (${Math.round((s.lessons[l.id].best || 0) * 100)}%)`);
  const weak = weakRules().slice(0, 6).map((w) => `${ruleTitle(w.rule)}: ${Math.round(w.acc * 100)}% corect`);
  const mist = s.mistakes.slice(0, 15).map((m) => `- [${ruleTitle(m.rule)}] „${m.q}” → a scris „${m.given}”, corect „${m.exp}”`);
  const leech = leechWords().slice(0, 12).map((w) => w.en);
  return `Nivel curent: ${currentLevel()}. Cuvinte învățate: ${learned.length} (din care ${learned.filter((w) => c[w.id]?.known).length} marcate „știu sigur”).
Lecții terminate: ${doneL.join('; ') || 'niciuna încă'}.
Puncte slabe: ${weak.join('; ') || 'nu sunt încă destule date'}.
Cuvinte care îi tot scapă: ${leech.join(', ') || '—'}.
Greșeli recente:
${mist.join('\n') || '—'}
Serie: ${St.streak()} zile; timp azi: ${Math.round(St.today().time / 60)} min.`;
}
function md(s) {
  let h = esc(s);
  h = h.replace(/^### (.*)$/gm, '<h4>$1</h4>').replace(/^## (.*)$/gm, '<h4>$1</h4>').replace(/^# (.*)$/gm, '<h4>$1</h4>');
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>').replace(/`(.+?)`/g, '<code>$1</code>');
  h = h.replace(/^\s*[-•] (.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);
  return h.replace(/\n/g, '<br>').replace(/<\/ul><br>/g, '</ul>').replace(/<br><ul>/g, '<ul>');
}

function Teacher() {
  setTitle('Profesorul AI');
  const s = St.S();
  if (!AI.configured()) {
    view.innerHTML = `<div class="card"><h2>🧑‍🏫 Profesorul AI</h2>
      <p>Profesorul AI îți analizează progresul, îți explică greșelile în română, îți corectează textele, face conversație cu tine (zi cu zi sau din domeniul tău) și îți creează exerciții noi exact pe ce nu știi.</p>
      <p>Are nevoie de internet și de o cheie API proprie: <b>Claude</b> (console.anthropic.com) sau <b>Gemini</b> (aistudio.google.com). Costul e după tariful furnizorului.</p>
      <p class="muted">Fără cheie, aplicația funcționează complet: motorul adaptiv offline îți alege oricum exercițiile după greșeli („Antrenament țintit”).</p>
      <button id="set" class="primary wide">Setează cheia API</button></div>`;
    $('#set').onclick = () => go(Settings);
    return;
  }
  const chat = s.ai.chat;
  view.innerHTML = `
    <div class="quick">
      <button data-a="analyze">📊 Analizează-mi progresul</button>
      <button data-a="ex">🎯 Exerciții noi pe greșeli</button>
      ${activeDomains().map((d) => `<button data-a="conv:${d.id}">${d.icon} Conversație: ${esc(d.name)}</button>`).join('') || '<button data-a="conv:">💼 Conversație despre muncă</button>'}
      <button data-a="conv-day">☕ Conversație zi cu zi</button>
      <button data-a="fix">✍️ Corectează-mi textul</button>
      <button data-a="clear" class="ghost">🗑 Șterge discuția</button>
    </div>
    <div id="chat" class="chat">${chat.length ? chat.map(bubble).join('') : '<div class="muted center">Întreabă orice despre engleză sau alege o acțiune de mai sus.</div>'}</div>
    <div class="composer">
      <div class="row"><textarea id="msg" rows="2" placeholder="Scrie (în română sau engleză)…" autocapitalize="sentences"></textarea>${micBtn('tmic', '🎤')}<button id="send" class="primary">➤</button></div>
    </div>`;
  const box = $('#chat');
  box.scrollTop = box.scrollHeight;
  setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 50);
  const msg = $('#msg'); micInto('tmic', msg);
  $('#send').onclick = () => { const t = msg.value.trim(); if (t) { msg.value = ''; send(t); } };
  $$('.quick button').forEach((b) => b.onclick = () => action(b.dataset.a));
}
Teacher.tab = 'ai';
function bubble(m) {
  return `<div class="msg ${m.role}">${m.role === 'assistant' ? md(m.content) : esc(m.content).replace(/\n/g, '<br>')}</div>`;
}
async function send(text, { hidden = false } = {}) {
  const s = St.S(); const tok = navToken;
  s.ai.chat.push({ role: 'user', content: text, hidden });
  if (s.ai.chat.length > 60) s.ai.chat.splice(0, s.ai.chat.length - 60);
  St.today().steps.ai = 1; St.save();
  const box = $('#chat');
  if (box) {
    if (!hidden) box.insertAdjacentHTML('beforeend', bubble({ role: 'user', content: text }));
    box.insertAdjacentHTML('beforeend', '<div class="msg assistant typing" id="typing">…</div>');
    window.scrollTo(0, document.body.scrollHeight);
  }
  try {
    const msgs = s.ai.chat.slice(-16).map((m) => ({ role: m.role, content: m.content }));
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    const reply = await AI.ask(AI.teacherSystem({ level: currentLevel(), summary: progressSummary(), variant: VARIANT, domains: activeDomains().map((d) => d.name) }), msgs);
    s.ai.chat.push({ role: 'assistant', content: reply }); St.save();
    if (tok === navToken) { $('#typing')?.remove(); $('#chat').insertAdjacentHTML('beforeend', bubble({ role: 'assistant', content: reply })); window.scrollTo(0, document.body.scrollHeight); }
  } catch (e) {
    s.ai.chat.pop(); St.save();
    if (tok === navToken) { $('#typing')?.remove(); $('#chat').insertAdjacentHTML('beforeend', `<div class="msg err">⚠️ ${esc(e.message)}</div>`); }
  }
}
async function action(a) {
  const s = St.S();
  if (a === 'clear') { if (confirm('Ștergi discuția?')) { s.ai.chat = []; St.save(); draw(); } return; }
  if (a === 'analyze') return send('Analizează-mi progresul (vezi contextul din aplicație): ce merge bine, ce e slab și de ce, apoi dă-mi un plan concret pentru următoarele 3 zile (1,5 ore pe zi). Explică pe scurt regula la care greșesc cel mai des, cu exemple.');
  if (a.startsWith('conv:')) { const d = DOM[a.slice(5)]; return send(`Hai să facem o conversație scrisă în engleză despre ${d ? `munca în domeniul „${d.name}” (${d.sub})` : 'muncă (program, ședințe, colegi, sarcini)'}, la nivelul meu. Tu începi cu o întrebare simplă. După fiecare răspuns al meu: 1) corectează-mi greșelile (pe scurt, în română), 2) apoi continuă conversația cu o nouă întrebare în engleză.`); }
  if (a === 'conv-day') return send('Hai să facem o conversație scrisă în engleză despre viața de zi cu zi (cumpărături, familie, timp liber, oraș), la nivelul meu. Tu începi cu o întrebare simplă. După fiecare răspuns al meu: 1) corectează-mi greșelile (pe scurt, în română), 2) apoi continuă conversația cu o nouă întrebare în engleză.');
  if (a === 'fix') { const m = $('#msg'); m.value = 'Corectează-mi textul și explică fiecare greșeală:\n'; m.focus(); return; }
  if (a === 'ex') return aiExercises();
}
async function aiExercises() {
  const tok = navToken;
  const box = $('#chat');
  box.insertAdjacentHTML('beforeend', '<div class="msg assistant typing" id="typing">Pregătesc exerciții pe greșelile tale…</div>');
  window.scrollTo(0, document.body.scrollHeight);
  let data;
  try {
    const prompt = `Creează 10 exerciții NOI de tastat, țintite pe punctele mele slabe și pe greșelile recente din context (nivel ${currentLevel()}). Variază tipurile: completare cu forma corectă a verbului (timpuri), traducere scurtă RO→EN, a/an/the, prepoziții, ordinea cuvintelor.
Răspunde DOAR cu JSON valid, fără alt text, în formatul:
{"exercises":[{"q":"instrucțiunea în română + propoziția în engleză cu ___ dacă e cazul","a":["răspunsul corect exact","altă variantă acceptată"],"hint":"indiciu scurt","ex":"explicația regulii în română, 1-2 propoziții","topic":"numele regulii"}]}
Răspunsurile trebuie să fie scurte (1–6 cuvinte) și să se poată verifica exact.`;
    const txt = await AI.ask(AI.teacherSystem({ level: currentLevel(), summary: progressSummary(), variant: VARIANT, domains: activeDomains().map((d) => d.name) }), [{ role: 'user', content: prompt }], { json: true });
    data = AI.parseJSON(txt);
  } catch (e) {
    if (tok === navToken) { $('#typing')?.remove(); box.insertAdjacentHTML('beforeend', `<div class="msg err">⚠️ ${esc(e.message)}</div>`); }
    return;
  }
  const items = (data.exercises || []).filter((x) => x.q && x.a).map((x) => ({
    t: 'type', rule: 'ai', tag: x.topic ? `AI · ${x.topic}` : 'Profesor AI',
    q: esc(x.q).replace(/___+/g, '_____'), a: Array.isArray(x.a) ? x.a.map(String) : [String(x.a)],
    hint: x.hint || '', ex: x.ex || '',
  }));
  if (!items.length || tok !== navToken) return;
  go(AiSession, items);
}
async function AiSession(items) {
  setTitle('Exerciții de la profesor');
  const tok = navToken;
  const sum = await runSession(tok, items, { label: 'Profesor AI' });
  const r = await endScreen(tok, sum, { title: 'Exerciții AI terminate', againItems: false, note: sum.mist.length ? 'Poți cere profesorului să-ți explice greșelile.' : '' });
  stack.pop();
  if (sum.mist.length) {
    const list = sum.mist.map((m) => `- ${strip(m.it.q)} → am scris „${m.given || '(nimic)'}”, corect „${m.it.a[0]}”`).join('\n');
    root(Teacher);
    send(`Am făcut exercițiile tale: ${sum.ok + sum.almost}/${sum.total} corecte. Greșelile mele:\n${list}\nExplică-mi pe scurt fiecare greșeală și dă-mi încă 3 exemple pentru regula cea mai problematică.`);
  } else root(Teacher);
  return r;
}

// ---------------------------------------------------------------- STATISTICI
function aggAcc(match) {
  let ok = 0, n = 0;
  for (const [r, x] of Object.entries(St.S().rules)) if (match(r)) { ok += x.hist.reduce((a, b) => a + b, 0); n += x.hist.length; }
  return n ? ok / n : null;
}
const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const pct = (x) => (x === null || x === undefined ? '—' : Math.round(x * 100) + '%');
function skillProfile() {
  const s = St.S(); const c = s.cards;
  const learned = Gen.learnedWords();
  const cs = learned.map((w) => c[w.id]).filter(Boolean);
  const reps = cs.reduce((a, x) => a + (x.reps || 0), 0), lapses = cs.reduce((a, x) => a + (x.lapses || 0), 0);
  const solid = cs.filter((x) => x.known || (x.s || 0) >= 21).length;
  const retention = reps ? Math.max(0, 1 - lapses / reps) : null;
  const vocab = learned.length ? (retention === null ? solid / learned.length : 0.6 * retention + 0.4 * (solid / learned.length)) : null;
  const tx = Object.values(s.texts || {});
  const exams = s.exams || [];
  const exSec = (k) => exams.slice(-3).map((e) => e.sec?.[k]).filter((v) => typeof v === 'number').map((v) => v / 100);
  const read = avg([...tx.map((t) => t.read).filter((v) => v !== undefined), ...exSec('reading')]);
  const listen = avg([...tx.map((t) => t.listen).filter((v) => v !== undefined), ...exSec('listening')]);
  const dict = avg(tx.map((t) => t.dict).filter((v) => v !== undefined));
  const wr = Object.values(s.writing || {}).filter((w) => typeof w.last === 'number');
  const write = avg([...wr.map((w) => w.last / 100), ...exSec('writing')]);
  const lesDone = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
  const gram = aggAcc((r) => !!LESSON[r]) ?? avg(Object.values(s.lessons).map((l) => l.best));
  const iv = irvStats();
  const verbs = aggAcc((r) => r === 'iv' || r.startsWith('tp:') || r === 'gen-conj');
  return [
    { k: 'vocab', ic: '📚', name: 'Vocabular', v: vocab, d: `${learned.length} învățate · ${solid} solide${retention !== null ? ` · rețineri ${pct(retention)}` : ''}`, go: () => go(VocabReview) },
    { k: 'gram', ic: '🧩', name: 'Gramatică', v: gram, d: `${lesDone}/${LESSONS.length} lecții`, go: () => go(GrammarList) },
    { k: 'verbs', ic: '🔤', name: 'Verbe și timpuri', v: verbs, d: `${iv.mastered}/${IRREG.length} verbe neregulate stăpânite`, go: () => go(IrregHub) },
    { k: 'pv', ic: '🧲', name: 'Phrasal verbs', v: aggAcc((r) => r === 'pv'), d: 'acuratețe recentă', go: () => go(PhrasalTrainer) },
    { k: 'col', ic: '🔗', name: 'Colocații', v: aggAcc((r) => r === 'co'), d: `${COLLOCATIONS.filter((x) => c[x.id]?.reps).length}/${COLLOCATIONS.length} exersate`, go: () => go(ColHub) },
    { k: 'mini', ic: '🎯', name: 'Articole și prepoziții', v: aggAcc((r) => r.startsWith('mini:') || r === 'gen-art'), d: 'a/an/the · in/on/at · ordinea adjectivelor', go: () => go(MiniHub) },
    { k: 'read', ic: '📖', name: 'Citire', v: read, d: `${tx.filter((t) => t.read !== undefined).length} texte citite`, go: () => go(TextList) },
    { k: 'listen', ic: '🎧', name: 'Ascultare', v: listen, d: `${tx.filter((t) => t.listen !== undefined).length} texte ascultate`, go: () => go(TextList) },
    { k: 'dict', ic: '✍️', name: 'Dictare', v: dict, d: `${tx.filter((t) => t.dict !== undefined).length} dictări`, go: () => go(TextList) },
    { k: 'write', ic: '📝', name: 'Scriere', v: write, d: `${wr.length} texte evaluate`, go: () => go(WritingList) },
    { k: 'pron', ic: '🗣️', name: 'Auz și pronunție', v: aggAcc((r) => r === 'mp' || r === 'ms' || r.startsWith('pr:')), d: 'perechi minimale', go: () => go(PronHub) },
    { k: 'trap', ic: '🪤', name: 'Capcane RO→EN', v: aggAcc((r) => r === 'ff' || r.startsWith('tr:')), d: 'falși prieteni și greșeli tipice', go: () => go(TrapHub) },
  ];
}
function levelProgress() {
  const s = St.S(); const lset = new Set(Gen.learnedWords().map((w) => w.id));
  return LEVEL_ORDER.map((lv) => {
    const ws = WORDS.filter((w) => w.level === lv && wordOn(w)); const ls = LESSONS.filter((l) => l.level === lv);
    const ts = TEXTS.filter((t) => t.level === lv); const chs = CHAPTERS.filter((c) => c.level === lv);
    const parts = [
      ['📚', ws.filter((w) => lset.has(w.id)).length, ws.length], ['📘', ls.filter((l) => s.lessons[l.id]?.done).length, ls.length],
      ['📰', ts.filter((t) => Object.keys(txStat(t.id)).some((k) => k !== 't')).length, ts.length], ['🏁', chs.filter((c) => (s.chapters?.[c.id]?.best || 0) >= 0.8).length, chs.length],
    ].filter((p) => p[2]);
    const w = [0.45, 0.3, 0.1, 0.15];
    const tot = parts.reduce((a, p, i) => a + w[i] * (p[1] / p[2]), 0) / parts.reduce((a, p, i) => a + w[i], 0);
    return { lv, parts, tot };
  });
}
function streakBest() {
  const ks = Object.keys(St.S().days).filter((k) => St.isActive(St.S().days[k])).sort();
  let best = 0, cur = 0, prev = null;
  for (const k of ks) { const d = new Date(k + 'T12:00:00'); cur = prev && (d - prev) / 864e5 < 1.5 ? cur + 1 : 1; best = Math.max(best, cur); prev = d; }
  return best;
}
const barCls = (v) => (v === null ? 'none' : v < 0.6 ? 'bad' : v < 0.85 ? 'mid' : '');
function Stats() {
  setTitle('Progres');
  const s = St.S(); const c = s.cards;
  const day = (i) => { const d = new Date(); d.setDate(d.getDate() - i); const k = St.dayKey(d.getTime()); return { k, d, x: s.days[k] || { time: 0, rev: 0, ok: 0, bad: 0 } }; };
  const days = []; for (let i = 6; i >= 0; i--) days.push(day(i));
  const maxT = Math.max(30, ...days.map((d) => d.x.time / 60));
  const learned = Gen.learnedWords();
  const allDays = Object.values(s.days);
  const totalMin = Math.round(allDays.reduce((a, d) => a + (d.time || 0), 0) / 60);
  const activeDays = allDays.filter((d) => d.time >= 60).length;
  const week = days.reduce((a, d) => ({ t: a.t + d.x.time, ok: a.ok + (d.x.ok || 0), bad: a.bad + (d.x.bad || 0), nw: a.nw + (d.x.newc || 0) }), { t: 0, ok: 0, bad: 0, nw: 0 });
  const acc = week.ok + week.bad ? Math.round(100 * week.ok / (week.ok + week.bad)) : null;
  // săptămâni: acuratețe
  const weeks = [3, 2, 1, 0].map((w) => { let ok = 0, bad = 0, t = 0; for (let i = 0; i < 7; i++) { const x = day(w * 7 + i).x; ok += x.ok || 0; bad += x.bad || 0; t += x.time || 0; } return { w, a: ok + bad ? ok / (ok + bad) : null, t }; });
  // calendar 5 săptămâni
  const cal = []; for (let i = 34; i >= 0; i--) cal.push(day(i));
  const heat = (m) => (m <= 0 ? 0 : m < 10 ? 1 : m < 30 ? 2 : m < 60 ? 3 : 4);
  // prognoza repetărilor
  const now = Date.now(); const fc = Array.from({ length: 7 }, () => 0);
  for (const [id, cd] of Object.entries(c)) { if (!WORD[id] || cd.known || !cd.due) continue; const i = Math.max(0, Math.floor((cd.due - now) / 864e5) + 1); if (i < 7) fc[i]++; }
  const maxF = Math.max(5, ...fc);
  const sk = skillProfile(); const withData = sk.filter((x) => x.v !== null).sort((a, b) => b.v - a.v);
  const lp = levelProgress();
  const rules = Object.entries(s.rules).filter(([r]) => r !== 'ai').map(([rule, r]) => ({ rule, acc: r.hist.reduce((a, b) => a + b, 0) / Math.max(1, r.hist.length), n: r.n })).sort((a, b) => a.acc - b.acc);
  const weak = weakRules();
  const exams = (s.exams || []).slice(-6).reverse();
  view.innerHTML = `
    <div class="tiles stiles">
      <div class="tile"><span class="tn">🔥 ${St.streak()}</span>zile la rând · record ${streakBest()}</div>
      <div class="tile"><span class="tn">${totalMin >= 120 ? Math.round(totalMin / 6) / 10 + ' h' : totalMin + ' min'}</span>timp total · ${activeDays} zile active</div>
      <div class="tile"><span class="tn">${learned.length}</span>cuvinte învățate</div>
      <div class="tile"><span class="tn">${currentLevel()}</span>nivelul la care lucrezi</div>
    </div>
    <button class="step" id="rw"><span class="ic">🏅</span><span class="st"><b>Puncte și insigne</b><span class="muted">Nivelul ${St.levelOf(s.game.xp).n} · ⭐ ${s.game.xp} · ${Object.keys(s.game.badges).length} insigne · 🧊 ${s.game.freezes}</span></span><span class="chev">›</span></button>
    <div class="card"><h3>Profilul abilităților</h3>
      ${withData.length >= 2 ? `<p class="small">💪 Cel mai bine: <b>${withData[0].name}</b> (${pct(withData[0].v)}) · 🎯 De lucrat: <b>${withData[withData.length - 1].name}</b> (${pct(withData[withData.length - 1].v)})</p>` : '<p class="muted small">Profilul se completează pe măsură ce faci exerciții, texte și scriere.</p>'}
      ${sk.map((x) => `<div class="skill" data-sk="${x.k}"><div class="row-sb"><span>${x.ic} ${x.name}</span><b>${pct(x.v)}</b></div>
        <div class="bar"><div class="${barCls(x.v)}" style="width:${x.v === null ? 0 : Math.round(x.v * 100)}%"></div></div><div class="muted small">${x.v === null ? 'încă fără date' : esc(x.d)}</div></div>`).join('')}
      <p class="muted small">Atinge o abilitate ca s-o exersezi. Procentele reflectă rezultatele recente.</p></div>
    <div class="card"><h3>Progres pe niveluri</h3>
      ${lp.map((l) => `<div class="lvp"><div class="row-sb"><b>${l.lv}</b><span>${Math.round(l.tot * 100)}%${l.tot >= 0.8 ? ' ✅' : ''}</span></div>
        <div class="bar"><div class="${l.tot >= 0.8 ? '' : 'mid'}" style="width:${Math.round(l.tot * 100)}%"></div></div>
        <div class="muted small">${l.parts.map(([ic, a, b]) => `${ic} ${a}/${b}`).join(' · ')}</div></div>`).join('')}
      <p class="muted small">📚 cuvinte · 📘 lecții · 📰 texte · 🏁 teste de capitol trecute (≥ 80%)</p></div>
    <div class="card"><h3>Ultimele 7 zile (minute)</h3>
      <div class="chart">${days.map((d) => `<div class="col"><div class="colbar" style="height:${Math.round(100 * (d.x.time / 60) / maxT)}%"><span>${Math.round(d.x.time / 60)}</span></div><div class="muted small">${d.d.toLocaleDateString('ro-RO', { weekday: 'short' })}</div></div>`).join('')}</div>
      <h4>Ultimele 5 săptămâni</h4>
      <div class="heat">${cal.map((d) => `<i class="h${heat(d.x.time / 60)}" title="${d.k}: ${Math.round(d.x.time / 60)} min"></i>`).join('')}</div>
      <div class="muted small heatleg">mai puțin <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> mai mult</div></div>
    <div class="card"><h3>Acuratețea pe săptămâni</h3>
      <div class="chart small">${weeks.map((w) => `<div class="col"><div class="colbar ${barCls(w.a)}" style="height:${w.a === null ? 0 : Math.round(w.a * 100)}%"><span>${pct(w.a)}</span></div><div class="muted small">${w.w === 0 ? 'acum' : `−${w.w} săpt.`}</div></div>`).join('')}</div></div>
    <div class="card"><h3>Repetări în următoarele 7 zile</h3>
      <div class="chart small">${fc.map((n, i) => { const d = new Date(now + i * 864e5); return `<div class="col"><div class="colbar alt" style="height:${Math.round(100 * n / maxF)}%"><span>${n}</span></div><div class="muted small">${i === 0 ? 'azi' : d.toLocaleDateString('ro-RO', { weekday: 'short' })}</div></div>`; }).join('')}</div>
      <p class="muted small">Câte cuvinte îți vor cere repetare — planifică-ți timpul.</p></div>
    <div class="card"><h3>Raportul săptămânii</h3>
      <p>Timp: <b>${Math.round(week.t / 60)} min</b> · cuvinte noi: <b>${week.nw}</b> · exerciții corecte: <b>${acc !== null ? acc + '%' : '—'}</b></p>
      ${weak.length ? `<p>De lucrat: ${weak.slice(0, 3).map((w) => `<b>${esc(ruleTitle(w.rule))}</b> (${Math.round(w.acc * 100)}%)`).join(', ')}.</p>` : '<p>Nu ai puncte slabe clare — continuă așa!</p>'}
      ${leechWords().length ? `<p>Cuvinte care îți scapă: ${leechWords().slice(0, 10).map((w) => `<span class="say tapw" data-say="${esc(w.en)}">${esc(w.en)}</span>`).join(', ')}</p>` : ''}
      <div class="row"><button id="tg" class="primary">🎯 Antrenament țintit</button>${AI.configured() ? '<button id="ai" class="ghost">🧑‍🏫 Analiză AI</button>' : ''}</div>
    </div>
    ${exams.length ? `<div class="card"><h3>Simulări de examen</h3>${exams.map((e) => `<div class="row-line"><span>${e.level} · ${new Date(e.date).toLocaleDateString('ro-RO')}</span><b class="${e.pass ? 'okc' : 'badc'}">${e.total}% ${e.pass ? '✅' : '❌'}</b></div>`).join('')}</div>` : ''}
    <details class="card"><summary><b>Stăpânirea regulilor</b> <span class="muted small">(${rules.length})</span></summary>
      ${rules.length ? rules.map((r) => `<div class="rule" data-r="${esc(r.rule)}"><div class="row-sb"><span>${esc(ruleTitle(r.rule))}</span><b>${Math.round(r.acc * 100)}%</b></div>
        <div class="bar"><div class="${r.acc < 0.6 ? 'bad' : r.acc < 0.85 ? 'mid' : ''}" style="width:${Math.round(r.acc * 100)}%"></div></div></div>`).join('') + '<p class="muted small">Atinge o regulă ca să o exersezi.</p>' : '<p class="muted">Apare după primele exerciții.</p>'}
    </details>
    <details class="card"><summary><b>Greșeli recente</b></summary>
      ${s.mistakes.slice(0, 15).map((m) => `<div class="mist"><div class="muted small">${esc(ruleTitle(m.rule))}</div><div>${esc(m.q)}</div><div><s>${esc(m.given)}</s> → <b>${esc(m.exp)}</b></div></div>`).join('') || '<p class="muted">Nicio greșeală încă.</p>'}
    </details>`;
  $('#tg').onclick = () => go(Targeted, null);
  $('#rw').onclick = () => go(Rewards);
  const ai = $('#ai'); if (ai) ai.onclick = () => { root(Teacher); action('analyze'); };
  $$('.rule').forEach((r) => r.onclick = () => go(Targeted, r.dataset.r));
  $$('.skill').forEach((el) => el.onclick = () => sk.find((x) => x.k === el.dataset.sk).go());
  $$('.tapw').forEach((el) => el.onclick = () => say(el.dataset.say));
}
Stats.tab = 'stats';

function Settings(restoredText = null) {
  setTitle('Setări');
  const st = St.settings();
  view.innerHTML = `
    <button class="step" id="about"><span class="ic">ℹ️</span><span class="st"><b>Despre aplicație</b><span class="muted">cum o folosești, testul de plasare, sugestii și contact</span></span><span class="chev">›</span></button>
    <div class="card form">
      <h3>Învățare</h3>
      <label>Cuvinte noi pe zi <input id="npd" type="number" min="5" max="80" value="${st.newPerDay}"></label>
      <label class="chk"><input id="ipa" type="checkbox" ${st.ipa !== false ? 'checked' : ''}> Arată transcrierea fonetică a cuvintelor, ca în dicționar: /ˈwɔːtə/</label>
      <label class="chk"><input id="smart" type="checkbox" ${st.smartNew !== false ? 'checked' : ''}> Mai puține cuvinte noi când am multe repetări (recomandat)</label>
            <label>Încep de la nivelul <select id="slev">${LEVEL_ORDER.filter((l) => LEVELS.find((x) => x.id === l)?.lessons).map((l) => `<option ${(st.startLevel || 'A1') === l ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>Engleza <select id="variant"><option value="GB" ${VARIANT === 'GB' ? 'selected' : ''}>🇬🇧 britanică (UK)</option><option value="US" ${VARIANT === 'US' ? 'selected' : ''}>🇺🇸 americană (US)</option></select></label>
      <p class="muted small">Schimbă vocea (en-GB / en-US) și ortografia afișată (colour / color, flat / apartment). La verificare sunt acceptate ambele variante.</p>
      <label>Modul de repetare a cuvintelor <select id="rmode">${REVIEW_MODES.map(([v, t]) => `<option value="${v}" ${(st.reviewMode || 'cards') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="cardopt">Direcția la repetare <select id="rdir"><option value="roen" ${(st.reviewDir || 'roen') === 'roen' ? 'selected' : ''}>RO → EN (vezi româna, spui engleza)</option><option value="enro" ${st.reviewDir === 'enro' ? 'selected' : ''}>EN → RO</option></select></label>
      <label>Exercițiul RO → EN la cuvinte noi <select id="nmode">
        <option value="ask" ${!st.newModeRemember ? 'selected' : ''}>Întreabă de fiecare dată</option>
        ${[['type', 'Tastare'], ['mc', 'Alegere multiplă'], ['sentence', 'Traducere propoziție'], ['mix', 'Mix']].map(([v, t]) => `<option value="${v}" ${st.newModeRemember && st.newMode === v ? 'selected' : ''}>${t}</option>`).join('')}
      </select></label>
      <label class="cardopt">Repetări puse ca tastare RO→EN <select id="tir">${[0, 20, 35, 50, 75].map((v) => `<option value="${v}" ${v === st.typingInReview ? 'selected' : ''}>${v}%</option>`).join('')}</select></label>
    </div>
    <div class="card form">
      <h3>Vocabular</h3>
      <p>📚 <b>General</b> <span class="muted small">— mereu inclus, pentru toată lumea</span></p>
      <p class="muted small">Bifează domeniile în care vrei și cuvinte de specialitate:</p>
      ${domChecks()}
      <label>Cât din cuvintele noi vine din domenii <select id="its">${[0, 15, 25, 35, 50].map((v) => `<option value="${v}" ${v === st.itShare ? 'selected' : ''}>${v ? v + '%' : 'după cele generale'}</option>`).join('')}</select></label>
      <p class="muted small">Dacă debifezi un domeniu, progresul se păstrează. Listele de cuvinte: Antrenament → Vocabular pe domenii.</p>
    </div>
    <div class="card form">
      <h3>Audio</h3>
      <label class="chk"><input id="aa" type="checkbox" ${st.autoAudio !== false ? 'checked' : ''}> Pronunție automată</label>
      <label>Viteză voce <select id="rate">${[0.6, 0.75, 0.9, 1.0, 1.1].map((v) => `<option value="${v}" ${v === st.ttsRate ? 'selected' : ''}>${v}×</option>`).join('')}</select></label>
      <label>Vocea 1 (dialoguri și testul de plasare) <select id="vA"><option value="">automat</option></select></label>
      <label>Vocea 2 în dialoguri <select id="vB"><option value="">automat</option></select></label>
      <div class="row"><button id="ttsd" class="ghost">🎭 Test dialog</button><button id="tts" class="ghost">🔊 Test engleză</button><button id="ttsro" class="ghost">🔊 Test română</button>${isNative ? '<button id="inst" class="ghost">Instalează voci</button>' : ''}</div>
      <p class="muted small">Dacă nu se aude nimic: Setări Android → Sistem → Limbi → Ieșire text-în-vorbire → descarcă limba engleză (${VARIANT === 'US' ? 'Statele Unite' : 'Regatul Unit'}) și limba română.</p>
    </div>
    <div class="card form">
      <h3>Profesor AI</h3>
      <label>Furnizor <select id="prov"><option value="claude" ${st.aiProvider === 'claude' ? 'selected' : ''}>Claude (Anthropic)</option><option value="gemini" ${st.aiProvider === 'gemini' ? 'selected' : ''}>Gemini (Google)</option></select></label>
      <label>Cheie API <input id="key" type="password" value="${esc(st.aiKey)}" placeholder="lipește cheia aici" autocomplete="off"></label>
      <label>Model (opțional) <input id="model" value="${esc(st.aiModel)}" placeholder="${AI.DEFAULT_MODELS[st.aiProvider] || ''}" autocomplete="off"></label>
      <div class="row"><button id="aitest" class="ghost">Testează conexiunea</button></div>
      <div id="aires" class="muted small"></div>
      <p class="muted small">Cheia rămâne doar pe telefon (în datele aplicației).</p>
    </div>
    <div class="card form">
      <h3>Planul și reamintirea zilnică</h3>
      <label>Unde sau după ce înveți <input id="pwh" type="text" maxlength="60" value="${esc(st.planWhere || '')}" placeholder="ex.: în autobuz, după cină"></label>
      <label>Ora <select id="remh">${HOURS_DAY.map((h) => `<option value="${h}" ${h === (st.remindHour ?? 19) ? 'selected' : ''}>${h}:00</option>`).join('')}</select></label>
      ${isNative ? `<label class="chk"><input id="rem" type="checkbox" ${st.remind ? 'checked' : ''}> Trimite-mi o notificare dacă n-am învățat azi</label>
      <p class="muted small" id="remres"></p>` : '<p class="muted small">Reamintirile sunt disponibile în aplicația Android.</p>'}
    </div>
    <div class="card form">
      <h3>Backup progres</h3>
      <p class="muted small">Backup-ul include tot istoricul învățării: cuvintele și repetările lor, lecțiile, testele, greșelile, statisticile pe zile, ⭐ ${St.S().game.xp} puncte, seria, protecțiile 🧊 și insignele.</p>
      <div class="row"><button id="exp" class="primary">💾 Salvează în fișier</button><button id="imp" class="ghost">📂 Restaurează din fișier</button></div>
      <div id="bkres"></div>
      <p class="muted small">Alegi unde se salvează: pe telefon sau în Google Drive. Pe un telefon nou, instalezi aplicația și alegi același fișier. Cheia Profesorului AI nu se pune în fișier.</p>
      <details><summary class="muted small">Am un backup vechi, copiat ca text</summary>
        <textarea id="bk" rows="4" placeholder="Lipește aici textul"></textarea>
        <button id="impt" class="ghost wide">Restaurează din text</button></details>
      <button id="reset" class="danger wide">Șterge tot progresul</button>
    </div>
    <div id="lookset"></div>
    <p class="muted small center">VV English ${APP_VERSION} · ${VARIANT === 'US' ? '🇺🇸 US' : '🇬🇧 UK'} · ${WORDS.length} cuvinte · ${LESSONS.length} lecții · ${Object.keys(GITEM).length} exerciții de gramatică</p>`;
  const num = (v, d) => (isNaN(+v) ? d : +v);
  $('#ipa').onchange = (e) => { st.ipa = e.target.checked; St.save(); };
  $('#smart').onchange = (e) => { st.smartNew = e.target.checked; St.save(); };
  $('#npd').onchange = (e) => { st.newPerDay = Math.max(5, Math.min(80, num(e.target.value, 20))); St.save(); };
  $('#its').onchange = (e) => { st.itShare = +e.target.value; St.save(); };
  bindDomChecks();
  lookCard($('#lookset'));
  $('#nmode').onchange = (e) => { const v = e.target.value; if (v === 'ask') st.newModeRemember = false; else { st.newMode = v; st.newModeRemember = true; } St.save(); };
  // direcția și procentul de tastare contează doar la cartonașe
  const cardOpts = () => $$('.cardopt').forEach((el) => { el.hidden = (st.reviewMode || 'cards') !== 'cards'; });
  $('#rmode').onchange = (e) => { st.reviewMode = e.target.value; St.save(); cardOpts(); };
  cardOpts();
  $('#rdir').onchange = (e) => { st.reviewDir = e.target.value; St.save(); };
  $('#variant').onchange = (e) => { st.variant = e.target.value; st.variantAsked = true; St.save(true); location.reload(); };
  $('#slev').onchange = (e) => { st.startLevel = e.target.value; St.save(); };
  $('#tir').onchange = (e) => { st.typingInReview = +e.target.value; St.save(); };
  $('#aa').onchange = (e) => { st.autoAudio = e.target.checked; St.save(); };
  $('#rate').onchange = (e) => { st.ttsRate = +e.target.value; St.save(); };
  $('#tts').onclick = () => say('Hello! I am learning English. Nice to meet you.', 'en');
  englishVoices().then((vs) => { for (const [k, key] of [['vA', 'voiceA'], ['vB', 'voiceB']]) { const el = $('#' + k); if (!el) return;
    el.insertAdjacentHTML('beforeend', vs.map((v) => `<option value="${esc(v.name)}" ${st[key] === v.name ? 'selected' : ''}>${esc(v.name)}${v.local ? '' : ' (internet)'}</option>`).join(''));
    el.onchange = () => { st[key] = el.value; St.save(); const v = vs.find((x) => x.name === el.value); if (v) speakSeq([{ text: 'Hello, this is how I sound.', voice: v }]); }; } });
  $('#ttsro').onclick = () => { toldNoVoice = false; say('Bună ziua! Învăț limba engleză.', 'ro'); };
  $('#ttsd').onclick = () => say('Anna: Hello, how are you?\nBen: Fine, thanks. And you?\nAnna: I am very well, thank you!', 'en');
  const inst = $('#inst'); if (inst) inst.onclick = openVoiceInstall;
  $('#prov').onchange = (e) => { st.aiProvider = e.target.value; St.save(); $('#model').placeholder = AI.DEFAULT_MODELS[st.aiProvider]; };
  $('#key').onchange = (e) => { st.aiKey = e.target.value.trim(); St.save(); };
  $('#model').onchange = (e) => { st.aiModel = e.target.value.trim(); St.save(); };
  $('#aitest').onclick = async () => {
    st.aiKey = $('#key').value.trim(); st.aiModel = $('#model').value.trim(); St.save();
    $('#aires').textContent = 'Se testează…';
    try { const r = await AI.ask('Răspunde foarte scurt.', [{ role: 'user', content: 'Spune „Hello!” și nimic altceva.' }], { maxTokens: 50 }); $('#aires').textContent = '✅ Funcționează: ' + r.slice(0, 80); }
    catch (e) { $('#aires').textContent = '❌ ' + e.message; }
  };
  const bkMsg = (t) => { const el = $('#bkres'); if (el) el.textContent = t; };
  $('#exp').onclick = async (e) => {
    const b = e.currentTarget; const name = St.backupName(); b.disabled = true;
    try { bkMsg(await saveFile(name, St.exportData(APP_VERSION)) ? `✅ Backup salvat: ${name}` : 'Backupul nu a fost salvat.'); }
    catch (err) { bkMsg('❌ ' + err.message); }
    b.disabled = false;
  };
  // Confirmarea apare în pagină, sub butoane: ce e în fișier, ce e acum, apoi înlocuirea.
  const restore = (txt) => {
    let b; try { b = St.readBackup(txt); } catch (err) { bkMsg('❌ ' + err.message); return; }
    const cur = St.S(); const line = (w, xp, d) => `${count(w, 'cuvânt', 'cuvinte')}, ${count(xp, 'punct', 'puncte')}, ${count(d, 'zi', 'zile')} de învățare`;
    $('#bkres').innerHTML = `<div class="tip"><p><b>Backup${b.savedAt ? ' din ' + new Date(b.savedAt).toLocaleString('ro-RO', { dateStyle: 'long', timeStyle: 'short' }) : ''}</b><br>${line(b.words, b.xp, b.days)}</p>
      <p><b>Acum în aplicație</b><br>${line(Object.keys(cur.cards).length, cur.game.xp, Object.values(cur.days).filter(St.isActive).length)}</p>
      <p>Progresul de acum va fi înlocuit cu cel din backup.</p>
      <button id="bkyes" class="primary wide">Restaurează backupul</button><button id="bkno" class="ghost wide">Renunță</button></div>`;
    $('#bkres').scrollIntoView({ block: 'center' });
    $('#bkno').onclick = () => bkMsg('Nu s-a schimbat nimic.');
    $('#bkyes').onclick = () => {
      try { St.importData(txt); } catch (err) { bkMsg('❌ ' + err.message); return; }
      sessionStorage.setItem('restored', '1'); location.reload(); // repornire: varianta UK/US și reamintirile vin din backup
    };
  };
  $('#imp').onclick = async (e) => {
    const b = e.currentTarget; b.disabled = true; bkMsg('Alege fișierul VV-English-backup-….json');
    try { const t = await openFile(); if (t === null) bkMsg('Nu ai ales niciun fișier.'); else restore(t); }
    catch (err) { bkMsg('❌ ' + err.message); }
    b.disabled = false;
  };
  if (restoredText) restore(restoredText);
  $('#impt').onclick = () => { const t = $('#bk').value.trim(); if (t) restore(t); else bkMsg('Lipește întâi textul backupului.'); };
  const rem = $('#rem');
  if (rem) {
    rem.onchange = async () => {
      if (rem.checked && !(await reminderPermission())) { rem.checked = false; $('#remres').textContent = '❌ Permite notificările pentru aplicație în setările telefonului.'; return; }
      st.remind = rem.checked; St.save();
      if (st.remind) { rescheduleReminders(); $('#remres').textContent = `✅ Reamintire zilnică la ${st.remindHour ?? 19}:00 (doar în zilele în care n-ai învățat încă).`; }
      else { scheduleReminders({ off: true }); $('#remres').textContent = 'Reamintirile sunt oprite.'; }
    };
  }
  $('#remh').onchange = (e) => { st.remindHour = +e.target.value; st.planOn = true; St.save(); rescheduleReminders(); };
  $('#pwh').oninput = (e) => { st.planWhere = e.target.value.trim(); st.planOn = true; St.save(); };
  $('#about').onclick = () => go(About);
  $('#reset').onclick = () => { if (confirm('Sigur ștergi TOT progresul? Nu se poate anula.') && confirm('Ultima confirmare: ștergi tot?')) { St.resetAll(); root(Home); } };
}

// ---------------------------------------------------------------- VORBIRE
// microfon: buton care ascultă o replică și o trimite mai departe (variantele recunoscute)
function micBtn(id, label = '🎤 Vorbește') { return canListen() ? `<button id="${id}" class="ghost mic">${label}</button>` : ''; }
function bindMic(id, onText) {
  const b = $('#' + id); if (!b) return;
  const lab = b.innerHTML;
  b.onclick = async () => {
    if (b.classList.contains('rec')) { stopListening(); return; }
    stopSpeech(); b.classList.add('rec'); b.innerHTML = '⏺ Te ascult… (atinge = stop)';
    try { const m = await listen(); if (!m.length) toast('Nu te-am auzit. Încearcă din nou.'); else if (b.isConnected) onText(m); }
    catch (e) { toast('🎤 ' + e.message); }
    b.classList.remove('rec'); b.innerHTML = lab;
  };
}
// adaugă textul dictat într-un câmp
function micInto(id, ta) { bindMic(id, (m) => { const v = ta.value.trim(); ta.value = (v ? v + ' ' : '') + m[0].charAt(0).toUpperCase() + m[0].slice(1); ta.dispatchEvent(new Event('input')); ta.focus(); }); }
function spStat() { return St.S().speak || (St.S().speak = {}); }
function SpeakHub() {
  setTitle('Vorbire');
  const s = spStat(); const ai = AI.configured();
  const lvl = currentLevel();
  view.innerHTML = `<p class="muted small">Vorbirea se învață vorbind. Spune totul <b>cu voce tare</b>, chiar și când scrii răspunsul.</p>
    ${practiceRow('dsp', '🗣️', 'Vorbirea de azi', 'repeți 4 propoziții, te înregistrezi, răspunzi la o întrebare · 3–5 min')}
    ${practiceRow('orl', '🎤', 'Întrebări orale pe capitole', `${Object.keys(oralStat()).length}/${CHAPTERS.reduce((n, c) => n + c.oral.length, 0)} · cu răspuns-model`)}
    ${practiceRow('dlg', '🎭', 'Joacă un rol într-un dialog', `${TEXTS.filter((t) => dialogLines(t.en)).length} dialoguri · telefonul e partenerul tău`)}
    <h3 class="sec">🔁 Shadowing</h3>
    <div class="card"><p class="small">Asculți o propoziție, o repeți imediat cu voce tare, te înregistrezi și te compari cu modelul. Telefonul îți arată și ce cuvinte a înțeles.</p>
      <div class="chips lvchips">${LEVEL_ORDER.map((l) => `<button class="chip ${l === lvl ? 'on' : ''}" data-sh="${l}">${l}</button>`).join('')}</div>
      <p class="muted small">${s.shadow ? `${s.shadow} propoziții repetate până acum` : 'Alege nivelul ca să începi (10 propoziții).'}${s.said ? ` · ${s.said} verificate cu microfonul` : ''}</p>
      ${canListen() ? '' : '<p class="muted small">🎤 Verificarea cu microfonul funcționează în aplicația Android (sau în Chrome).</p>'}</div>
    ${ROLEPLAYS.length ? `<h3 class="sec">🎭 Role-play cu Profesorul AI</h3>
    ${ai ? '' : '<p class="muted small">Necesită cheia API (Setări → Profesor AI). Fără ea poți vedea situațiile și frazele utile.</p>'}` : ''}
    ${ROLEPLAYS.map((r) => `<button class="step" data-rp="${r.id}"><span class="ic">${r.icon}</span><span class="st"><b>${r.level} · ${esc(r.title)}</b><span class="muted">${s[r.id] ? `cel mai bun: ${s[r.id].best}%` : esc(r.goals.length + ' obiective')}</span></span><span class="chev">›</span></button>`).join('')}
    ${SPEAKING.length ? '<h3 class="sec">🎓 Examen oral (Cambridge Speaking)</h3>' : ''}
    ${SPEAKING.map((t) => `<button class="step" data-sp="${t.id}"><span class="ic">${t.level}</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${esc(t.teil)}${s[t.id] ? ` · ${s[t.id].best !== undefined ? `cel mai bun: ${s[t.id].best}%` : 'exersat'}` : ''}</span></span><span class="chev">›</span></button>`).join('')}`;
  $('#dsp').onclick = () => go(DailySpeak); $('#orl').onclick = () => go(OralHub); $('#dlg').onclick = () => go(DialogHub);
  $$('[data-sh]').forEach((b) => b.onclick = () => go(ShadowRun, b.dataset.sh));
  $$('[data-rp]').forEach((b) => b.onclick = () => go(RolePlay, b.dataset.rp));
  $$('[data-sp]').forEach((b) => b.onclick = () => go(SpeakTask, b.dataset.sp));
}
SpeakHub.tab = 'cards';

function shadowPool(level, chId) {
  const out = [];
  for (const t of TEXTS.filter((x) => x.level === level && (!chId || x.ch === chId))) {
    const ro = plainLines(t.ro).flatMap(sentences);
    plainLines(t.en).flatMap(sentences).forEach((s, i) => { const x = s.trim(); const n = x.split(/\s+/).length; if (n >= 4 && n <= 16 && !/[„“"]/.test(x)) out.push({ en: x, ro: (ro[i] || '').trim() }); });
  }
  for (const ch of CHAPTERS.filter((c) => c.level === level && (!chId || c.id === chId))) for (const p of ch.phrases || []) if (!/…/.test(p.en) && p.en.split(/\s+/).length >= 3) out.push({ en: p.en, ro: p.ro });
  return out;
}
// O propoziție de repetat: ascultă → repetă → înregistrează-te → vezi greșelile. Întoarce 1–3 (greu / bine / ușor).
function shadowStep(tok, it, prog) {
  say(it.en);
  return screen(tok, `${progressHTML(prog)}
      <div class="card center"><div class="tag">Ascultă → repetă cu voce tare</div>
        <div class="row playbar"><button class="primary say" data-say="${esc(it.en)}">▶ Din nou</button><button class="ghost say" data-say="${esc(it.en)}" data-rate="0.6">🐢</button><button class="ghost say" data-say="${esc(it.en)}" data-rate="1.15">⚡</button></div>
        <p class="muted small">Ascultă fără să citești și repetă imediat, imitând melodia. Apoi înregistrează-te: te poți asculta și vezi ce s-a înțeles.</p>
        <button id="show" class="linkbtn">👁 Arată textul</button>
        <div id="txt" hidden><p class="big">${esc(it.en)}</p><p class="muted">${esc(it.ro)}</p></div>
        <div id="vb"></div></div>
      <p class="center small">Cum a mers?</p>
      <div class="rate r3c"><button class="r1" data-r="1">😕 Greu</button><button class="r3" data-r="2">🙂 Bine</button><button class="r4" data-r="3">😎 Ușor</button></div>`, (done) => {
    const reveal = () => { $('#txt').hidden = false; $('#show')?.remove(); };
    $('#show').onclick = reveal;
    voiceBox($('#vb'), { text: it.en, onHeard: reveal });
    $$('[data-r]').forEach((b) => b.onclick = () => { St.addXP(1); spStat().shadow = (spStat().shadow || 0) + 1; done(+b.dataset.r); });
  });
}
async function ShadowRun(level) {
  setTitle(`🔁 Shadowing ${level}`); const tok = navToken;
  const items = shuffle(shadowPool(level)).slice(0, 10);
  let good = 0;
  for (let i = 0; i < items.length; i++) if (await shadowStep(tok, items[i], { i, n: items.length, label: 'Shadowing' }) >= 2) good++;
  St.bonusOnce('shadow', 10, 'shadowing'); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🗣️</div><h2>Shadowing gata</h2><p>${good}/${items.length} propoziții ți-au ieșit bine.</p>
    <p class="muted small">Sfat: repetă aceleași propoziții și mâine — fluența vine din repetiție.</p><div class="xpwin">⭐ +${items.length + 10} puncte</div></div>
    <button id="fin" class="primary wide">Gata</button>`, (d) => { $('#fin').onclick = d; });
  back();
}
ShadowRun.tab = 'cards';

// ---- microfonul: te înregistrezi, te asculți și vezi ce a înțeles telefonul, cu greșelile marcate
const micMsg = (e) => (/denied|notallowed|permission/i.test(`${e?.name} ${e?.message}`) ? 'Permite accesul la microfon în setările telefonului.' : /notfound/i.test(String(e?.name)) ? 'Nu găsesc niciun microfon.' : e?.message || 'Microfonul nu merge.');
// ce s-a recunoscut (cuvintele greșite cu roșu) și, dacă diferă, propoziția corectă cu ce a lipsit
function heardHTML(r) {
  const pct = Math.round(r.score * 100); const perfect = r.score === 1;
  const verdict = perfect ? '🏆 Perfect' : pct >= 80 ? '✅ Aproape perfect' : pct >= 50 ? '🟡 Înțeles pe jumătate' : '❌ Greu de înțeles';
  return `<p><b class="${pct >= 80 ? 'okc' : pct >= 50 ? '' : 'badc'}">${verdict} · ${pct}%</b></p>
    <p class="muted">Ce s-a înțeles:</p><p class="heard" data-h="said">${r.said.map((w) => `<span class="${w.ok ? 'okc' : 'miss'}">${esc(w.w)}</span>`).join(' ')}</p>
    ${perfect ? '' : `<p class="muted">Corect (atinge un cuvânt subliniat ca să-l auzi):</p><p class="heard" data-h="model">${r.words.map((w) => (w.ok ? esc(w.w) : `<span class="miss say" data-say="${esc(w.w.replace(/[^\p{L}\d-]/gu, ''))}">${esc(w.w)}</span>`)).join(' ')}</p>`}`;
}
function voiceBox(el, { text = '', onHeard } = {}) {
  let url = null, on = false, turn = 0;
  const check = !!text && canListen();
  el.className = 'vbox';
  el.innerHTML = `<div class="row">${canRecord() ? '<button class="ghost" data-v="rec">🎙 Înregistrează-te</button>' : ''}<button class="ghost" data-v="me" hidden>▶ Ascultă-te</button></div><div class="vres small"></div>`;
  const b = (k) => $(`[data-v="${k}"]`, el); const res = $('.vres', el);
  const rb = b('rec');
  const show = (heard) => {
    if (!heard.length) { res.innerHTML = '<p>Nu am înțeles nimic. Vorbește mai aproape de telefon și încearcă din nou.</p>'; return; }
    const r = compareSpeech(text, heard);
    const s = spStat(); s.said = (s.said || 0) + 1; St.save();
    res.innerHTML = heardHTML(r);
    if (onHeard) onHeard(r);
  };
  // telefoane cu Android sub 13: recunoașterea cere să mai spui o dată propoziția
  const live = () => {
    res.innerHTML = '<p>Telefonul acesta nu poate verifica înregistrarea. Mai spune propoziția o dată, ca să vezi greșelile.</p><button class="ghost wide" data-v="ear">👂 Spune-o pentru verificare</button>';
    const eb = b('ear');
    eb.onclick = async () => {
      if (eb.classList.contains('recording')) { stopListening(); return; }
      const my = ++turn;
      eb.classList.add('recording'); eb.textContent = '👂 Vorbește acum…';
      try { const heard = await listen(); if (el.isConnected && my === turn) show(heard); }
      catch (e) { if (el.isConnected && my === turn) res.innerHTML = `<p>⚠️ ${esc(e.message)}</p>`; }
    };
  };
  const verify = async () => {
    const my = turn; res.innerHTML = '<p class="muted">⏳ Verific ce ai spus…</p>';
    try {
      const heard = await checkRecording((h) => compareSpeech(text, h).score === 1);
      if (!el.isConnected || my !== turn) return;
      if (heard) show(heard); else live();
    } catch (e) { if (el.isConnected && my === turn) res.innerHTML = `<p>⚠️ ${esc(e.message)}</p>`; }
  };
  if (rb) rb.onclick = async () => {
    rb.disabled = true;
    try {
      if (!on) {
        turn++; stopListening(); res.innerHTML = '';
        await startRecording({ check }); if (!el.isConnected) { stopRecording(); return; }
        on = true; b('me').hidden = true; rb.textContent = '⏹ Oprește'; rb.classList.add('recording');
      } else {
        url = await stopRecording(); on = false; rb.textContent = '🎙 Din nou'; rb.classList.remove('recording');
        if (url) { b('me').hidden = false; if (check) verify(); else playRecording(url); }
      }
    } catch (e) { on = false; rb.textContent = '🎙 Înregistrează-te'; rb.classList.remove('recording'); toast('⚠️ ' + micMsg(e)); }
    rb.disabled = false;
  };
  b('me').onclick = () => { if (url) { stopSpeech(); playRecording(url); } };
  return { url: () => url };
}
// ---- întrebări orale pe tema capitolului
const curChapter = () => CHAPTERS.find((c) => LEVEL_ORDER.indexOf(c.level) >= startIdx() && chPct(c) < 0.8) || CHAPTERS.find((c) => chPct(c) < 0.8) || CHAPTERS[CHAPTERS.length - 1];
const oralStat = () => spStat().oral || (spStat().oral = {});
const oralItems = (ch) => ch.oral.map((q, i) => ({ ...q, key: `${ch.id}:${i}` }));
function askOral(tok, q, prog) {
  say(q.en);
  return screen(tok, `${progressHTML(prog)}
    <div class="card"><div class="tag">Întrebare orală</div><p class="big say" data-say="${esc(q.en)}">${esc(q.en)} 🔊</p>
      <details class="small"><summary>Traducere</summary><p class="muted">${esc(q.ro)}</p></details>
      <p class="muted small">Gândește-te 15–20 de secunde, apoi răspunde cu voce tare, 30–60 de secunde. Nu scrie răspunsul înainte.</p>
      <div id="vb"></div></div>
    <button id="model" class="ghost wide">👁 Arată un răspuns bun</button><div id="mres"></div>
    <p class="center small">Cum a mers?</p>
    <div class="rate r3c"><button class="r1" data-r="1">😕 Greu</button><button class="r3" data-r="2">🙂 Bine</button><button class="r4" data-r="3">😎 Ușor</button></div>`, (done) => {
    voiceBox($('#vb'));
    $('#model').onclick = () => { $('#model').remove(); $('#mres').innerHTML = `<div class="card"><h3>Un răspuns bun</h3><p class="say" data-say="${esc(q.model)}">${esc(q.model)} 🔊</p><p class="muted small">Ce ai spus altfel? Ia o propoziție care îți place și mai spune o dată răspunsul.</p></div>`; };
    $$('[data-r]').forEach((b) => b.onclick = () => { const o = oralStat(); o[q.key] = { r: +b.dataset.r, t: Date.now() }; St.addXP(3); St.save(); done(+b.dataset.r); });
  });
}
async function OralRun(chId) {
  const ch = CHAPTER[chId]; setTitle(`🎤 ${ch.title}`); const tok = navToken; const qs = oralItems(ch);
  for (let i = 0; i < qs.length; i++) await askOral(tok, qs[i], { i, n: qs.length, label: 'Vorbire' });
  St.today().steps.speak = 1; St.save(); back();
}
OralRun.tab = 'cards';
function OralHub(lvArg) {
  setTitle('🎤 Întrebări orale'); const lv = lvArg || currentLevel(); const o = oralStat();
  view.innerHTML = `<p class="muted small">Câte două întrebări pe tema fiecărui capitol. Răspunzi cu voce tare, te asculți și compari cu un răspuns bun.</p>
    <div class="chips lvchips">${LEVEL_ORDER.map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l}</button>`).join('')}</div>
    ${CHAPTERS.filter((c) => c.level === lv).map((c) => { const n = oralItems(c).filter((q) => o[q.key]).length; return `<button class="step ${n === c.oral.length ? 'done' : ''}" data-or="${c.id}"><span class="ic">${c.icon}</span><span class="st"><b>${esc(c.title)}</b><span class="muted">${esc(c.oral[0].en)}</span></span><span class="muted small">${n}/${c.oral.length}</span></button>`; }).join('')}`;
  $$('[data-lv]').forEach((b) => b.onclick = () => OralHub(b.dataset.lv));
  $$('[data-or]').forEach((b) => b.onclick = () => go(OralRun, b.dataset.or));
}
OralHub.tab = 'cards';

// ---- vorbirea de azi: 4 propoziții repetate + o întrebare orală din capitolul curent (3–5 minute)
async function DailySpeak() {
  setTitle('🗣️ Vorbirea de azi'); const tok = navToken; const ch = curChapter();
  const own = shadowPool(ch.level, ch.id).filter((x) => x.en.split(/\s+/).length <= 12);
  const items = shuffle(own.length >= 4 ? own : shadowPool(ch.level)).slice(0, 4);
  const o = oralStat(); const age = (q) => (o[q.key] ? o[q.key].t + o[q.key].r * 864e5 * 5 : 0);
  const pool = CHAPTERS.filter((c) => c.idx <= ch.idx && c.level === ch.level).flatMap(oralItems);
  const q = oralItems(ch).find((x) => !o[x.key]) || pool.sort((a, b) => age(a) - age(b))[0];
  const n = items.length + 1;
  for (let i = 0; i < items.length; i++) await shadowStep(tok, items[i], { i, n, label: 'Repetă după model' });
  await askOral(tok, q, { i: n - 1, n, label: 'Răspunde liber' });
  St.today().steps.speak = 1; St.bonusOnce('dspeak', 10, 'vorbirea de azi'); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🗣️</div><h2>Ai vorbit engleză azi</h2><p class="muted">Câteva minute în fiecare zi fac mai mult decât o oră pe săptămână.</p></div>
    <button id="fin" class="primary wide">Gata</button>`, (d) => { $('#fin').onclick = d; });
  back();
}
DailySpeak.tab = 'home';

// ---- joacă un rol într-un dialog
async function DialogRole(id) {
  const t = TEXT[id]; setTitle(`🎭 ${t.title}`); const tok = navToken;
  const d = dialogLines(t.en); const ro = plainLines(t.ro); const names = [...new Set(d.map((l) => l.who))];
  const pick = await screen(tok, `<div class="card"><h2>${esc(t.title)}</h2><p>Telefonul spune celelalte replici, tu le spui pe ale tale.</p>
      <h4>Cine ești?</h4><div class="seg" id="who">${names.map((n, i) => `<button data-n="${i}" class="${i ? '' : 'on'}">${esc(n)}</button>`).join('')}</div>
      <h4>Ce vezi?</h4><div class="seg" id="mode"><button data-m="en" class="on">Replica în engleză</button><button data-m="ro">Doar traducerea</button></div></div>
    <button id="go" class="primary wide">▶ Începe</button>`, (done) => {
    let n = 0, m = 'en';
    $$('#who button').forEach((b) => b.onclick = () => { n = +b.dataset.n; $$('#who button').forEach((x) => x.classList.toggle('on', x === b)); });
    $$('#mode button').forEach((b) => b.onclick = () => { m = b.dataset.m; $$('#mode button').forEach((x) => x.classList.toggle('on', x === b)); });
    $('#go').onclick = () => done({ n, m });
  });
  const v = await dialogVoices(); const rate = St.settings().ttsRate || 0.9;
  const bub = (l, i) => `<div class="msg ${l.n === pick.n ? 'user' : 'assistant'}"><b class="small">${esc(l.who)}</b><br>${esc(l.text)} <span class="say" data-say="${esc(l.text)}">🔊</span><div class="small tr">${esc(ro[i] || '')}</div></div>`;
  let i = 0;
  while (i < d.length) {
    const from = i; while (i < d.length && d[i].n !== pick.n) i++;
    const heard = d.slice(from, i); const mine = d[i]; const at = i;
    await screen(tok, `${progressHTML({ i: at, n: d.length, label: 'Dialog' })}
      <div class="chat">${d.slice(Math.max(0, from - 2), from).map((l, k) => bub(l, Math.max(0, from - 2) + k)).join('')}${heard.map((l, k) => bub(l, from + k)).join('')}</div>
      ${mine ? `<div class="card"><div class="tag">Rândul tău · ${esc(mine.who)}</div>
        ${pick.m === 'en' ? `<p class="big">${esc(mine.text)}</p>` : `<p class="big">${esc(ro[at] || '')}</p><button id="show" class="linkbtn">👁 Arată în engleză</button><p id="txt" class="big" hidden>${esc(mine.text)}</p>`}
        <button class="ghost say" data-say="${esc(mine.text)}">🔊 Cum sună</button><div id="vb"></div></div>` : ''}
      <button id="go" class="primary wide">${at + 1 < d.length ? 'Mai departe →' : 'Gata'}</button>`, (done) => {
      if (heard.length) speakSeq(heard.map((l) => ({ text: l.text, rate, ...v[l.n] })));
      const reveal = () => { const x = $('#txt'); if (x) x.hidden = false; $('#show')?.remove(); };
      const sh = $('#show'); if (sh) sh.onclick = reveal;
      if (mine) voiceBox($('#vb'), { text: mine.text, onHeard: reveal });
      $('#go').onclick = () => { stopSpeech(); done(); };
      window.scrollTo(0, document.body.scrollHeight);
    });
    i++;
  }
  txSave(id, 'role', 1); St.today().steps.speak = 1; St.addXP(5); St.save();
  await screen(tok, `<div class="card center"><div class="big-emoji">🎭</div><h2>Dialog jucat</h2><p class="muted">Schimbă rolul sau încearcă doar cu traducerea: așa trece din citit în vorbit.</p></div>
    <div class="row"><button id="again" class="ghost">↻ Alt rol</button><button id="fin" class="primary">Gata</button></div>`, (done) => { $('#fin').onclick = () => done(); $('#again').onclick = () => draw(); });
  back();
}
DialogRole.tab = 'cards';
function DialogHub(lvArg) {
  setTitle('🎭 Dialoguri'); const lv = lvArg || currentLevel();
  view.innerHTML = `<p class="muted small">Alegi un personaj și porți conversația cu telefonul. Fără AI, fără internet.</p>
    <div class="chips lvchips">${LEVEL_ORDER.map((l) => `<button class="chip ${l === lv ? 'on' : ''}" data-lv="${l}">${l}</button>`).join('')}</div>
    ${TEXTS.filter((t) => t.level === lv && dialogLines(t.en)).map((t) => `<button class="step ${txStat(t.id).role ? 'done' : ''}" data-dl="${t.id}"><span class="ic">${txStat(t.id).role ? '✅' : '🎭'}</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${esc([...new Set(dialogLines(t.en).map((l) => l.who))].join(' · '))}</span></span><span class="chev">›</span></button>`).join('')}`;
  $$('[data-lv]').forEach((b) => b.onclick = () => DialogHub(b.dataset.lv));
  $$('[data-dl]').forEach((b) => b.onclick = () => go(DialogRole, b.dataset.dl));
}
DialogHub.tab = 'cards';

// ---- ascultare pe drum: română → pauză (spui tu) → engleză de două ori → exemplu, fără să atingi telefonul
function driveItems(src) {
  const rate = St.settings().ttsRate || 0.9; const c = St.S().cards; const ch = curChapter();
  const word = (w) => ({ top: w.ro, main: w.en, sub: w.ex, seq: [{ text: roSpoken(w.ro), lang: 'ro-RO', rate: 1, pause: 2800 }, { text: w.en, rate, pause: 1200 }, { text: w.en, rate, pause: 700 }, ...(w.ex ? [{ text: w.ex, rate, pause: 1500 }] : [])] });
  const phr = (p) => ({ top: p.ro, main: p.en, sub: '', seq: [{ text: roSpoken(p.ro), lang: 'ro-RO', rate: 1, pause: 1500 + p.en.length * 60 }, { text: p.en, rate, pause: 1500 }, { text: p.en, rate, pause: 1500 }] });
  if (src === 'words') {
    const l = shuffle(WORDS.filter((w) => wordOn(w) && c[w.id]?.reps && !c[w.id].known));
    return (l.length >= 10 ? l : [...l, ...shuffle(ch.words.filter((w) => wordOn(w) && !l.includes(w)))]).slice(0, 40).map(word);
  }
  if (src === 'phrases') return shuffle(CHAPTERS.filter((x) => x.level === ch.level && x.idx <= ch.idx).flatMap((x) => x.phrases).filter((p) => !/…/.test(p.en))).slice(0, 40).map(phr);
  return null;
}
function DriveHub() {
  setTitle('🚗 Ascultare pe drum');
  view.innerHTML = `<div class="card"><p>Pornești și pui telefonul deoparte. Auzi în română, ai o pauză în care spui tu în engleză, apoi auzi varianta corectă de două ori și un exemplu.</p>
      <p class="muted small">Ecranul trebuie să rămână aprins (aplicația îl ține aprins și îl întunecă). La volan nu atinge telefonul.</p></div>
    ${practiceRow('d-words', '📚', 'Cuvintele tale', 'cele în învățare, amestecate')}
    ${practiceRow('d-phrases', '💬', 'Fraze utile', 'din capitolele parcurse la nivelul tău')}
    ${practiceRow('d-texts', '🎧', 'Dialoguri și texte', 'unul după altul, la nivelul tău')}`;
  for (const k of ['words', 'phrases', 'texts']) $('#d-' + k).onclick = () => go(DriveRun, k);
}
DriveHub.tab = 'cards';
async function DriveRun(src) {
  setTitle('🚗 Ascultare pe drum'); const tok = navToken; const rate = St.settings().ttsRate || 0.9;
  let items = driveItems(src);
  if (!items) {
    const v = await dialogVoices(); const lv = curChapter().level;
    items = shuffle(TEXTS.filter((t) => t.level === lv)).slice(0, 12).map((t) => { const d = dialogLines(t.en);
      return { top: `${t.kind}`, main: t.title, sub: '', seq: [{ text: t.title, rate, pause: 900 }, ...(d ? d.map((l) => ({ text: l.text, rate, pause: 350, ...v[l.n] })) : t.en.split('\n').flatMap(sentences).map((x) => ({ text: x, rate, pause: 300 }))), { text: '', pause: 1800 }] }; });
  }
  if (tok !== navToken) return;
  const release = await keepAwake(); if (tok !== navToken) { release(); return; }
  let i = 0, run = 0, playing = true;
  view.innerHTML = `<div class="card drive center"><div class="muted" id="dn"></div><p id="dt" class="big"></p><p id="dm" class="word"></p><p id="ds" class="muted"></p></div>
    <div class="row drv"><button id="pv" class="ghost" aria-label="Înapoi">⏮</button><button id="pp" class="primary">⏸</button><button id="nx" class="ghost" aria-label="Înainte">⏭</button></div>`;
  document.body.classList.add('driving');
  const show = () => { const x = items[i]; $('#dn').textContent = `${i + 1} / ${items.length}`; $('#dt').textContent = x.top; $('#dm').textContent = x.main; $('#ds').textContent = x.sub || ''; };
  const quit = setInterval(() => { if (tok !== navToken) { clearInterval(quit); document.body.classList.remove('driving'); release(); } }, 300);
  const play = async () => {
    const my = ++run; playing = true; $('#pp').textContent = '⏸';
    while (my === run && tok === navToken && i < items.length) {
      show(); lastAct = Date.now();
      const ok = await speakSeq(items[i].seq);
      if (my !== run || tok !== navToken) return;
      if (!ok) { pause(); return; }
      i++; if (i === 10) St.bonusOnce('drive', 10, 'ascultare pe drum');
    }
    if (tok !== navToken) return;
    i = 0; pause(); $('#dm').textContent = 'Gata! 🎉'; $('#dt').textContent = ''; $('#ds').textContent = 'Apasă ▶ ca să reiei.';
  };
  const pause = () => { run++; playing = false; stopSpeech(); $('#pp').textContent = '▶'; };
  $('#pp').onclick = () => (playing ? pause() : play());
  $('#nx').onclick = () => { i = Math.min(items.length - 1, i + 1); play(); };
  $('#pv').onclick = () => { i = Math.max(0, i - 1); play(); };
  play();
}
DriveRun.tab = 'cards';

// ---- role-play
function RolePlay(id) {
  const r = ROLEPLAYS.find((x) => x.id === id); setTitle(`${r.icon} ${r.title}`);
  const ai = AI.configured();
  view.innerHTML = `<div class="card"><div class="tag">${r.level} · role-play</div><h2>${esc(r.title)}</h2><p>${esc(r.setting)}</p>
      <h4>Obiectivele tale</h4><ul>${r.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
      <h4>Fraze utile</h4><div class="phr">${r.phrases.map((p) => `<span class="chip say" data-say="${esc(p)}">${esc(p)}</span>`).join('')}</div>
      <p class="muted small">${canListen() ? 'Vorbește la 🎤 (textul apare în casetă, îl poți corecta) sau scrie' : 'Scrie ca și cum ai vorbi'} — propoziții scurte, naturale. La final primești o evaluare strictă.</p></div>
    ${ai ? '<button id="go" class="primary wide">▶ Începe conversația</button>' : '<div class="card muted small">Pentru conversație ai nevoie de cheia API: Setări → Profesor AI.</div>'}`;
  if (ai) $('#go').onclick = () => { back(); go(RolePlayChat, id); };
}
RolePlay.tab = 'cards';
function rpSystem(r) {
  return `You are playing a role in a role-play for learners of English. Your role: ${r.role}. Situation (for the learner, in Romanian): ${r.setting}
Learner level: ${r.level} (CEFR). Speak ONLY ${VARIANT === 'US' ? 'American' : 'British'} English, suited to level ${r.level}: short, natural sentences (1–3 sentences per turn).
Always stay in role. Do NOT correct mistakes during the conversation. If the learner writes something unclear, ask naturally.
Lead the conversation so the learner can reach their goals, but do not do the work for them: ${r.goals.join('; ')}.`;
}
function RolePlayChat(id) {
  const r = ROLEPLAYS.find((x) => x.id === id); setTitle(`${r.icon} ${r.title}`);
  const tok = navToken;
  const msgs = [{ role: 'assistant', content: r.start }];
  view.innerHTML = `<div class="card small"><b>Obiective:</b> ${r.goals.map(esc).join(' · ')}</div>
    <div id="chat" class="chat"></div>
    <div class="card form"><textarea id="rin" rows="3" placeholder="Răspunde în engleză…" spellcheck="false"></textarea>
      <div class="row">${micBtn('rmic', '🎤')}<button id="snd" class="primary">Trimite</button><button id="end" class="ghost">🏁 Termină și evaluează</button></div></div>`;
  const box = $('#chat');
  const show = (m) => { box.insertAdjacentHTML('beforeend', m.role === 'assistant' ? `<div class="msg assistant"><span class="say" data-say="${esc(m.content)}">🔊</span> ${esc(m.content)}</div>` : `<div class="msg user">${esc(m.content)}</div>`); };
  show(msgs[0]); say(r.start);
  const inp = $('#rin'); micInto('rmic', inp);
  let busy = false;
  $('#snd').onclick = async () => {
    const text = inp.value.trim(); if (!text || busy) return;
    busy = true; inp.value = ''; msgs.push({ role: 'user', content: text }); show(msgs.at(-1));
    box.insertAdjacentHTML('beforeend', '<div class="msg assistant typing" id="typing">…</div>');
    try {
      const reply = await AI.ask(rpSystem(r), [{ role: 'user', content: '(Start of the role-play – please begin.)' }, ...msgs.slice(-24)], { maxTokens: 300 });
      if (tok !== navToken) return;
      $('#typing')?.remove(); msgs.push({ role: 'assistant', content: reply.trim() }); show(msgs.at(-1)); say(reply.trim());
    } catch (e) { $('#typing')?.remove(); box.insertAdjacentHTML('beforeend', `<div class="msg err">⚠️ ${esc(e.message)}</div>`); }
    busy = false; window.scrollTo(0, document.body.scrollHeight);
  };
  $('#end').onclick = async () => {
    if (msgs.filter((m) => m.role === 'user').length < 2) { toast('Scrie cel puțin 2 replici înainte de evaluare.'); return; }
    $('#end').disabled = true; $('#end').textContent = 'Se evaluează…';
    try {
      const transcript = msgs.map((m) => `${m.role === 'user' ? 'LEARNER' : 'PARTNER'}: ${m.content}`).join('\n');
      const raw = await AI.ask(`You are a strict but fair examiner of English as a foreign language (level ${r.level}). Assess ONLY the LEARNER's turns. Accept both British and American English. Answer only with JSON; explanations in Romanian.`,
        [{ role: 'user', content: `Situation: ${r.setting}\nGoals: ${r.goals.map((g, i) => `${i + 1}. ${g}`).join(' ')}\n\nConversation:\n${transcript}\n\nJSON format: {"score":0-100,"goals":[{"goal":"…","done":true/false,"comment":"…(ro)"}],"corrections":[{"wrong":"…","right":"…","why":"…(ro)"}],"better":["more natural phrasing …"],"summary":"2–3 propoziții în română"}. Be strict: count a goal as reached only if clearly fulfilled; list every grammar/vocabulary mistake (max. 8).` }], { json: true, maxTokens: 1500 });
      const ev = AI.parseJSON(raw); const sc = Math.max(0, Math.min(100, Math.round(+ev.score || 0)));
      const s = spStat(); s[id] = { best: Math.max(s[id]?.best || 0, sc), last: sc, t: Date.now() }; St.bonusOnce('rp:' + id, 20, 'role-play'); St.save();
      for (const c of ev.corrections || []) St.recordAttempt('sp:rp', false, { q: 'Role-play: ' + r.title, given: c.wrong, exp: c.right, why: c.why });
      if (tok !== navToken) return;
      view.innerHTML = `<div class="card center"><div class="big-emoji">${sc >= 80 ? '🏆' : sc >= 60 ? '👍' : '💪'}</div><h2>${esc(r.title)}</h2><div class="score">${sc}%</div><p>${esc(ev.summary || '')}</p><div class="xpwin">⭐ puncte pentru role-play</div></div>
        <div class="card"><h3>Obiective</h3>${(ev.goals || []).map((g) => `<div class="row-line"><span>${g.done ? '✅' : '❌'} ${esc(g.goal)}</span></div><div class="muted small">${esc(g.comment || '')}</div>`).join('')}</div>
        ${(ev.corrections || []).length ? `<div class="card"><h3>Corecturi</h3>${ev.corrections.map((c) => `<div class="mist"><div><s>${esc(c.wrong)}</s> → <b class="say" data-say="${esc(c.right)}">${esc(c.right)}</b></div><div class="muted small">${esc(c.why || '')}</div></div>`).join('')}</div>` : ''}
        ${(ev.better || []).length ? `<div class="card"><h3>Mai natural</h3><ul>${ev.better.map((b) => `<li class="say" data-say="${esc(b)}">${esc(b)}</li>`).join('')}</ul></div>` : ''}
        <div class="row"><button id="again" class="ghost">↻ Din nou</button><button id="fin" class="primary">Gata</button></div>`;
      $('#fin').onclick = () => back(); $('#again').onclick = () => { back(); go(RolePlayChat, id); };
    } catch (e) { $('#end').disabled = false; $('#end').textContent = '🏁 Termină și evaluează'; toast('⚠️ ' + e.message); }
  };
}
RolePlayChat.tab = 'cards';

// ---- Cambridge Speaking
function SpeakTask(id) {
  const t = SPEAKING.find((x) => x.id === id); setTitle(`🎓 ${t.title}`);
  const tok = navToken; const s = spStat(); const ai = AI.configured();
  view.innerHTML = `<div class="card"><div class="tag">${t.level} · ${esc(t.teil)}</div><h2>${esc(t.title)}</h2>
      <p class="say" data-say="${esc(t.en)}">${esc(t.en)} 🔊</p><p class="muted small">${esc(t.ro)}</p>
      <h4>Puncte de atins</h4><div class="phr">${t.points.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div>
      <h4>Fraze utile</h4><div class="phr">${t.phrases.map((p) => `<span class="chip say" data-say="${esc(p)}">${esc(p)}</span>`).join('')}</div></div>
    <div class="card"><h3>1. Pregătește-te (1–2 min), apoi vorbește cu voce tare</h3>
      <div class="row"><button id="tmr" class="ghost">⏱ Pornește cronometrul 2:00</button><span id="clk" class="muted"></span></div><div id="vb"></div>
      <h3>2. ${canListen() ? 'Spune-o la 🎤 (se transcrie) sau scrie ce ai spus' : 'Scrie ce ai spus'}</h3>${micBtn('smic', '🎤 Vorbește (adaugă la text)')}${editorHTML(s[id]?.draft || '')}
      <div class="row"><button id="model" class="ghost">👁 Răspunsul-model</button>${ai ? '<button id="eval" class="primary">🧑‍🏫 Evaluează (AI)</button>' : '<button id="self" class="primary">✓ Am exersat</button>'}</div></div>
    <div id="res"></div>`;
  voiceBox($('#vb'));
  micInto('smic', bindEditor(null, (v) => { s[id] = { ...(s[id] || {}), draft: v }; St.save(); }));
  let iv = null;
  $('#tmr').onclick = () => { clearInterval(iv); let left = 120; const upd = () => { $('#clk').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; }; upd(); iv = setInterval(() => { if (tok !== navToken) { clearInterval(iv); return; } left--; upd(); if (left <= 0) { clearInterval(iv); $('#clk').textContent = '⏰ Timpul a expirat — vorbește!'; } }, 1000); };
  $('#model').onclick = () => { $('#res').innerHTML = `<div class="card"><h3>Răspuns-model</h3>${t.model.split('\n').map((p) => `<p class="say" data-say="${esc(p)}">${esc(p)}</p>`).join('')}<p class="muted small">Atinge un paragraf ca să-l asculți, apoi repetă-l (shadowing).</p></div>`; };
  const self = $('#self'); if (self) self.onclick = () => { s[id] = { ...(s[id] || {}), done: 1, t: Date.now() }; St.bonusOnce('sp:' + id, 15, 'examen oral exersat'); St.save(); toast('✓ Notat'); };
  const ev = $('#eval');
  if (ev) ev.onclick = async () => {
    const text = $('#wr').value.trim(); if (text.split(/\s+/).length < 15) { toast('Scrie mai mult (cel puțin 15 cuvinte).'); return; }
    ev.disabled = true; ev.textContent = 'Se evaluează…';
    try {
      const raw = await AI.ask(`You are a strict examiner for the Cambridge English Speaking paper, level ${t.level}. The learner's spoken answer was written down or transcribed by a phone, so ignore punctuation and capital letters. Assess it as in the Speaking test. Accept British and American English. Answer only with JSON; explanations in Romanian.`,
        [{ role: 'user', content: `Task: ${t.en}\nPoints: ${t.points.join(', ')}\n\nAnswer:\n${text}\n\nJSON: {"score":0-100,"criteria":{"Grammar and Vocabulary":0-100,"Discourse Management":0-100,"Pronunciation (from text: clarity)":0-100,"Interactive Communication":0-100},"missing":["points not covered"],"corrections":[{"wrong":"…","right":"…","why":"…(ro)"}],"improved":"improved version at level ${t.level}","comment":"2–3 propoziții în română"}` }], { json: true, maxTokens: 2000 });
      const e = AI.parseJSON(raw); const sc = Math.max(0, Math.min(100, Math.round(+e.score || 0)));
      s[id] = { ...(s[id] || {}), best: Math.max(s[id]?.best || 0, sc), last: sc, t: Date.now() }; St.bonusOnce('sp:' + id, 20, 'examen oral evaluat'); St.save();
      for (const c of e.corrections || []) St.recordAttempt('sp:oral', false, { q: 'Speaking: ' + t.title, given: c.wrong, exp: c.right, why: c.why });
      if (tok !== navToken) return;
      $('#res').innerHTML = `<div class="card center"><div class="score">${sc}%</div><p>${esc(e.comment || '')}</p></div>
        <div class="card">${Object.entries(e.criteria || {}).map(([k, v]) => `<div class="row-sb small"><span>${esc(k)}</span><b>${Math.round(v)}%</b></div><div class="bar"><div class="${v < 60 ? 'bad' : v < 85 ? 'mid' : ''}" style="width:${Math.round(v)}%"></div></div>`).join('')}
        ${(e.missing || []).length ? `<p class="small">Lipsește: <b>${e.missing.map(esc).join(', ')}</b></p>` : ''}</div>
        ${(e.corrections || []).length ? `<div class="card"><h3>Corecturi</h3>${e.corrections.map((c) => `<div class="mist"><div><s>${esc(c.wrong)}</s> → <b>${esc(c.right)}</b></div><div class="muted small">${esc(c.why || '')}</div></div>`).join('')}</div>` : ''}
        ${e.improved ? `<div class="card"><h3>Versiune îmbunătățită</h3><p class="say" data-say="${esc(e.improved)}">${esc(e.improved)} 🔊</p></div>` : ''}`;
    } catch (err) { toast('⚠️ ' + err.message); }
    ev.disabled = false; ev.textContent = '🧑‍🏫 Evaluează (AI)';
  };
}
SpeakTask.tab = 'cards';

// ---------------------------------------------------------------- TABELE + CĂUTARE
function cellHTML(c) {
  if (c.startsWith('!')) return `<b class="hi">${c.slice(1)}</b>`;
  return c.replace(/!(\S+)/g, '<b class="hi">$1</b>');
}
function tableHTML(t) {
  return `<table class="ctab gtab"><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
    ${t.rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i ? 'say' : 'muted'}" data-say="${esc(strip(c.replace(/!/g, '')).replace(/\([^)]*\)/g, ''))}">${cellHTML(c)}</td>`).join('')}</tr>`).join('')}</table>
    ${t.note ? `<div class="tip small">${t.note}</div>` : ''}`;
}
function GrammarTables(open) {
  setTitle('Tabele de gramatică');
  view.innerHTML = `<p class="muted small">Consultare rapidă. Atinge o formă ca s-o auzi. Timpurile verbale și verbele neregulate au paginile lor.</p>
    <div class="row"><button class="ghost" id="tn">⏱️ Timpurile verbale</button><button class="ghost" id="iv">🔤 Verbe neregulate</button></div>
    ${TABLES.map((t) => `<details class="card" id="t-${t.id}" ${open === t.id ? 'open' : ''}><summary><b>${esc(t.title)}</b></summary>${tableHTML(t)}</details>`).join('')}`;
  bindSay();
  $('#tn').onclick = () => go(TenseHub); $('#iv').onclick = () => go(IrregHub);
  if (open) setTimeout(() => $('#t-' + open)?.scrollIntoView({ block: 'start' }), 50);
}
GrammarTables.tab = 'cards';

const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
function searchAll(q) {
  const f = fold(q.trim()); if (f.length < 2) return null;
  const hit = (s) => fold(s).includes(f);
  const words = new Set();
  for (const w of Lex.lookup(q.trim())) if (w.id) words.add(w);
  for (const w of WORDS) { if (words.size > 40) break; if (hit(w.en) || w.alts.some(hit) || hit(w.ro)) words.add(w); }
  const lexSet = new Set(Lex.lookup(q.trim()));
  const score = (w) => (lexSet.has(w) || fold(w.en) === f ? 0 : fold(w.ro).split(/[^a-z]+/).includes(f) ? 1 : fold(w.en).startsWith(f) ? 2 : 3);
  const ws = [...words].sort((a, b) => score(a) - score(b) || LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level)).slice(0, 30);
  const verbs = C.IRREG.filter((v) => [v.base, ...v.past, ...v.pp, v.ro].some(hit)).slice(0, 10);
  const lessons = LESSONS.filter((l) => hit(l.title) || hit(l.sub || '')).slice(0, 10);
  const tables = TABLES.filter((t) => hit(t.title) || hit(t.kw));
  const texts = [...TEXTS, ...myTexts().map((t) => ({ ...t, my: true }))].filter((t) => hit(t.title) || hit(t.en)).slice(0, 10).map((t) => {
    const i = fold(t.en).indexOf(f); const snip = i >= 0 ? (i > 30 ? '…' : '') + t.en.slice(Math.max(0, i - 30), i + f.length + 40).replace(/\n/g, ' ') + '…' : '';
    return { t, snip };
  });
  return { ws, verbs, lessons, tables, texts };
}
function Search(q0 = '') {
  setTitle('Caută');
  view.innerHTML = `<input id="sq" type="search" placeholder="Cuvânt în engleză sau română… (ex.: went, children, casă)" value="${esc(q0)}" autocapitalize="off" spellcheck="false">
    <div id="sres"><p class="muted small">Caută în vocabular (și forme ca <i>went, children, bought, studies</i>), verbe neregulate, lecții, tabele și texte.</p></div>`;
  const inp = $('#sq'); let tm;
  const run = () => {
    const r = searchAll(inp.value); const box = $('#sres');
    if (!r) { box.innerHTML = '<p class="muted small">Scrie cel puțin 2 litere.</p>'; return; }
    const n = r.ws.length + r.verbs.length + r.lessons.length + r.tables.length + r.texts.length;
    box.innerHTML = !n ? '<div class="card muted">Nimic găsit.</div>' : `
      ${r.ws.length ? `<h3 class="sec">📚 Cuvinte</h3>${r.ws.map((w, i) => `<button class="step" data-sw="${i}"><span class="ic">${w.level}</span><span class="st"><b>${esc(w.en)}</b><span class="muted">${esc(w.ro)}${w.type === 'n' && irregularPlural(w) ? ' · pl. ' + esc(pluralOf(w)) : ''}</span></span><span class="chev">›</span></button>`).join('')}` : ''}
      ${r.verbs.length ? `<h3 class="sec">🔤 Verbe neregulate</h3>${r.verbs.map((v) => `<div class="card vline say" data-say="${esc(v.base + ', ' + v.past[0] + ', ' + v.pp[0])}"><b>${esc(v.base)}</b> – <b>${esc(v.past.join('/'))}</b> – <b>${esc(v.pp.join('/'))}</b><div class="muted small">${esc(v.ro)} · ${v.level}</div></div>`).join('')}` : ''}
      ${r.tables.length ? `<h3 class="sec">📋 Tabele</h3>${r.tables.map((t) => `<button class="step" data-st="${t.id}"><span class="ic">📋</span><span class="st"><b>${esc(t.title)}</b></span><span class="chev">›</span></button>`).join('')}` : ''}
      ${r.lessons.length ? `<h3 class="sec">📘 Lecții</h3>${r.lessons.map((l) => `<button class="step" data-sl="${l.id}"><span class="ic">${l.level}</span><span class="st"><b>${esc(l.title)}</b><span class="muted">${esc(l.sub || '')}</span></span><span class="chev">›</span></button>`).join('')}` : ''}
      ${r.texts.length ? `<h3 class="sec">📰 Texte</h3>${r.texts.map(({ t, snip }) => `<button class="step" data-sx="${t.id}" data-my="${t.my ? 1 : ''}"><span class="ic">${t.my ? '📋' : t.level}</span><span class="st"><b>${esc(t.title)}</b><span class="muted">${esc(snip)}</span></span><span class="chev">›</span></button>`).join('')}` : ''}`;
    $$('[data-sw]', box).forEach((b) => b.onclick = () => wordSheet(r.ws[+b.dataset.sw], run));
    $$('[data-st]', box).forEach((b) => b.onclick = () => go(GrammarTables, b.dataset.st));
    $$('[data-sl]', box).forEach((b) => b.onclick = () => go(Lesson, b.dataset.sl));
    $$('[data-sx]', box).forEach((b) => b.onclick = () => (b.dataset.my ? go(MyTextRead, b.dataset.sx) : go(TextView, b.dataset.sx)));
  };
  inp.oninput = () => { clearTimeout(tm); tm = setTimeout(run, 250); };
  if (q0) run(); else setTimeout(() => inp.focus(), 50);
}
Search.tab = 'cards';

// ---------------------------------------------------------------- PUNCTE, SERIE, INSIGNE
const xpGoal = () => (St.settings().dailyGoal || 60) * 2;
const LV_NAMES = { A1: '🥉', A2: '🥉', B1: '🥈', B2: '🥈', C1: '🥇' };
function badgeDefs() {
  const s = St.S(); const g = s.game;
  const words = Gen.learnedWords().length; const best = streakBest();
  const les = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
  const tx = Object.keys(s.texts || {}).length; const wr = Object.values(s.writing || {}).filter((w) => w.last !== undefined).length;
  const lp = Object.fromEntries(levelProgress().map((l) => [l.lv, l.tot]));
  const L = [
    ['first', '🌱', 'Primul pas', 'Termină prima lecție', les >= 1],
    ['les10', '📘', 'Gramatician', '10 lecții terminate', les >= 10],
    ['les50', '📗', 'Gramatician avansat', '50 de lecții terminate', les >= 50],
    ['w100', '📚', '100 de cuvinte', 'Învață 100 de cuvinte', words >= 100],
    ['w500', '📚', '500 de cuvinte', 'Învață 500 de cuvinte', words >= 500],
    ['w1000', '📚', '1.000 de cuvinte', 'Învață 1.000 de cuvinte', words >= 1000],
    ['w2500', '🏛️', '2.500 de cuvinte', 'Învață 2.500 de cuvinte', words >= 2500],
    ['s3', '🔥', '3 zile la rând', 'O serie de 3 zile', best >= 3],
    ['s7', '🔥', 'O săptămână', 'O serie de 7 zile', best >= 7],
    ['s30', '🔥', 'O lună', 'O serie de 30 de zile', best >= 30],
    ['s100', '💎', '100 de zile', 'O serie de 100 de zile', best >= 100],
    ['xp1k', '⭐', '1.000 de puncte', 'Adună 1.000 de puncte', g.xp >= 1000],
    ['xp5k', '🌟', '5.000 de puncte', 'Adună 5.000 de puncte', g.xp >= 5000],
    ['xp20k', '💫', '20.000 de puncte', 'Adună 20.000 de puncte', g.xp >= 20000],
    ['perfect', '💯', 'Perfect', 'O sesiune fără nicio greșeală', g.perfect >= 1],
    ['perfect10', '💯', 'Perfecționist', '10 sesiuni perfecte', g.perfect >= 10],
    ['tx10', '📰', 'Cititor', '10 texte citite sau ascultate', tx >= 10],
    ['wr5', '📝', 'Autor', '5 texte scrise', wr >= 5],
    ['irv50', '🔤', 'Stăpânul verbelor', '50 de verbe neregulate stăpânite', irvStats().mastered >= 50],
    ['exam', '🎓', 'Examen promovat', 'Promovează o simulare de examen', (s.exams || []).some((e) => e.pass)],
    ...LEVEL_ORDER.map((lv) => ['lv' + lv, LV_NAMES[lv], `Nivelul ${lv}`, `Termină 80% din nivelul ${lv}`, (lp[lv] || 0) >= 0.8]),
  ];
  const tier = Sup.tierOf(g.support);
  if (tier) L.push(['sup', tier.icon, tier.name, 'Ai susținut aplicația. Mulțumesc!', true]);
  return L.map(([id, ic, name, how, ok]) => ({ id, ic, name, how, ok }));
}
function checkBadges(silent) {
  const g = St.S().game; const fresh = [];
  for (const b of badgeDefs()) if (b.ok && !g.badges[b.id]) { g.badges[b.id] = Date.now(); fresh.push(b); if (!silent && b.id.startsWith('lv')) g.party = b.id.slice(2); }
  if (fresh.length) { St.save(); if (!silent) setTimeout(() => toast(`🏅 Insignă nouă: ${fresh.map((b) => b.ic + ' ' + b.name).join(', ')}`), 1600); }
}
function updateHud() {
  const h = $('#hud'); if (!h) return;
  h.innerHTML = `${flame()}${St.streak()} <b>⭐${St.S().game.xp}</b>`;
}
let badgeTimer;
St.onXP((n, why, froze) => {
  updateHud();
  const h = $('#hud'); if (h) { h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); }
  if (n >= 5 && why) toast(`⭐ +${n} · ${why}`);
  if (froze) setTimeout(() => toast('🧊 Ai câștigat o protecție de serie!'), 1800);
  const t = St.today();
  if ((t.xp || 0) >= xpGoal() && !(t.bonus || {}).goal) setTimeout(() => St.bonusOnce('goal', 10, '🎯 obiectivul zilei atins!'), 1200);
  clearTimeout(badgeTimer); badgeTimer = setTimeout(() => checkBadges(), 2500);
  rescheduleReminders();
});
function weekXP(off) {
  let x = 0; for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - off * 7 - i); x += St.S().days[St.dayKey(d.getTime())]?.xp || 0; } return x;
}
function Rewards() {
  setTitle('Puncte și insigne');
  checkBadges(true);
  const g = St.S().game; const lv = St.levelOf(g.xp); const t = St.today();
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const x = St.S().days[St.dayKey(d.getTime())] || {}; days.push({ d, xp: x.xp || 0, fr: x.frozen }); }
  const maxX = Math.max(xpGoal(), ...days.map((d) => d.xp));
  const w0 = weekXP(0), w1 = weekXP(1);
  const bs = badgeDefs(); const got = bs.filter((b) => g.badges[b.id]).length;
  view.innerHTML = `
    <div class="card center"><div class="lvbadge">${lv.n}</div><h2>Nivelul ${lv.n}</h2>
      <div class="bar"><div style="width:${Math.round(100 * lv.cur / lv.need)}%"></div></div>
      <div class="muted small">${lv.cur} / ${lv.need} puncte până la nivelul ${lv.n + 1} · total ⭐ ${g.xp}</div></div>
    <div class="tiles stiles">
      <div class="tile"><span class="tn">⭐ ${t.xp || 0}</span>azi · obiectiv ${xpGoal()}</div>
      <div class="tile"><span class="tn">🔥 ${St.streak()}</span>zile la rând · record ${streakBest()}</div>
      <div class="tile"><span class="tn">🧊 ${g.freezes}/2</span>protecții de serie</div>
      <div class="tile"><span class="tn">🏅 ${got}/${bs.length}</span>insigne</div>
    </div>
    <div class="card"><h3>Ultimele 7 zile</h3>
      <div class="chart small">${days.map((d) => `<div class="col"><div class="colbar ${d.xp >= xpGoal() ? '' : 'mid'}" style="height:${Math.round(100 * d.xp / maxX)}%"><span>${d.fr ? '🧊' : d.xp}</span></div><div class="muted small">${d.d.toLocaleDateString('ro-RO', { weekday: 'short' })}</div></div>`).join('')}</div>
      <p><b>Întrecerea cu tine însuți:</b> săptămâna aceasta ⭐ ${w0} · săptămâna trecută ⭐ ${w1} ${w0 > w1 ? '— 🏆 ai depășit-o!' : w1 ? `— mai ai ${w1 - w0 + 1} ca s-o depășești` : ''}</p></div>
    <div class="card"><h3>Insigne</h3><div class="badges">${bs.map((b) => `<div class="bdg ${g.badges[b.id] ? 'on' : ''}"><span>${b.ic}</span><b>${esc(b.name)}</b><small>${esc(b.how)}</small></div>`).join('')}</div></div>
    <details class="card"><summary><b>Cum câștigi puncte</b></summary>
      <ul class="small">
        <li>⭐ +1 pentru fiecare răspuns corect și fiecare cuvânt repetat</li>
        <li>⭐ +2 pentru fiecare cuvânt nou</li>
        <li>⭐ +5 la finalul unei sesiuni (+5 dacă e perfectă)</li>
        <li>⭐ +15 pentru o lecție terminată (+25 cu peste 90%)</li>
        <li>⭐ +10 pentru un text citit, ascultat sau dictat · +20 pentru un text scris</li>
        <li>⭐ +30 pentru un test de capitol trecut · +40 pentru un examen (+70 promovat)</li>
        <li>⭐ +25 când termini sesiunea zilei · +10 când atingi obiectivul zilei</li>
      </ul>
      <p class="small muted">Bonusurile pentru aceeași lecție, același text sau același test se primesc o singură dată pe zi.</p>
      <p class="small"><b>Seria 🔥</b> crește în fiecare zi în care aduni cel puțin 10 puncte. La fiecare 7 zile de serie primești o <b>protecție 🧊</b> (maximum 2). Dacă ratezi o zi, protecția se folosește automat și seria nu se pierde.</p>
    </details>`;
}
Rewards.tab = 'stats';

// ---------------------------------------------------------------- DESPRE, SUSȚINERE, FELICITĂRI
const sup = () => St.S().game.support;
const flame = () => (Sup.tierOf(sup()) ? '<span class="goldf">🔥</span>' : '🔥');
function Support() {
  if (!Sup.available()) return About();
  setTitle('Susține aplicația');
  const mine = Sup.tierOf(sup()); const shop = KOFI.replace(/\/$/, '') + '/shop';
  view.innerHTML = `
    ${mine ? `<div class="card center"><div class="big-emoji">${mine.icon}</div><h2>Ești ${esc(mine.name)}. Mulțumesc!</h2>
      ${mine.id !== TIERS[0].id ? `<p class="small">🧪 Laborator: ${LABS.filter((l) => !Sup.labOn(l.id)).map((l) => esc(l.name)).join(', ') || 'acum nu e nimic în testare; funcțiile noi îți apar automat, cu 2 săptămâni înainte.'}</p>` : ''}</div>` : ''}
    <div class="card"><p>${esc(STORY_SHORT)}</p><p>Cu susținerea ta fac următoarea funcție: <b>${esc(NEXT_FEATURE)}</b>.</p>
      <p class="muted small">Plătești o singură dată, doar dacă vrei. Toate lecțiile rămân gratuite pentru toți.</p></div>
    ${TIERS.map((t) => `<a class="step tier ${t.top ? 'top' : ''}" href="${esc(t.url || shop)}" target="_blank" rel="noopener"><span class="ic">${t.icon}</span>
      <span class="st"><b>${esc(t.name)} · ${t.price}${t.top ? ' <span class="toptag">recomandat</span>' : ''}</b><span class="muted">${esc(t.gives)}</span></span><span class="chev">›</span></a>`).join('')}
    <div class="card form"><h3>Am un cod de susținător</h3>
      <p class="muted small">Îl găsești în fișierul primit de la Ko-fi după plată.</p>
      <input id="code" placeholder="ex. LATTE-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <div class="row"><button id="codeok" class="primary">Activează</button></div><div id="coderes" class="small"></div></div>`;
  $('#codeok').onclick = async () => {
    const t = await Sup.tierByCode($('#code').value);
    if (!t) { const r = $('#coderes'); if (r) r.textContent = '❌ Codul nu e bun. Verifică-l în fișierul de la Ko-fi.'; return; }
    Sup.applyTier(sup(), t); St.save(true); updateHud(); checkBadges(true);
    stack.pop(); go(ThankYou);
  };
}
Support.tab = 'stats';
function ThankYou() {
  setTitle('Mulțumesc!');
  const t = Sup.tierOf(sup());
  view.innerHTML = `<div class="card center"><div class="big-emoji">${t.icon}</div><h2>Thank you so much!</h2>
      <p class="say" data-say="You are amazing! With your help, the app is getting even better.">You are amazing! With your help, the app is getting even better.</p>
      <p class="muted small">Ești grozav! Cu ajutorul tău, aplicația devine și mai bună.</p>
      <p>${t.icon} Insigna <b>„${esc(t.name)}”</b> · <span class="goldf">🔥</span> flacără aurie${t.id !== TIERS[0].id ? ' · 🧪 Laborator' : ''}</p>
      ${t.id === TIERS[2].id ? '<p class="small">Vrei numele tău pe pagina „Mulțumiri”? Trimite-mi-l printr-un mesaj pe Ko-fi.</p>' : ''}</div>
    <button id="fin" class="primary wide">You’re welcome!</button>`;
  $('#fin').onclick = back; view.insertAdjacentHTML('beforeend', confettiHTML());
}
ThankYou.tab = 'stats';

// Capitolele se sărbătoresc la finalul testului, iar nivelurile prin LevelDone; aici vin seriile și primul examen promovat.
const reached = () => Sup.milestones({ streak: St.streak(), examPassed: (St.S().exams || []).some((e) => e.pass) });
function celebrate() {
  const g = St.S().game; const seen = g.cel; const t = St.today(); if (g.party) return; // întâi ecranul de nivel terminat
  if (!g.celInit) { for (const m of reached()) seen[m.id] = 1; g.celInit = 1; St.save(); } // ce era deja atins (progres sau backup vechi) nu se mai sărbătorește
  if (t.words === undefined) { t.words = Gen.learnedWords().length; St.save(); } // pentru „acum 30 de zile”
  const m = reached().find((x) => !seen[x.id]); if (!m) return;
  const now = Date.now(); seen[m.id] = now;
  if (m.kind === 'streak') for (const [n] of Sup.STREAKS) if (n < m.n) seen['s' + n] = seen['s' + n] || now;
  const ask = m.ask && Sup.available() && Sup.canAsk(sup());
  if (ask) sup().asked = now;
  St.save(true); go(Celebrate, m, ask);
}
function Celebrate(m, ask) {
  setTitle('Felicitări!');
  const s = St.S(); const D = s.days; const key = m.kind === 'streak' ? m.id : m.kind;
  const total = Object.values(D).reduce((a, d) => ({ sec: a.sec + (d.time || 0), ok: a.ok + (d.ok || 0), bad: a.bad + (d.bad || 0) }), { sec: 0, ok: 0, bad: 0 });
  const n = m.id === 's7' ? 7 : 30; const last = period(D, n); const when = `în ultimele ${n === 7 ? '7 zile' : '30 de zile'}`;
  const words = Gen.learnedWords().length; const old = m.id === 's7' ? null : wordsMonthAgo(D, words);
  const cheer = CHEERS[key][Math.floor((s.game.cel[m.id] || 0) / 1000) % CHEERS[key].length];
  const tile = (top, sub) => `<div class="tile"><span class="tn">${top}</span>${sub}</div>`;
  const acc = accOf(total); const gain = accGain(D, n); const tiles = []; let extra = '';
  const les = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
  tiles.push(tile(`📚 ${words}`, `cuvinte învățate${Math.min(last.newc, words) ? `<br><b class="okc">+${Math.min(last.newc, words)}</b> ${when}` : ''}`));
  tiles.push(tile(`📘 ${les}`, `lecții terminate din ${LESSONS.length}`));
  tiles.push(tile(`⏱️ ${duration(total.sec)}`, `de studiu${last.active ? `<br>cam ${Math.round(last.sec / 60 / last.active)} min pe zi activă` : ''}`));
  if (acc !== null) tiles.push(tile(`🎯 ${acc}%`, `răspunsuri corecte${gain ? `<br><b class="okc">+${gain}</b> față de ${n === 7 ? 'săptămâna' : 'luna'} dinainte` : ''}`));
  tiles.push(tile(`🔥 ${St.streak()}`, `zile la rând · record ${streakBest()}`), tile(`⭐ ${s.game.xp}`, `puncte · nivelul ${St.levelOf(s.game.xp).n}`));
  if (m.kind === 'exam') {
    const e = s.exams.find((x) => x.pass);
    extra = `<p><b>Examen ${e.level}: ${e.total}%</b></p>${Object.entries(e.sec || {}).map(([k, v]) => `<div class="row-line"><span>${EX_SECT[k]}</span><b>${v}%</b></div>`).join('')}`;
  } else if (old !== null && old < words) extra = `<p>Acum o lună știai <b>${count(old, 'cuvânt', 'cuvinte')}</b>, azi știi <b>${words}</b>.</p>`;
  const weak = weakRules()[0];
  const nx = curChapter(); const nxN = CHAPTERS.filter((c) => c.level === nx.level).indexOf(nx) + 1;
  const ic = m.kind === 'streak' ? flame() : '🎓';
  view.innerHTML = `<div class="card center"><div class="big-emoji">${ic}</div><h2>${esc(TITLES[key])}</h2>
      <p>${esc(cheer)}</p>${extra}</div>
    <h3 class="sec">Performanța ta</h3><div class="tiles stiles">${tiles.join('')}</div>
    <h3 class="sec">Mergi mai departe 💪</h3>
    <button class="step" id="nxt"><span class="ic">${nx.icon || '📘'}</span><span class="st"><b>${nx.level} · capitolul ${nxN}</b><span class="muted">${esc(nx.title)}</span></span><span class="chev">›</span></button>
    ${weak ? `<button class="step" id="weak"><span class="ic">🎯</span><span class="st"><b>Antrenament țintit</b><span class="muted">de întărit: ${esc(ruleTitle(weak.rule))} (${Math.round(weak.acc * 100)}%)</span></span><span class="chev">›</span></button>` : ''}
    ${ask ? `<div class="card center"><p class="muted small">${esc(STORY_SHORT)}</p><h3>Am meritat o cafea? ☕</h3><p>(Poți zice și nu, nu mă supăr 😄)</p>
      <p>Cu ea fac următoarea funcție: <b>${esc(NEXT_FEATURE)}</b>.</p>
      <div class="row eq"><button id="yes" class="primary">☕ Da, cu plăcere!</button><button id="no" class="ghost">😊 Poate altă dată</button></div></div>`
    : '<button id="no" class="primary wide">Continuă</button>'}`;
  const leave = (fn, ...a) => { stack.pop(); go(fn, ...a); };
  $('#no').onclick = back;
  $('#nxt').onclick = () => leave(Chapter, nx.id);
  const w = $('#weak'); if (w) w.onclick = () => leave(Targeted, null);
  const y = $('#yes'); if (y) y.onclick = () => leave(Support);
  if (Celebrate.done !== m) { Celebrate.done = m; view.insertAdjacentHTML('beforeend', confettiHTML()); }
}
Celebrate.tab = 'home';

// ---- reamintiri zilnice (notificări locale)
function rescheduleReminders() {
  const st = St.settings(); if (!st.remind) return;
  clearTimeout(rescheduleReminders.t);
  rescheduleReminders.t = setTimeout(() => scheduleReminders({ hour: st.remindHour ?? 19, streak: St.streak(), doneToday: St.isActive(St.today()), where: st.planWhere }), 1500);
}

// ---------------------------------------------------------------- pornire
document.addEventListener('click', (e) => {
  const el = e.target.closest('.say');
  if (el && !el.closest('.lesson')) { e.stopPropagation(); const t = el.dataset.say || el.textContent; if (el.dataset.rate) sayAt(t, +el.dataset.rate); else say(t, el.dataset.lang); }
}, true);

let lastAct = Date.now();
['pointerdown', 'keydown'].forEach((ev) => document.addEventListener(ev, () => { lastAct = Date.now(); }, true));
setInterval(() => {
  if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) St.addTime(15);
}, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') St.save(true); });

$('#back').onclick = back;
$('#gear').onclick = () => go(Settings);
$('#hud').onclick = () => go(Rewards);
$('#srch').onclick = () => go(Search);
if (!St.S().game.init) { // puncte inițiale din istoricul existent
  const s0 = St.S();
  s0.game.xp = Object.values(s0.days).reduce((a, d) => a + (d.ok || 0) + (d.rev || 0) + 2 * (d.newc || 0), 0)
    + 15 * Object.values(s0.lessons).filter((l) => l.done).length + 10 * Object.keys(s0.texts || {}).length + 20 * Object.keys(s0.writing || {}).length + 40 * (s0.exams || []).length;
  s0.game.init = 1; St.save(true); checkBadges(true);
}
{ const fz = St.applyFreezes(); if (fz) setTimeout(() => toast(`🧊 ${fz === 1 ? 'O protecție de serie a fost folosită' : 'Două protecții de serie au fost folosite'} — seria ta continuă!`), 800); }
updateHud(); rescheduleReminders();
for (const f of [GrammarList, TenseHub, TenseView, TensePractice, IrregHub, IrregPractice, TextList, TextView, TextRead, TextListen, TextDictation, WritingList, ExamHub, TrapHub, PronHub, CultureHub, GrammarReview, Targeted, MiniHub, MiniRun, PhrasalTrainer, PhrasalList]) f.tab = 'cards';
const TABS = { home: Home, cards: Cards, lessons: Lessons, ai: Teacher, stats: Stats };
$$('#nav button').forEach((b) => b.onclick = () => root(TABS[b.dataset.tab]));
onBackButton(() => {
  if ($('.overlay')) { $('.overlay').remove(); return true; }
  if (back()) return true;
  if (stack[0]?.fn !== Home) { root(Home); return true; }
  return false;
});
watchIcons(view);
await initLook();
root(Home); setTimeout(englishVoices, 1500);
if (sessionStorage.getItem('restored')) { sessionStorage.removeItem('restored'); toast(`✅ Progres restaurat: ⭐ ${St.S().game.xp} puncte, 🔥 serie ${St.streak()}`); }
onRestoredFile({ opened: (t) => go(Settings, t), failed: (m) => toast('❌ ' + m), created: () => { toast('✅ Backup salvat'); return St.exportData(APP_VERSION); } });
