// Integrare nativă (Android): voce engleză (TTS, en-GB sau en-US) și butonul Înapoi.
import { Capacitor, registerPlugin } from './vendor/capacitor-core.js';
import { VARIANT } from './variant.js';

export const LANG = VARIANT === 'US' ? 'en-US' : 'en-GB';

export const isNative = Capacitor.isNativePlatform();
const TTS = isNative ? registerPlugin('TextToSpeech') : null;
const App = isNative ? registerPlugin('App') : null;

export async function speak(text, rate = 0.9) {
  const t = String(text || '').replace(/[|_]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t) return;
  try {
    if (TTS) {
      try { await TTS.stop(); } catch (e) { /* ignore */ }
      await TTS.speak({ text: t, lang: LANG, rate, pitch: 1.0, volume: 1.0, category: 'playback' });
      return;
    }
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t);
      u.lang = LANG; u.rate = rate;
      const vs = speechSynthesis.getVoices(); const v = vs.find((x) => x.lang && x.lang.replace('_', '-') === LANG) || vs.find((x) => x.lang && x.lang.startsWith('en'));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    }
  } catch (e) { console.warn('TTS', e); }
}

export async function stopSpeech() {
  try { if (TTS) await TTS.stop(); else if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
}

export async function openVoiceInstall() {
  if (TTS) { try { await TTS.openInstall(); } catch (e) { console.warn(e); } }
}

export function onBackButton(handler) {
  if (!App) return;
  App.addListener('backButton', () => {
    if (!handler()) App.exitApp();
  });
}

// ---- reamintiri zilnice: notificări locale (doar în aplicația Android)
const LN = isNative ? registerPlugin('LocalNotifications') : null;
export async function reminderPermission() {
  if (!LN) return false;
  try {
    let p = await LN.checkPermissions();
    if (p.display !== 'granted') p = await LN.requestPermissions();
    return p.display === 'granted';
  } catch (e) { console.error('notif', e); return false; }
}
export async function scheduleReminders({ hour = 19, streak = 0, doneToday = false, off = false, where = '' } = {}) {
  if (!LN) return;
  try {
    const ids = [1, 2, 3, 4, 5, 6, 7].map((id) => ({ id }));
    await LN.cancel({ notifications: ids });
    if (off) return;
    const now = new Date(); const list = [];
    for (let i = 0; i < 7; i++) {
      const at = new Date(now); at.setDate(now.getDate() + i); at.setHours(hour, 0, 0, 0);
      if (at <= now || (i === 0 && doneToday)) continue;
      const s = i === 0 ? streak : 0;
      list.push({ id: i + 1, title: s ? `🔥 Seria ta de ${s} ${s === 1 ? 'zi' : 'zile'} te așteaptă` : `${VARIANT === 'US' ? '🇺🇸' : '🇬🇧'} E timpul pentru engleză`,
        body: where ? `Planul tău: ${hour}:00 · ${where}. 10 minute ajung.` : s ? 'Câteva minute azi și seria continuă. Hai!' : 'O sesiune scurtă azi — 10 minute ajung ca să nu pierzi ritmul.',
        schedule: { at, allowWhileIdle: true } });
    }
    if (list.length) await LN.schedule({ notifications: list });
  } catch (e) { console.error('notif', e); }
}

// ---- backup: salvează textul într-un fișier. Android: fereastra „Salvează ca” (Descărcări, Drive…); browser: descărcare.
// Întoarce false dacă utilizatorul a renunțat.
const BF = isNative ? registerPlugin('BackupFile') : null;
export async function saveFile(name, data) {
  if (BF) {
    const { uri } = await BF.createFile({ name });
    if (!uri) return false;
    await BF.write({ uri, data });
    return true;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return true;
}

// Alege un fișier și întoarce textul lui; null = utilizatorul a renunțat. Android: selectorul de documente (nu cel al WebView-ului).
export async function openFile() {
  if (BF) {
    try { const r = await BF.openFile(); return typeof r.text === 'string' ? r.text : null; }
    catch (e) { if (e.code !== 'NO_PICKER') throw e; }
  }
  return new Promise((resolve, reject) => {
    const i = document.createElement('input'); i.type = 'file'; i.hidden = true; document.body.appendChild(i);
    const end = (fn, v) => { i.remove(); fn(v); };
    i.oncancel = () => end(resolve, null);
    i.onchange = () => { const f = i.files[0]; if (!f) end(resolve, null); else f.text().then((t) => end(resolve, t), () => end(reject, new Error('Fișierul nu a putut fi citit.'))); };
    i.click();
  });
}
// Android poate închide aplicația cât timp alegi fișierul; rezultatul vine atunci la repornire.
export function onRestoredFile({ opened, failed, created }) {
  if (!App || !BF) return;
  App.addListener('appRestoredResult', async (r) => {
    if (r.pluginId !== 'BackupFile') return;
    if (r.success === false) { failed((r.error && r.error.message) || 'Fișierul nu a putut fi folosit.'); return; }
    if (r.methodName === 'openFile' && r.data && typeof r.data.text === 'string') opened(r.data.text);
    if (r.methodName === 'createFile' && r.data && r.data.uri) {
      try { await BF.write({ uri: r.data.uri, data: created() }); } catch (e) { failed(e.message); }
    }
  });
}

// ---- recunoaștere vocală (microfon): plugin nativ pe Android, Web Speech API în browser
const SR = isNative ? registerPlugin('SpeechRecognition') : null;
const WebSR = !isNative ? (globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition) : null;
export const canListen = () => !!(SR || WebSR);
let webRec = null;
// ascultă o replică; întoarce variantele recunoscute (cea mai probabilă prima)
export async function listen({ lang = LANG, max = 5 } = {}) {
  if (SR) {
    const { available } = await SR.available().catch(() => ({ available: false }));
    if (!available) throw new Error('Recunoașterea vocală nu e disponibilă pe telefon (instalează/activează aplicația Google).');
    let p = await SR.checkPermissions().catch(() => ({}));
    if (p.speechRecognition !== 'granted') p = await SR.requestPermissions().catch(() => ({}));
    if (p.speechRecognition !== 'granted') throw new Error('Permite accesul la microfon (Setări Android → Aplicații → VV English → Permisiuni).');
    const r = await SR.start({ language: lang, maxResults: max, partialResults: false, popup: false });
    if (r && r.status === 'error') throw new Error(r.message || 'Nu te-am auzit.');
    return (r && r.matches) || [];
  }
  if (WebSR) {
    return new Promise((resolve, reject) => {
      const rec = new WebSR(); webRec = rec;
      rec.lang = lang; rec.maxAlternatives = max; rec.interimResults = false; rec.continuous = false;
      let got = [];
      rec.onresult = (e) => { got = Array.from(e.results[0] || []).map((a) => a.transcript); };
      rec.onerror = (e) => reject(new Error(e.error === 'no-speech' ? 'Nu te-am auzit. Încearcă din nou.' : e.error === 'not-allowed' ? 'Permite accesul la microfon.' : 'Eroare microfon: ' + e.error));
      rec.onend = () => { webRec = null; resolve(got); };
      rec.start();
    });
  }
  throw new Error('Microfonul nu e disponibil aici.');
}
export async function stopListening() {
  try { if (SR) await SR.stop(); else if (webRec) webRec.stop(); } catch (e) { /* ignore */ }
}
