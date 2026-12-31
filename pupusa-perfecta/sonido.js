/* Sonidos y música creados por el juego con Web Audio. No hay ninguna grabación. */
(function (G) {
  'use strict';
  let ac = null, todo, efectos, musica, ruido, chisporroteo, nivelChis = 0;
  let permitido = true, silencio = false, sonando = false, sig = 0, pasoM = 0, tempo = 104, reloj = 0;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function iniciar() {
    if (ac) { if (permitido && !detenido) ac.resume(); return; }
    const C = G.AudioContext || G.webkitAudioContext; if (!C) return;
    try { ac = new C(); } catch (_) { return; }
    todo = ac.createGain(); const comp = ac.createDynamicsCompressor(); todo.connect(comp).connect(ac.destination);
    efectos = ac.createGain(); musica = ac.createGain(); musica.gain.value = .34; efectos.connect(todo); musica.connect(todo);
    ruido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // aceite: ruido agudo con chasquidos sueltos
    const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), e = b.getChannelData(0); let q = 0;
    for (let i = 0; i < e.length; i++) { if (Math.random() < .0009) q = .4 + Math.random() * .6; q *= .985; e[i] = (Math.random() * 2 - 1) * (.16 + q); }
    const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 5200; f.Q.value = .5;
    chisporroteo = ac.createGain(); chisporroteo.gain.value = 0; s.connect(f).connect(chisporroteo).connect(efectos); s.start();
    aplicar(); if (!permitido) ac.suspend();
  }
  let detenido = false;
  function aplicar() { if (todo) todo.gain.setTargetAtTime(permitido && !silencio ? .9 : 0, ac.currentTime, .015); }
  const listo = () => ac && ac.state === 'running' && permitido && !silencio;

  function tono(f, t, d, v, tipo = 'sine', a = musica && efectos, hasta) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a); o.start(t); o.stop(t + d + .02);
  }
  function soplo(t, d, v, f, q = 1, tipo = 'bandpass', a = efectos, hasta) {
    const s = ac.createBufferSource(); s.buffer = ruido; const b = ac.createBiquadFilter(); b.type = tipo; b.frequency.setValueAtTime(f, t); if (hasta) b.frequency.exponentialRampToValueAtTime(hasta, t + d); b.Q.value = q;
    const g = ac.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(a); s.start(t, Math.random() * 1.5); s.stop(t + d + .02);
  }
  // golpe de marimba: fundamental más el armónico alto de la tablilla
  function marimba(m, t, v, a = efectos) { const f = hz(m); tono(f, t, .5, v, 'sine', a); tono(f * 3.93, t, .13, v * .32, 'sine', a); soplo(t, .02, v * .3, 1800, 1, 'bandpass', a); }

  const ESC = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];
  const S = {
    masa(t) { soplo(t, .05, .5, 1300, 1.2); soplo(t + .1, .06, .6, 1050, 1.2); },          // palmadas
    cae(t) { soplo(t, .38, .34, 4200, .6, 'bandpass', efectos, 2600); tono(130, t, .1, .25, 'sine', efectos, 70); },
    punto(t) { tono(1760, t, .07, .035, 'triangle'); },
    voltea(t) { soplo(t, .2, .2, 700, 1.4, 'bandpass', efectos, 2600); },
    perfecta(t, n = 1) { const i = Math.min(ESC.length - 3, (n - 1) % 9); marimba(ESC[i], t, .34); marimba(ESC[i + 2], t + .07, .28); },
    bien(t) { marimba(69, t, .24); },
    cruda(t) { tono(220, t, .22, .2, 'triangle', efectos, 130); },
    quemada(t) { soplo(t, .6, .4, 2400, .5, 'bandpass', efectos, 500); tono(150, t, .4, .22, 'sawtooth', efectos, 62); },
    contento(t) { [76, 79, 84, 88].forEach((m, i) => marimba(m, t + i * .065, .26)); tono(2093, t + .27, .3, .09, 'triangle'); tono(3136, t + .33, .34, .07, 'triangle'); },
    plato(t) { tono(1900, t, .09, .1, 'triangle'); tono(2850, t, .06, .05); },
    llega(t) { tono(990, t, .3, .09); tono(1320, t + .1, .36, .08); },
    enojo(t) { tono(330, t, .16, .18, 'triangle', efectos, 280); tono(247, t + .17, .3, .2, 'triangle', efectos, 165); },
    ronda(t) { [67, 72, 76, 79].forEach((m, i) => marimba(m, t + i * .11, .28)); },
    limpia(t) { [72, 76, 79, 84, 79, 84, 88].forEach((m, i) => marimba(m, t + i * .09, .28)); },
    fin(t) { [76, 74, 72, 67, 64, 60].forEach((m, i) => marimba(m, t + i * .16, .28)); },
    boton(t) { marimba(79, t, .25); },
  };
  function sonar(n, x) { if (listo() && S[n]) S[n](ac.currentTime + .005, x); }

  /* Melodía propia en 6/8, sobre I, IV y V. -1 es silencio. */
  const ACORDES = [48, 48, 53, 55, 48, 53, 55, 48];
  const MELODIA = [
    [76, -1, 79, 76, -1, 72], [74, 76, 74, 72, -1, 67], [77, -1, 81, 77, -1, 72], [79, 77, 74, 71, -1, -1],
    [76, -1, 79, 84, -1, 79], [81, -1, 77, 81, 84, 81], [83, 81, 79, 77, 74, 71], [72, -1, 76, 72, -1, -1]];
  function compas() {
    if (!sonando || !listo()) { if (ac) sig = ac.currentTime + .1; return; }
    while (sig < ac.currentTime + .22) {
      const c = Math.floor(pasoM / 6) % 8, i = pasoM % 6, vuelta = Math.floor(pasoM / 48) % 4, r = ACORDES[c], d = 60 / tempo / 3 * 1.5;
      if (i === 0) tono(hz(r - 12), sig, .4, .5, 'triangle', musica); if (i === 3) tono(hz(r - 5), sig, .3, .36, 'triangle', musica);
      if (i % 3) { marimba(r + 12 + (i % 3 === 1 ? 4 : 7), sig, .16, musica); }
      soplo(sig, i % 3 ? .03 : .06, i % 3 ? .07 : .13, 6800, .8, 'highpass', musica);
      const m = MELODIA[c][i]; if (m > 0 && vuelta !== 3) { marimba(m, sig, .34, musica); if (vuelta === 2) marimba(m - 12, sig, .16, musica); }
      sig += d; pasoM++;
    }
  }

  G.Sonido = {
    iniciar, sonar,
    permitir(v) { permitido = v; if (ac) { aplicar(); if (v && !detenido) ac.resume(); } },
    silenciar(v) { silencio = v; aplicar(); }, get silencio() { return silencio; },
    musica(v, ronda = 1) { sonando = v; tempo = Math.min(150, 100 + ronda * 4); if (v && !reloj) reloj = setInterval(compas, 70); if (!v && reloj) { clearInterval(reloj); reloj = 0; } },
    aceite(n) { if (!ac || n === nivelChis) return; nivelChis = n; chisporroteo.gain.setTargetAtTime(n ? .05 + n * .022 : 0, ac.currentTime, .12); },
    pausa() { detenido = true; if (ac) ac.suspend(); },
    sigue() { detenido = false; if (ac && permitido) ac.resume(); },
    get estado() { return ac ? ac.state : 'sin iniciar'; },
  };
})(window);
