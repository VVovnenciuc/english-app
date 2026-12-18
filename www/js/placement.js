// Motorul testului de plasare adaptiv (fără interfață, testabil în node).
// Abilitatea θ e pe scara nivelurilor: A1 = 1, A2 = 2, B1 = 3, B2 = 4, C1 = 5 (C1 stăpânit ≈ 5,5+).
// După fiecare răspuns θ se actualizează (model logistic cu ghicire), pasul scade în timp.
// Tipurile urmează proporțiile cerute: gramatică 40%, vocabular 25%, citire 20%, ascultare 15%.
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const MIX = { g: 0.4, v: 0.25, r: 0.2, l: 0.15 };
export const MIN_Q = 35, MAX_Q = 50;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const pCorrect = (theta, li) => 0.12 + 0.88 / (1 + Math.exp(-1.8 * (theta - li)));

export function createPlacement(bank, { rng = Math.random, start = 2.4 } = {}) {
  const st = { theta: start, n: 0, asked: new Set(), hist: [], cnt: { g: 0, v: 0, r: 0, l: 0 }, log: [], lastText: null };
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];

  function next() {
    // tipul cu cel mai mare deficit față de proporții
    const n1 = st.n + 1;
    const k = Object.keys(MIX).sort((a, b) => (MIX[b] * n1 - st.cnt[b]) - (MIX[a] * n1 - st.cnt[a]))[0];
    // nivelul: cel mai apropiat de θ (puțin peste, ca să „testeze plafonul”)
    const target = clamp(Math.round(st.theta + 0.15), 1, 5);
    const order = [target, target - 1, target + 1, target - 2, target + 2].filter((x) => x >= 1 && x <= 5);
    for (const kind of [k, ...Object.keys(MIX).filter((x) => x !== k)]) {
      for (const li of order) {
        let c = bank.filter((it) => it.k === kind && it.li === li && !st.asked.has(it.id));
        const other = c.filter((it) => !it.tk || it.tk !== st.lastText);
        if (other.length) c = other;
        if (c.length) return pick(c);
      }
    }
    return null;
  }

  function answer(it, correct) {
    const p = pCorrect(st.theta, it.li);
    const K = Math.max(0.15, 0.9 / Math.sqrt(st.n + 1));
    st.theta = clamp(st.theta + K * ((correct ? 1 : 0) - p) * 1.3, 0.3, 6);
    st.n++; st.asked.add(it.id); st.cnt[it.k]++; st.lastText = it.tk || null;
    st.hist.push(st.theta);
    st.log.push({ id: it.id, lv: it.lv, li: it.li, k: it.k, sk: it.sk, ok: !!correct });
  }

  function done() {
    if (st.n >= MAX_Q) return true;
    if (st.n < MIN_Q) return false;
    const last = st.hist.slice(-10);
    return Math.max(...last) - Math.min(...last) < 0.45;
  }

  function result() {
    const last = st.hist.slice(-8);
    const theta = last.length ? last.reduce((a, b) => a + b, 0) / last.length : st.theta;
    const li = clamp(Math.floor(theta), 1, 5);
    const below = theta < 1;
    const frac = theta - li;
    const level = below ? '< A1' : LEVELS[li - 1];
    const close = !below && li < 5 && frac >= 0.6 ? LEVELS[li] : null;
    // rezultate pe nivel
    const per = {};
    for (const e of st.log) { const p = per[e.lv] || (per[e.lv] = { n: 0, ok: 0 }); p.n++; if (e.ok) p.ok++; }
    // puncte slabe/forte la nivelul tău (și sub el); separat, ce lipsește pentru nivelul următor
    const tally = (f) => { const o = {}; for (const e of st.log) { if (!f(e)) continue; const s = o[e.sk] || (o[e.sk] = { n: 0, ok: 0 }); s.n++; if (e.ok) s.ok++; } return o; };
    const rate = (s) => s.ok / s.n;
    const weakOf = (o) => Object.entries(o).filter(([, s]) => s.n - s.ok >= 2 && rate(s) < 0.6).sort((a, b) => rate(a[1]) - rate(b[1])).slice(0, 3).map(([k]) => k);
    const own = tally((e) => e.li <= li);
    const weak = weakOf(own);
    const nextUp = li < 5 ? weakOf(tally((e) => e.li === li + 1)).filter((k) => !weak.includes(k)) : [];
    const strong = Object.entries(own).filter(([, s]) => s.n >= 3 && rate(s) >= 0.85).sort((a, b) => rate(b[1]) - rate(a[1]) || b[1].n - a[1].n).slice(0, 3).map(([k]) => k);
    const sk = tally(() => true);
    const start = below ? 'A1' : close || level;
    return { theta: Math.round(theta * 100) / 100, level, close, start, n: st.n, per, weak, nextUp, strong, skills: sk };
  }

  return { st, next, answer, done, result };
}
