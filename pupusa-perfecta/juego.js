(async function () {
  'use strict';
  const { Partida, ZONA, T_VUELTA, T_VUELO, T_CAIDA, T_QUEMADA, LUGARES } = Nucleo, A = Arte, S = Sonido, P = Plataforma;
  const $ = i => document.getElementById(i), lienzo = $('lienzo'), c = lienzo.getContext('2d');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L = {}, fondo = null, frente = null, hora = 0, cruce = null, textos = Textos.elegir(navigator.language);
  let partida = null, demo = true, pausado = false, ultimo = 0, reloj = 0, sacudida = 0;
  let datos = { record: 0, jugadas: 0, mudo: false };
  const chispas = [], letras = [];

  /* ---------- Medidas: funciona en cualquier proporción ---------- */
  function medir() {
    const W = innerWidth, H = innerHeight, dpr = Math.min(3, devicePixelRatio || 1);
    if (!W || !H) return;
    const u = Math.max(.55, Math.min(W / 390, H / 700, 1.9)), ancha = W > H * 1.05;
    lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    const mesa = H * (ancha ? .46 : .43), toldo = 58 * u, franja = Math.max(30 * u, H * .068);
    const y0 = mesa + franja, alto = H - y0;
    let ry = alto * .43, rx = Math.min(W * .455, ry * 2.1); ry = Math.min(ry, rx * .92);
    const comal = { x: W / 2, y: y0 + alto * (ancha ? .5 : .485), rx, ry }, k = .8;
    // dos acomodos de siete; se queda el que permita pupusas más grandes
    const V3 = Math.sqrt(3), panal = [[-2, 0], [-1, -V3], [1, -V3], [0, 0], [-1, V3], [1, V3], [2, 0]], filas = [[-3, -.9], [-1, -.9], [-2, .9], [0, .9], [3, -.9], [1, -.9], [2, .9]];
    const cabe = (pts, r) => pts.every(([a, b]) => { const x = a * r * 1.27, y = b * r * 1.27 * k; for (let i = 0; i < 12; i++) { const g = i * Math.PI / 6; if (((x + Math.cos(g) * r * 1.2) / rx) ** 2 + ((y + Math.sin(g) * r * 1.2 * k) / ry) ** 2 > 1) return false; } return true; });
    let mejor = { r: 0 };
    for (const pts of [panal, filas]) { let a = 5, b = 200; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (cabe(pts, m)) a = m; else b = m; } if (a > mejor.r) mejor = { r: a, pts }; }
    const r = mejor.r, lugares = mejor.pts.map(([a, b]) => ({ x: comal.x + a * r * 1.27, y: comal.y + b * r * 1.27 * k }));
    const paso = Math.min(W / 3, 210 * u), libre = mesa - toldo - 14 * u, hc = Math.min(paso * 1.02, libre * .62, 170 * u);
    L = { W, H, dpr, u, mesa, toldo, franja, comal, k, r, lugares, paso, hc, ancha, asientos: [0, 1, 2].map(i => W / 2 + (i - 1) * paso) };
    document.documentElement.style.setProperty('--u', u + 'px'); document.body.classList.toggle('ancha', ancha);
    pintarFondos(); cruce = null;
  }
  const capa = () => { const o = document.createElement('canvas'); o.width = lienzo.width; o.height = lienzo.height; const x = o.getContext('2d'); x.scale(L.dpr, L.dpr); return [o, x]; };
  function pintarFondos() {
    let x; [fondo, x] = capa(); A.escena(x, L, hora); A.toldo(x, L, hora);
    [frente, x] = capa(); A.mostrador(x, L);
  }
  function ponerHora(ronda) { const h = Math.floor((ronda - 1) / 2) % 4; if (h === hora) return; const antes = fondo; hora = h; pintarFondos(); cruce = { antes, t: 0 }; }

  /* ---------- Efectos ---------- */
  function chispa(o) { if (chispas.length < (quieto ? 40 : 240)) chispas.push(Object.assign({ t: 0, vx: 0, vy: 0, g: 0, d: .6 }, o)); }
  function brote(x, y, n, col, v = 150) { if (quieto) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = v * (.4 + Math.random() * .8) * L.u; chispa({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q * .8 - 60 * L.u, g: 420 * L.u, d: .4 + Math.random() * .35, s: (2 + Math.random() * 3) * L.u, col: col[i % col.length] }); } }
  function letra(txt, x, y, col, tam = 24) { letras.push({ txt, x, y, col, tam: tam * L.u, t: 0 }); }

  function avisar(q, d) {
    if (!L.W) return;
    const son = (n, x) => { if (!demo) S.sonar(n, x); }, l = d.lugar != null ? L.lugares[d.lugar] : null;
    const ax = d.asiento != null ? L.asientos[d.asiento] : 0, ay = L.mesa - L.hc * .5;
    if (q === 'ronda' && !demo) { ponerHora(d.ronda); son('ronda'); S.musica(true, d.ronda); cartel(`${textos.ronda} ${d.ronda}`, d.nuevo ? textos.s[d.nuevo] : ''); marcador(); }
    else if (q === 'masa') son('masa');
    else if (q === 'cae') { son('cae'); for (let i = 0; i < (quieto ? 2 : 7); i++) { const a = Math.random() * 6.28; chispa({ x: l.x + Math.cos(a) * L.r, y: l.y + Math.sin(a) * L.r * L.k, vx: Math.cos(a) * 60 * L.u, vy: -70 * L.u * Math.random(), g: 380 * L.u, d: .35, s: 2 * L.u, col: '#ffe9a0' }); } }
    else if (q === 'punto') son('punto');
    else if (q === 'toque') {
      son(d.lado ? 'plato' : 'voltea');
      if (d.nota === 'perfecta') { son('perfecta', d.racha); brote(l.x, l.y, 14, ['#ffe04d', '#fff', '#a8f05a']); if (!demo) { const dice = partida.ronda < 3 || d.racha % 5 === 0; letra(dice ? textos.perfecta : '+' + d.pts, l.x, l.y - L.r * .9, '#c8ff6a', dice ? 26 : 23); } }
      else if (!demo) { son(d.nota === 'cruda' ? 'cruda' : 'bien'); letra(textos[d.nota], l.x, l.y - L.r * .9, d.nota === 'cruda' ? '#ffffff' : '#ffd45a', 22); }
      marcador();
    } else if (q === 'contento') { son('contento'); if (!demo) letra('+' + d.pts, ax, ay - L.hc * .55, '#ffe04d', 28); for (let i = 0; i < 5; i++) chispa({ x: ax + (Math.random() - .5) * 50 * L.u, y: ay, vy: -90 * L.u, vx: (Math.random() - .5) * 50 * L.u, d: .9, s: 7 * L.u, col: '#ff4f86', tipo: 'c' }); marcador(); }
    else if (q === 'plato') son('plato');
    else if (q === 'llega') son('llega');
    else if (q === 'rechazo') { son('enojo'); if (!demo) letra(textos.cruda, ax, ay - L.hc * .5, '#fff', 24); }
    else if (q === 'vida') {
      if (d.motivo === 'quemada') { son('quemada'); for (let i = 0; i < 9; i++) chispa({ x: l.x + (Math.random() - .5) * L.r, y: l.y, vy: -(40 + Math.random() * 70) * L.u, vx: (Math.random() - .5) * 26 * L.u, d: 1.1, s: (9 + Math.random() * 10) * L.u, col: '#4a3d42', tipo: 'h' }); if (!demo) letra(textos.quemada, l.x, l.y - L.r * .8, '#ff9a7a', 26); }
      else { son('enojo'); if (!demo) letra(textos.lento, ax, ay - L.hc * .55, '#ff9a7a', 26); }
      if (!demo) sacudida = quieto ? 0 : 1; marcador(true);
    } else if (q === 'limpia' && !demo) { son('limpia'); cartel(d.perfecta ? textos.limpia : textos.hecho, d.extra ? '+1 ♥' : ''); if (d.perfecta) for (let i = 0; i < 36; i++) chispa({ x: Math.random() * L.W, y: -10, vy: (90 + Math.random() * 160) * L.u, vx: (Math.random() - .5) * 60 * L.u, g: 70 * L.u, d: 1.8, s: 5 * L.u, col: ['#ffc62e', '#fff', '#e62e6b', '#4db8ff'][i % 4], tipo: 'p' }); marcador(); }
    else if (q === 'fin' && !demo) terminar();
  }

  function cartel(a, b) { const e = $('aviso'); e.textContent = a; if (b) { const s = document.createElement('small'); s.textContent = b; e.append(s); } e.classList.remove('ver'); void e.offsetWidth; e.classList.add('ver'); }
  let ultMulti = 1;
  function marcador(pierde) {
    if (!partida || demo) return;
    $('puntos').textContent = partida.puntos; $('ronda').textContent = `${textos.ronda} ${partida.ronda}`;
    $('vidas').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i >= partida.vidas ? 'no' : ''}${pierde && i === partida.vidas ? ' pierde' : ''}"><path d="M12 21C4 15 1.5 11 1.5 7.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10.5 2.5C22.5 11 20 15 12 21z"/></svg>`).join('');
    const m = partida.multi, r = $('racha'); r.textContent = m > 1 ? '×' + m : '';
    if (m > ultMulti) { r.classList.remove('salta'); void r.offsetWidth; r.classList.add('salta'); } ultMulti = m;
  }

  /* ---------- Pantallas ---------- */
  function portada() {
    demo = true; hora = 0; partida = new Partida({ demo: true, ronda: 5, avisar }); chispas.length = letras.length = 0;
    $('portada').hidden = false; $('final').hidden = true; $('marcador').hidden = true;
    $('mejor').textContent = datos.record ? `${textos.record}: ${datos.record}` : ''; $('jugar').textContent = textos.jugar;
  }
  function jugar() {
    S.iniciar(); S.sonar('boton'); chispas.length = letras.length = 0; demo = false; ultMulti = 1;
    $('portada').hidden = $('final').hidden = true; $('marcador').hidden = false; document.activeElement.blur();
    partida = null; const g = new Partida({ guia: !datos.jugadas, avisar });
    partida = g; marcador();
  }
  function terminar() {
    const g = partida, nuevo = g.puntos > datos.record; datos.jugadas++; if (nuevo) datos.record = g.puntos;
    P.guardar(datos); P.puntaje(g.puntos); S.musica(false); S.aceite(0);
    setTimeout(() => {
      if (partida !== g) return; S.sonar(nuevo ? 'limpia' : 'fin');
      $('f-titulo').textContent = textos.cierre; $('f-puntos').textContent = g.puntos;
      const r = $('f-record'); r.textContent = nuevo ? textos.nuevo : `${textos.record}: ${datos.record}`; r.classList.toggle('nuevo', nuevo);
      [['rondas', g.ronda], ['perfectas', g.perfectas], ['racha', g.mejorRacha]].forEach(([t, v], i) => { $('t' + (i + 1)).textContent = textos[t]; $('d' + (i + 1)).textContent = v; });
      $('otra').textContent = textos.otra; $('final').hidden = false; $('marcador').hidden = true;
    }, 1000);
  }

  /* ---------- Entrada: dedo, ratón o barra espaciadora ---------- */
  lienzo.addEventListener('pointerdown', e => {
    e.preventDefault(); if (demo || !partida || pausado) return; S.iniciar();
    let m = -1, md = 1.35;
    partida.lugares.forEach((p, i) => { if (!p || p.estado !== 'cocina') return; const l = L.lugares[i], d = Math.hypot(e.clientX - l.x, (e.clientY - l.y) / L.k) / L.r; if (d < md) { md = d; m = i; } });
    if (m >= 0) partida.tocar(m);
  });
  addEventListener('keydown', e => {
    if ((e.key !== ' ' && e.key !== 'Enter') || e.repeat || pausado) return;
    if (!$('portada').hidden) { e.preventDefault(); jugar(); } else if (!$('final').hidden) { e.preventDefault(); jugar(); }
    else if (partida && !demo && e.target.id !== 'sonido') { e.preventDefault(); const p = partida.masCocida(); if (p) partida.tocar(p.lugar); }
  });
  addEventListener('contextmenu', e => e.preventDefault());
  $('jugar').addEventListener('click', jugar); $('otra').addEventListener('click', jugar);
  $('sonido').addEventListener('click', () => { S.iniciar(); datos.mudo = !datos.mudo; S.silenciar(datos.mudo); $('sonido').classList.toggle('mudo', datos.mudo); P.guardar(datos); });

  /* ---------- Dibujo ---------- */
  const rebote = t => t < 1 ? 1 - Math.pow(1 - t, 3) * Math.cos(t * 7) : 1;
  function dibujarCliente(k) {
    const x0 = L.asientos[k.asiento], h = L.hc, e = k.estado;
    let x = x0, base = L.mesa + 4 * L.u;
    if (e === 'entra') base += h * 1.15 * (1 - rebote(k.t / .5));
    if (e === 'feliz' && k.t > .75) base += h * 1.3 * (k.t - .75) / .35;
    if (e === 'enojo') { x += (k.asiento === 0 ? -1 : 1) * Math.max(0, k.t - .3) * L.paso * 1.4; base += Math.max(0, k.t - .45) * h * 1.6; }
    const f = k.paciencia / k.max, humor = e === 'feliz' ? 'feliz' : e === 'enojo' || k.molestia > 0 ? 'enojo' : 'espera';
    A.cliente(c, { x, base, h, aspecto: k.aspecto, animo: A.lim(f * 1.15), humor, t: reloj });
    return { x, f };
  }
  function dibujarPedido(k) {
    if (k.estado !== 'espera' || demo) return;
    const u = L.u, n = k.pedido.length, s = Math.min(15 * u, (L.paso - 22 * u) / (n * 2.25)), esc = rebote(Math.min(1, k.t / .3));
    const w = Math.max(54 * u, n * s * 2.25 + 14 * u), h = s * 2 + 21 * u, x = L.asientos[k.asiento], f = k.paciencia / k.max;
    const y = Math.max(L.toldo + 3 * u, L.mesa - L.hc * 1.03 - h - 7 * u), urg = f < .3;
    c.save(); c.translate(x, y + h); c.scale(esc, esc); if (urg && !quieto) c.rotate(Math.sin(reloj * 22) * .025); c.translate(-x, -(y + h));
    A.globo(c, x, y, w, h, 8 * u, urg ? '#ffe0d8' : '#fff');
    k.pedido.forEach((it, i) => {
      const px = x + (i - (n - 1) / 2) * s * 2.25, py = y + 6 * u + s;
      if (it.estado === 2) { A.ov(c, px, py, s, s, '#35b45c'); c.beginPath(); c.moveTo(px - s * .42, py); c.lineTo(px - s * .1, py + s * .35); c.lineTo(px + s * .45, py - s * .32); c.strokeStyle = '#fff'; c.lineWidth = s * .26; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
      else A.pupusa(c, { x: px, y: py, r: s * .96, k: .92, sabor: it.sabor, semilla: 100 + i, arriba: 1.2, sinSombra: true });
    });
    const bw = w - 18 * u, by = y + h - 10 * u; A.caja(c, x - bw / 2, by, bw, 5.5 * u, 3 * u, '#dcd3e4'); A.caja(c, x - bw / 2, by, Math.max(5 * u, bw * f), 5.5 * u, 3 * u, f > .55 ? '#35b45c' : f > .3 ? '#f5a623' : '#e8432e');
    c.restore();
  }

  function dibujarEnComal(p) {
    const l = L.lugares[p.lugar], r = L.r; let o = { x: l.x, y: l.y, r, k: L.k, sabor: p.sabor, semilla: p.semilla };
    if (p.estado === 'cae') { const q = p.t / T_CAIDA; o.alto = (1 - q * q) * r * 3; o.aplasta = .9; A.pupusa(c, o); return; }
    if (p.estado === 'vuelta') { const q = p.t / T_VUELTA; o.giro = q; o.alto = Math.sin(q * Math.PI) * r * 1.9; o.abajo = A.TUESTE[p.notas[0]]; A.pupusa(c, o); return; }
    if (p.estado === 'quemada') { const q = p.t / T_QUEMADA; c.save(); c.globalAlpha = Math.min(1, (1 - q) * 2.5); o.arriba = o.abajo = 4; o.giro = p.lado; A.pupusa(c, o); c.restore(); return; }
    const n = p.p, enPunto = n >= ZONA.perfecto && n < ZONA.pasada, asienta = p.t < .2 ? 1 + .09 * Math.sin(p.t / .2 * Math.PI) : 1;
    o.aplasta = asienta * (enPunto && !quieto ? 1 + .028 * Math.sin(reloj * 16) : 1);
    if (n > ZONA.pasada && !quieto) o.x += Math.sin(reloj * 60) * r * .025;
    if (p.lado) { o.giro = 1; o.abajo = A.TUESTE[p.notas[0]]; o.arriba = n * 2.2; } else o.abajo = n * 2.2;
    if (enPunto) { c.save(); c.globalAlpha = .3; A.ov(c, l.x, l.y, r * 1.42, r * 1.42 * L.k, '#d8ff7a'); c.restore(); }
    A.anillo(c, l.x, l.y + r * .05, r * 1.16, L.k, Math.min(1, n), ZONA, reloj, enPunto && !quieto);
    A.pupusa(c, o);
    if (Math.random() < .05 + n * .14) chispa({ x: l.x + (Math.random() - .5) * r, y: l.y - r * .2, vy: -(26 + Math.random() * 26) * L.u, vx: (Math.random() - .5) * 10 * L.u, d: .9, s: (4 + n * 6) * L.u, col: n > ZONA.pasada ? '#5b4a50' : '#ffffff', tipo: 'h' });
  }
  function dibujarVuelo(p) {
    const q = Math.min(1, p.t / T_VUELO), a = L.lugares[p.lugar], cli = p.cliente, bx = cli ? L.asientos[cli.asiento] : L.W + 60, by = L.mesa + L.franja * .35, rp = L.franja * .75;
    const x = A.mezcla(a.x, bx, q), y = A.mezcla(a.y, by, q) - Math.sin(q * Math.PI) * L.r * 2.4;
    A.pupusa(c, { x, y, r: A.mezcla(L.r, rp * .64, q), k: A.mezcla(L.k, .5, q), sabor: p.sabor, semilla: p.semilla, giro: 1 + (q < .7 ? q / .7 : 1) > 1.99 ? 0 : Math.abs(1 - q / .7), abajo: A.TUESTE[p.notas[0]], arriba: A.TUESTE[p.notas[1]], sinSombra: true });
  }

  function dibujar() {
    const { W, H, dpr, u } = L;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (sacudida > 0) c.translate(Math.sin(reloj * 70) * sacudida * 7 * u, Math.cos(reloj * 83) * sacudida * 5 * u);
    c.drawImage(fondo, 0, 0, W, H);
    if (cruce) { c.globalAlpha = Math.max(0, 1 - cruce.t / 1.2); c.drawImage(cruce.antes, 0, 0, W, H); c.globalAlpha = 1; }
    const cl = partida.clientes.filter(Boolean); cl.forEach(dibujarCliente);
    c.drawImage(frente, 0, 0, W, H);
    for (const k of cl) if (k.estado !== 'enojo' && k.estado !== 'entra') { const servidos = k.pedido.filter(i => i.estado === 2); A.plato(c, L.asientos[k.asiento], L.mesa + L.franja * .42, L.franja * .78, servidos, .42, k.estado === 'feliz'); }
    cl.forEach(dibujarPedido);
    // las de atrás primero; las que están en el aire, encima
    const ps = partida.lugares.filter(Boolean).sort((a, b) => (a.estado === 'vuelta') - (b.estado === 'vuelta') || L.lugares[a.lugar].y - L.lugares[b.lugar].y); ps.forEach(dibujarEnComal);
    partida.vuelos.forEach(dibujarVuelo);
    for (const p of chispas) {
      const q = p.t / p.d; c.globalAlpha = p.tipo === 'h' ? .32 * (1 - q) * Math.min(1, q * 6) : Math.min(1, (1 - q) * 2);
      if (p.tipo === 'h') A.ov(c, p.x, p.y, p.s * (1 + q), p.s * (1 + q), p.col); else if (p.tipo === 'c') A.corazon(c, p.x, p.y, p.s, p.col); else if (p.tipo === 'p') { c.fillStyle = p.col; c.fillRect(p.x, p.y, p.s * 1.5, p.s * Math.abs(Math.sin(p.t * 8)) + 1); } else A.estrella(c, p.x, p.y, p.s * 1.7, p.col, p.t * 5);
    }
    c.globalAlpha = 1; c.textAlign = 'center'; c.lineJoin = 'round';
    for (const l of letras) { const q = l.t / .85, e = l.t < .12 ? .6 + l.t / .12 * .5 : 1.1 - Math.min(.1, l.t - .12); c.globalAlpha = Math.min(1, (1 - q) * 3); c.font = `${l.tam * e}px Lilita,sans-serif`; const an = c.measureText(l.txt).width / 2 + 8, x = Math.max(an, Math.min(W - an, l.x)), y = l.y - q * 32 * u; c.lineWidth = l.tam * .3; c.strokeStyle = '#4c0f2c'; c.strokeText(l.txt, x, y); c.fillStyle = l.col; c.fillText(l.txt, x, y); }
    c.globalAlpha = 1;
    const g = !demo && partida.enGuia;
    if (g) { const l = L.lugares[g.lugar]; c.font = `${40 * u}px Lilita,sans-serif`; c.lineWidth = 11 * u; c.strokeStyle = '#7d0c3c'; c.strokeText(textos.toca, l.x, l.y - L.r * 1.35); c.fillStyle = '#fff'; c.fillText(textos.toca, l.x, l.y - L.r * 1.35); A.mano(c, l.x + 4 * u, l.y + 6 * u, 1.35 * u, reloj); }
  }

  function mover(dt) {
    reloj += dt; sacudida = Math.max(0, sacudida - dt * 2.6); if (cruce && (cruce.t += dt) > 1.2) cruce = null;
    partida.paso(dt);
    for (let i = chispas.length - 1; i >= 0; i--) { const p = chispas[i]; p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.t >= p.d) chispas.splice(i, 1); }
    for (let i = letras.length - 1; i >= 0; i--) if ((letras[i].t += dt) > .85) letras.splice(i, 1);
    if (!demo && !partida.fin) S.aceite(partida.lugares.filter(p => p && p.estado === 'cocina').length);
  }
  let pedido = 0;
  function cuadro(t) {
    pedido = requestAnimationFrame(cuadro);
    const dt = Math.min(.05, (t - ultimo) / 1000 || 0); ultimo = t;
    try { mover(dt); dibujar(); } catch (e) { console.error(e); P.falla(); }
  }
  function parar() { if (pausado) return; pausado = true; cancelAnimationFrame(pedido); S.pausa(); if (cargo) P.guardar(datos); }
  function seguir() { if (!pausado) return; pausado = false; S.sigue(); ultimo = performance.now(); pedido = requestAnimationFrame(cuadro); }

  /* ---------- Arranque ---------- */
  let cargo = false;
  medir(); c.setTransform(L.dpr, 0, 0, L.dpr, 0, 0); c.drawImage(fondo, 0, 0, L.W, L.H); c.drawImage(frente, 0, 0, L.W, L.H);
  P.primerCuadro();
  const [guardado, idioma] = await Promise.all([P.cargar(), P.idioma(), document.fonts.load('40px Lilita').catch(() => {}), document.fonts.load('800 16px Nunito').catch(() => {})]);
  if (Number.isFinite(guardado.record)) datos.record = guardado.record;
  if (Number.isFinite(guardado.jugadas)) datos.jugadas = guardado.jugadas;
  datos.mudo = !P.yt && guardado.mudo === true; cargo = true;
  textos = Textos.elegir(idioma); document.documentElement.lang = String(idioma || 'en').slice(0, 2);
  const b = $('sonido'); b.hidden = P.yt; b.setAttribute('aria-label', textos.sonido); b.classList.toggle('mudo', datos.mudo); S.silenciar(datos.mudo);
  P.audio(v => S.permitir(v)); P.pausa(parar, seguir);
  new ResizeObserver(medir).observe(document.documentElement); addEventListener('resize', medir);
  portada(); pedido = requestAnimationFrame(t => { cuadro(t); P.listo(); });
  window.__pupusa = { get partida() { return partida; }, get L() { return L; }, jugar, ponerHora, chispas };
})();
