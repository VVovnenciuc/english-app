// Orașul de pe ecranul Azi, desenat ca SVG pe straturi: 6 locuri, 3 stiluri (ilustrație, hârtie decupată, neon), oră și vreme.
export const CITY = { london: 'London', newyork: 'New York', edinburgh: 'Edinburgh', sanfrancisco: 'San Francisco', cornwall: 'Cornwall', washington: 'Washington' };
export const HI = { dimineata: 'Good morning!', zi: 'Good afternoon!', seara: 'Good evening!', noapte: 'Good night!' };
const T = {
  dimineata: {
    sky: ['#8fb4e8', '#ffd2b8', '#ffeed6'],
    mul: [1, 0.95, 0.92],
    fog: '#ffd9c4',
    sun: '#fff0c0',
    at: [322, 96],
    ink: '#2a2540',
    lit: 0,
    water: ['#e7b9ae', '#7f9cc4'],
  },
  zi: {
    sky: ['#4d9ff0', '#9fd2ff', '#e6f6ff'],
    mul: [1, 1, 1],
    fog: '#cfe8fb',
    sun: '#fff3b0',
    at: [330, 50],
    ink: '#0c2c4d',
    lit: 0,
    water: ['#8cc8ee', '#3d84c4'],
  },
  seara: {
    sky: ['#2b2a6b', '#c4588a', '#ffb072'],
    mul: [0.82, 0.66, 0.78],
    fog: '#d8708a',
    sun: '#ffd79a',
    at: [312, 128],
    ink: '#fff',
    lit: 1,
    water: ['#e58a7c', '#4a3a7c'],
  },
  noapte: {
    sky: ['#070b26', '#16215a', '#3a4590'],
    mul: [0.42, 0.46, 0.74],
    fog: '#2b3678',
    sun: '#f7f3dc',
    at: [330, 46],
    ink: '#fff',
    lit: 1,
    water: ['#2c3a80', '#101a48'],
  },
};
const hx = (h) => {
    if (h.length === 4) h = '#' + [...h.slice(1)].map((x) => x + x).join('');
    return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  },
  rgb = (a) =>
    '#' +
    a
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join(''),
  mix = (a, b, q) => rgb(hx(a).map((v, i) => v * (1 - q) + hx(b)[i] * q));
export function scene2d({ city, time, weather, style, done, n, from }) {
  const t = T[time],
    snow = weather === 'ninge' || weather === 'craciun',
    xmas = weather === 'craciun',
    wet = weather === 'ploua',
    neon = style === 'neon',
    paper = style === 'hartie',
    lit = t.lit || neon || wet;
  const base = paper ? { dimineata: '#c8553d', zi: '#1f6f8b', seara: '#6a2c70', noapte: '#1b2a6b' }[time] : 0;
  // D = adâncimea stratului: 0 aproape, 1 departe
  let D = 0;
  const col = (c) => {
    if (paper) return mix(base, '#ffffff', 0.1 + D * 0.66 + (hx(c).reduce((a, b) => a + b) / 765 - 0.5) * 0.2);
    const m = rgb(hx(c).map((v, i) => v * t.mul[i]));
    return mix(wet ? mix(m, '#5c6b80', 0.28) : m, t.fog, D * 0.72);
  };
  const NE = ['#5fd4ff', '#ff6fb5', '#8f8bff', '#5ff0b8', '#ffb35c'];
  const ne = (c) => {
    const v = hx(c),
      a = Math.max(...v),
      i = Math.min(...v);
    return a - i < 70 ? NE[(v[0] + v[1] * 3 + v[2] * 7) % 5] : rgb(v.map((q) => 40 + ((q - i) / (a - i)) * 215));
  };
  const P = (d, c, x = '') =>
    neon
      ? `<path d="${d}" fill="#0a0f2c" stroke="${ne(c)}" stroke-width="1.100" stroke-opacity="${1 - D * 0.55}" stroke-linejoin="round" ${x}/>`
      : `<path d="${d}" fill="${col(c)}" ${x}/>`;
  const R = (x, y, w, h, c, r = 0) =>
      P(r ? `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - r}h${-w}v${r - h}q0 ${-r} ${r} ${-r}z` : `M${x} ${y}h${w}v${h}h${-w}z`, c),
    C = (x, y, r, c, e = '') => P(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, c, e);
  const S = (d, c, w = 1.5, x = '') => `<path d="${d}" fill="none" stroke="${neon ? ne(c) : col(c)}" stroke-width="${neon ? Math.min(w, 1.2) : w}" ${x}/>`;
  const roof = (c) => (snow ? mix(c, '#ffffff', 0.82) : c);
  let wi = 0;
  const win = (x, y, w, h) => {
    wi++;
    const on = lit && wi % 5 !== 3;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="${on ? (wi % 7 ? '#ffd873' : '#ffb45c') : neon ? '#1c2658' : paper ? mix(base, '#fff', D * 0.5) : col('#4c6480')}" ${on && wi % 6 === 0 ? 'class="tw"' : ''}/>`;
  };
  const grid = (x, y, w, h, a, b) => {
    let o = '';
    for (let i = 0; i < a; i++)
      for (let j = 0; j < b; j++)
        o += win(+(x + ((i + 0.22) * w) / a).toFixed(1), +(y + ((j + 0.2) * h) / b).toFixed(1), +((w / a) * 0.56).toFixed(1), +((h / b) * 0.55).toFixed(1));
    return o;
  };
  const house = (x, w, h, wall, rf, tim, B = 176) => {
    const y = B - h,
      m = x + w / 2,
      r = w * 0.6;
    let o = P(`M${x} ${B}V${y}L${m} ${y - r}L${x + w} ${y}V${B}z`, wall);
    if (!neon && !paper) o += `<path d="M${m} ${y - r}L${x + w} ${y}V${B}H${m}z" fill="#000" opacity=".09"/>`;
    if (tim)
      o += S(
        `M${x + 1} ${B}V${y}M${x + w - 1} ${B}V${y}M${x} ${y}h${w}M${x} ${y + h * 0.45}h${w}M${x} ${y + h * 0.45}l${w * 0.26} ${h * 0.55}M${x + w} ${y + h * 0.45}l${-w * 0.26} ${h * 0.55}M${x + w * 0.22} ${y}L${m} ${y - r * 0.5}L${x + w * 0.78} ${y}`,
        '#5a3a2b',
        1.6,
      );
    return (
      o +
      grid(x + w * 0.1, y + h * 0.04, w * 0.8, h * 0.8, w > 26 ? 3 : 2, h > 34 ? 3 : 2) +
      win(m - 2.2, y - r * 0.5, 4.4, 5) +
      P(`M${m} ${y - r - 3.5}L${x + w + 3.5} ${y + 1.5}l-2.500 2.500L${m} ${y - r + 2}L${x - 1} ${y + 4}l-2.500 -2.500z`, roof(rf)) +
      R(x + w * 0.72, y - r * 0.85, 3.6, 9, '#8a5546')
    );
  };
  const tree = (x, s, B = 176) =>
    `<g class="sway" style="transform-origin:${x}px ${B}px">` +
    S(`M${x} ${B}v${-10 * s}`, '#6a4a35', 2.6) +
    C(x, B - 17 * s, 9 * s, snow ? '#dfe9ee' : '#4c9a5c') +
    C(x - 6 * s, B - 12 * s, 6.5 * s, snow ? '#c9d8de' : '#3f8a50') +
    C(x + 6 * s, B - 12.5 * s, 6 * s, snow ? '#eef4f7' : '#5fae6b') +
    '</g>';
  const fir = (x, s, B = 176) => {
    let o = R(x - 1.2 * s, B - 5 * s, 2.4 * s, 5 * s, '#5b4030');
    for (let i = 0; i < 3; i++) {
      const w = (10 - i * 2.4) * s,
        y = B - 4 * s - i * 8 * s;
      o += P(
        `M${x - w} ${y}L${x} ${y - 13 * s}L${x + w} ${y}q${-w} ${-3 * s} ${-2 * w} 0z`,
        snow ? ['#a9c4c4', '#c9dcdc', '#eef5f5'][i] : ['#1f5c46', '#28705a', '#35866a'][i],
      );
    }
    return o;
  };
  const hill = (y, a, c, k) => {
    let d = `M0 230V${y}`;
    for (let i = 1; i <= 8; i++) d += `Q${i * 50 - 25} ${y + a * Math.sin(i * 1.7 + k)} ${i * 50} ${y + a * 0.5 * Math.sin(i * 1.1 + k)}`;
    return P(d + 'V230z', c);
  };
  const alps = (y, s, c) => {
    let o = '';
    [
      [20, 58],
      [78, 86],
      [140, 62],
      [196, 98],
      [258, 70],
      [318, 92],
      [382, 64],
    ].forEach(([x, h], i) => {
      h *= s;
      const w = h * 0.95;
      o +=
        P(`M${x - w} ${y}L${x - w * 0.3} ${y - h * 0.72}L${x} ${y - h}L${x + w * 0.34} ${y - h * 0.62}L${x + w} ${y}z`, c) +
        P(
          `M${x - w * 0.3} ${y - h * 0.72}L${x} ${y - h}L${x + w * 0.34} ${y - h * 0.62}l${-w * 0.13} ${-h * 0.02}l${-w * 0.1} ${h * 0.09}l${-w * 0.12} ${-h * 0.1}l${-w * 0.12} ${h * 0.08}z`,
          '#ffffff',
        );
      if (!neon && !paper) o += `<path d="M${x} ${y - h}L${x + w * 0.34} ${y - h * 0.62}L${x + w} ${y}H${x + w * 0.1}z" fill="#1a2550" opacity=".13"/>`;
    });
    return o;
  };
  const water = (y, h) =>
    `<rect y="${y}" width="400" height="${h}" fill="${neon ? '#0a1236' : paper ? mix(base, '#fff', 0.2) : 'url(#wa)'}"/>` +
    Array.from(
      { length: 16 },
      (_, i) =>
        `<path class="wv" style="animation-delay:-${i * 0.7}s" d="M${(i * 67) % 380} ${y + 4 + ((i * 11) % (h - 5))}q7 -2.500 14 0t14 0" fill="none" stroke="${lit ? '#ffd9a0' : '#fff'}" stroke-width="1" opacity=".55"/>`,
    ).join('');
  const boat = (y, c, cl) =>
    `<g class="${cl}"><g class="bob">` +
    P(`M0 ${y}h58l-7 10H8z`, c) +
    R(12, y - 9, 30, 9, '#fff', 2) +
    grid(13, y - 8, 28, 7, 5, 1) +
    R(20, y - 15, 9, 6, '#fff', 1) +
    S(`M46 ${y}v-20`, '#fff', 1.3) +
    P(`M46 ${y - 20}h9v2h-9zM46 ${y - 18}h9v2h-9zM46 ${y - 16}h9v2h-9z`, '#d22') +
    '</g></g>';
  // turn rotund sau zid cu creneluri
  const cren = (x, y, w, h, c) => {
    const k = Math.max(2, Math.round(w / 7)),
      s = w / (k * 2 - 1);
    let d = `M${x} ${y + h}V${y}`;
    for (let i = 0; i < k; i++) d += `v-3h${s.toFixed(2)}v3` + (i < k - 1 ? `h${s.toFixed(2)}` : '');
    return P(d + `V${y + h}z`, c);
  };
  const saltire = (x, y) =>
    `<g class="flag">${P(`M${x} ${y}h14v9h-14z`, '#1f5fb0')}${S(`M${x} ${y}l14 9M${x + 14} ${y}l-14 9`, '#fff', 1.5)}</g>`;
  const stripes = (x, y) =>
    `<g class="flag">${P(`M${x} ${y}h15v9h-15z`, '#fff')}${S([0, 1, 2, 3].map((i) => `M${x} ${y + 1 + i * 2.4}h15`).join(''), '#c8202c', 1.2)}${P(`M${x} ${y}h6v5h-6z`, '#2a4a90')}</g>`;
  const yacht = (y, c, cl) =>
    `<g class="${cl}"><g class="bob">${P(`M6 ${y}h34l-6 8H11z`, c)}${S(`M22 ${y}v-32`, '#6a4a35', 1.4)}${P(`M24 ${y - 31}L39 ${y - 3}H24z`, '#fff')}${P(`M20 ${y - 27}L8 ${y - 3}h12z`, '#f0b45a')}</g></g>`;
  const cherry = (x, s, B = 176) =>
    snow
      ? tree(x, s, B)
      : `<g class="sway" style="transform-origin:${x}px ${B}px">` +
        S(`M${x} ${B}v${-10 * s}`, '#5a3a35', 2.6) +
        C(x, B - 17 * s, 9 * s, '#f4a9c4') +
        C(x - 6 * s, B - 12 * s, 6.5 * s, '#ee8fb2') +
        C(x + 6 * s, B - 12.5 * s, 6 * s, '#fbc9da') +
        '</g>';
  const W = {
    london() {
      D = 0.74;
      let far = '';
      for (let i = 0; i < 17; i++) far += R(i * 25 - 6, 160 - 16 - ((i * 37) % 26), 22, 40, '#8fa0b8');
      far += P('M222 160L236 58L240 66L250 160z', '#a9c4da') + P('M176 160V112q2 -24 12 -30q10 6 12 30V160z', '#8fb0c0') + S('M178 124l20 -16M177 142l23 -20M184 156l16 -14', '#6d8fa4', 1);
      D = 0.24;
      const cx = 322,
        cy = 104,
        r = 47;
      let mid =
        S(`M${cx} ${cy}L${cx - 24} 160M${cx} ${cy}L${cx + 24} 160`, '#e3e9f0', 4) +
        `<g class="rad" style="transform-origin:${cx}px ${cy}px">` +
        S(`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, '#eef2f7', 3) +
        S(`M${cx - r + 5} ${cy}a${r - 5} ${r - 5} 0 1 0 ${2 * r - 10} 0a${r - 5} ${r - 5} 0 1 0 ${-2 * r + 10} 0`, '#cfd8e3', 1);
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8,
          x = cx + Math.cos(a) * r,
          y = cy + Math.sin(a) * r;
        mid += S(`M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}`, '#d5dde7', 0.6) + `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${C(0, 0, 3.4, lit ? '#ffd873' : '#7fb4d8')}</g>`;
      }
      mid += '</g>' + C(cx, cy, 4, '#c3ccd8');
      D = 0.1;
      const g = '#cda869',
        g2 = '#b58f52';
      // Parlamentul și Big Ben
      mid +=
        '<g transform="translate(17 32) scale(.8)">' +
        R(98, 128, 104, 34, g) +
        grid(100, 131, 100, 28, 16, 2) +
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => P(`M${98 + i * 12.6} 128l2 -9 2 9z`, g2)).join('') +
        P('M142 128v-14l8 -16 8 16v14z', g2) +
        R(196, 98, 21, 64, g) +
        grid(198, 104, 17, 52, 3, 5) +
        [196, 213].map((x) => P(`M${x} 98l2 -10 2 10z`, g2)).join('') +
        S('M206.500 98v-14', '#8a7a5c', 1.3) +
        `<g class="flag">${P('M207 84h12v7h-12z', '#24408e')}${S('M207 87.500h12M213 84v7', '#fff', 2.2)}${S('M207 87.500h12M213 84v7', '#d0202c', 1.1)}</g>` +
        R(76, 76, 18, 86, g) +
        S('M80 100v60M85 100v60M90 100v60', g2, 1.1) +
        R(74, 74, 22, 21, g2) +
        C(85, 84.5, 8, lit ? '#fff0b8' : '#fbf8ee') +
        S('M85 84.500v-6M85 84.500l4 2.500', '#222', 1.3) +
        P(`M74 74l4 -11h14l4 11z`, roof('#5d6f78')) +
        R(79, 56, 12, 7, g) +
        P('M78 56L85 34L92 56z', roof('#5d6f78')) +
        S('M85 34v-6', '#d8b04a', 1.4) +
        '</g>';
      // autobuzul roșu, pe chei
      mid +=
        R(-10, 157, 420, 5, '#8f8a86') +
        `<g class="trol">${R(236, 137, 34, 19, '#d0202c', 2)}${grid(238, 139, 30, 6, 6, 1)}${grid(238, 147, 24, 6, 4, 1)}${C(243, 157, 2.8, '#22252e')}${C(263, 157, 2.8, '#22252e')}</g>` +
        tree(20, 1.05, 160) +
        tree(44, 0.85, 160) +
        tree(224, 0.7, 160) +
        tree(386, 1, 160);
      return { far, mid, near: water(161, 38) + boat(168, '#24408e', 'sail') + `<g class="sail b2">${boat(178, '#b4553d', '')}</g>`, birds: 1 };
    },
    edinburgh() {
      D = 0.72;
      let far = hill(152, 10, '#8fae9c', 1) + P('M250 176Q290 150 306 118q10 -14 24 -10q18 6 26 26q14 26 44 34v20H250z', '#7f9f84');
      for (let i = 0; i < 9; i++) far += R(i * 30 - 4, 176 - 18 - ((i * 31) % 18), 26, 40, '#a7a6ae');
      D = 0.14;
      const s1 = '#b7a78f',
        s2 = '#9c8d78';
      let mid =
        P('M62 178L84 146L104 138L116 122L150 116L236 114L254 126L272 134L286 156L302 178z', '#6f6a62') +
        P('M84 146L104 138L116 122L128 140L112 160L92 178H62z', '#5c5750') +
        P('M236 114L254 126L272 134L286 156L262 150L250 132z', '#7f796f') +
        P('M62 178q30 -14 60 -6q60 10 120 -2q34 -4 60 8z', snow ? '#e8eff5' : '#5f8f5a') +
        cren(112, 104, 134, 18, s2) +
        cren(122, 84, 34, 24, s1) +
        grid(125, 88, 28, 16, 4, 2) +
        house(158, 40, 24, s1, '#5d6a75', 0, 106) +
        cren(200, 74, 18, 34, s1) +
        win(206, 80, 6, 7) +
        house(218, 26, 16, s2, '#5d6a75', 0, 106) +
        C(138, 110, 13, s2) +
        cren(125, 104, 26, 16, s2) +
        S('M209 71v-20', '#6b6676', 1.4) +
        saltire(209, 51);
      // turla monumentului
      const m = '#6d6660';
      mid +=
        R(328, 118, 34, 58, m) +
        P('M337 176v-28q8 -14 16 0v28z', '#4a4452') +
        P('M328 118l3 -16 3 16zM356 118l3 -16 3 16z', m) +
        R(336, 88, 18, 32, m) +
        win(342, 96, 6, 16) +
        P('M336 88l2 -10 2 10zM350 88l2 -10 2 10z', m) +
        P('M339 88L345 44L351 88z', m) +
        S('M345 44v-6', m, 1.2);
      D = 0.04;
      const near =
        house(6, 26, 48, '#c9b698', '#5d6a75', 0) +
        house(34, 26, 40, '#d8c8ae', '#6a5a55', 0) +
        house(62, 24, 52, '#b9a58a', '#5d6a75', 0) +
        tree(100, 0.9) +
        tree(122, 1.1) +
        house(250, 26, 38, '#d9a98a', '#5d6a75', 0) +
        house(278, 25, 48, '#c4b195', '#6a5a55', 0) +
        tree(316, 0.85) +
        house(370, 28, 44, '#cbbba2', '#5d6a75', 0);
      return { far, mid, near, birds: 1 };
    },
    cornwall() {
      D = 0.7;
      const far = hill(140, 12, '#9fc0a0', 2) + hill(150, 8, '#86b08c', 5);
      D = 0.12;
      let mid =
        P('M-10 170V104q40 -10 76 -2q50 8 84 26q22 14 34 42z', '#7fae6a') +
        P('M150 128q22 14 34 42h-60l8 -22z', '#8f7a66') +
        P('M-10 160q80 -10 190 6v10H-10z', '#a8937c') +
        P('M276 170l12 -28 16 -10 44 -2 26 12 36 10v18z', '#8b7867') +
        P('M288 142l16 -10 44 -2 26 12 -30 4z', snow ? '#eef3f8' : '#86b06c');
      const lh = (x, y, c) => P(`M${x - 9 + y * 0.05} ${132 - y}L${x - 8 + (y + 14) * 0.05} ${132 - y - 14}h${16 - (y + 14) * 0.1}L${x + 9 - y * 0.05} ${132 - y}z`, c);
      mid +=
        [0, 1, 2, 3, 4].map((i) => lh(326, i * 14, i % 2 ? '#d8342e' : '#fbfbfb')).join('') +
        R(317, 59, 18, 3.5, '#33405c') +
        R(320.5, 48, 11, 11, lit ? '#ffe08a' : '#cfe4f2') +
        P('M318 49q8 -14 16 0z', '#d8342e') +
        (lit ? '<path d="M326 53L200 24v44z" fill="url(#beam)" class="tw"/>' : '') +
        house(342, 24, 15, '#fbf8f2', '#5d6a75', 0, 134);
      mid += [
        [10, 26, 22, '#fdf4e3', 124],
        [40, 24, 24, '#a9cfe0', 126],
        [68, 26, 20, '#f4c9b8', 132],
        [98, 24, 22, '#fbf1d0', 142],
        [4, 26, 24, '#f0b8a0', 158],
        [34, 26, 26, '#fbfbfb', 160],
        [64, 24, 24, '#bcd9c4', 162],
        [92, 26, 24, '#f6dc9a', 163],
        [122, 24, 22, '#cfd9ea', 165],
      ]
        .map(([x, w, h, c, B]) => house(x, w, h, c, '#5d6a75', 0, B))
        .join('');
      return { far, mid, near: water(160, 39) + yacht(172, '#24408e', 'sail') + `<g class="sail b2">${yacht(180, '#c8502c', '')}</g>`, birds: 1 };
    },
    newyork() {
      D = 0.66;
      let far = '';
      for (let i = 0; i < 22; i++) {
        const h = 34 + ((i * 47) % 58);
        far += R(i * 19 - 6, 160 - h, 17, h, '#8d9cb8') + (i % 3 ? '' : grid(i * 19 - 4, 164 - h, 13, h - 8, 2, 5));
      }
      D = 0.18;
      const b = (x, w, h, c, a, k) => R(x, 160 - h, w, h, c) + grid(x + 1.5, 163 - h, w - 3, h - 6, a, k);
      let mid =
        '<g transform="translate(0 35) scale(1 .78)">' +
        b(4, 24, 62, '#a1563f', 4, 7) +
        b(30, 20, 88, '#6f86a8', 3, 10) +
        b(52, 26, 54, '#c9b698', 4, 6) +
        // Empire State
        b(84, 38, 40, '#cfc4ae', 6, 4) +
        b(89, 28, 72, '#d8cdb8', 5, 7) +
        b(94, 18, 100, '#dfd6c2', 3, 10) +
        R(99, 50, 8, 11, '#cfc4ae') +
        P('M100 50l3 -9 3 9z', '#aeb8c6') +
        S('M103 41v-19', '#aeb8c6', 1.4) +
        '<circle class="tw" cx="103" cy="21" r="1.800" fill="#ff4b4b"/>' +
        b(126, 22, 60, '#7f94b4', 3, 7) +
        // Chrysler
        b(152, 24, 76, '#c3c9d4', 4, 8) +
        P('M152 84q0 -26 12 -34q12 8 12 34z', '#dfe6ee') +
        S('M155 82q9 -16 18 0M157 73q7 -13 14 0M159 65q5 -9 10 0', '#8fa0b4', 1.2) +
        P('M162.500 52L164 24L165.500 52z', '#dfe6ee') +
        b(180, 28, 50, '#b4694f', 4, 5) +
        b(210, 19, 82, '#8aa6c4', 3, 9) +
        b(231, 24, 44, '#d2b48c', 4, 5) +
        b(258, 18, 60, '#7a8fae', 3, 7) +
        '</g>';
      // Statuia Libertății, pe insula ei
      D = 0.02;
      const v = '#6fb59a',
        v2 = '#5a9c84';
      mid +=
        P('M284 164q50 -12 104 0z', snow ? '#e8eff5' : '#7fae6a') +
        R(308, 144, 56, 14, '#b9a88c') +
        P('M320 144l4 -26h24l4 26z', '#cdbfa6') +
        grid(328, 124, 16, 12, 3, 1) +
        P('M326 118l4 -34q0 -8 6 -9q7 1 7 9l4 34z', v) +
        S('M332 116l2 -28M337 116v-30M342 116l-3 -28', v2, 1.2) +
        P('M331 88L322 60l4 -2 9 22z', v) +
        P('M340 86l8 -4 3 14 -6 3z', v2) +
        C(336.5, 71, 4.6, v) +
        S('M331 68l-4 -4M333 66l-3 -6M336.500 65v-7M340 66l3 -6M342 68l4 -4', v, 1.3) +
        R(320.5, 54, 6, 4, v2) +
        P('M320.500 54q-1 -7 3 -11q4 4 3 11z', '#ffc23d', 'class="tw"');
      return { far, mid, near: water(160, 39) + boat(167, '#f0a81d', 'sail') + `<g class="sail b2">${boat(178, '#24408e', '')}</g>`, birds: 1 };
    },
    sanfrancisco() {
      D = 0.68;
      const far =
        hill(136, 16, '#9db59a', 1) +
        R(22, 96, 15, 50, '#a3afc4') +
        R(42, 84, 13, 60, '#94a3bd') +
        P('M62 146L71 52L80 146z', '#e3e6ec') +
        R(84, 92, 16, 54, '#8d9cb8') +
        R(104, 104, 18, 40, '#a3afc4');
      D = 0.2;
      const c = '#c8452c';
      let mid = water(140, 36) + P('M-10 176V136q30 -4 52 16q10 14 34 24zM410 176V122q-34 2 -56 24q-8 16 -26 30z', '#8a9a68');
      const yc = (x) => {
        const u = Math.abs(((x - 115 + 170) % 170) / 85 - 1); // 0 la mijloc, 1 la turnuri
        return 128 - 62 * u * u;
      };
      let cab = '',
        hang = '';
      for (let x = -10; x <= 410; x += 7) {
        cab += `${x === -10 ? 'M' : 'L'}${x} ${yc(x).toFixed(1)}`;
        hang += `M${x} ${yc(x).toFixed(1)}V132`;
      }
      const tw = (x) =>
        R(x - 7, 62, 5, 100, c) +
        R(x + 2, 62, 5, 100, c) +
        [66, 82, 98, 114].map((y) => R(x - 7, y, 14, 5, c)).join('') +
        R(x - 11, 156, 22, 10, '#b9b4ac') +
        `<circle class="tw" cx="${x}" cy="60" r="1.800" fill="#ff5a4b"/>`;
      mid += S(hang, c, 0.7) + S(cab, c, 2.2) + tw(115) + tw(285) + R(-10, 131, 420, 5.5, c) + S('M-10 138h420', '#8f2f1e', 1.4);
      D = 0.03;
      // casele victoriene colorate
      const lady = (x, w) => {
        const [h, k, tr] = w;
        return (
          house(x, 25, h, k, '#5d5a66', 0) +
          R(x + 2, 176 - h * 0.62, 11, h * 0.62, tr) +
          P(`M${x + 1} ${176 - h * 0.62}l6.500 -6 6.500 6z`, k) +
          win(x + 5, 176 - h * 0.5, 5, 7) +
          R(x + 16, 176 - 12, 6, 12, '#5a3a2b')
        );
      };
      const near =
        lady(150, [38, '#8fb7d4', '#fff']) +
        lady(177, [42, '#f2d98f', '#fff']) +
        lady(204, [38, '#e8a0a0', '#fff']) +
        lady(231, [43, '#a9cf9f', '#fff']) +
        lady(258, [39, '#c3a9d8', '#fff']) +
        tree(20, 1.1) +
        tree(48, 0.9) +
        tree(132, 0.8) +
        tree(300, 0.9) +
        fir(332, 1.3, 180) +
        fir(356, 1.6, 180) +
        fir(382, 1.25, 180);
      return { far, mid, near, birds: 1 };
    },
    washington() {
      D = 0.72;
      let far = hill(158, 6, '#9bb89a', 3);
      for (let i = 0; i < 14; i++) far += R(i * 30 - 4, 176 - 18 - ((i * 23) % 14), 26, 30, '#b3b0ae');
      D = 0.2;
      const w = '#f3f1ea',
        w2 = '#d9d6cc',
        m = 252;
      const cols = (x, y, W2, h, k) => Array.from({ length: k }, (_, i) => R(+(x + (i * (W2 - 3)) / (k - 1)).toFixed(1), y, 3, h, w)).join('');
      let mid =
        P('M96 176L100 66L104 57L108 66L112 176z', '#efece4') +
        (neon || paper ? '' : '<path d="M104 57L108 66L112 176h-8z" fill="#24304f" opacity=".12"/>') +
        '<circle class="tw" cx="104" cy="60" r="1.400" fill="#ff4b4b"/>';
      D = 0.08;
      mid +=
        R(m - 96, 170, 192, 8, w2) +
        R(m - 92, 138, 184, 34, w) +
        grid(m - 90, 141, 56, 28, 8, 2) +
        grid(m + 34, 141, 56, 28, 8, 2) +
        R(m - 30, 140, 60, 32, w2) +
        cols(m - 29, 142, 58, 28, 8) +
        P(`M${m - 33} 140l33 -13 33 13z`, w) +
        R(m - 26, 118, 52, 12, w) +
        R(m - 21, 98, 42, 20, w2) +
        cols(m - 21, 98, 42, 20, 9) +
        R(m - 23, 95, 46, 4, w) +
        P(`M${m - 20} 95q0 -34 20 -40q20 6 20 40z`, snow ? '#ffffff' : '#ece9e0') +
        S(`M${m - 10} 95q0 -28 10 -39M${m + 10} 95q0 -28 -10 -39M${m} 95V56`, w2, 1.2) +
        R(m - 4, 47, 8, 9, w) +
        P(`M${m - 4} 47q4 -6 8 0z`, w2) +
        S(`M${m} 43v-8`, '#7d8a86', 2.2) +
        S(`M${m - 74} 138v-20M${m + 60} 138v-20`, '#a9a39a', 1.3) +
        stripes(m - 74, 118) +
        stripes(m + 60, 118);
      D = 0;
      const near = [
        [16, 1.15],
        [44, 0.95],
        [70, 1.2],
        [134, 1],
        [158, 0.8],
        [350, 1],
        [376, 1.25],
      ]
        .map(([x, s]) => cherry(x, s))
        .join('');
      return { far, mid, near, birds: 1 };
    },
  };
  const w = W[city](),
    rail = 200,
    st = Array.from({ length: n }, (_, i) => 132 + (i * 232) / Math.max(1, n - 1)),
    at = done ? st[Math.min(done, n) - 1] : 20;
  D = 0;
  const cloud = (x, y, s, o, c) =>
    `<g class="cl" style="animation-duration:${c}s;animation-delay:-${x}s"><g transform="translate(0 ${y}) scale(${s})" fill="${paper ? mix(base, '#fff', 0.9) : neon ? 'none' : wet ? '#76849a' : time === 'noapte' ? '#4a5698' : time === 'seara' ? '#f0a0a8' : '#fff'}" ${neon ? 'stroke="#7f8fe0"' : ''} opacity="${o}"><path d="M9 26a11 11 0 0 1 3 -21.500A17 17 0 0 1 44 3a13 13 0 0 1 24 7a8.500 8.500 0 0 1 0 16z"/></g></g>`;
  const drops = wet
    ? Array.from(
        { length: 46 },
        (_, i) =>
          `<path class="rn" style="animation-delay:-${((i * 0.137) % 0.9).toFixed(2)}s" d="M${(i * 53) % 430} -20l-5 15" stroke="#dbe8ff" stroke-width="1" opacity=".6"/>`,
      ).join('')
    : snow
      ? Array.from(
          { length: 44 },
          (_, i) =>
            `<circle class="sn" style="animation-delay:-${((i * 1.31) % 9).toFixed(1)}s;animation-duration:${6 + (i % 5)}s" cx="${(i * 47) % 400}" cy="-6" r="${1 + (i % 3) * 0.55}" fill="#fff" opacity=".9"/>`,
        ).join('')
      : '';
  const lights = (y, k) => {
    let o = `<path d="M0 ${y}${[0, 1, 2, 3, 4].map((i) => `Q${i * 80 + 40} ${y + 15} ${i * 80 + 80} ${y}`).join('')}" fill="none" stroke="#26331f" stroke-width="1"/>`;
    for (let i = 1; i < 30; i++) {
      const u = ((i * 13.4) % 80) / 80,
        x = i * 13.4;
      if (x < 400)
        o += `<circle class="tw" style="animation-delay:-${(i % 5) * 0.6}s" cx="${x.toFixed(1)}" cy="${(y + 30 * u * (1 - u) + 1.5).toFixed(1)}" r="2" fill="${['#ffd34d', '#ff6b6b', '#6be08f', '#7cc4ff'][(i + k) % 4]}"/>`;
    }
    return o;
  };
  const market = xmas
    ? [30, 336]
        .map(
          (x, i) =>
            R(x, 180, 34, 15, '#8a5a3c') +
            P(`M${x - 4} 181l5 -9h32l5 9z`, i ? '#c0392b' : '#1f7a4d') +
            P(`M${x - 4} 181h42v2.500q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0z`, '#fff') +
            `<rect x="${x + 3}" y="185" width="28" height="7" fill="#ffd873"/>`,
        )
        .join('') +
      fir(200, 1.5, 197) +
      Array.from(
        { length: 9 },
        (_, i) =>
          `<circle class="tw" style="animation-delay:-${i * 0.4}s" cx="${200 + [-8, 5, -3, 9, 1, -5, 4, -2, 0][i]}" cy="${190 - i * 4.2}" r="1.500" fill="${['#ffd34d', '#ff6b6b', '#7cc4ff'][i % 3]}"/>`,
      ).join('') +
      '<path class="tw" d="M200 141l1.800 4 4.200 .4-3.200 2.900 1 4.200-3.800-2.200-3.800 2.200 1-4.200-3.200-2.900 4.200-.4z" fill="#ffd34d"/>'
    : '';
  const bridge = city === 'london' || city === 'newyork' || city === 'cornwall',
    ground = snow ? '#e8eff5' : { edinburgh: '#7fa36a', sanfrancisco: '#93ab74', washington: '#86ab6c' }[city] || '#7d8894';
  const [c1, c2] = {
    london: ['#c8202c', '#f7f8fb'],
    edinburgh: ['#1f3d6b', '#f4f4f4'],
    cornwall: ['#1f5c3a', '#f0d9a0'],
    newyork: ['#dfe4ea', '#1f4fa0'],
    sanfrancisco: ['#f4f4f4', '#c8502c'],
    washington: ['#dfe4ea', '#c8202c'],
  }[city];
  const train =
    P('M0 197v-17q0 -4 4 -4h36q3 0 3 3v18z', c1) +
    P('M45 197v-18q0 -3 3 -3h35q3 0 3 3v18z', c1) +
    P('M88 197v-18q0 -3 3 -3h24q15 2 22 15q3 6 -4 6z', c1) +
    P('M0 190h43v3H0zM45 190h41v3H45zM88 190h49.500q1 1.500 1.200 3H88z', c2) +
    `<path d="M118 179q9 2 14 9h-14z" fill="${neon ? '#9fd0ff' : '#1d2740'}"/>` +
    [4, 14, 24, 34, 50, 60, 70, 92, 102].map((x) => `<rect x="${x}" y="180" width="7" height="6" rx="1.500" fill="${lit ? '#ffe08a' : '#26324a'}"/>`).join('') +
    S('M60 176l6 -7 6 7M58 169h16', '#5a6070', 1.3) +
    (lit ? '<path d="M137 190l58 -9v20z" fill="url(#beam)"/><circle cx="136" cy="191" r="1.800" fill="#fff6d0"/>' : '') +
    [9, 33, 54, 77, 97, 122]
      .map(
        (x) =>
          `<g class="wh" style="transform-origin:${x}px 198px"><circle cx="${x}" cy="198" r="3" fill="#2b2f3a"/><path d="M${x - 2} 198h4" stroke="#9aa3b5" stroke-width="1"/></g>`,
      )
      .join('');
  const svg = `<svg viewBox="0 0 400 214" preserveAspectRatio="xMidYMax slice" class="${style}" role="img" aria-label="${CITY[city]}: trenul arată pașii de azi, ${done} din ${n}"><defs><linearGradient id="sk" x2="0" y2="1">${(neon ? ['#050818', '#0c1238', '#2a1550'] : paper ? [mix(base, '#fff', 0.8), mix(base, '#fff', 0.9), '#fff'] : wet ? t.sky.map((c) => mix(c, '#54627a', 0.55)) : t.sky).map((c, i) => `<stop offset="${[0, 0.52, 0.84][i]}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="wa" x2="0" y2="1"><stop stop-color="${t.water[0]}"/><stop offset="1" stop-color="${t.water[1]}"/></linearGradient><radialGradient id="gl"><stop stop-color="${t.sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${t.sun}" stop-opacity=".3"/><stop offset="1" stop-color="${t.sun}" stop-opacity="0"/></radialGradient><linearGradient id="beam"><stop stop-color="#ffe9a8" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient><linearGradient id="hz" x2="0" y2="1"><stop stop-color="${t.fog}" stop-opacity="0"/><stop offset="1" stop-color="${t.fog}" stop-opacity=".5"/></linearGradient></defs>
  <rect width="400" height="214" fill="url(#sk)"/>${time === 'noapte' || neon ? Array.from({ length: 40 }, (_, i) => `<circle class="${i % 3 ? '' : 'tw'}" style="animation-delay:-${(i % 7) * 0.5}s" cx="${(i * 83.7) % 400}" cy="${((i * 37.3) % 104) + 3}" r="${i % 4 ? 0.7 : 1.3}" fill="#fff" opacity=".85"/>`).join('') + '<path class="met" d="M0 0l34 10" stroke="#fff" stroke-width="1.300" stroke-linecap="round"/>' : ''}
  <g class="ly" style="--d:.12"><g class="sun"><circle cx="${t.at[0]}" cy="${t.at[1]}" r="66" fill="url(#gl)"/>${time === 'noapte' ? `<path transform="translate(${t.at[0]} ${t.at[1]}) rotate(-24)" d="M4 -15A15 15 0 1 0 4 15A12.500 12.500 0 0 1 4 -15z" fill="${t.sun}"/>` : `<circle cx="${t.at[0]}" cy="${t.at[1]}" r="15" fill="${paper ? '#fff' : t.sun}"/>`}</g></g>
  <g class="ly" style="--d:.2">${cloud(10, 18, 0.95, 0.85, 90)}${cloud(62, 46, 0.6, 0.7, 130)}${cloud(104, 6, 0.7, 0.6, 150)}</g>
  <g class="ly l1" style="--d:.3">${w.far}</g>${neon || paper ? '' : '<rect y="90" width="400" height="90" fill="url(#hz)"/>'}
  ${!wet && (w.birds || time !== 'noapte') && !neon ? '<g class="brd"><path d="M0 0q4 -5 8 0q4 -5 8 0M22 9q3 -4 6 0q3 -4 6 0M14 -9q3 -4 6 0q3 -4 6 0" fill="none" stroke="#33405c" stroke-width="1.400"/></g>' : ''}
  <g class="ly l2" style="--d:.55">${w.mid}</g><g class="ly l3" style="--d:1">${bridge ? '' : `<path d="M-20 175h440v40H-20z" fill="${neon ? '#0a0f2c' : col(ground)}" ${neon ? 'stroke="#5fe0b0"' : ''}/>`}${w.near}</g>
  <path d="M0 197h400v17H0z" fill="${neon ? '#070b22' : col(bridge ? '#5b6470' : snow ? '#cfdae4' : '#6d6a66')}"/>${xmas ? lights(150, 0) + market : ''}<path d="M0 201h400" stroke="${neon ? '#ff5fa8' : lit ? '#aeb8dc' : '#e9e6e0'}" stroke-width="1.800"/><path d="M0 204h400" stroke="#0005" stroke-width="3" stroke-dasharray="3 5"/>
  ${st.map((x, i) => `<g transform="translate(${x} 209)"><circle r="3.600" fill="${i < done ? '#ffd34d' : '#ffffff'}" opacity="${i < done ? 1 : 0.5}"/>${i === done - 1 ? '<circle class="ping" r="3.600" fill="none" stroke="#ffd34d"/>' : ''}</g>`).join('')}
  <g id="train" style="transform:translateX(${from ?? -160}px)"><g class="rum">${train}</g></g>${drops}</svg>`;
  return { svg, x: at - 122, ink: neon || wet ? '#fff' : paper ? mix(base, '#000', 0.35) : t.ink };
}
