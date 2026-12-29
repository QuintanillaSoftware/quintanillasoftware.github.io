# Sitio de Quintanilla Software (GitHub Pages)

Gratis. Aloja las políticas de privacidad de Constelia, Añil y Ceiba y el `app-ads.txt` de AdMob.

- Portada: https://amoisesquintanilla-create.github.io/
- Privacidad de Constelia: https://amoisesquintanilla-create.github.io/constelia/privacidad.html
- Privacidad de Añil: https://amoisesquintanilla-create.github.io/anil/privacidad.html
- Privacidad de Ceiba: https://quintanillasoftware.github.io/ceiba/privacidad.html (se edita a mano, igual que su ficha en `index.html`)
- app-ads.txt: https://amoisesquintanilla-create.github.io/app-ads.txt

Para cambiar el correo o el ID de AdMob: edita el bloque ESTUDIO de `tools/sitio.py` y ejecuta `python3 tools/sitio.py`.
En Google Play, la "web del desarrollador" de cada app debe ser https://amoisesquintanilla-create.github.io (la raíz), para que AdMob encuentre el app-ads.txt.

## Medición de visitas

`assets/medicion.js` muestra el aviso de cookies y, solo si el visitante acepta, carga Google Analytics (propiedad «Sitio web Quintanilla Software», ID `G-WXP6E7KE4B`). La política del sitio está en `privacidad.html`. Ambos se editan a mano, no los genera `tools/sitio.py`.
