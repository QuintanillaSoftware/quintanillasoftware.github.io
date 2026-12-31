(function (G) {
  'use strict';
  const T = {
    es: { jugar: 'Jugar', otra: 'Otra vez', ronda: 'Ronda', record: 'Récord', nuevo: '¡Nuevo récord!', perfecta: '¡Perfecta!', bien: 'Bien', pasada: 'Tostada', cruda: 'Cruda', quemada: '¡Quemada!', lento: '¡Se fue!', toca: '¡Toca!', limpia: '¡Ronda perfecta!', hecho: '¡Buen trabajo!', cierre: 'Se cerró la pupusería', rondas: 'Rondas', perfectas: 'Perfectas', racha: 'Mejor racha', sonido: 'Sonido', cargando: 'Calentando el comal',
      s: { queso: 'Queso', revuelta: 'Revuelta', frijol: 'Frijol con queso', loroco: 'Loroco', ayote: 'Ayote', chicharron: 'Chicharrón', arroz: 'De arroz' } },
    en: { jugar: 'Play', otra: 'Play again', ronda: 'Round', record: 'Best', nuevo: 'New best!', perfecta: 'Perfect!', bien: 'Good', pasada: 'Toasty', cruda: 'Raw', quemada: 'Burnt!', lento: 'Too slow!', toca: 'Tap!', limpia: 'Perfect round!', hecho: 'Nice work!', cierre: 'The pupusería is closed', rondas: 'Rounds', perfectas: 'Perfect', racha: 'Best streak', sonido: 'Sound', cargando: 'Heating the griddle',
      s: { queso: 'Cheese', revuelta: 'Revuelta', frijol: 'Bean and cheese', loroco: 'Loroco', ayote: 'Squash', chicharron: 'Chicharrón', arroz: 'Rice dough' } },
    pt: { jugar: 'Jogar', otra: 'De novo', ronda: 'Rodada', record: 'Recorde', nuevo: 'Novo recorde!', perfecta: 'Perfeita!', bien: 'Boa', pasada: 'Tostada', cruda: 'Crua', quemada: 'Queimou!', lento: 'Foi embora!', toca: 'Toque!', limpia: 'Rodada perfeita!', hecho: 'Bom trabalho!', cierre: 'A pupuseria fechou', rondas: 'Rodadas', perfectas: 'Perfeitas', racha: 'Maior sequência', sonido: 'Som', cargando: 'Esquentando a chapa',
      s: { queso: 'Queijo', revuelta: 'Revuelta', frijol: 'Feijão com queijo', loroco: 'Loroco', ayote: 'Abóbora', chicharron: 'Chicharrón', arroz: 'De arroz' } },
    fr: { jugar: 'Jouer', otra: 'Rejouer', ronda: 'Manche', record: 'Record', nuevo: 'Nouveau record !', perfecta: 'Parfaite !', bien: 'Bien', pasada: 'Trop dorée', cruda: 'Crue', quemada: 'Brûlée !', lento: 'Trop lent !', toca: 'Touche !', limpia: 'Manche parfaite !', hecho: 'Bien joué !', cierre: 'La pupuseria est fermée', rondas: 'Manches', perfectas: 'Parfaites', racha: 'Meilleure série', sonido: 'Son', cargando: 'La plaque chauffe',
      s: { queso: 'Fromage', revuelta: 'Revuelta', frijol: 'Haricots et fromage', loroco: 'Loroco', ayote: 'Courge', chicharron: 'Chicharrón', arroz: 'Pâte de riz' } },
  };
  G.Textos = { elegir(l) { return T[String(l || '').slice(0, 2).toLowerCase()] || T.en; }, T };
})(window);
