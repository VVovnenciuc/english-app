// Orașul ca machetă 3D (three.js, MIT): insulă rotundă, tren pe inel, un monument pentru fiecare loc. Se rotește cu degetul.
import * as THREE from 'three';
const V = THREE.Vector3,
  PI = Math.PI;
const TI = {
  dimineata: { sky: ['#8fb4e8', '#ffd2b8'], sun: '#ffd9b0', i: 2.6, h: ['#dce8ff', '#c9a98f', 1.5], pos: [9, 6, 5], lit: 0 },
  zi: { sky: ['#4d9ff0', '#d9f0ff'], sun: '#fff4dc', i: 3, h: ['#e8f4ff', '#a9b98f', 1.7], pos: [7, 11, 6], lit: 0 },
  seara: { sky: ['#3a2f78', '#ff9f78'], sun: '#ffb27a', i: 3.2, h: ['#d9c2ff', '#a8707c', 2.3], pos: [-10, 4, 5], lit: 1 },
  noapte: { sky: ['#070b26', '#2c3a80'], sun: '#b9c8ff', i: 1.7, h: ['#8c9fe6', '#4a4a80', 2], pos: [6, 9, -4], lit: 1 },
};
export function scene3d(box, o) {
  const t = TI[o.time],
    snow = o.weather === 'ninge' || o.weather === 'craciun',
    xmas = o.weather === 'craciun',
    wet = o.weather === 'ploua',
    lit = t.lit || wet;
  const rd = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  rd.setPixelRatio(Math.min(1.75, devicePixelRatio));
  rd.shadowMap.enabled = true;
  rd.shadowMap.type = THREE.PCFSoftShadowMap;
  rd.toneMapping = THREE.ACESFilmicToneMapping;
  rd.toneMappingExposure = 1.12;
  box.style.background = `linear-gradient(${wet ? '#46546c' : t.sky[0]}, ${wet ? '#a3b0c0' : t.sky[1]})`;
  box.append(rd.domElement);
  const sc = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(27, 2, 1, 80);
  const hemi = new THREE.HemisphereLight(...t.h),
    sun = new THREE.DirectionalLight(t.sun, wet ? t.i * 0.5 : t.i);
  sun.position.set(...t.pos);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 34 });
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 0.03;
  sc.add(hemi, sun);
  if (lit) {
    const q = new THREE.PointLight('#ffb765', 26, 7, 1.6);
    q.position.set(0, 1.9, 2.6);
    sc.add(q);
  }
  const W = new THREE.Group();
  sc.add(W);
  const mats = {},
    geos = {};
  const M = (c, e) =>
    mats[c + (e || '')] ||
    (mats[c + (e || '')] = new THREE.MeshStandardMaterial({
      color: c,
      roughness: 0.82,
      flatShading: true,
      ...(e ? { emissive: e, emissiveIntensity: 1.5 } : {}),
    }));
  const G = (k, f) => geos[k] || (geos[k] = f());
  const add = (g, m, x, y, z, p = W) => {
    const q = new THREE.Mesh(g, m);
    q.position.set(x, y, z);
    q.castShadow = q.receiveShadow = true;
    p.add(q);
    return q;
  };
  const bx = (w, h, d, c, x, y, z, p) => {
    const q = add(
      G('b', () => new THREE.BoxGeometry(1, 1, 1)),
      M(c),
      x,
      y + h / 2,
      z,
      p,
    );
    q.scale.set(w, h, d);
    return q;
  };
  const cy = (r1, r2, h, c, x, y, z, p, s = 14) =>
    add(
      G('c' + [r1, r2, h, s], () => new THREE.CylinderGeometry(r1, r2, h, s)),
      M(c),
      x,
      y + h / 2,
      z,
      p,
    );
  const sp = (r, c, x, y, z, p) =>
    add(
      G('s' + r, () => new THREE.IcosahedronGeometry(r, 2)),
      M(c),
      x,
      y,
      z,
      p,
    );
  const roofC = (c) => (snow ? '#eef3f8' : c);
  const prism = G('pr', () => {
    const s = new THREE.Shape();
    s.moveTo(-0.5, 0);
    s.lineTo(0.5, 0);
    s.lineTo(0, 1);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    return g;
  });
  const roof = (w, h, d, c, x, y, z, p) => {
    const q = add(prism, M(roofC(c)), x, y, z, p);
    q.scale.set(w, h, d);
    return q;
  };
  const pyr = (r, h, c, x, y, z, p, s = 4) => {
    const q = add(
      G('p' + [r, h, s], () => new THREE.ConeGeometry(r, h, s)),
      M(roofC(c)),
      x,
      y + h / 2,
      z,
      p,
    );
    if (s === 4) q.rotation.y = PI / 4;
    return q;
  };
  let wn = 0;
  const win = (w, h, x, y, z, p, side) => {
    wn++;
    const on = lit && wn % 4;
    const q = bx(side ? 0.03 : w, h, side ? w : 0.03, on ? '#ffdf9a' : '#4f6b8c', x, y, z, p);
    q.castShadow = false;
    if (on) q.material = M('#ffdf9a', '#ffb84d');
    return q;
  };
  const wins = (w, h, d, nx, ny, x, y, z, p) => {
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++)
        for (const s of [1, -1]) win((w / nx) * 0.45, (h / ny) * 0.5, x - w / 2 + ((i + 0.5) * w) / nx, y + ((j + 0.25) * h) / ny, z + (s * d) / 2, p);
  };
  const house = (x, z, c, rf, h = 1, a = Math.atan2(x, z)) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = a;
    W.add(g);
    bx(0.72, h, 0.66, c, 0, 0, 0, g);
    roof(0.86, 0.5, 0.78, rf, 0, h, 0, g);
    wins(0.72, h, 0.66, 2, h > 1 ? 3 : 2, 0, 0.05, 0, g);
    bx(0.1, 0.3, 0.1, '#8a5546', 0.2, h + 0.15, 0.1, g);
  };
  const tree = (x, z, s = 1) => {
    cy(0.05 * s, 0.07 * s, 0.3 * s, '#6a4a35', x, 0, z, W, 6);
    sp(0.3, snow ? '#e3edf2' : '#58a563', x, 0.5 * s, z).scale.setScalar(s);
    sp(0.2, snow ? '#f2f7fa' : '#6fbb74', x + 0.16 * s, 0.42 * s, z + 0.1 * s).scale.setScalar(s);
  };
  const fir = (x, z, s = 1, y = 0) => {
    cy(0.05, 0.06, 0.2, '#5b4030', x, y, z, W, 6);
    for (let i = 0; i < 3; i++)
      pyr((0.36 - i * 0.09) * s, 0.42 * s, snow ? '' : ['#1f5c46', '#28705a', '#35866a'][i], x, y + 0.12 + i * 0.24 * s, z, W, 7).material = M(
        snow ? ['#b8d0d0', '#d5e5e6', '#f3f8f9'][i] : ['#1f5c46', '#28705a', '#35866a'][i],
      );
  };
  const gr = snow ? '#eef3f8' : { edinburgh: '#7fae68', cornwall: '#86b06c' }[o.city] || '#8dbb6e',
    R0 = 4.9,
    RT = 4.05,
    up = [];
  add(new THREE.CylinderGeometry(R0, R0, 0.3, 64), M(gr), 0, -0.15, 0);
  add(new THREE.CylinderGeometry(R0 - 0.02, R0 - 0.9, 0.8, 40), M('#8a6a52'), 0, -0.7, 0).castShadow = false;
  // calea ferată și gările
  const tor = (r, w, c) => {
    const q = add(new THREE.TorusGeometry(r, w, 6, 90), M(c), 0, 0.04, 0);
    q.rotation.x = PI / 2;
    return q;
  };
  const bed = add(new THREE.RingGeometry(RT - 0.3, RT + 0.3, 80), M(snow ? '#c8d2dc' : '#8a8580'), 0, 0.012, 0);
  bed.rotation.x = -PI / 2;
  bed.castShadow = false;
  tor(RT - 0.13, 0.022, '#d5d9e0');
  tor(RT + 0.13, 0.022, '#d5d9e0');
  for (let i = 0; i < o.n; i++) {
    const a = -PI / 2 - 0.9 + ((i * 2 * PI) / o.n) * 0.999,
      x = Math.cos(a) * (RT + 0.58),
      z = -Math.sin(a) * (RT + 0.58),
      on = i < o.done,
      g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = Math.atan2(x, z);
    W.add(g);
    bx(0.95, 0.1, 0.3, '#c8ccd4', 0, 0, 0, g);
    cy(0.022, 0.022, 0.62, '#3a4356', 0, 0.1, 0, g, 6);
    const l = add(
      G('st', () => new THREE.IcosahedronGeometry(0.12, 1)),
      on ? M('#ffd34d', '#ffb300') : M('#e9edf4'),
      0,
      0.8,
      0,
      g,
    );
    if (on)
      up.push((s) => {
        l.scale.setScalar(1 + 0.14 * Math.sin(s * 3 + i));
      });
  }
  const LI = {
      london: ['#c8202c', '#f7f8fb'],
      edinburgh: ['#1f3d6b', '#f4f4f4'],
      cornwall: ['#1f5c3a', '#f0d9a0'],
      newyork: ['#dfe4ea', '#1f4fa0'],
      sanfrancisco: ['#f4f4f4', '#c8502c'],
      washington: ['#dfe4ea', '#c8202c'],
    }[o.city];
  const cars = [0, 1, 2].map((i) => {
    const g = new THREE.Group();
    W.add(g);
    bx(0.36, 0.4, 0.92, LI[0], 0, 0.1, 0, g);
    bx(0.375, 0.07, 0.925, LI[1], 0, 0.16, 0, g);
    for (const s of [1, -1])
      for (let k = 0; k < 4; k++) {
        const q = bx(0.02, 0.13, 0.15, '#26324a', s * 0.182, 0.3, -0.33 + k * 0.22, g);
        if (lit) q.material = M('#ffe08a', '#ffc04d');
      }
    if (!i) {
      const n = add(new THREE.SphereGeometry(0.185, 12, 10), M(LI[0]), 0, 0.29, 0.46, g);
      n.scale.set(0.98, 1, 1.4);
      bx(0.2, 0.1, 0.06, '#1d2740', 0, 0.33, 0.63, g);
      if (lit) {
        const l = new THREE.SpotLight('#ffe9a8', 14, 4, 0.5, 0.6);
        l.position.set(0, 0.35, 0.6);
        l.target.position.set(0, 0, 3);
        g.add(l, l.target);
      }
    }
    return g;
  });
  up.push((s) =>
    cars.forEach((g, i) => {
      const a = -s * 0.2 + i * 0.245;
      g.position.set(Math.cos(a) * RT, 0.02 + Math.sin(s * 14 + i) * 0.004, -Math.sin(-a) * RT);
      g.rotation.y = PI - a;
    }),
  );
  const water = (x0, w) => {
    const q = add(
      new THREE.CylinderGeometry(3.6, 3.6, 0.04, 48, 1, false, x0, w),
      new THREE.MeshStandardMaterial({ color: snow ? '#7fb0d0' : lit ? '#5f7fd6' : '#4aa3dc', roughness: 0.18, metalness: 0.25 }),
      0,
      0.02,
      0,
    );
    q.castShadow = false;
    for (let i = 0; i < 9; i++) {
      const a = x0 + w * (0.12 + 0.76 * ((i * 0.37) % 1)),
        r = 1.3 + ((i * 0.53) % 1) * 1.9,
        k = bx(0.36, 0.012, 0.03, '#ffffff', Math.sin(a) * r, 0.04, Math.cos(a) * r);
      k.castShadow = false;
      up.push((s) => {
        k.scale.x = 0.36 * (0.4 + 0.6 * Math.abs(Math.sin(s + i)));
      });
    }
  };
  const boat = (c, r, a0, a1, v) => {
    const g = new THREE.Group();
    W.add(g);
    bx(0.34, 0.16, 0.95, c, 0, 0.02, 0, g);
    const n = pyr(0.24, 0.3, c, 0, 0, 0.52, g);
    n.material = M(c);
    n.rotation.set(PI / 2, PI / 4, 0);
    n.position.set(0, 0.1, 0.58);
    bx(0.26, 0.16, 0.5, '#ffffff', 0, 0.18, -0.06, g);
    bx(0.16, 0.12, 0.16, '#ffffff', 0, 0.34, -0.12, g);
    cy(0.04, 0.04, 0.16, '#d8342e', 0, 0.44, -0.16, g, 8);
    up.push((s) => {
      const u = 0.5 - 0.5 * Math.cos(s * v),
        a = a0 + (a1 - a0) * u,
        d = Math.sin(s * v) > 0 ? 1 : -1;
      g.position.set(Math.sin(a) * r, 0.02 * Math.sin(s * 2), Math.cos(a) * r);
      g.rotation.set(0, a + (d * PI) / 2, 0.04 * Math.sin(s * 1.7));
    });
  };
  const WATER = new Set(['london', 'cornwall', 'newyork', 'sanfrancisco']); // locuri cu apă în față
  const flag = (x, y, z, c, p) => {
    cy(0.015, 0.02, 0.5, '#8a8f98', x, y, z, p, 5);
    const f = bx(0.3, 0.18, 0.015, c, x + 0.16, y + 0.3, z, p);
    up.push((s) => {
      f.rotation.y = 0.25 * Math.sin(s * 3);
    });
  };
  // zid cu creneluri
  const cren = (w, h, d, c, x, y, z, p) => {
    bx(w, h, d, c, x, y, z, p);
    const k = Math.max(2, Math.round(w / 0.16));
    for (let i = 0; i < k; i++) for (const s of [-1, 1]) bx((w / k) * 0.55, 0.08, 0.06, c, x - w / 2 + ((i + 0.5) * w) / k, y + h, z + s * (d / 2 - 0.03), p);
  };
  const tower = (x, z, w, h, c, d = w, nx = 3) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    W.add(g);
    bx(w, h, d, c, 0, 0, 0, g);
    wins(w, h, d, nx, Math.round(h * 3.2), 0, 0, 0, g);
    return g;
  };
  // bară între două puncte (cabluri, brațe)
  const rod = (a, b, r, c, p) => {
    const q = add(
      G('rod' + r, () => new THREE.CylinderGeometry(r, r, 1, 5)),
      M(c),
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      p,
    );
    const v = new V(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    q.scale.y = v.length();
    q.quaternion.setFromUnitVectors(new V(0, 1, 0), v.normalize());
    return q;
  };
  const sail = (c, r, a0, a1, v) => {
    const g = new THREE.Group();
    W.add(g);
    bx(0.24, 0.13, 0.7, c, 0, 0.02, 0, g);
    cy(0.018, 0.022, 1, '#6a4a35', 0, 0.12, 0.05, g, 5);
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0.42, 0);
    s.lineTo(0, 0.85);
    const e = G('sail', () => new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false }));
    add(e, M('#ffffff'), 0, 0.24, 0.02, g).rotation.y = PI / 2;
    const f = add(e, M('#f0b45a'), 0, 0.24, 0.08, g);
    f.rotation.y = -PI / 2;
    f.scale.set(0.7, 0.85, 1);
    up.push((t2) => {
      const u = 0.5 - 0.5 * Math.cos(t2 * v),
        a = a0 + (a1 - a0) * u,
        d = Math.sin(t2 * v) > 0 ? 1 : -1;
      g.position.set(Math.sin(a) * r, 0.02 * Math.sin(t2 * 2), Math.cos(a) * r);
      g.rotation.set(0, a + (d * PI) / 2, 0.06 * Math.sin(t2 * 1.4));
    });
  };
  const L = {
    london() {
      water(-1.05, 2.1);
      boat('#24408e', 1.5, -0.8, 0.9, 0.24);
      // Parlamentul și Big Ben
      const g = new THREE.Group(),
        c = '#cda869',
        d = '#b58f52',
        r = '#5d6f78';
      g.position.set(-0.7, 0, -0.75);
      g.rotation.y = 0.12;
      g.scale.setScalar(0.92);
      W.add(g);
      bx(2.3, 0.8, 0.7, c, 0.25, 0, 0, g);
      wins(2.3, 0.8, 0.7, 11, 2, 0.25, 0, 0, g);
      roof(0.75, 0.3, 2.3, r, 0.25, 0.8, 0, g).rotation.y = PI / 2;
      for (let i = 0; i < 9; i++) for (const s of [-0.35, 0.35]) pyr(0.05, 0.26, d, -0.85 + i * 0.275, 0.8, s, g).material = M(d);
      pyr(0.22, 0.75, d, 0.3, 1.02, 0, g, 8).material = M(d);
      bx(0.5, 1.75, 0.5, c, 1.55, 0, 0, g);
      wins(0.5, 1.75, 0.5, 2, 4, 1.55, 0, 0, g);
      for (const a of [-0.21, 0.21]) for (const b of [-0.21, 0.21]) pyr(0.07, 0.35, d, 1.55 + a, 1.75, b, g).material = M(d);
      flag(1.55, 1.75, 0, '#24408e', g);
      bx(0.46, 2.35, 0.46, c, -1.15, 0, 0.1, g);
      for (const s of [-0.14, 0, 0.14]) bx(0.03, 1.7, 0.02, d, -1.15 + s, 0.2, 0.34, g);
      bx(0.56, 0.52, 0.56, d, -1.15, 2.1, 0.1, g);
      for (const [x, z, a] of [
        [0, 0.29, 0],
        [0.29, 0, PI / 2],
        [-0.29, 0, PI / 2],
      ]) {
        const q = cy(0.2, 0.2, 0.02, '#fbf8ee', -1.15 + x, 2.35, 0.1 + z, g, 24);
        q.rotation.set(PI / 2, 0, 0);
        if (a) q.rotation.set(0, 0, PI / 2);
        if (lit) q.material = M('#fff0b8', '#ffcf66');
      }
      bx(0.02, 0.15, 0.02, '#222222', -1.15, 2.36, 0.41, g);
      bx(0.1, 0.02, 0.02, '#222222', -1.1, 2.35, 0.41, g);
      pyr(0.42, 0.42, r, -1.15, 2.62, 0.1, g);
      bx(0.26, 0.14, 0.26, c, -1.15, 2.85, 0.1, g);
      pyr(0.23, 0.75, r, -1.15, 2.98, 0.1, g);
      cy(0.012, 0.02, 0.25, '#d8b04a', -1.15, 3.7, 0.1, g, 5);
      // London Eye
      const e = new THREE.Group();
      e.position.set(2.15, 1.62, 0.05);
      e.rotation.y = -0.45;
      W.add(e);
      const w = new THREE.Group();
      e.add(w);
      for (const z of [-0.08, 0.08]) add(new THREE.TorusGeometry(1.36, 0.032, 6, 56), M('#eef2f7'), 0, 0, z, w);
      for (let i = 0; i < 20; i++) {
        const a = (i * PI) / 10,
          x = Math.cos(a),
          y = Math.sin(a);
        rod([0, 0, 0], [x * 1.36, y * 1.36, 0], 0.007, '#d5dde7', w).castShadow = false;
        const k = sp(0.09, '#8fc0e0', x * 1.47, y * 1.47, 0, w);
        if (lit) k.material = M('#ffdf9a', '#ffb84d');
      }
      up.push((s) => {
        w.rotation.z = -s * 0.12;
      });
      for (const s of [-0.75, 0.75]) rod([s, -1.6, -0.45], [0, 0, -0.12], 0.05, '#e3e9f0', e);
      cy(0.08, 0.08, 0.4, '#c3ccd8', 0, -0.2, 0, e, 10).rotation.x = PI / 2;
      // Tower Bridge, peste apa din față
      const t = new THREE.Group();
      t.position.set(0, 0, 2.55);
      W.add(t);
      const st = '#d9c9a8',
        bl = '#4a90c8';
      for (const s of [-0.72, 0.72]) {
        bx(0.56, 0.14, 0.62, '#9a9288', s, 0, 0, t);
        bx(0.42, 1.05, 0.42, st, s, 0.1, 0, t);
        wins(0.42, 0.6, 0.42, 2, 2, s, 0.5, 0, t);
        for (const a of [-0.19, 0.19]) for (const b of [-0.19, 0.19]) {
          cy(0.05, 0.05, 1.2, st, s + a, 0.1, b, t, 8);
          pyr(0.065, 0.2, r, s + a, 1.3, b, t, 8);
        }
        pyr(0.27, 0.42, r, s, 1.15, 0, t);
        for (const z of [-0.14, 0.14]) rod([s * 1.25, 1, z], [s * 2.75, 0.36, z], 0.025, bl, t);
      }
      bx(4.1, 0.06, 0.32, '#7d8894', 0, 0.32, 0, t);
      for (const z of [-0.16, 0.16]) bx(4.1, 0.05, 0.02, bl, 0, 0.38, z, t);
      for (const z of [-0.1, 0.1]) bx(1.05, 0.07, 0.04, bl, 0, 0.98, z, t);
      // autobuzul cu etaj
      const b = new THREE.Group();
      W.add(b);
      bx(0.62, 0.4, 0.24, '#d0202c', 0, 0.06, 0, b);
      wins(0.58, 0.36, 0.245, 5, 2, 0, 0.09, 0, b);
      for (const x of [-0.18, 0.18]) for (const z of [-0.12, 0.12]) cy(0.055, 0.055, 0.03, '#22252e', x, 0.05, z, b, 10).rotation.x = PI / 2;
      up.push((s) => {
        const u = Math.sin(s * 0.25);
        b.position.set(u * 1.35, 0.02, 0.35);
      });
      house(-2.9, -0.5, '#e8dcc6', '#5d6a75', 1.2);
      house(-2.3, -1.8, '#c98a6a', '#5d6a75', 1.35);
      house(1.5, -2.5, '#f0e3cf', '#5d6a75', 1.2);
      house(2.6, -1.4, '#b9674f', '#5d6a75', 1.05);
      // The Shard
      pyr(0.45, 3, '', 0.2, 0, -2.6, W, 6).material = new THREE.MeshStandardMaterial({ color: '#a9cbe4', roughness: 0.2, metalness: 0.3, flatShading: true });
      tree(-2.7, 0.7, 1);
      tree(-0.8, -2.5, 1);
      tree(2.9, 0.9, 0.9);
    },
    edinburgh() {
      const s1 = '#b7a78f',
        s2 = '#9c8d78',
        r = '#5d6a75';
      // stânca vulcanică
      cy(1.25, 1.95, 1.15, '#6f6a62', -0.4, 0, -0.5, W, 8);
      cy(0.8, 1.4, 1, '#7b756b', 0.75, 0, -0.7, W, 7);
      cy(1.9, 2.25, 0.3, snow ? '#eef3f8' : '#6d9c63', -0.35, 0, -0.5, W, 9);
      const g = new THREE.Group();
      g.position.set(-0.3, 1.12, -0.5);
      g.rotation.y = 0.15;
      W.add(g);
      cren(2.1, 0.32, 1.35, s2, 0.1, 0, 0, g);
      bx(0.95, 0.75, 0.45, s1, 0.2, 0.3, -0.3, g);
      wins(0.95, 0.75, 0.45, 5, 2, 0.2, 0.3, -0.3, g);
      roof(0.55, 0.3, 0.95, r, 0.2, 1.05, -0.3, g).rotation.y = PI / 2;
      cren(0.42, 1.25, 0.42, s1, -0.5, 0.25, -0.2, g);
      win(0.1, 0.18, -0.5, 1, 0.02, g);
      cy(0.42, 0.46, 0.62, s2, -0.72, 0, 0.5, g, 16);
      for (let i = 0; i < 9; i++) bx(0.09, 0.08, 0.09, s2, -0.72 + Math.cos(i * 0.698) * 0.37, 0.62, 0.5 + Math.sin(i * 0.698) * 0.37, g);
      cren(0.34, 0.8, 0.34, s2, 1, 0.2, 0.35, g);
      bx(0.42, 0.4, 0.36, '#cfc0a6', 0.35, 0.3, 0.35, g);
      roof(0.5, 0.25, 0.42, r, 0.35, 0.7, 0.35, g);
      flag(-0.5, 1.5, -0.2, '#1f5fb0', g);
      // monumentul gotic
      const m = new THREE.Group(),
        k = '#6d6660';
      m.position.set(2, 0, 1.1);
      W.add(m);
      bx(0.95, 0.12, 0.95, '#8f8880', 0, 0, 0, m);
      for (const a of [-0.32, 0.32]) for (const b of [-0.32, 0.32]) {
        bx(0.17, 0.85, 0.17, k, a, 0.1, b, m);
        pyr(0.12, 0.45, k, a, 0.95, b, m).material = M(k);
      }
      bx(0.66, 0.2, 0.66, k, 0, 0.85, 0, m);
      bx(0.42, 0.6, 0.42, k, 0, 1.05, 0, m);
      win(0.13, 0.3, 0, 1.15, 0.21, m);
      for (const a of [-0.17, 0.17]) for (const b of [-0.17, 0.17]) pyr(0.07, 0.35, k, a, 1.65, b, m).material = M(k);
      pyr(0.24, 1.2, k, 0, 1.65, 0, m, 8).material = M(k);
      sp(0.12, '#f4f1ea', 0, 0.3, 0, m);
      // casele înalte de pe Royal Mile
      [
        ['#c9b698', -2.75, 0.6],
        ['#d8c8ae', -2.95, -0.5],
        ['#b9a58a', -2.5, -1.7],
        ['#d9a98a', 0.6, -2.9],
        ['#cbbba2', 1.7, -2.4],
        ['#c4b195', 2.7, -1.2],
      ].forEach(([c, x, z], i) => house(x, z, c, i % 2 ? '#6a5a55' : r, 1.35 + (i % 3) * 0.22));
      tree(-1.7, 2.1, 1.1);
      tree(-0.6, 2.6, 0.9);
      tree(0.7, 2.5, 1.1);
      tree(-2.5, 1.6, 0.8);
      tree(2.9, 0, 0.9);
      tree(-0.5, -2.8, 0.9);
    },
    cornwall() {
      water(-1.35, 2.7);
      sail('#24408e', 2.5, -0.9, 0.5, 0.2);
      sail('#c8502c', 1.5, 0.9, -0.7, 0.26);
      const gs = snow ? '#eef3f8' : '#86b06c';
      // satul de pe deal
      cy(1.5, 2, 0.55, '#a8937c', -1.4, 0, -1.4, W, 9);
      cy(1.45, 1.52, 0.1, gs, -1.4, 0.55, -1.4, W, 9);
      cy(0.75, 1.05, 0.5, '#a8937c', -1.6, 0.6, -1.7, W, 8);
      cy(0.72, 0.77, 0.1, gs, -1.6, 1.1, -1.7, W, 8);
      const h = (x, y, z, c, a) => {
        const g = new THREE.Group();
        g.position.set(x, y, z);
        g.rotation.y = a;
        W.add(g);
        bx(0.58, 0.48, 0.46, c, 0, 0, 0, g);
        roof(0.58, 0.3, 0.7, '#5d6a75', 0, 0.48, 0, g).rotation.y = PI / 2;
        wins(0.58, 0.45, 0.46, 2, 2, 0, 0.03, 0, g);
        bx(0.09, 0.24, 0.09, '#8a5546', 0.18, 0.62, 0, g);
      };
      h(-2.2, 0.62, -0.7, '#fdf4e3', -0.5);
      h(-1.5, 0.62, -0.35, '#a9cfe0', -0.1);
      h(-0.75, 0.62, -0.6, '#f4c9b8', 0.35);
      h(-1.95, 1.18, -1.5, '#f6dc9a', -0.3);
      h(-1.2, 1.18, -1.6, '#fbfbfb', 0.2);
      h(-0.45, 0.62, -1.4, '#bcd9c4', 0.6);
      h(-2.9, 0, 0.5, '#f0b8a0', -1.1);
      h(-3.1, 0, -0.4, '#cfd9ea', -1.3);
      h(0.3, 0, -0.3, '#fbf1d0', 0.1);
      // digul
      for (let i = 0; i < 5; i++) bx(0.36, 0.2, 0.3, '#9a8f84', -2.3 + i * 0.33, 0, 0.75 + i * 0.12);
      // farul
      cy(0.75, 1.15, 0.75, '#8b7867', 1.9, 0, -0.6, W, 7);
      cy(0.72, 0.77, 0.08, gs, 1.9, 0.75, -0.6, W, 7);
      for (let i = 0; i < 5; i++) cy(0.27 - (i + 1) * 0.022, 0.27 - i * 0.022, 0.42, i % 2 ? '#d8342e' : '#fbfbfb', 1.9, 0.82 + i * 0.42, -0.6, W, 16);
      cy(0.24, 0.24, 0.05, '#33405c', 1.9, 2.92, -0.6, W, 16);
      const l = cy(0.13, 0.13, 0.26, '#cfe4f2', 1.9, 2.97, -0.6, W, 12);
      if (lit) l.material = M('#ffe9a8', '#ffc04d');
      pyr(0.2, 0.22, '#d8342e', 1.9, 3.23, -0.6, W, 12);
      if (lit) {
        const b = new THREE.Group();
        b.position.set(1.9, 3.1, -0.6);
        W.add(b);
        const q = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.4, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
        q.rotation.z = PI / 2;
        q.position.x = 1.8;
        b.add(q);
        up.push((s) => {
          b.rotation.y = s * 0.7;
        });
      }
      tree(0.4, -2.7, 1.1);
      tree(1.3, -2.4, 0.9);
      tree(-0.1, -2.3, 0.8);
      fir(2.8, -1.4, 1.1);
      // stânci în apă
      for (const [x, z, s] of [
        [2.7, 0.7, 0.24],
        [2.4, 1, 0.16],
        [1.2, 0.4, 0.18],
      ])
        sp(s, '#7f7268', x, 0.03, z);
    },
    newyork() {
      water(-1.25, 2.5);
      boat('#f0a81d', 2.6, -1, 0.15, 0.24);
      // Empire State
      const e = new THREE.Group(),
        c = '#dccfb6';
      e.position.set(-0.55, 0, -0.9);
      e.scale.setScalar(0.86);
      W.add(e);
      for (const [w, h, y] of [
        [1.15, 0.7, 0],
        [0.9, 1.2, 0.7],
        [0.66, 1.3, 1.9],
        [0.36, 0.3, 3.2],
      ]) {
        bx(w, h, w * 0.86, c, 0, y, 0, e);
        if (w > 0.4) wins(w, h, w * 0.86, Math.round(w * 6), Math.round(h * 4), 0, y, 0, e);
      }
      cy(0.07, 0.12, 0.3, '#aeb8c6', 0, 3.5, 0, e, 8);
      cy(0.015, 0.03, 0.6, '#aeb8c6', 0, 3.8, 0, e, 6);
      const b = sp(0.045, '#ff5a5a', 0, 4.42, 0, e);
      b.material = M('#ff5a5a', '#ff2020');
      up.push((s) => {
        b.visible = s % 1.6 < 1;
      });
      // Chrysler
      const k = tower(0.75, -1.35, 0.68, 2.3, '#c3c9d4');
      for (let i = 0; i < 4; i++) cy(0.3 - i * 0.075, 0.36 - i * 0.075, 0.2, '#e6ecf2', 0, 2.3 + i * 0.19, 0, k, 12);
      pyr(0.07, 0.95, '#e6ecf2', 0, 3.02, 0, k, 8).material = M('#e6ecf2');
      [
        [-1.75, -0.75, 0.68, 2, '#6f86a8'],
        [-2.55, -0.3, 0.62, 1.45, '#a1563f'],
        [-1.5, -1.95, 0.72, 2.6, '#8aa6c4'],
        [-2.45, -1.5, 0.66, 1.75, '#d2b48c'],
        [-0.4, -2.4, 0.8, 1.9, '#b4694f'],
        [0.65, -2.55, 0.62, 2.7, '#7a8fae'],
        [1.65, -2.1, 0.7, 2, '#c9b698'],
        [1.75, -1, 0.7, 1.5, '#9fb4cc'],
        [2.6, -1.35, 0.62, 1.8, '#a1563f'],
        [2.65, -0.35, 0.6, 1.1, '#d8cdb8'],
        [0.5, -0.35, 0.55, 1.05, '#b4694f'],
        [-1.4, 0.05, 0.55, 1.05, '#c9a98a'],
      ].forEach(([x, z, w, h, q]) => tower(x, z, w, h, q));
      cy(0.14, 0.16, 0.2, '#7a5a40', -2.55, 1.45, -0.3, W, 8);
      pyr(0.17, 0.14, '#5a4030', -2.55, 1.65, -0.3, W, 8);
      // Statuia Libertății
      const g = new THREE.Group(),
        v = '#6fb59a',
        v2 = '#5a9c84';
      g.position.set(1.35, 0, 1.75);
      g.rotation.y = 0.15;
      W.add(g);
      cy(0.78, 0.88, 0.14, snow ? '#eef3f8' : '#86b06c', 0, 0, 0, g, 18);
      cy(0.52, 0.56, 0.14, '#b9a88c', 0, 0.13, 0, g, 10);
      bx(0.5, 0.62, 0.5, '#cdbfa6', 0, 0.26, 0, g);
      bx(0.58, 0.07, 0.58, '#b9a88c', 0, 0.86, 0, g);
      cy(0.13, 0.25, 0.85, v, 0, 0.93, 0, g, 10);
      for (let i = 0; i < 6; i++) rod([Math.cos(i) * 0.24, 0.95, Math.sin(i) * 0.24], [Math.cos(i) * 0.13, 1.7, Math.sin(i) * 0.13], 0.022, v2, g);
      sp(0.17, v, 0, 1.74, 0, g);
      sp(0.115, v, 0, 1.98, 0, g);
      for (let i = 0; i < 7; i++) {
        const a = -1.2 + i * 0.4;
        rod([Math.sin(a) * 0.1, 2.03 + Math.cos(a) * 0.05, 0], [Math.sin(a) * 0.25, 2.05 + Math.cos(a) * 0.2, 0], 0.012, v, g);
      }
      rod([-0.12, 1.76, 0], [-0.27, 2.4, 0.03], 0.05, v, g);
      cy(0.075, 0.03, 0.09, v2, -0.27, 2.38, 0.03, g, 8);
      const f = sp(0.075, '#ffc23d', -0.27, 2.54, 0.03, g);
      f.material = M('#ffc23d', '#ff9a00');
      up.push((s) => {
        f.scale.set(1, 1.35 + 0.2 * Math.sin(s * 9), 1);
      });
      rod([0.12, 1.74, 0], [0.22, 1.5, 0.14], 0.05, v, g);
      bx(0.15, 0.24, 0.05, v2, 0.21, 1.42, 0.19, g).rotation.x = -0.2;
      // taxiuri galbene
      for (const i of [0, 1]) {
        const t2 = new THREE.Group();
        W.add(t2);
        bx(0.36, 0.1, 0.17, '#f6bd16', 0, 0.05, 0, t2);
        bx(0.2, 0.09, 0.15, '#33405c', -0.01, 0.15, 0, t2);
        up.push((s) => {
          t2.position.set(Math.sin(s * 0.3 + i * 2.4) * 1.6 - 0.3, 0.02, 0.48 + i * 0.22);
        });
      }
      tree(2.95, 0.4, 0.8);
      tree(-2.95, 0.5, 0.9);
      tree(-0.4, 0.05, 0.6);
    },
    sanfrancisco() {
      water(-1.3, 2.6);
      sail('#24408e', 2.75, -0.7, 0.9, 0.2);
      boat('#f4f4f4', 1, 1.1, -1.1, 0.24);
      const c = '#c8452c',
        g = new THREE.Group();
      g.position.set(0, 0, 1.55);
      g.rotation.y = 0.06;
      W.add(g);
      const X = 1.3,
        H = 2.5,
        deck = 0.72;
      for (const x of [-X, X]) {
        bx(0.42, 0.18, 0.62, '#b9b4ac', x, 0, 0, g);
        for (const z of [-0.2, 0.2]) bx(0.15, H, 0.12, c, x, 0.1, z, g);
        for (const y of [0.45, 1.15, 1.7, 2.25]) bx(0.13, 0.13, 0.5, c, x, y, 0, g);
        const l = sp(0.045, '#ff5a4b', x, H + 0.16, 0, g);
        l.material = M('#ff5a4b', '#ff2020');
      }
      bx(6.3, 0.09, 0.5, c, 0, deck, 0, g);
      bx(6.3, 0.02, 0.36, '#5b6470', 0, deck + 0.09, 0, g);
      const y = (x) => {
        const a = Math.abs(x);
        return a <= X ? deck + 0.18 + (H - deck - 0.12) * (a / X) ** 2 : H + 0.06 - ((a - X) / (3.1 - X)) ** 0.8 * (H - deck - 0.05);
      };
      for (const z of [-0.2, 0.2])
        for (let i = 0; i < 31; i++) {
          const x = -3.1 + i * 0.2,
            x2 = x + 0.2;
          rod([x, y(x), z], [x2, y(x2), z], 0.022, c, g);
          rod([x, deck, z], [x, y(x), z], 0.007, c, g).castShadow = false;
        }
      for (const s of [-1, 1]) {
        cy(0.45, 0.75, 0.68, '#8a9a68', s * 3, 0, 1.5, W, 7);
      }
      ['#f6bd16', '#4a90c8', '#ffffff'].forEach((k, i) => {
        const q = bx(0.2, 0.1, 0.1, k, 0, deck + 0.1, i % 2 ? -0.09 : 0.09, g);
        up.push((s) => {
          q.position.x = ((((s * 0.35 * (i % 2 ? -1 : 1) + i * 2.1) % 5.6) + 5.6) % 5.6) - 2.8;
        });
      });
      // casele victoriene, pe deal
      cy(2.5, 3, 0.35, snow ? '#eef3f8' : '#93b56f', -0.1, 0, -1.75, W, 12).scale.set(1.05, 1, 0.62);
      ['#8fb7d4', '#f2d98f', '#e8a0a0', '#a9cf9f', '#c3a9d8'].forEach((k, i) => {
        const h = new THREE.Group();
        h.position.set(-1.75 + i * 0.68, 0.34, -1.05 - Math.abs(i - 2) * 0.06);
        W.add(h);
        bx(0.6, 0.95, 0.7, k, 0, 0, 0, h);
        roof(0.68, 0.42, 0.78, '#5d5a66', 0, 0.95, 0, h);
        bx(0.27, 0.72, 0.14, '#ffffff', -0.13, 0, 0.4, h);
        roof(0.32, 0.16, 0.18, k, -0.13, 0.72, 0.4, h);
        for (const j of [0.12, 0.45]) win(0.13, 0.18, -0.13, j, 0.48, h);
        win(0.14, 0.2, 0.17, 0.5, 0.36, h);
        bx(0.13, 0.28, 0.03, '#5a3a2b', 0.17, 0, 0.36, h);
        win(0.14, 0.16, 0, 1, 0.4, h);
      });
      // turnurile din centru
      pyr(0.42, 3.3, '', 1.15, 0.2, -2.4, W).material = M('#eceef2');
      tower(0.35, -2.6, 0.55, 2.3, '#94a3bd');
      tower(-0.5, -2.7, 0.6, 1.9, '#b5a08c');
      tower(1.95, -1.9, 0.6, 1.8, '#8aa6c4');
      tower(2.6, -1.1, 0.55, 1.25, '#c9b698');
      tree(-2.7, -0.5, 1);
      tree(-2.5, -1.4, 1.1);
      tree(2, -0.7, 0.9);
      fir(-3, 0.3, 1);
      fir(3, -0.1, 1);
      // tramvaiul cu cablu
      const t2 = new THREE.Group();
      W.add(t2);
      bx(0.6, 0.12, 0.26, '#7a2a20', 0, 0.06, 0, t2);
      wins(0.5, 0.2, 0.22, 4, 1, 0, 0.16, 0, t2);
      bx(0.62, 0.05, 0.28, '#e8c86a', 0, 0.38, 0, t2);
      for (const x of [-0.27, 0, 0.27]) bx(0.03, 0.22, 0.24, '#e8c86a', x, 0.17, 0, t2);
      up.push((s) => t2.position.set(Math.sin(s * 0.22) * 1.7, 0.02, -0.15));
    },
    washington() {
      const w = '#f5f3ec',
        w2 = '#dcd9cf';
      const g = new THREE.Group();
      g.position.set(-0.2, 0, -1.25);
      g.rotation.y = 0.1;
      W.add(g);
      for (let i = 0; i < 3; i++) bx(4.1 - i * 0.16, 0.08, 1.6 - i * 0.14, w2, 0, i * 0.08, 0, g);
      for (const s of [-1, 1]) {
        bx(1.1, 0.72, 0.95, w, s * 1.3, 0.24, 0, g);
        wins(1.1, 0.72, 0.95, 5, 2, s * 1.3, 0.24, 0, g);
        bx(1.18, 0.06, 1.02, w2, s * 1.3, 0.96, 0, g);
        cy(0.2, 0.26, 0.14, w2, s * 1.3, 1.02, 0, g, 12);
      }
      bx(1.6, 0.8, 1.05, w, 0, 0.24, 0, g);
      for (let i = 0; i < 8; i++) cy(0.045, 0.05, 0.68, w, -0.62 + i * 0.177, 0.26, 0.62, g, 8);
      bx(1.42, 0.08, 0.3, w2, 0, 0.92, 0.58, g);
      roof(1.45, 0.28, 0.3, w, 0, 1, 0.58, g);
      cy(0.62, 0.66, 0.2, w, 0, 1.04, 0, g, 20);
      cy(0.42, 0.42, 0.5, w2, 0, 1.24, 0, g, 20);
      for (let i = 0; i < 16; i++) cy(0.03, 0.03, 0.5, w, Math.cos((i * PI) / 8) * 0.52, 1.24, Math.sin((i * PI) / 8) * 0.52, g, 6);
      cy(0.57, 0.57, 0.07, w2, 0, 1.74, 0, g, 20);
      const dm = add(new THREE.SphereGeometry(0.5, 20, 12, 0, PI * 2, 0, PI / 2), M(snow ? '#ffffff' : w), 0, 1.81, 0, g);
      dm.scale.y = 1.35;
      for (let i = 0; i < 8; i++) if (lit) win(0.05, 0.16, Math.sin((i * PI) / 4) * 0.44, 1.4, Math.cos((i * PI) / 4) * 0.44, g);
      cy(0.12, 0.13, 0.24, w2, 0, 2.46, 0, g, 12);
      pyr(0.12, 0.12, w, 0, 2.7, 0, g, 12);
      cy(0.03, 0.045, 0.24, '#7d8a86', 0, 2.8, 0, g, 8);
      flag(-1.3, 1.14, 0, '#c8202c', g);
      flag(1.3, 1.14, 0, '#2a4a90', g);
      // oglinda de apă și obeliscul
      const q = bx(0.75, 0.03, 2, '#5aa7d8', -0.35, 0.02, 1.35);
      q.material = new THREE.MeshStandardMaterial({ color: snow ? '#a8cbe0' : lit ? '#5f7fd6' : '#4aa3dc', roughness: 0.15, metalness: 0.3 });
      bx(0.95, 0.03, 2.2, '#d8d2c4', -0.35, 0, 1.35);
      const o2 = new THREE.Group();
      o2.position.set(1.75, 0, 0.95);
      W.add(o2);
      cy(0.75, 0.8, 0.06, '#d8d2c4', 0, 0, 0, o2, 24);
      const ob = cy(0.17, 0.27, 3.1, w, 0, 0.05, 0, o2, 4);
      ob.rotation.y = PI / 4;
      pyr(0.17, 0.24, w, 0, 3.15, 0, o2);
      const b = sp(0.03, '#ff5a5a', 0, 3.3, 0.06, o2);
      b.material = M('#ff5a5a', '#ff2020');
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4 + 0.2;
        flag(Math.cos(a) * 0.62, 0.05, Math.sin(a) * 0.62, i % 2 ? '#c8202c' : '#2a4a90', o2);
      }
      // cireși înfloriți
      const ch = (x, z, s) => {
        if (snow) return tree(x, z, s);
        cy(0.05 * s, 0.07 * s, 0.3 * s, '#5a3a35', x, 0, z, W, 6);
        sp(0.3, '#f4a9c4', x, 0.5 * s, z).scale.setScalar(s);
        sp(0.2, '#fbc9da', x + 0.16 * s, 0.42 * s, z + 0.1 * s).scale.setScalar(s);
        sp(0.18, '#ee8fb2', x - 0.17 * s, 0.46 * s, z + 0.05 * s).scale.setScalar(s);
      };
      [
        [-1.2, 0.6, 1],
        [-1.25, 1.35, 1.1],
        [-1.15, 2.1, 1],
        [0.5, 0.75, 0.9],
        [0.55, 1.55, 1.05],
        [0.5, 2.35, 1],
        [-2.2, 1.7, 1.1],
        [-2.7, 0.8, 1],
        [2.7, -0.3, 1],
      ].forEach((a) => ch(...a));
      house(-2.8, -1.1, '#a1563f', '#5d6a75', 1);
      house(-1.6, -2.7, '#d8cdb8', '#5d6a75', 1.1);
      house(1.3, -2.8, '#b4694f', '#5d6a75', 1.1);
      house(2.6, -1.4, '#c9b698', '#5d6a75', 1);
      tree(-0.2, -2.9, 1);
    },
  };
  L[o.city]();
  if (xmas) {
    const f = [1.3, 2.9];
    if (!WATER.has(o.city)) {
      fir(f[0] - 1, f[1], 1.9);
      for (let i = 0; i < 12; i++) {
        const a = i * 2.1,
          q = add(
            G('lt', () => new THREE.SphereGeometry(0.05, 6, 6)),
            M(['#ffd34d', '#ff6b6b', '#7cc4ff'][i % 3], ['#ffb000', '#ff2020', '#2080ff'][i % 3]),
            0.3 + Math.sin(a) * (0.62 - i * 0.05),
            0.3 + i * 0.09,
            2.9 + Math.cos(a) * (0.62 - i * 0.05),
          );
        q.castShadow = false;
        up.push((s) => {
          q.visible = (s * 1.3 + i * 0.37) % 1.6 > 0.35;
        });
      }
    }
    for (const [x, z] of [
      [-1.3, 3.2],
      [1.7, 2.9],
    ])
      if (!WATER.has(o.city)) {
        const g = new THREE.Group();
        g.position.set(x, 0, z);
        g.rotation.y = Math.atan2(x, z);
        W.add(g);
        bx(0.7, 0.32, 0.4, '#8a5a3c', 0, 0, 0, g);
        const q = bx(0.6, 0.2, 0.04, '#ffdf9a', 0, 0.34, 0.1, g);
        q.material = M('#ffdf9a', '#ffb84d');
        roof(0.85, 0.3, 0.6, '#c0392b', 0, 0.56, 0, g);
      }
  }
  // nori, ninsoare sau ploaie
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    sc.add(g);
    const m = new THREE.MeshStandardMaterial({ color: wet ? '#8a97a8' : '#fff', roughness: 1, transparent: true, opacity: t.lit ? 0.55 : 0.92 });
    [
      [0, 0, 0.42],
      [0.42, -0.06, 0.32],
      [-0.42, -0.08, 0.3],
      [0.12, 0.2, 0.3],
    ].forEach(([x, y, r]) => {
      const q = new THREE.Mesh(
        G('cl' + r, () => new THREE.IcosahedronGeometry(r, 2)),
        m,
      );
      q.position.set(x, y, 0);
      g.add(q);
    });
    up.push((s) => {
      g.position.set(((i * 4.3 + s * 0.12) % 17) - 8.5, 4.3 + (i % 2) * 0.9, -5.5 - (i % 2));
    });
  }
  if (snow || wet) {
    const N = wet ? 320 : 260,
      p = new Float32Array(N * 3),
      v = [];
    for (let i = 0; i < N; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = Math.random() * 6.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
      v.push(wet ? 7 + Math.random() * 3 : 0.5 + Math.random() * 0.6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const q = new THREE.Points(g, new THREE.PointsMaterial({ color: wet ? '#cfe0ff' : '#fff', size: wet ? 0.05 : 0.085, transparent: true, opacity: 0.9 }));
    sc.add(q);
    up.push((s, d) => {
      for (let i = 0; i < N; i++) {
        p[i * 3 + 1] -= v[i] * d;
        if (!wet) p[i * 3] += Math.sin(s + i) * 0.004;
        if (p[i * 3 + 1] < 0) p[i * 3 + 1] = 6.5;
      }
      g.attributes.position.needsUpdate = true;
    });
  }
  // cameră: se leagănă singură, urmează degetul
  let rot = 0,
    vel = 0,
    drag = null,
    last = 0,
    raf = 0,
    vis = true,
    tt = 0,
    fr = 0;
  const el = rd.domElement;
  el.style.touchAction = 'pan-y';
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, m: 0 };
  });
  const mv = (e) => {
    if (!drag) return;
    const d = e.clientX - drag.x;
    drag.x = e.clientX;
    drag.m += Math.abs(d);
    rot += d * 0.009;
    vel = d * 0.009;
  };
  const upx = () => {
    if (drag && drag.m < 6) o.onTap?.();
    drag = null;
  };
  addEventListener('pointermove', mv);
  addEventListener('pointerup', upx);
  const cx = () => {
    drag = null;
  };
  addEventListener('pointercancel', cx);
  const size = () => {
    const w = box.clientWidth,
      h = box.clientHeight;
    if (!w || !h) return;
    rd.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  const draw = (d) => {
    tt += d;
    if (!drag) {
      vel *= 0.94;
      rot += vel;
    }
    W.rotation.y = rot + Math.sin(tt * 0.16) * 0.38;
    const y = 5.3,
      z = 15.8;
    cam.position.set(0, y, z);
    cam.lookAt(0, 1.5, 0);
    up.forEach((f) => f(tt, d));
    rd.shadowMap.autoUpdate = fr++ % 2 === 0;
    rd.render(sc, cam);
  };
  const loop = (ms) => {
    raf = requestAnimationFrame(loop);
    const d = (ms - last) / 1000;
    if (d < 0.03) return;
    last = ms;
    draw(Math.min(d, 0.06));
  };
  const go = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (vis && !document.hidden && !quiet) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((e) => {
    vis = e[0].isIntersecting;
    go();
  });
  io.observe(box);
  const ro = new ResizeObserver(() => {
    size();
    draw(0);
  });
  ro.observe(box);
  document.addEventListener('visibilitychange', go);
  size();
  draw(1);
  go();
  return {
    still() {
      draw(0);
      try {
        return el.toDataURL('image/webp', 0.9);
      } catch {
        return '';
      }
    },
    stop() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', go);
      removeEventListener('pointermove', mv);
      removeEventListener('pointerup', upx);
      removeEventListener('pointercancel', cx);
      sc.traverse((q) => {
        q.geometry?.dispose();
        q.material?.dispose?.();
      });
      rd.dispose();
      rd.forceContextLoss();
      el.remove();
    },
  };
}
