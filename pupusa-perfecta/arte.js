/* Todos los dibujos, hechos con código. La luz viene de arriba a la izquierda. */
(function (G) {
  'use strict';
  const TAU = Math.PI * 2;
  const mezcla = (a, b, t) => a + (b - a) * t;
  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  function azar(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function ov(c, x, y, rx, ry, col, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fillStyle = col; c.fill(); }
  function caja(c, x, y, w, h, r, col) { c.beginPath(); c.roundRect(x, y, w, h, r); if (col) { c.fillStyle = col; c.fill(); } }
  function linea(c, pts, col, g) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = g; c.lineCap = c.lineJoin = 'round'; c.stroke(); }

  /* ---------- Horas del día: mañana, mediodía, tarde, noche ---------- */
  const HORAS = [
    { cielo: ['#58c4e6', '#ffe9b0'], volcan: ['#5c8fb0', '#4a7a9c'], cerro: '#4fa072', loma: '#3c8a5c', sol: ['#fff4c4', .2, .3], sombra: 0, casas: 1 },
    { cielo: ['#2aa5e0', '#bdeaf5'], volcan: ['#4d83b5', '#3f70a0'], cerro: '#45a566', loma: '#338f52', sol: ['#fffbe0', .72, .16], sombra: 0, casas: 1 },
    { cielo: ['#7a4fa8', '#ff9d5c'], volcan: ['#6a4a8c', '#573b78'], cerro: '#6d5a80', loma: '#574a72', sol: ['#ffdf8a', .28, .5], sombra: .16, casas: .8 },
    { cielo: ['#141a4a', '#3d3f8c'], volcan: ['#2a2f6e', '#22265c'], cerro: '#1f2a58', loma: '#1a234c', sol: ['#f4f0d8', .74, .2], sombra: .36, casas: .5, noche: true },
  ];

  /* ---------- Pupusas ---------- */
  const RELLENO = {
    queso: { masa: '#f6dfa4', motas: ['#fff3c0', '#ffe27a'], n: 9, tipo: 'queso' },
    revuelta: { masa: '#f3d597', motas: ['#a8482e', '#7a3524', '#ffe9a0'], n: 13, tipo: 'mota' },
    frijol: { masa: '#ecca94', motas: ['#5a2b2e', '#74383a'], n: 12, tipo: 'mota' },
    loroco: { masa: '#f4dda0', motas: ['#4f8f35', '#6fae3f', '#fff3c0'], n: 14, tipo: 'hoja' },
    ayote: { masa: '#f7d48a', motas: ['#f08a24', '#5f9c3c', '#ffb347'], n: 14, tipo: 'tira' },
    chicharron: { masa: '#f0cd90', motas: ['#c2552f', '#e07a45'], n: 13, tipo: 'mota' },
    arroz: { masa: '#fbf6e8', motas: ['#a8482e', '#ffe27a'], n: 9, tipo: 'mota' },
  };
  const formas = new Map();
  function forma(semilla) {
    if (formas.has(semilla)) return formas.get(semilla);
    if (formas.size > 200) formas.clear();
    const a = azar(semilla + 7), borde = [], manchas = [[], []], motas = [];
    for (let i = 0; i < 16; i++) borde.push(0.965 + a() * 0.07);
    for (const l of manchas) for (let i = 0; i < 15; i++) {
      const g = a() * TAU, d = Math.sqrt(a()) * 0.84;
      l.push({ x: Math.cos(g) * d, y: Math.sin(g) * d, rx: .07 + a() * .15, ry: .05 + a() * .1, rot: a() * 3, osc: a() });
    }
    for (let i = 0; i < 16; i++) { const g = a() * TAU, d = Math.sqrt(a()) * 0.8; motas.push({ x: Math.cos(g) * d, y: Math.sin(g) * d, s: .5 + a() * .6, rot: a() * 3, c: a() }); }
    const f = { borde, manchas, motas };
    formas.set(semilla, f); return f;
  }
  function contorno(c, f, r) {
    const n = f.borde.length, pt = i => { const k = (i + n) % n, g = k / n * TAU; return [Math.cos(g) * r * f.borde[k], Math.sin(g) * r * f.borde[k]]; };
    c.beginPath();
    for (let i = 0; i < n; i++) { const p = pt(i), q = pt(i + 1), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const z = pt(-1); c.moveTo((z[0] + p[0]) / 2, (z[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); }
    c.closePath();
  }
  // tueste: 0 cruda · 1 bien · 2 perfecta · 3 pasada · 4 quemada
  const TUESTE = { cruda: .15, bien: 1, perfecta: 2, pasada: 3, quemada: 4 };
  function cara(c, f, sabor, r, lado, tueste) {
    const m = RELLENO[sabor];
    contorno(c, f, r);
    c.fillStyle = m.masa; c.fill();
    c.save(); c.clip();
    if (tueste > .5) { c.fillStyle = `rgba(214,138,44,${lim(tueste * .17, 0, .5)})`; c.fillRect(-r, -r, 2 * r, 2 * r); }
    // sombra del borde y luz
    c.lineWidth = r * .2; c.strokeStyle = 'rgba(150,84,20,.2)'; contorno(c, f, r); c.stroke();
    ov(c, -r * .22, -r * .28, r * .66, r * .55, 'rgba(255,255,255,.2)');
    for (let i = 0; i < m.n; i++) {
      const q = f.motas[i], col = m.motas[Math.floor(q.c * m.motas.length)], x = q.x * r, y = q.y * r, s = q.s * r;
      if (m.tipo === 'hoja') { ov(c, x, y, s * .13, s * .06, col, q.rot); ov(c, x + s * .05, y - s * .05, s * .07, s * .04, col, q.rot + 1); }
      else if (m.tipo === 'tira') { ov(c, x, y, s * .15, s * .035, col, q.rot); }
      else if (m.tipo === 'queso') { ov(c, x, y, s * .16, s * .11, col, q.rot); }
      else ov(c, x, y, s * .1, s * .075, col, q.rot);
    }
    if (tueste > .3) {
      const al = lim(tueste * .42, 0, .85);
      for (const q of f.manchas[lado]) {
        const e = tueste >= 3 ? 1.5 : tueste >= 2 ? 1.15 : .8;
        c.globalAlpha = al; ov(c, q.x * r, q.y * r, q.rx * r * e, q.ry * r * e, tueste >= 3 ? '#5e2f12' : '#b5661f', q.rot);
        if (tueste >= 2 && q.osc > .35) { c.globalAlpha = al * .8; ov(c, q.x * r, q.y * r, q.rx * r * .62 * e, q.ry * r * .6 * e, tueste >= 3 ? '#2b1409' : '#7c3d10', q.rot); }
      }
      c.globalAlpha = 1;
    }
    if (tueste > 3.5) { c.fillStyle = 'rgba(24,14,12,.8)'; c.fillRect(-r, -r, 2 * r, 2 * r); }
    c.restore();
  }
  /* giro: 0 plana, .5 de canto, 1 volteada */
  function pupusa(c, o) {
    const { x, y, r, k = .78, sabor, semilla, giro = 0, abajo = 0, arriba = 0, alto = 0, aplasta = 1 } = o;
    const f = forma(semilla), cs = Math.cos(giro * Math.PI), sy = Math.max(.05, Math.abs(cs)) * k, gr = r * .17;
    const ve = giro > .5 ? 1 : 0;
    if (alto >= 0 && !o.sinSombra) { c.save(); c.globalAlpha = .34 / (1 + alto / r); ov(c, x + r * .08 + alto * .12, y + gr * .9, r * (1.03 + alto / r * .1), r * k * 1.04, '#000'); c.restore(); }
    c.save(); c.translate(x, y - alto); c.scale(aplasta, 1 / aplasta);
    c.save(); c.translate(0, gr * .55); c.scale(1, sy); contorno(c, f, r);
    const tq = Math.max(arriba, abajo);
    c.fillStyle = tq > 3.5 ? '#1c1110' : tq >= 1.6 ? '#a9641f' : tq > .7 ? '#cf9040' : sabor === 'arroz' ? '#d9cda8' : '#d8ab5c'; c.fill(); c.restore();
    c.save(); c.translate(0, -gr * .35); c.scale(1, sy); cara(c, f, sabor, r, ve, ve ? abajo : arriba); c.restore();
    c.restore();
  }

  /* Anillo del punto: el marcador avanza y la franja ancha es el momento justo */
  function anillo(c, x, y, r, k, p, Z, t, brilla) {
    const g = v => -Math.PI / 2 + v * TAU, w = Math.max(5, r * .13);
    c.save(); c.translate(x, y); c.scale(1, k); c.lineCap = 'butt';
    const arco = (a, b, col, an) => { c.beginPath(); c.arc(0, 0, r, g(a), g(b)); c.strokeStyle = col; c.lineWidth = an; c.stroke(); };
    arco(0, 1, 'rgba(20,12,14,.72)', w * 1.75);
    arco(Z.bien, Z.perfecto, '#f5c542', w * .8); arco(Z.pasada, 1, '#e8432e', w * .8);
    arco(0, Math.min(p, Z.bien), 'rgba(255,255,255,.42)', w * .6);
    if (brilla) { c.globalAlpha = .45 + .3 * Math.sin(t * 16); arco(Z.perfecto - .012, Z.pasada + .012, '#eaffb0', w * 2.5); c.globalAlpha = 1; }
    arco(Z.perfecto, Z.pasada, '#7be03c', w * 1.6);
    const a = g(p), cx = Math.cos(a) * r, cy = Math.sin(a) * r, m = w * 1.12;
    ov(c, cx, cy, m * 1.25, m * 1.25, '#2a1512'); ov(c, cx, cy, m * .9, m * .9, '#fff');
    c.restore();
  }

  /* ---------- Clientes ---------- */
  const PIEL = ['#c98a5e', '#b87649', '#d9a178', '#9c5f3a', '#e0ae86'];
  const ROPA = ['#e8336d', '#f59b23', '#2f9e8f', '#6a4fc4', '#e8553b', '#2d7fd6', '#7ab534'];
  const TIPOS = ['nina', 'abuelo', 'senora', 'joven', 'abuela', 'gorra', 'mama', 'nino'];
  const PELO = ['#2a1a18', '#3a221a', '#1e1416', '#4b2c1c'];
  function oscuro(hex, f) { const n = parseInt(hex.slice(1), 16); return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * f)).join(',')})`; }

  /* animo: 1 contento · 0 impaciente. humor: 'espera' | 'feliz' | 'enojo' */
  function cliente(c, o) {
    const { x, base, h, aspecto, animo, humor, t } = o, a = azar(aspecto), tipo = TIPOS[aspecto % TIPOS.length];
    const piel = PIEL[Math.floor(a() * PIEL.length)], ropa = ROPA[Math.floor(a() * ROPA.length)], cano = tipo === 'abuelo' || tipo === 'abuela';
    const pelo = cano ? '#d9d6d8' : PELO[Math.floor(a() * PELO.length)], som = oscuro(piel, .82), chico = tipo === 'nino' || tipo === 'nina' ? .86 : 1;
    const s = h / 100 * chico;
    const salto = humor === 'feliz' ? Math.abs(Math.sin(t * 9)) * 9 : Math.sin(t * 2 + aspecto) * 1;
    const tiembla = humor === 'enojo' ? Math.sin(t * 45) * 1.6 : animo < .3 ? Math.sin(t * 28) * .7 : 0;
    c.save(); c.translate(x + tiembla * s, base); c.scale(s, s); c.translate(0, -salto);
    // pelo de atrás
    if (tipo === 'nina') { ov(c, -25, -46, 7, 17, pelo, .15); ov(c, 25, -46, 7, 17, pelo, -.15); ov(c, -26, -33, 5, 3, '#ff5c9a'); ov(c, 26, -33, 5, 3, '#ff5c9a'); }
    if (tipo === 'mama') { c.beginPath(); c.moveTo(-26, -66); c.bezierCurveTo(-36, -30, -32, -18, -20, -14); c.lineTo(20, -14); c.bezierCurveTo(32, -18, 36, -30, 26, -66); c.fillStyle = pelo; c.fill(); }
    if (tipo === 'senora' || tipo === 'abuela') { ov(c, 0, -93, 12, 10, pelo); ov(c, -3, -96, 5, 3, 'rgba(255,255,255,.18)'); }
    // cuerpo
    const cuerpo = () => { c.beginPath(); c.moveTo(-40, 14); c.bezierCurveTo(-41, -14, -30, -25, -10, -27); c.lineTo(10, -27); c.bezierCurveTo(30, -25, 41, -14, 40, 14); c.closePath(); };
    cuerpo(); c.fillStyle = ropa; c.fill(); c.save(); c.clip();
    if (tipo === 'nino' || tipo === 'joven') { for (let i = -3; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(i * 15 - 3, -30, 6, 50); } }
    if (tipo === 'senora' || tipo === 'mama') { for (let i = 0; i < 28; i++) ov(c, -36 + (i % 7) * 12 + (Math.floor(i / 7) % 2) * 6, -20 + Math.floor(i / 7) * 10, 2.4, 2.4, 'rgba(255,255,255,.75)'); }
    c.beginPath(); c.moveTo(14, -30); c.quadraticCurveTo(28, -8, 24, 16); c.lineTo(48, 16); c.lineTo(46, -30); c.fillStyle = 'rgba(30,10,40,.17)'; c.fill();
    c.restore();
    if (tipo === 'abuelo') { c.beginPath(); c.moveTo(-10, -27); c.lineTo(0, -14); c.lineTo(10, -27); c.fillStyle = '#fff'; c.fill(); }
    if (tipo === 'abuela') { c.beginPath(); c.moveTo(-36, -8); c.quadraticCurveTo(-20, -28, 0, -26); c.quadraticCurveTo(20, -28, 36, -8); c.lineTo(4, 14); c.lineTo(-4, 14); c.closePath(); c.fillStyle = '#f3ead8'; c.fill(); linea(c, [[-28, -10], [0, 8], [28, -10]], '#d9527c', 2.4); }
    // cuello y cabeza
    caja(c, -8, -38, 16, 17, 7, som);
    ov(c, -26, -58, 5, 7, som); ov(c, 26, -58, 5, 7, som);
    c.beginPath(); c.moveTo(-26, -64); c.bezierCurveTo(-27, -92, 27, -92, 26, -64); c.bezierCurveTo(26, -42, 13, -32, 0, -32); c.bezierCurveTo(-13, -32, -26, -42, -26, -64); c.closePath();
    c.fillStyle = piel; c.fill(); c.save(); c.clip(); c.beginPath(); c.moveTo(12, -92); c.quadraticCurveTo(26, -56, 4, -30); c.lineTo(34, -30); c.lineTo(34, -92); c.fillStyle = 'rgba(110,40,20,.13)'; c.fill();
    if (humor === 'enojo' || animo < .3) { c.fillStyle = 'rgba(230,50,30,.24)'; c.fillRect(-30, -95, 60, 70); }
    c.restore();
    // pelo de adelante y accesorios
    c.fillStyle = pelo; c.beginPath();
    if (tipo === 'abuelo') {
      ov(c, -25, -66, 4, 9, pelo); ov(c, 25, -66, 4, 9, pelo);
      ov(c, 0, -77, 43, 9, '#c99a4a'); c.beginPath(); c.moveTo(-23, -78); c.bezierCurveTo(-22, -104, -8, -102, 0, -98); c.bezierCurveTo(8, -102, 22, -104, 23, -78); c.closePath(); c.fillStyle = '#ecc877'; c.fill();
      c.beginPath(); c.ellipse(0, -79, 43, 8.5, 0, Math.PI, TAU); c.fillStyle = '#ecc877'; c.fill(); c.beginPath(); c.moveTo(-23, -80); c.quadraticCurveTo(0, -73, 23, -80); c.lineTo(23, -85); c.quadraticCurveTo(0, -78, -23, -85); c.fillStyle = '#8a3b2a'; c.fill();
    } else if (tipo === 'gorra') {
      c.moveTo(-27, -68); c.bezierCurveTo(-28, -98, 28, -98, 27, -68); c.quadraticCurveTo(0, -78, -27, -68); c.fillStyle = '#23479e'; c.fill();
      c.beginPath(); c.moveTo(-6, -74); c.quadraticCurveTo(26, -80, 42, -66); c.quadraticCurveTo(20, -70, -4, -69); c.closePath(); c.fillStyle = '#183478'; c.fill(); ov(c, 0, -90, 3, 2, '#fff');
    } else if (tipo === 'joven' || tipo === 'nino') {
      c.moveTo(-28, -62); c.bezierCurveTo(-34, -100, 30, -104, 28, -62); c.quadraticCurveTo(24, -74, 14, -76); c.quadraticCurveTo(-6, -70, -20, -77); c.quadraticCurveTo(-26, -72, -28, -62); c.fill();
      if (tipo === 'joven') { ov(c, -6, -90, 9, 7, pelo); ov(c, 8, -91, 9, 7, pelo); }
    } else {
      c.moveTo(-28, -56); c.bezierCurveTo(-34, -98, 34, -98, 28, -56); c.quadraticCurveTo(24, -76, 2, -79); c.quadraticCurveTo(-22, -76, -28, -56); c.fill();
      if (tipo === 'senora') { ov(c, 22, -80, 6, 5, '#ff5c7a'); ov(c, 22, -80, 2.2, 2.2, '#ffe27a'); }
    }
    // cara
    const pe = (t * .37 + a() * 5) % 1, cierra = pe > .96 || humor === 'feliz';
    c.strokeStyle = '#2b1613'; c.lineWidth = 2.6; c.lineCap = 'round';
    for (const d of [-1, 1]) {
      const ex = d * 10.5, ey = -59;
      if (cierra) { c.beginPath(); c.arc(ex, ey + 1.5, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      else { ov(c, ex, ey, 3.4, 4.3, '#2b1613'); ov(c, ex - 1.1, ey - 1.6, 1.2, 1.3, '#fff'); }
      const en = humor === 'enojo' ? 1 : humor === 'feliz' ? -.4 : lim(1 - animo * 1.7);
      linea(c, [[ex - 5, ey - 9.5 + (d < 0 ? -1 : 1) * en * 2.6], [ex + 5, ey - 9.5 + (d < 0 ? 1 : -1) * en * 2.6]], cano ? '#a9a4a8' : '#3a221a', 2.4);
    }
    c.beginPath(); c.moveTo(-1, -54); c.quadraticCurveTo(4, -48, -1.5, -47.5); c.strokeStyle = som; c.lineWidth = 2.2; c.stroke();
    if (animo > .5 || humor === 'feliz') { c.globalAlpha = .35; ov(c, -17, -49, 4.5, 3, '#f0603c'); ov(c, 17, -49, 4.5, 3, '#f0603c'); c.globalAlpha = 1; }
    if (tipo === 'abuelo') { c.beginPath(); c.moveTo(-12, -43); c.quadraticCurveTo(-5, -49, 0, -46); c.quadraticCurveTo(5, -49, 12, -43); c.quadraticCurveTo(0, -42, -12, -43); c.fillStyle = '#eceaec'; c.fill(); }
    if (tipo === 'abuela') { c.strokeStyle = '#5b4a58'; c.lineWidth = 1.7; for (const d of [-1, 1]) { c.beginPath(); c.arc(d * 10.5, -58, 7.6, 0, TAU); c.stroke(); } linea(c, [[-3, -59], [3, -59]], '#5b4a58', 1.7); }
    c.strokeStyle = '#6b231c'; c.lineWidth = 2.6;
    const by = tipo === 'abuelo' ? -38.5 : -41;
    if (humor === 'feliz') { c.beginPath(); c.moveTo(-8, by - 2); c.quadraticCurveTo(0, by + 11, 8, by - 2); c.closePath(); c.fillStyle = '#7a1f1c'; c.fill(); ov(c, 0, by + 3, 3.6, 1.8, '#f0705c'); }
    else { const b = humor === 'enojo' ? -5 : mezcla(-4, 5, lim(animo * 1.4)); c.beginPath(); c.moveTo(-6, by + (b < 0 ? 2 : 0)); c.quadraticCurveTo(0, by + b, 6, by + (b < 0 ? 2 : 0)); c.stroke(); }
    if (humor !== 'feliz' && animo < .3) { ov(c, 31, -84, 3, 4.6, '#7fd4f5', -.3); }
    c.restore();
  }

  /* ---------- Escena fija: se dibuja una vez por tamaño y hora ---------- */
  function escena(c, L, hora) {
    const { W, H, mesa } = L, Q = HORAS[hora], u = L.u;
    let g = c.createLinearGradient(0, 0, 0, mesa); g.addColorStop(0, Q.cielo[0]); g.addColorStop(1, Q.cielo[1]); c.fillStyle = g; c.fillRect(0, 0, W, mesa + 2);
    const a = azar(41), alt = mesa;
    if (Q.noche) for (let i = 0; i < 60; i++) { c.globalAlpha = .3 + a() * .7; ov(c, a() * W, a() * alt * .6, 1.2, 1.2, '#fff'); } c.globalAlpha = 1;
    const sx = W * Q.sol[1], sy = alt * (Q.sol[2] + .12), sr = Math.min(W, alt) * .085 + 8;
    for (let i = 4; i; i--) { c.globalAlpha = .1; ov(c, sx, sy, sr * (1 + i * .5), sr * (1 + i * .5), Q.sol[0]); } c.globalAlpha = 1; ov(c, sx, sy, sr, sr, Q.sol[0]);
    if (Q.noche) ov(c, sx + sr * .4, sy - sr * .15, sr * .85, sr * .85, '#20265c');
    // nubes
    if (!Q.noche) { c.globalAlpha = .75; for (const [nx, ny, e] of [[.12, .5, 1], [.88, .42, 1.2], [.52, .3, .7]]) { const e2 = e * u * 26; for (const [dx, dy, r] of [[0, 0, 1], [-1.1, .25, .7], [1.1, .2, .8], [2, .45, .5]]) ov(c, nx * W + dx * e2, ny * alt + dy * e2, r * e2, r * e2 * .62, '#fff'); } c.globalAlpha = 1; }
    // volcán
    const vx = W * .5, vw = Math.max(W * .5, 230 * u), vy = alt * .4;
    c.beginPath(); c.moveTo(vx - vw, alt); c.bezierCurveTo(vx - vw * .45, alt * .86, vx - vw * .22, vy + alt * .1, vx - vw * .11, vy); c.quadraticCurveTo(vx - vw * .03, vy + alt * .025, vx + vw * .1, vy - alt * .008); c.bezierCurveTo(vx + vw * .24, vy + alt * .12, vx + vw * .5, alt * .88, vx + vw, alt); c.closePath();
    c.fillStyle = Q.volcan[0]; c.fill(); c.save(); c.clip();
    c.beginPath(); c.moveTo(vx + vw * .02, vy - 9); c.bezierCurveTo(vx + vw * .1, alt * .6, vx - vw * .05, alt * .8, vx + vw * .1, alt); c.lineTo(vx + vw, alt); c.lineTo(vx + vw * .3, vy - 9); c.fillStyle = Q.volcan[1]; c.fill();
    c.restore();
    // lomas
    c.beginPath(); c.moveTo(0, alt * .78); c.bezierCurveTo(W * .2, alt * .66, W * .4, alt * .82, W * .6, alt * .77); c.bezierCurveTo(W * .8, alt * .72, W * .9, alt * .74, W, alt * .7); c.lineTo(W, alt + 2); c.lineTo(0, alt + 2); c.fillStyle = Q.cerro; c.fill();
    // casas de pueblo
    const n = Math.max(5, Math.round(W / (74 * u))), cw = W / n, col = ['#ffffff', '#ffd0dc', '#ffe39a', '#a9e0dc', '#ffc2a1', '#d9c9f5'];
    for (let i = 0; i < n; i++) {
      const x = i * cw - 1, h = (.19 + a() * .06) * alt, y = alt - h, w = cw + 2;
      caja(c, x, y, w, h + 2, 0, col[i % col.length]); c.fillStyle = 'rgba(40,20,70,.1)'; c.fillRect(x + w * .8, y, w * .2, h);
      c.beginPath(); c.moveTo(x - 3, y + h * .1); c.lineTo(x + w * .08, y - h * .24); c.lineTo(x + w * .92, y - h * .24); c.lineTo(x + w + 3, y + h * .1); c.closePath(); c.fillStyle = i % 2 ? '#c9563a' : '#b84a36'; c.fill();
      for (let j = 1; j < 7; j++) linea(c, [[x + w * j / 7, y - h * .22], [x + w * j / 7 + (j - 3.5) * 1.1, y + h * .08]], 'rgba(90,20,20,.22)', 1.5);
      const luz = Q.noche ? '#ffd76a' : ['#2f7fb5', '#c43f5e', '#3b8f6a'][i % 3];
      caja(c, x + w * .2, y + h * .32, w * .2, h * .32, 2, luz); caja(c, x + w * .56, y + h * .32, w * .24, h * .7, [6, 6, 0, 0], Q.noche ? '#5b3a34' : '#7b4a35');
    }
    if (Q.sombra) { c.fillStyle = `rgba(30,20,80,${Q.sombra})`; c.fillRect(0, alt * .6, W, alt * .4 + 2); }
  }

  function toldo(c, L, hora) {
    const { W, u } = L, h = L.toldo, n = Math.max(7, Math.round(W / (46 * u)) | 1), w = W / n, Q = HORAS[hora];
    // postes
    for (const x of [0, W - 11 * u]) { caja(c, x, 0, 11 * u, L.mesa + 2, 0, '#8a4a2c'); c.fillStyle = 'rgba(255,220,160,.25)'; c.fillRect(x + 2 * u, 0, 2.4 * u, L.mesa); }
    for (let i = 0; i < n; i++) {
      const col = i % 2 ? '#fff6dd' : '#e62e6b', x = i * w;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + w + .6, 0); c.lineTo(x + w + .6, h); c.arc(x + w / 2, h, w / 2 + .3, 0, Math.PI); c.closePath(); c.fillStyle = col; c.fill();
      c.beginPath(); c.moveTo(x, h - 4 * u); c.lineTo(x + w + .6, h - 4 * u); c.lineTo(x + w + .6, h); c.arc(x + w / 2, h, w / 2 + .3, 0, Math.PI); c.closePath(); c.fillStyle = i % 2 ? '#f2dcae' : '#bd1c55'; c.fill();
    }
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(70,5,45,.42)'); g.addColorStop(1, 'rgba(70,5,45,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h);
    if (Q.noche || hora === 2) { // foquitos
      const y0 = h + w * .55; const m = Math.ceil(W / (60 * u)), s = W / m;
      for (let i = 0; i < m; i++) { c.beginPath(); c.moveTo(i * s, y0); c.quadraticCurveTo((i + .5) * s, y0 + 16 * u, (i + 1) * s, y0); c.strokeStyle = '#3a2430'; c.lineWidth = 1.5 * u; c.stroke(); const bx = (i + .5) * s, by = y0 + 13 * u; c.globalAlpha = .2; ov(c, bx, by, 15 * u, 15 * u, '#ffd76a'); c.globalAlpha = 1; ov(c, bx, by, 4.2 * u, 5 * u, '#fff0b0'); }
    } else { // banderines
      const y0 = h + w * .5, m = Math.ceil(W / (150 * u)), s = W / m, bc = ['#1f6fd0', '#ffffff', '#ffc62e', '#1f6fd0', '#ffffff', '#2fae8a'];
      for (let i = 0; i < m; i++) { c.beginPath(); c.moveTo(i * s, y0); c.quadraticCurveTo((i + .5) * s, y0 + 26 * u, (i + 1) * s, y0); c.strokeStyle = 'rgba(60,30,50,.6)'; c.lineWidth = 1.2 * u; c.stroke(); for (let j = 0; j < 6; j++) { const q = (j + .5) / 6, bx = (i + q) * s, by = y0 + 4 * q * (1 - q) * 13 * u, bw = 7.5 * u; c.beginPath(); c.moveTo(bx - bw, by); c.lineTo(bx + bw, by); c.lineTo(bx + bw, by + 15 * u); c.lineTo(bx, by + 11 * u); c.lineTo(bx - bw, by + 15 * u); c.closePath(); c.fillStyle = bc[j]; c.fill(); } }
    }
  }

  function mostrador(c, L) {
    const { W, H, mesa, franja, comal: K, u } = L;
    // azulejo
    const y0 = mesa + franja; let g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#1d62b8'); g.addColorStop(1, '#123f86'); c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
    const s = 46 * u, ox = (W / 2) % s;
    for (let y = y0, j = 0; y < H; y += s, j++) for (let x = ox - s, i = 0; x < W; x += s, i++) {
      c.strokeStyle = 'rgba(160,210,255,.2)'; c.lineWidth = 1.4 * u; c.strokeRect(x, y, s, s);
      if ((i + j) % 2) { c.globalAlpha = .5; for (let q = 0; q < 4; q++) ov(c, x + s / 2 + Math.cos(q * TAU / 4) * s * .19, y + s / 2 + Math.sin(q * TAU / 4) * s * .19, s * .15, s * .075, '#7fc0f5', q * TAU / 4); ov(c, x + s / 2, y + s / 2, s * .07, s * .07, '#ffd34f'); c.globalAlpha = 1; }
    }
    // tabla del mostrador
    c.fillStyle = '#e8a04a'; c.fillRect(0, mesa, W, franja); c.fillStyle = '#ffc878'; c.fillRect(0, mesa, W, franja * .1);
    for (let i = 0; i < 5; i++) linea(c, [[0, mesa + franja * (.25 + i * .15)], [W * .3, mesa + franja * (.28 + i * .14)], [W * .7, mesa + franja * (.23 + i * .15)], [W, mesa + franja * (.27 + i * .14)]], 'rgba(150,78,20,.2)', 1.4 * u);
    c.fillStyle = '#a9601f'; c.fillRect(0, y0 - franja * .16, W, franja * .16); c.fillStyle = 'rgba(5,15,50,.35)'; c.fillRect(0, y0, W, 9 * u);
    // fogón y comal
    const { x, y, rx, ry } = K;
    ov(c, x + rx * .04, y + ry * .24, rx * 1.12, ry * 1.13, 'rgba(4,12,45,.45)');
    ov(c, x, y + ry * .13, rx * 1.085, ry * 1.09, '#8e3d22'); ov(c, x, y + ry * .06, rx * 1.085, ry * 1.09, '#cf6a3a'); ov(c, x - rx * .01, y + ry * .045, rx * 1.05, ry * 1.055, '#e88a54');
    ov(c, x, y + ry * .03, rx * 1.018, ry * 1.022, '#ff7a1e'); ov(c, x, y + ry * .02, rx * 1.006, ry * 1.008, '#ffd35a');
    ov(c, x, y, rx, ry, '#1c1719');
    g = c.createRadialGradient(x - rx * .3, y - ry * .4, 4, x, y, rx); g.addColorStop(0, '#5a4c4c'); g.addColorStop(.6, '#3b3133'); g.addColorStop(1, '#2a2224');
    ov(c, x, y - ry * .012, rx * .975, ry * .97, g);
    const a = azar(5); c.save(); c.beginPath(); c.ellipse(x, y, rx * .95, ry * .95, 0, 0, TAU); c.clip();
    for (let i = 0; i < 26; i++) { const q = a() * TAU, d = Math.sqrt(a()); c.globalAlpha = .1 + a() * .1; ov(c, x + Math.cos(q) * d * rx, y + Math.sin(q) * d * ry, (5 + a() * 22) * u, (3 + a() * 11) * u, i % 2 ? '#141011' : '#76605a', a()); }
    c.restore(); c.globalAlpha = 1;
    c.beginPath(); c.ellipse(x, y, rx * .955, ry * .945, 0, Math.PI * 1.08, Math.PI * 1.62); c.strokeStyle = 'rgba(255,235,220,.2)'; c.lineWidth = 4 * u; c.lineCap = 'round'; c.stroke();
    // guacal de masa y curtido, si hay espacio a los lados
    const lado = x - rx * 1.1;
    if (lado > 92 * u) {
      const e = Math.min(lado * .36, ry * .62, 100 * u), ym = y + ry * .1;
      guacal(c, lado * .5, ym, e); curtido(c, W - lado * .5, ym, e * .8);
    } else {
      const libre = H - (y + ry * 1.16), e = Math.min(40 * u, libre * .42);
      if (e > 17 * u) { guacal(c, W * .17, H - e * .95, e); curtido(c, W * .83, H - e * .95, e * .85); }
    }
  }
  function guacal(c, x, y, e) {
    ov(c, x + e * .08, y + e * .5, e * 1.05, e * .34, 'rgba(4,12,45,.4)');
    c.beginPath(); c.moveTo(x - e, y - e * .1); c.bezierCurveTo(x - e * .95, y + e * .75, x + e * .95, y + e * .75, x + e, y - e * .1); c.closePath(); c.fillStyle = '#c4452e'; c.fill();
    c.save(); c.clip(); c.beginPath(); c.moveTo(x + e * .2, y - e); c.quadraticCurveTo(x + e * .5, y + e * .3, x, y + e); c.lineTo(x + e, y + e); c.lineTo(x + e, y - e); c.fillStyle = 'rgba(70,5,20,.25)'; c.fill(); c.restore();
    ov(c, x, y - e * .1, e, e * .36, '#f07a52'); ov(c, x, y - e * .08, e * .88, e * .29, '#8f2c1e');
    ov(c, x, y - e * .2, e * .76, e * .4, '#e8c67c'); ov(c, x - e * .08, y - e * .27, e * .62, e * .3, '#f8e2a8'); ov(c, x + e * .3, y - e * .38, e * .24, e * .17, '#f8e2a8'); ov(c, x - e * .22, y - e * .35, e * .22, e * .08, 'rgba(255,255,255,.5)');
  }
  function curtido(c, x, y, e) {
    ov(c, x + e * .08, y + e * .72, e * .9, e * .28, 'rgba(4,12,45,.4)');
    caja(c, x - e * .72, y - e * .75, e * 1.44, e * 1.5, e * .28, 'rgba(225,245,250,.55)');
    c.save(); caja(c, x - e * .64, y - e * .48, e * 1.28, e * 1.16, e * .22); c.clip(); c.fillStyle = '#f0c9d8'; c.fillRect(x - e, y - e, 2 * e, 2 * e);
    const a = azar(9), col = ['#ffffff', '#f7dce8', '#f08a24', '#b7d96a', '#d94f8c']; for (let i = 0; i < 54; i++) { const p = [x + (a() - .5) * 1.4 * e, y - e * .5 + a() * 1.25 * e], q = a() * 3; linea(c, [p, [p[0] + Math.cos(q) * e * .24, p[1] + Math.sin(q) * e * .14]], col[i % 5], e * .055); }
    c.restore(); caja(c, x - e * .62, y - e * .66, e * .16, e * 1.2, e * .08, 'rgba(255,255,255,.6)');
    caja(c, x - e * .66, y - e * .98, e * 1.32, e * .3, e * .1, '#ffc62e'); c.fillStyle = 'rgba(150,70,0,.25)'; c.fillRect(x + e * .25, y - e * .98, e * .3, e * .3);
  }

  // Monograma de Quintanilla Software, con sus trazos y colores originales (354 x 172)
  const LOGO_Q = new Path2D('M0 30 L30 0 H144 L174 30 V124 L155 143 L184 172 H137 L117 152 H30 L0 122 Z M43 44 V108 H74 L59 93 H106 L131 118 V44 Z');
  const LOGO_S = new Path2D('M225 0 H354 L330 42 H243 L233 52 V61 H321 L354 94 V122 L324 152 H192 L216 110 H305 L315 100 V93 H225 L192 60 V30 Z');
  function logo(c, x, y, ancho, k = 1) {
    const e = ancho / 354; c.save(); c.translate(x, y); c.scale(e, e * k); c.translate(-177, -80);
    c.fillStyle = '#D1F53A'; c.fill(LOGO_Q, 'evenodd'); c.fillStyle = '#F4F7FC'; c.fill(LOGO_S); c.restore();
  }
  function plato(c, x, y, r, items, k = .42, listo) {
    ov(c, x + r * .05, y + r * .16, r * 1.05, r * k * 1.05, 'rgba(110,50,10,.35)'); ov(c, x, y + r * .06, r, r * k, '#c9d7ea'); ov(c, x, y, r, r * k, '#fff'); ov(c, x, y + r * .02, r * .76, r * k * .74, '#101827');
    c.beginPath(); c.ellipse(x, y, r * .9, r * k * .88, 0, 0, TAU); c.strokeStyle = '#2f7fd6'; c.lineWidth = r * .045; c.stroke();
    if (!items.length) logo(c, x, y + r * .02, r * 1.02, .62);
    items.forEach((it, i) => pupusa(c, { x: x + (i % 2 ? r * .08 : -r * .06), y: y - r * .04 - i * r * .15, r: r * .64, k: k * 1.02, sabor: it.sabor, semilla: it.semilla, arriba: TUESTE[it.notas[0]], abajo: TUESTE[it.notas[1]], sinSombra: i > 0 }));
    if (listo) { const y1 = y - r * .06 - (items.length - 1) * r * .15; const a = azar(3); for (let i = 0; i < 16; i++) linea(c, [[x + (a() - .5) * r * .7, y1 - a() * r * .22], [x + (a() - .5) * r * .7, y1 - a() * r * .22]], ['#fff', '#f08a24', '#b7d96a', '#e9a5c3'][i % 4], r * .055); ov(c, x + r * .1, y1 - r * .1, r * .16, r * .07, '#e23a22'); }
  }

  function globo(c, x, y, w, h, punta, col = '#fff') {
    c.save(); c.translate(0, 3); caja(c, x - w / 2, y, w, h, h * .32, 'rgba(40,10,60,.22)'); c.restore();
    caja(c, x - w / 2, y, w, h, h * .32, col); c.beginPath(); c.moveTo(x - 8, y + h - 1); c.lineTo(x + 8, y + h - 1); c.lineTo(x, y + h + punta); c.fill();
  }
  function corazon(c, x, y, s, col) { c.beginPath(); c.moveTo(x, y + s * .9); c.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .8, y - s * 1.1, x, y - s * .3); c.bezierCurveTo(x + s * .8, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .9); c.fillStyle = col; c.fill(); }
  function estrella(c, x, y, r, col, rot = 0) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * TAU / 10, q = i % 2 ? r * .46 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.fill(); }
  function mano(c, x, y, s, t) {
    const b = Math.max(0, Math.sin(t * 6)) * 9; c.save(); c.translate(x + b * .5, y + b); c.rotate(-.35); c.scale(s, s);
    c.lineJoin = 'round'; const via = () => { c.beginPath(); c.roundRect(-6, 0, 13, 40, 6.5); c.roundRect(5, 20, 12, 24, 6); c.roundRect(14, 23, 11, 22, 5.5); c.roundRect(22, 27, 10, 20, 5); c.roundRect(-6, 28, 38, 34, 13); };
    via(); c.strokeStyle = '#2a1512'; c.lineWidth = 7; c.stroke(); c.fillStyle = '#fff'; c.fill(); caja(c, -17, 30, 15, 24, 7, '#2a1512'); caja(c, -14, 33, 14, 18, 6, '#fff'); caja(c, -4, 58, 34, 13, 4, '#e62e6b'); c.restore();
  }

  G.Arte = { pupusa, anillo, cliente, escena, toldo, mostrador, plato, globo, corazon, estrella, mano, ov, caja, TUESTE, HORAS, azar, lim, mezcla };
})(window);
