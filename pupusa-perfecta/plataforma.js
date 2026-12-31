/* Une el juego con YouTube Playables. Fuera de YouTube usa el navegador. */
(function (G) {
  'use strict';
  const yt = G.ytgame && G.ytgame.IN_PLAYABLES_ENV ? G.ytgame : null, CLAVE = 'pupusa-perfecta';
  let cargado = false;
  const seguro = f => { try { const r = f(); if (r && r.catch) r.catch(() => {}); return r; } catch (_) { return null; } };
  G.Plataforma = {
    yt: !!yt,
    primerCuadro() { if (yt) seguro(() => yt.game.firstFrameReady()); },
    listo() { if (yt) seguro(() => yt.game.gameReady()); },
    async idioma() {
      if (yt) { try { return await yt.system.getLanguage(); } catch (_) { return 'en'; } }
      return navigator.language;
    },
    async cargar() {
      let s = '';
      try { s = yt ? await yt.game.loadData() : localStorage.getItem(CLAVE); cargado = true; } catch (_) { /* partida nueva */ }
      try { const d = JSON.parse(s || '{}'); return d && typeof d === 'object' ? d : {}; } catch (_) { return {}; }
    },
    // YouTube rechaza guardar si antes no se pudo cargar
    guardar(d) { const s = JSON.stringify(d); if (yt) { if (cargado) seguro(() => yt.game.saveData(s)); } else seguro(() => localStorage.setItem(CLAVE, s)); },
    puntaje(v) { if (yt) seguro(() => yt.engagement.sendScore({ value: Math.floor(v) })); },
    audio(f) { if (yt) { f(yt.system.isAudioEnabled()); yt.system.onAudioEnabledChange(f); } else f(true); },
    pausa(parar, seguir) {
      if (yt) { yt.system.onPause(parar); yt.system.onResume(seguir); }
      else document.addEventListener('visibilitychange', () => document.hidden ? parar() : seguir());
    },
    falla() { if (yt) seguro(() => yt.health.logError()); },
  };
})(window);
