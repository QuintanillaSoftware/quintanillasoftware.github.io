/* Reglas de Pupusa Perfecta. No toca la pantalla ni el sonido: avisa con eventos.
   Así las mismas reglas se prueban solas desde pruebas/equilibrio.js. */
(function (G) {
  'use strict';

  // Punto de cocción p, de 0 a 1. Tocar dentro de PERFECTO da la nota máxima.
  const ZONA = { bien: 0.50, perfecto: 0.68, pasada: 0.90, quemada: 1 };
  const SABORES = ['queso', 'revuelta', 'frijol', 'loroco', 'ayote', 'chicharron', 'arroz'];
  const RITMO = { queso: 1.06, revuelta: 1, frijol: 0.93, loroco: 1.03, ayote: 0.96, chicharron: 1.08, arroz: 0.9 };
  const VIDAS = 3, ASIENTOS = 3, LUGARES = 7;
  const T_VUELTA = 0.42, T_VUELO = 0.5, T_CAIDA = 0.3, T_QUEMADA = 0.9;

  // Orden en que se van ocupando los lugares del comal
  const ORDEN = [3, 1, 5, 2, 6, 0, 4];

  function reglas(ronda) {
    const n = ronda - 1;
    return {
      lugares: Math.min(LUGARES, 2 + Math.floor(n * 0.75 + 0.3)),
      coccion: Math.max(1.75, 3.3 - n * 0.17),
      clientes: Math.min(12, 3 + n),
      pedidoMax: ronda < 2 ? 2 : ronda < 5 ? 3 : 4,
      paciencia: Math.max(0.62, 1.25 - n * 0.06),
      juntos: ronda < 2 ? 2 : ASIENTOS,
      sabores: SABORES.slice(0, Math.min(SABORES.length, ronda)),
    };
  }

  function nota(p) {
    if (p >= ZONA.quemada) return 'quemada';
    if (p >= ZONA.pasada) return 'pasada';
    if (p >= ZONA.perfecto) return 'perfecta';
    if (p >= ZONA.bien) return 'bien';
    return 'cruda';
  }

  class Partida {
    constructor(op = {}) {
      this.azar = op.azar || Math.random;
      this.avisar = op.avisar || function () {};
      this.guia = !!op.guia;          // primera partida: el tiempo espera el primer toque
      this.pasoGuia = this.guia ? 0 : 2;
      this.demo = !!op.demo;          // fondo de la portada: se juega sola
      this.vidas = VIDAS; this.puntos = 0; this.racha = 0; this.mejorRacha = 0;
      this.perfectas = 0; this.servidas = 0;
      this.lugares = Array(LUGARES).fill(null);
      this.clientes = Array(ASIENTOS).fill(null);
      this.vuelos = [];
      this.serie = 0; this.fin = false;
      this.empezar(op.ronda || 1);
    }

    empezar(ronda) {
      this.ronda = ronda; this.r = reglas(ronda);
      this.porLlegar = this.r.clientes; this.fase = 'inicio'; this.t = 0;
      this.esperaCliente = 0; this.esperaMasa = 0; this.limpia = true;
      const s = this.r.sabores;
      this.avisar('ronda', { ronda, nuevo: ronda > 1 && ronda <= SABORES.length ? s[s.length - 1] : null });
    }

    get multi() { return 1 + Math.min(4, Math.floor(this.racha / 5)); }

    elegir(l) { return l[Math.floor(this.azar() * l.length)]; }

    llegar(asiento) {
      const r = this.r, primero = this.ronda === 1 && this.porLlegar === r.clientes;
      const n = primero ? 1 : 1 + Math.floor(this.azar() * r.pedidoMax);
      const nuevo = r.sabores[r.sabores.length - 1];
      const pedido = [];
      for (let i = 0; i < n; i++) {
        // el sabor recién llegado sale más seguido, para que se note
        const sabor = this.azar() < 0.35 ? nuevo : this.elegir(r.sabores);
        pedido.push({ sabor, estado: 0 });
      }
      const max = (15 + n * 6.5) * r.paciencia;
      this.clientes[asiento] = {
        id: ++this.serie, asiento, pedido, max, paciencia: max, estado: 'entra', t: 0,
        aspecto: this.aspecto(), molestia: 0,
      };
      this.porLlegar--;
      this.avisar('llega', { asiento });
    }

    // Hay 8 personajes: que no coincidan dos iguales en el mostrador
    aspecto() {
      const usados = this.clientes.filter(Boolean).map(c => c.aspecto % 8);
      let a; do a = Math.floor(this.azar() * 1e6); while (usados.includes(a % 8));
      return a;
    }

    // Busca el pedido pendiente de quien lleva menos paciencia
    pendiente(sabor) {
      let mejor = null;
      for (const c of this.clientes) {
        if (!c || (c.estado !== 'espera' && c.estado !== 'entra')) continue;
        const i = c.pedido.findIndex(x => x.estado === 0 && (!sabor || x.sabor === sabor));
        if (i >= 0 && (!mejor || c.paciencia < mejor.c.paciencia)) mejor = { c, i };
      }
      return mejor;
    }

    poner() {
      let lugar = -1, usados = 0;
      for (const p of this.lugares) if (p) usados++;
      if (usados >= this.r.lugares) return false;
      for (const i of ORDEN) if (!this.lugares[i]) { lugar = i; break; }
      const d = this.pendiente();
      if (lugar < 0 || !d) return false;
      const item = d.c.pedido[d.i]; item.estado = 1;
      this.lugares[lugar] = {
        id: ++this.serie, lugar, sabor: item.sabor, cliente: d.c, item,
        semilla: Math.floor(this.azar() * 1e6),
        dura: this.r.coccion / RITMO[item.sabor] * (0.92 + this.azar() * 0.16),
        lado: 0, p: 0, notas: [], estado: 'cae', t: 0,
      };
      this.avisar('masa', { lugar });
      return true;
    }

    soltar(p) { if (p.item && p.item.estado === 1) p.item.estado = 0; p.item = null; p.cliente = null; }

    perderVida(motivo, d) {
      this.racha = 0; this.limpia = false;
      if (!this.demo) this.vidas--;
      this.avisar('vida', Object.assign({ motivo, vidas: this.vidas }, d));
      if (this.vidas <= 0 && !this.fin) { this.fin = true; this.fase = 'fin'; this.t = 0; this.avisar('fin', {}); }
    }

    tocar(lugar) {
      const p = this.lugares[lugar];
      if (!p || p.estado !== 'cocina' || this.fin) return null;
      const n = nota(p.p);
      if (this.pasoGuia < 2) {
        if (n !== 'perfecta') return null;   // durante la guía no se puede fallar
        this.pasoGuia++;
      }
      let pts = 0;
      if (n === 'perfecta') { this.racha++; this.perfectas++; pts = 10 * this.multi; }
      else if (n === 'cruda') { this.racha = 0; this.limpia = false; }
      else pts = 5 * this.multi;
      this.mejorRacha = Math.max(this.mejorRacha, this.racha);
      this.puntos += pts; p.notas.push(n); p.t = 0;
      this.avisar('toque', { lugar, nota: n, pts, lado: p.lado, racha: this.racha, multi: this.multi });
      if (p.lado === 0) p.estado = 'vuelta';
      else { this.lugares[lugar] = null; this.servir(p); }
      return n;
    }

    servir(p) {
      if (!p.item) {                          // su cliente se fue: la aprovecha otro
        const d = this.pendiente(p.sabor);
        if (d) { p.cliente = d.c; p.item = d.c.pedido[d.i]; p.item.estado = 1; }
      }
      p.estado = 'vuelo'; p.t = 0; this.vuelos.push(p);
    }

    entregar(p) {
      const c = p.cliente;
      if (!c || !p.item) return;
      if (p.notas.includes('cruda')) {
        this.soltar(p); c.paciencia -= c.max * 0.2; c.molestia = 0.6;
        this.avisar('rechazo', { asiento: c.asiento });
        return;
      }
      p.item.estado = 2; p.item.notas = p.notas; p.item.semilla = p.semilla; this.servidas++;
      c.paciencia = Math.min(c.max, c.paciencia + c.max * 0.08);
      if (c.pedido.every(x => x.estado === 2)) {
        const pts = c.pedido.length * 10 + Math.floor(20 * c.paciencia / c.max);
        this.puntos += pts; c.estado = 'feliz'; c.t = 0;
        this.avisar('contento', { asiento: c.asiento, pts });
      } else this.avisar('plato', { asiento: c.asiento });
    }

    // El toque que haría un jugador experto; lo usan la portada y la barra espaciadora
    masCocida() {
      let m = null;
      for (const p of this.lugares) if (p && p.estado === 'cocina' && (!m || p.p > m.p)) m = p;
      return m;
    }

    get enGuia() {
      if (this.pasoGuia >= 2) return null;
      const m = this.masCocida();
      return m && m.p >= 0.78 ? m : null;
    }

    paso(dt) {
      this.t += dt;
      if (this.fase === 'fin') return;
      const esperaGuia = !!this.enGuia;

      for (let i = this.vuelos.length - 1; i >= 0; i--) {
        const p = this.vuelos[i]; p.t += dt;
        if (p.t >= T_VUELO) { this.vuelos.splice(i, 1); this.entregar(p); }
      }

      if (this.fase === 'inicio') { if (this.t > (this.demo ? 0.2 : 1.7)) { this.fase = 'sirve'; this.t = 0; } }
      else if (this.fase === 'limpia') { if (this.t > 1.5) this.empezar(this.demo ? 5 : this.ronda + 1); }

      for (const c of this.clientes) {
        if (!c) continue;
        c.t += dt; c.molestia = Math.max(0, c.molestia - dt);
        if (c.estado === 'entra' && c.t > 0.5) { c.estado = 'espera'; c.t = 0; }
        else if (c.estado === 'espera') {
          if (!esperaGuia && this.pasoGuia >= 2 && !this.demo) c.paciencia -= dt;
          if (c.paciencia <= 0) {
            c.paciencia = 0; c.estado = 'enojo'; c.t = 0;
            for (const p of [...this.lugares, ...this.vuelos]) if (p && p.cliente === c) { p.item = null; p.cliente = null; }
            this.perderVida('cliente', { asiento: c.asiento });
            if (this.fin) return;
          }
        } else if ((c.estado === 'feliz' && c.t > 1.1) || (c.estado === 'enojo' && c.t > 0.9)) this.clientes[c.asiento] = null;
      }

      for (let i = 0; i < LUGARES; i++) {
        const p = this.lugares[i];
        if (!p) continue;
        p.t += dt;
        if (p.estado === 'cae' && p.t >= T_CAIDA) { p.estado = 'cocina'; p.t = 0; this.avisar('cae', { lugar: i }); }
        else if (p.estado === 'vuelta' && p.t >= T_VUELTA) { p.estado = 'cocina'; p.lado = 1; p.p = 0; p.t = 0; this.avisar('cae', { lugar: i }); }
        else if (p.estado === 'cocina') {
          if (esperaGuia) continue;
          const antes = p.p; p.p += dt / p.dura;
          if (antes < ZONA.perfecto && p.p >= ZONA.perfecto) this.avisar('punto', { lugar: i });
          if (this.demo && p.p > 0.72 + (p.semilla % 14) / 100) { this.tocar(i); continue; }
          if (p.p >= 1) {
            p.p = 1; p.estado = 'quemada'; p.t = 0; p.notas.push('quemada'); this.soltar(p);
            this.perderVida('quemada', { lugar: i });
            if (this.fin) return;
          }
        } else if (p.estado === 'quemada' && p.t >= T_QUEMADA) this.lugares[i] = null;
      }

      if (this.fase !== 'sirve') return;

      this.esperaCliente -= dt;
      const presentes = this.clientes.filter(Boolean).length;
      if (this.porLlegar > 0 && this.esperaCliente <= 0 && presentes < this.r.juntos && this.pasoGuia >= (presentes ? 2 : 0)) {
        const libres = [1, 0, 2].filter(i => !this.clientes[i]);
        if (libres.length) { this.llegar(libres[0]); this.esperaCliente = Math.max(0.7, 2.4 - this.ronda * 0.2); }
      }
      this.esperaMasa -= dt;
      if (this.esperaMasa <= 0 && this.poner()) this.esperaMasa = Math.max(0.28, 0.75 - this.ronda * 0.05);

      if (this.porLlegar === 0 && presentes === 0) {
        this.lugares.fill(null);
        this.fase = 'limpia'; this.t = 0;
        let extra = false;
        if (this.limpia && this.vidas < VIDAS) { this.vidas++; extra = true; }
        this.avisar('limpia', { ronda: this.ronda, perfecta: this.limpia, extra, vidas: this.vidas });
      }
    }
  }

  const N = { Partida, reglas, nota, ZONA, SABORES, VIDAS, ASIENTOS, LUGARES, T_VUELTA, T_VUELO, T_CAIDA, T_QUEMADA };
  if (typeof module !== 'undefined' && module.exports) module.exports = N; else G.Nucleo = N;
})(typeof window !== 'undefined' ? window : globalThis);
