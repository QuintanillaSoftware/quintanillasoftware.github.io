#!/usr/bin/env python3
"""
Sitio de Quintanilla Software en GitHub Pages (una sola fuente de verdad).
Genera en la raíz del repositorio:
  index.html                  portada del estudio con sus juegos
  app-ads.txt                 autorización de AdMob (OBLIGATORIO en la raíz del dominio)
  constelia/privacidad.html   política de privacidad de Constelia
  anil/privacidad.html        política de privacidad de Añil
  .nojekyll                   para que GitHub Pages sirva los archivos tal cual

Cambia SOLO el bloque ESTUDIO y vuelve a ejecutar:  python3 tools/sitio.py
"""
import html, os

ESTUDIO = {
    "nombre": "Quintanilla Software",
    "pais": "El Salvador",
    "correo": "quintanillasoftware@gmail.com",
    "web": "https://amoisesquintanilla-create.github.io",  # dominio del sitio (raíz)
    "admob_pub": "pub-0000000000000000",                  # SUPUESTO: tu ID de editor de AdMob
}
# Formulario de contacto (Google Forms, gratis; las respuestas quedan en una hoja de Google de la cuenta del estudio).
# Mientras "accion" esté vacío, la portada muestra el formulario pero lo envía por correo (mailto).
# Para activarlo: crea el formulario, abre "Obtener enlace prellenado" y copia aquí el ID del formulario y los entry.NNN.
FORMULARIO = {
    "accion": "https://docs.google.com/forms/d/e/1FAIpQLSf5iny_AR0R4YeOAcI7pU2qyffwgzp2TT3BPCFZXuPWZpup9A/formResponse",
    "nombre": "entry.1903423180",
    "correo": "entry.1338607389",
    "motivo": "entry.653294348",
    "mensaje": "entry.737631068",
}
ACTUALIZADO = "8 de diciembre de 2026"
E = ESTUDIO

JUEGOS = {
    "constelia": {
        "titulo": "Constelia: Puzle de estrellas",
        "corto": "Constelia",
        "lema": "Puzle de lógica: una estrella por fila, columna y zona. Al resolver, nace una constelación real.",
        "progreso": "El nombre de jugador que escribes (puede ser un apodo), tus cielos resueltos y en curso, tiempos, récords, rachas, culturas y fichas desbloqueadas y tus ajustes.",
        "reglas_anuncios": "ningún anuncio en los primeros 5 cielos, nunca mientras juegas y vídeos con recompensa siempre opcionales",
        "compartir": "Si usas «Compartir / Retar», el juego prepara un texto con tu nombre de jugador, tu tiempo y el código del cielo, y tú eliges con qué app enviarlo. No pasa por nuestros servidores.",
        "analitica": False,
        "color": ("#1B2452", "#0B1026", "#F2C14E"),
    },
    "anil": {
        "titulo": "Añil: Color Sort Puzzle",
        "corto": "Añil",
        "lema": "Ordena los tintes del taller en el menor número de movimientos. Cada nivel tiene un par perfecto.",
        "progreso": "Tus niveles resueltos, movimientos y estrellas, racha del Tinte del día, monedas del taller, patrones, rutas y fichas desbloqueadas y tus ajustes.",
        "reglas_anuncios": "ningún anuncio en los primeros 5 niveles, nunca mientras juegas y vídeos con recompensa siempre opcionales",
        "compartir": "Si usas «Compartir», el juego prepara un texto con tu resultado del Tinte del día (número de movimientos y estrellas), y tú eliges con qué app enviarlo. No pasa por nuestros servidores.",
        "analitica": True,
        "color": ("#1A2A6C", "#0B1233", "#E9B949"),
    },
}

def secciones(j):
    s = [
        ("Quiénes somos", [
            f"{j['titulo']} (en adelante, «{j['corto']}» o «el juego») es una aplicación de {E['nombre']}, estudio independiente de desarrollo "
            f"de aplicaciones móviles con sede en {E['pais']}. Esta política explica qué datos usa el juego, para qué y qué opciones tienes.",
            f"Contacto para cualquier pregunta sobre privacidad: {E['correo']}.",
        ]),
        ("Resumen", [
            f"{j['corto']} no tiene cuentas, ni registro, ni servidores propios. No pedimos tu correo, tu teléfono, tus contactos, tu ubicación precisa, tus fotos ni tu micrófono.",
            "Tu progreso se guarda solo en tu teléfono. Lo único que sale del dispositivo son los datos que necesita Google para mostrar anuncios"
            + (" y para las estadísticas de uso" if j["analitica"] else "") + " (explicados abajo), y lo que tú decidas compartir.",
        ]),
        ("Datos que se guardan solo en tu teléfono", [
            j["progreso"],
            "Se guardan en un archivo interno de la app. No los enviamos a ningún servidor ni los vemos. Pueden entrar en la copia de seguridad automática de Android de tu cuenta de Google si la tienes activada; esa copia la gestiona Google según tu configuración.",
        ]),
        ("Anuncios (Google AdMob)", [
            f"El juego muestra anuncios de Google AdMob para poder ser gratuito, con reglas claras: {j['reglas_anuncios']}.",
            "Para mostrar y medir anuncios, el SDK de Google Mobile Ads puede recoger y enviar a Google: el identificador de publicidad del dispositivo, la dirección IP (de la que se deduce una ubicación aproximada), datos técnicos del dispositivo y de la app, e interacciones con los anuncios, además de diagnósticos de fallos del propio SDK.",
            "Estos datos se transmiten cifrados y los trata Google conforme a sus propias políticas: https://policies.google.com/privacy y https://policies.google.com/technologies/partner-sites",
            "Si estás en el Espacio Económico Europeo, el Reino Unido, Suiza u otra región que lo requiera, el juego te pide tu consentimiento con la herramienta de Google (UMP) antes de anuncios personalizados. Puedes cambiar tu elección cuando quieras en Ajustes → Opciones de privacidad.",
            "Puedes restablecer o eliminar tu identificador de publicidad, o pedir que no se use para anuncios personalizados, en los ajustes de Android (Google → Anuncios).",
            "Sin conexión a internet no se cargan anuncios y el juego funciona igual.",
        ]),
    ]
    if j["analitica"]:
        s.append(("Estadísticas de uso (Google Analytics para Firebase)", [
            "Para saber qué niveles resultan difíciles, cuántos jugadores vuelven y si el juego falla, usamos Google Analytics para Firebase. Recoge un identificador de instancia de la app (no es tu nombre ni tu correo), eventos de juego (por ejemplo, «nivel terminado» con sus movimientos), datos técnicos del dispositivo, versión de la app, país y ubicación aproximada derivada de la IP.",
            "Solo vemos estadísticas agregadas. No vendemos estos datos ni los usamos para anuncios personalizados. Google los trata conforme a https://policies.google.com/privacy y los conserva según la configuración de retención que elegimos (14 meses como máximo).",
            "Puedes desactivar las estadísticas en Ajustes → Privacidad → Estadísticas de uso. Desde ese momento el juego deja de enviarlas.",
        ]))
    s += [
        ("Lo que tú decides compartir", [
            j["compartir"],
            "Si nos escribes por correo, usamos tu mensaje únicamente para responderte y resolver el problema.",
        ]),
        ("Para qué usamos los datos", [
            "Para que el juego funcione (guardar tu partida y tus récords), para mostrar anuncios que lo financian"
            + (", para mejorar el juego con estadísticas agregadas" if j["analitica"] else "")
            + " y para atender tus mensajes de soporte. No vendemos datos personales ni los usamos para otros fines.",
        ]),
        ("Seguridad", [
            "Tus datos de juego no salen del teléfono. Las comunicaciones de los SDK de Google usan cifrado HTTPS. El juego no pide permisos sensibles: solo internet, el estado de la red y el identificador de publicidad.",
        ]),
        ("Cuánto tiempo se guardan y cómo borrarlos", [
            f"Los datos del juego se guardan en tu teléfono mientras tengas la app instalada. Para borrarlos todos: Ajustes de Android → Aplicaciones → {j['corto']} → Almacenamiento → Borrar datos, o desinstala el juego.",
            "Los datos que recibe Google se conservan según su política. Los correos de soporte se conservan solo el tiempo necesario para atender tu caso; puedes pedir que los borremos escribiendo a " + E['correo'] + ".",
        ]),
        ("Niñas, niños y adolescentes", [
            f"{j['corto']} es un puzle para todo público, pero no está dirigido a menores de 13 años y no recogemos a sabiendas datos de menores. Si crees que un menor nos envió datos por correo, escríbenos y los eliminaremos.",
        ]),
        ("Tus derechos", [
            "Puedes pedirnos información, corrección o eliminación de cualquier dato que nos hayas enviado por correo, y retirar tu consentimiento de anuncios personalizados en cualquier momento desde el juego o desde Android.",
        ]),
        ("Cambios a esta política", [
            "Si cambia la forma en que el juego usa los datos, actualizaremos esta política y la fecha de abajo, y lo indicaremos en las novedades de la versión.",
        ]),
    ]
    return s

CSS = """body{{margin:0;background:linear-gradient({a},{b}) fixed;color:#E8ECFF;font:500 17px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}
main{{max-width:760px;margin:0 auto;padding:32px 20px 60px}}
h1{{color:{c};font-size:28px;letter-spacing:.04em;margin:0 0 4px}}
h2{{color:{c};font-size:19px;margin:28px 0 6px;letter-spacing:.03em}}
.sub{{color:#C9D0F0}} a{{color:{c}}}
.juego{{border:1px solid #2A3570;border-radius:12px;padding:14px 18px;margin:16px 0}}
footer{{margin-top:36px;color:#C9D0F0;font-size:15px;border-top:1px solid #2A3570;padding-top:14px}}"""

from portada import portada, FAVICON

def enlaza(texto):
    e = html.escape(texto)
    for u in ("https://policies.google.com/privacy", "https://policies.google.com/technologies/partner-sites"):
        e = e.replace(u, f'<a href="{u}">{u}</a>')
    return e.replace(E['correo'], f'<a href="mailto:{E["correo"]}">{E["correo"]}</a>')

def pagina(titulo, sub, cuerpo, colores):
    a, b, c = colores
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(titulo)}</title>
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<style>
@font-face{{font-family:Inter;font-weight:500;font-display:swap;src:url(../assets/fonts/inter_500.ttf) format("truetype")}}
@font-face{{font-family:Inter;font-weight:700;font-display:swap;src:url(../assets/fonts/inter_700.ttf) format("truetype")}}
{CSS.format(a=a, b=b, c=c)}
.marca{{display:block;margin:0 0 28px}} .marca img{{width:220px;height:auto;display:block}}
</style></head><body><main>
<a class="marca" href="../" aria-label="Volver a Quintanilla Software"><img src="../assets/qs-logo.png" alt="Quintanilla Software" width="720" height="150"></a>
<h1>{html.escape(titulo)}</h1>
<p class="sub">{sub}</p>
{cuerpo}
<footer>© 2026 {html.escape(E['nombre'])} · {html.escape(E['pais'])} · <a href="mailto:{E['correo']}">{E['correo']}</a></footer>
</main></body></html>
"""

raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
def escribe(ruta, texto):
    p = os.path.join(raiz, ruta)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(texto)

for clave, j in JUEGOS.items():
    cuerpo = []
    for t, ps in secciones(j):
        cuerpo.append(f"<h2>{html.escape(t)}</h2>")
        cuerpo += [f"<p>{enlaza(p)}</p>" for p in ps]
    escribe(f"{clave}/privacidad.html", pagina(
        "Política de privacidad",
        f"{html.escape(j['titulo'])} · {html.escape(E['nombre'])} · Última actualización: {ACTUALIZADO}",
        "\n".join(cuerpo), j["color"]))

escribe("index.html", portada(E, JUEGOS, FORMULARIO))
escribe("assets/favicon.svg", FAVICON)

# app-ads.txt: formato oficial de AdMob (f08c47fec0942fa0 es el ID fijo de Google).
escribe("app-ads.txt", f"google.com, {E['admob_pub']}, DIRECT, f08c47fec0942fa0\n")
escribe(".nojekyll", "")
print("ok:", ", ".join(["index.html", "app-ads.txt"] + [f"{k}/privacidad.html" for k in JUEGOS]))
