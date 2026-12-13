"""
Portada de Quintanilla Software (index.html), con la identidad del Manual de marca QS v1.1:
  Azul Pulso #3458F5 · Lima Vector #D1F53A · Grafito Núcleo #101827 · Blanco Niebla #F4F7FC
  Tipografía Inter (SIL OFL, en assets/fonts). Logo para fondo oscuro: assets/qs-logo.png (sin deformar, >= 220 px).
Todo es estático y gratis: sin fuentes externas, sin scripts de terceros, sin cookies.
La llama tools/sitio.py; no se ejecuta sola.
"""
import html

FAVICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#101827"/><path fill="#D1F53A" d="M18 12h28l8 8v20l-6 6 6 6h-10l-4-4H18l-8-8V20zm6 10v16h16V22z"/></svg>
"""

# Ilustración de cada juego (SVG en línea, dibujada aquí: sin imágenes externas).
ICONOS = {
    # Mini constelación sobre cuadrícula, como el icono de la app.
    "constelia": """<svg viewBox="0 0 108 108" aria-hidden="true"><defs><linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2452"/><stop offset="1" stop-color="#0B1026"/></linearGradient></defs>
<rect width="108" height="108" rx="24" fill="url(#gc)"/>
<path stroke="#8E97C2" stroke-opacity=".25" stroke-width=".8" d="M40 28v52M54 28v52M68 28v52M28 40h52M28 54h52M28 68h52"/>
<path class="traza" fill="none" stroke="#E9C46A" stroke-width="1.6" stroke-linecap="round" d="M36 64 54 40 73 58"/>
<g fill="#F2C14E"><path class="estrella" d="M36 55l2.52 6.48L45 64l-6.48 2.52L36 73l-2.52-6.48L27 64l6.48-2.52z"/>
<path class="estrella" d="M54 29l3.08 7.92L65 40l-7.92 3.08L54 51l-3.08-7.92L43 40l7.92-3.08z"/>
<path class="estrella" d="M73 50l2.24 5.76L81 58l-5.76 2.24L73 66l-2.24-5.76L65 58l5.76-2.24z"/></g></svg>""",
    # Icono de la app (v0.9.1, «Michi del taller»): el gatito negro del taller con su pañoleta de añil a lunares.
    "anil": """<svg viewBox="0 0 108 108" aria-hidden="true"><defs><radialGradient id="gm" cx="54" cy="43" r="81" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD27A"/><stop offset="1" stop-color="#FF8C66"/></radialGradient>
<clipPath id="gmr"><rect width="108" height="108" rx="24"/></clipPath></defs>
<rect width="108" height="108" rx="24" fill="url(#gm)"/>
<g clip-path="url(#gmr)"><g transform="scale(1.08)"><path d="M22,92 a28,4 0 1,0 56,0 a28,4 0 1,0 -56,0 Z" fill="#B5462E" opacity="0.25"/>
<path d="M24,92 Q22,62 50,62 Q78,62 76,92 Z" fill="#262338" opacity="1"/>
<path d="M25,40 L22,14 L42,28 Z M75,40 L78,14 L58,28 Z" fill="#262338" opacity="1"/>
<path d="M27,34 L25.5,20 L37,28 Z M73,34 L74.5,20 L63,28 Z" fill="#FF7A6B" opacity="0.8"/>
<path d="M22,45 a28,24 0 1,0 56,0 a28,24 0 1,0 -56,0 Z" fill="#262338" opacity="1"/>
<path d="M32,44 a7,8 0 1,0 14,0 a7,8 0 1,0 -14,0 Z M54,44 a7,8 0 1,0 14,0 a7,8 0 1,0 -14,0 Z" fill="#FFC23D" opacity="1"/>
<path d="M36.3,45 a3.2,6 0 1,0 6.4,0 a3.2,6 0 1,0 -6.4,0 Z M57.3,45 a3.2,6 0 1,0 6.4,0 a3.2,6 0 1,0 -6.4,0 Z" fill="#141226" opacity="1"/>
<path d="M39.5,41 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0 Z M60.5,41 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0 Z" fill="#FFFFFF" opacity="1"/>
<path d="M47.5,53 h5 l-2.5,3 Z" fill="#FF7A6B" opacity="1"/>
<path d="M50,56 q-2,3 -5,2 M50,56 q2,3 5,2" stroke="#8C8AA8" opacity="1" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<path d="M28,54 a4,2.4 0 1,0 8,0 a4,2.4 0 1,0 -8,0 Z M64,54 a4,2.4 0 1,0 8,0 a4,2.4 0 1,0 -8,0 Z" fill="#FF7A6B" opacity="0.55"/>
<defs><linearGradient id="gms" gradientUnits="userSpaceOnUse" x1="0" y1="64" x2="0" y2="88"><stop offset="0" stop-color="#4F7FE8"/><stop offset="1" stop-color="#1F3480"/></linearGradient><clipPath id="gmsc"><path d="M27,64 Q50,72 73,64 L66,80 Q50,90 34,80 Z"/></clipPath></defs><path d="M27,64 Q50,72 73,64 L66,80 Q50,90 34,80 Z" fill="url(#gms)"/>
<g clip-path="url(#gmsc)"><path d="M22.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M28.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M34.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M40.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M46.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M52.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M58.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M64.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M70.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M76.85,66 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M22.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M28.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M34.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M40.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M46.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M52.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M58.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M64.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M70.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M76.85,72 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M22.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M28.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M34.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M40.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M46.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M52.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M58.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M64.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M70.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M76.85,78 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M22.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M28.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M34.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M40.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M46.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M52.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M58.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M64.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M70.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M76.85,84 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M22.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M28.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M34.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M40.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M46.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M52.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M58.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M64.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M70.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z M76.85,90 a1.15,1.15 0 1,0 2.3,0 a1.15,1.15 0 1,0 -2.3,0 Z" fill="#FFF6E6" opacity="0.9"/></g>
<path d="M28,65 Q50,73 72,65" stroke="#121B4E" opacity="0.5" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M64,68 q10,-6 14,0 q-4,6 -14,0 Z" fill="#3B62C4" stroke="#121B4E" stroke-width="0.7"/>
<path d="M64,68 q8,8 6,16 q-6,-4 -6,-16 Z" fill="#1F3480" stroke="#121B4E" stroke-width="0.7"/>
<path d="M60.6,68 a3.4,3.4 0 1,0 6.8,0 a3.4,3.4 0 1,0 -6.8,0 Z" fill="#1F3480" stroke="#121B4E" stroke-width="0.7"/></g></g></svg>""",
}

# Lo que hace especial a cada juego (tomado de su ficha; cámbialo aquí).
DETALLES = {
    "constelia": {
        "nombre": "Constelia",
        "tipo": "Puzzle de estrellas",
        "texto": "Una estrella por fila, una por columna y una por región de color, sin que se toquen. Al resolver el tablero nace una constelación real del cielo nocturno.",
        "chips": ["Constelaciones reales", "6 culturas ancestrales", "Contra el reloj"],
        "acento": "#F2C14E",
        # Video promocional (partida real grabada en el emulador). Quita esta línea para ocultarlo.
        "video": ("constelia/constelia-promo-v0.9.0.mp4", "constelia/constelia-promo-v0.9.0.jpg"),
    },
    "anil": {
        "nombre": "Añil",
        "tipo": "Puzzle de teñido",
        "texto": "Dobla, amarra y tiñe la tela en la tina de añil para lograr el diseño de cada encargo. Hay que pensar al revés: el dibujo solo aparece al abrir la tela.",
        "chips": ["Teñido tradicional salvadoreño", "Encargo del día", "Niveles sin fin"],
        "acento": "#E9B949",
        # Video promocional (partida real grabada en el emulador). Quita esta línea para ocultarlo.
        "video": ("anil/anil-promo-v0.9.1.mp4", "anil/anil-promo-v0.9.1.jpg"),
    },
}

CSS = """
@font-face{font-family:Inter;font-weight:500;font-display:swap;src:url(assets/fonts/inter_500.ttf) format("truetype")}
@font-face{font-family:Inter;font-weight:700;font-display:swap;src:url(assets/fonts/inter_700.ttf) format("truetype")}
:root{--pulso:#3458F5;--lima:#D1F53A;--grafito:#101827;--niebla:#F4F7FC;--tenue:#A9B4CC;--linea:rgba(244,247,252,.10)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:72px}
body{margin:0;background:var(--grafito);color:var(--niebla);font:500 17px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}
::selection{background:var(--lima);color:var(--grafito)}
.envoltura{max-width:1120px;margin:0 auto;padding:0 24px}
/* Navegación */
nav{position:fixed;inset:0 0 auto;z-index:10;transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
nav.solida{background:rgba(16,24,39,.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-color:var(--linea)}
nav .envoltura{display:flex;align-items:center;justify-content:space-between;height:72px}
nav img{width:220px;height:auto;display:block}
nav ul{display:flex;gap:28px;list-style:none;margin:0;padding:0;font-size:15px}
nav ul a{text-decoration:none;color:var(--tenue);transition:color .2s}
nav ul a:hover{color:var(--lima)}
/* Portada */
.portada{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:center;overflow:hidden}
#cielo{position:absolute;inset:0;width:100%;height:100%}
.aurora{position:absolute;inset:-20%;pointer-events:none;transform:translate3d(calc(var(--px,0)*-30px),calc(var(--py,0)*-30px),0);transition:transform .6s ease-out}
.aurora i{position:absolute;border-radius:50%;opacity:.55;will-change:transform}
.aurora i:nth-child(1){width:60vmax;height:60vmax;left:45%;top:-5%;background:radial-gradient(closest-side,rgba(52,88,245,.55),transparent);animation:deriva1 18s ease-in-out infinite alternate}
.aurora i:nth-child(2){width:42vmax;height:42vmax;left:62%;top:40%;background:radial-gradient(closest-side,rgba(209,245,58,.22),transparent);animation:deriva2 22s ease-in-out infinite alternate}
.aurora i:nth-child(3){width:50vmax;height:50vmax;left:-10%;top:30%;background:radial-gradient(closest-side,rgba(52,88,245,.30),transparent);animation:deriva3 26s ease-in-out infinite alternate}
@keyframes deriva1{to{transform:translate(-18vw,14vh) scale(1.15)}}
@keyframes deriva2{to{transform:translate(-26vw,-20vh) scale(.85)}}
@keyframes deriva3{to{transform:translate(20vw,-12vh) scale(1.2)}}
.malla{position:absolute;left:-50%;right:-50%;bottom:-10%;height:55%;pointer-events:none;transform:perspective(420px) rotateX(62deg);transform-origin:50% 100%;
  background-image:linear-gradient(rgba(52,88,245,.45) 1px,transparent 1px),linear-gradient(90deg,rgba(52,88,245,.45) 1px,transparent 1px);background-size:64px 64px;
  -webkit-mask-image:linear-gradient(transparent,#000 45%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 45%,#000 70%,transparent);animation:avance 3.2s linear infinite;opacity:.7}
@keyframes avance{to{background-position:0 64px,0 0}}
.foco{position:absolute;inset:0;pointer-events:none;background:radial-gradient(420px circle at var(--mx,50%) var(--my,40%),rgba(209,245,58,.09),transparent 70%);transition:opacity .4s}
.portada::after{content:"";position:absolute;inset:auto 0 0;height:180px;background:linear-gradient(transparent,var(--grafito));pointer-events:none}
.portada .envoltura{position:relative;z-index:1;width:100%;padding-top:72px}
.etiqueta{display:inline-flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--tenue)}
.etiqueta::before{content:"";width:28px;height:2px;background:var(--lima)}
h1{font-weight:700;font-size:clamp(46px,8.4vw,112px);line-height:.98;letter-spacing:-.035em;margin:22px 0 26px;max-width:11ch}
h1 em{font-style:normal;color:var(--lima);background:linear-gradient(100deg,var(--lima) 35%,#F4FFC4 50%,var(--lima) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:brillo 4.5s ease-in-out 1.4s infinite}
@keyframes brillo{0%{background-position:100% 0}60%,100%{background-position:-50% 0}}
h1 .p{display:inline-block;opacity:0;transform:translateY(.45em) rotate(4deg);filter:blur(8px);animation:sube .9s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.15s + var(--i)*.12s)}
@keyframes sube{to{opacity:1;transform:none;filter:none}}
.entra{opacity:0;transform:translateY(16px);animation:sube .8s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:var(--d,0s)}
.intro{font-size:clamp(17px,1.6vw,20px);color:var(--tenue);max-width:560px;margin:0 0 38px}
.acciones{display:flex;flex-wrap:wrap;gap:14px}
.boton{position:relative;overflow:hidden;isolation:isolate;display:inline-flex;align-items:center;gap:10px;padding:15px 26px;border-radius:999px;font-weight:700;font-size:16px;text-decoration:none;transition:transform .2s,box-shadow .2s,background .2s}
.boton.lleno{background:var(--lima);color:var(--grafito)}
.boton.iman{transform:translate3d(var(--tx,0),var(--ty,0),0);transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s,color .35s,border-color .35s}
.boton.iman>span{display:inline-block;transform:translate3d(calc(var(--tx,0)*.35),calc(var(--ty,0)*.35),0);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.boton.lleno{box-shadow:0 0 0 0 rgba(209,245,58,.5);animation:llamado 2.8s ease-out 2s infinite}
@keyframes llamado{0%{box-shadow:0 0 0 0 rgba(209,245,58,.45)}70%,100%{box-shadow:0 0 0 16px rgba(209,245,58,0)}}
.boton.lleno::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.75) 50%,transparent 70%);transform:translateX(-120%);transition:transform .7s ease}
.boton.lleno:hover{animation:none;box-shadow:0 14px 36px -10px rgba(209,245,58,.7)}
.boton.lleno:hover::before{transform:translateX(120%)}
.boton .flecha{transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.boton:hover .flecha{transform:translateX(6px)}
.boton:active{scale:.95}
.boton.borde{border:1.5px solid rgba(244,247,252,.25)}
.boton.borde::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--niebla);border-radius:inherit;transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.7,0,.2,1)}
.boton.borde:hover{border-color:var(--niebla);color:var(--grafito)}
.boton.borde:hover::before{transform:scaleX(1)}
.onda{position:absolute;border-radius:50%;width:16px;height:16px;margin:-8px 0 0 -8px;background:rgba(255,255,255,.6);pointer-events:none;animation:onda .65s ease-out forwards}
@keyframes onda{to{transform:scale(28);opacity:0}}
.bajar{position:absolute;z-index:2;left:50%;bottom:34px;width:26px;height:42px;margin-left:-13px;border:2px solid rgba(244,247,252,.35);border-radius:14px;opacity:0;animation:sube .8s 1.6s forwards}
.bajar span{position:absolute;left:50%;top:8px;width:4px;height:8px;margin-left:-2px;border-radius:2px;background:var(--lima);animation:rueda 1.8s ease-in-out infinite}
@keyframes rueda{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(14px)}}
/* Secciones */
section{padding:120px 0}
.cabecera{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:56px}
h2{font-weight:700;font-size:clamp(34px,4.6vw,56px);line-height:1.05;letter-spacing:-.03em;margin:14px 0 0}
.cabecera p{color:var(--tenue);max-width:420px;margin:0}
/* Juegos */
.juegos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:28px}
.juego{position:relative;display:flex;flex-direction:column;align-items:flex-start;border-radius:28px;padding:36px;background:linear-gradient(160deg,var(--c1),var(--c2));border:1px solid rgba(244,247,252,.08);overflow:hidden;transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}
.juego:hover{transform:translateY(-6px);box-shadow:0 30px 60px -30px var(--acento)}
.juego::before{content:"";position:absolute;width:340px;height:340px;right:-120px;top:-140px;background:radial-gradient(var(--acento),transparent 70%);opacity:.16;pointer-events:none}
.juego svg{width:108px;height:108px;display:block;border-radius:24px;box-shadow:0 18px 40px -16px rgba(0,0,0,.7)}
.juego .tipo{margin:28px 0 2px;font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--acento)}
.juego h3{font-size:38px;line-height:1.1;letter-spacing:-.02em;margin:0 0 12px}
.juego p{color:#D3DAEE;margin:0 0 22px}
.chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0 0 30px}
.juego video.promo{display:block;width:100%;aspect-ratio:16/9;border-radius:16px;margin:0 0 26px;background:#05060F;border:1px solid rgba(244,247,252,.1);box-shadow:0 18px 40px -20px rgba(0,0,0,.8)}
.chips li{font-size:13px;padding:6px 12px;border-radius:999px;background:rgba(244,247,252,.08);border:1px solid rgba(244,247,252,.1)}
.pie-juego{margin-top:auto;align-self:stretch;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:22px;border-top:1px solid rgba(244,247,252,.1);font-size:14px}
.estado{display:inline-flex;align-items:center;gap:8px;color:var(--niebla)}
.estado::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--lima);box-shadow:0 0 0 4px rgba(209,245,58,.18);animation:latido 2.2s infinite}
@keyframes latido{50%{box-shadow:0 0 0 8px rgba(209,245,58,0)}}
.pie-juego a{color:var(--tenue);text-underline-offset:3px}
.pie-juego a:hover{color:var(--niebla)}
.traza{stroke-dasharray:60;stroke-dashoffset:60;transition:stroke-dashoffset 1.2s ease}
.estrella{transform-box:fill-box;transform-origin:center;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.juego:hover .traza,.juego.visto .traza{stroke-dashoffset:0}
.juego:hover .estrella{transform:scale(1.18) rotate(45deg)}
.tela{transform-origin:54px 54px;transition:transform .8s cubic-bezier(.3,1.4,.5,1)}
.juego:hover .tela{transform:rotate(-4deg) scale(1.04)}
/* Principios */
.principios{border-top:1px solid var(--linea);border-bottom:1px solid var(--linea);background:radial-gradient(ellipse at 50% 0%,rgba(52,88,245,.16),transparent 70%)}
.rejilla{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:40px}
.principio .num{font-size:14px;color:var(--lima);letter-spacing:.1em}
.principio h3{font-size:24px;letter-spacing:-.01em;margin:10px 0 8px}
.principio p{color:var(--tenue);margin:0}
/* Estudio */
.estudio{display:grid;grid-template-columns:1.1fr .9fr;gap:64px;align-items:center}
.estudio p{color:var(--tenue);font-size:19px}
.estudio p strong{color:var(--niebla)}
.tarjeta{border-radius:28px;padding:40px;background:var(--grafito);border:1.5px solid var(--pulso);box-shadow:0 0 0 8px rgba(52,88,245,.08),0 40px 80px -40px rgba(52,88,245,.6)}
.tarjeta img{width:100%;max-width:320px;min-width:220px;height:auto;display:block;margin-bottom:28px}
.tarjeta dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:12px 22px;font-size:15px}
.tarjeta dt{color:var(--tenue)} .tarjeta dd{margin:0}
.lema{margin-top:28px;padding-top:22px;border-top:1px solid var(--linea);font-size:22px;font-weight:700;color:var(--lima);letter-spacing:-.01em}
/* Contacto */
.contacto{text-align:center;padding:140px 0}
.contacto h2{max-width:14ch;margin:14px auto 22px}
.contacto p{color:var(--tenue);margin:0 auto 36px;max-width:480px}
/* Formulario */
.formulario{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:640px;margin:0 auto;text-align:left}
.formulario label{display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--tenue)}
.formulario .ancho{grid-column:1/-1}
.formulario input,.formulario select,.formulario textarea{font:500 16px/1.4 inherit;font-family:inherit;color:var(--niebla);background:rgba(244,247,252,.04);border:1.5px solid rgba(244,247,252,.14);border-radius:14px;padding:13px 15px;transition:border-color .2s,background .2s}
.formulario textarea{resize:vertical;min-height:130px}
.formulario select option{background:var(--grafito)}
.formulario :is(input,select,textarea):focus{outline:none;border-color:var(--lima);background:rgba(209,245,58,.04)}
.formulario .invalido{border-color:#FF6B6B}
.formulario button{justify-content:center;border:0;cursor:pointer;font-family:inherit}
.formulario button:disabled{opacity:.6;cursor:wait}
.aviso{margin:0;min-height:1.5em;text-align:center;color:var(--lima)!important}
.alterno{margin:28px auto 0!important;font-size:15px}
.alterno a{color:var(--lima)}
@media (max-width:600px){.formulario{grid-template-columns:1fr}}
.correo{font-size:clamp(20px,3vw,30px);font-weight:700;color:var(--lima);text-decoration:none;border-bottom:2px solid rgba(209,245,58,.35);padding-bottom:4px;transition:border-color .2s}
.correo:hover{border-color:var(--lima)}
footer{border-top:1px solid var(--linea);padding:36px 0;font-size:14px;color:var(--tenue)}
footer .envoltura{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
footer img{width:220px;height:auto;display:block}
footer ul{display:flex;flex-wrap:wrap;gap:20px;list-style:none;margin:0;padding:0}
footer a{text-decoration:none} footer a:hover{color:var(--lima)}
/* Aparición al hacer scroll */
.aparece{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.aparece.visto{opacity:1;transform:none}
@media (max-width:820px){
  nav ul{display:none}
  .malla{height:40%;opacity:.35}
  .bajar{display:none}
  section{padding:88px 0}
  .estudio{grid-template-columns:1fr;gap:40px}
  .juego{padding:28px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before{animation:none!important;transition:none!important}
  h1 .p,.entra,.bajar{opacity:1;transform:none;filter:none}
  .aparece{opacity:1;transform:none}
}
"""

# Portada animada: aurora de marca, malla en perspectiva, red de puntos y vectores que reacciona al cursor,
# pulsos que encienden la red, ondas al tocar y botones con efecto imán. Todo se apaga con prefers-reduced-motion
# y la animación se pausa cuando la portada no está en pantalla.
JS = """
(function(){
  var nav=document.querySelector('nav');
  function n(){nav.classList.toggle('solida',scrollY>30)} n(); addEventListener('scroll',n,{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.aparece').forEach(function(el){io.observe(el)});
  var c=document.getElementById('cielo'),x=c.getContext('2d'),quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W,H,R,P=[],m={x:-1e4,y:-1e4},O=[],T=0,activo=true,por=document.querySelector('.portada');
  new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!activo&&!quieto){activo=true;requestAnimationFrame(dib)}activo=v}).observe(por);
  function tam(){R=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*R;c.height=H*R;x.setTransform(R,0,0,R,0,0);
    var k=Math.round(Math.min(110,W*H/11000));P=[];for(var i=0;i<k;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.6,l:Math.random()<.14});}
  function onda(px,py,fuerza){O.push({x:px,y:py,r:0,v:fuerza?6:3.2,a:fuerza?.9:.5});
    if(fuerza)for(var i=0;i<8;i++){var g=Math.random()*6.28,s=Math.random()*2.5+1;P.push({x:px,y:py,vx:Math.cos(g)*s,vy:Math.sin(g)*s,r:1.8,l:true,vida:200})}}
  function dib(){x.clearRect(0,0,W,H);var D=130;T++;
    if(!quieto&&T%220===0){var cand=P.filter(function(p){return p.l});if(cand.length){var q=cand[Math.random()*cand.length|0];onda(q.x,q.y,false)}}
    for(var k=O.length-1;k>=0;k--){var o=O[k];o.r+=o.v;o.a*=.975;
      x.strokeStyle='rgba(209,245,58,'+o.a+')';x.lineWidth=1.5;x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.stroke();if(o.a<.02)O.splice(k,1)}
    for(var z=P.length-1;z>=0;z--){var pz=P[z];if(pz.vida!==undefined){pz.vida--;pz.vx*=.985;pz.vy*=.985;if(pz.vida<=0)P.splice(z,1)}}
    for(var i=0;i<P.length;i++){var a=P[i];
      if(!quieto){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
        var dx=a.x-m.x,dy=a.y-m.y,d=Math.sqrt(dx*dx+dy*dy);if(d<160){a.x+=dx/d*.9;a.y+=dy/d*.9}}
      for(var j=i+1;j<P.length;j++){var b=P[j],ex=a.x-b.x,ey=a.y-b.y,q=ex*ex+ey*ey;
        if(q<D*D){var o=1-Math.sqrt(q)/D;x.strokeStyle=(a.l||b.l)?'rgba(209,245,58,'+o*.45+')':'rgba(52,88,245,'+o*.55+')';x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
      var luz=0;for(var w=0;w<O.length;w++){var ox=a.x-O[w].x,oy=a.y-O[w].y,od=Math.abs(Math.sqrt(ox*ox+oy*oy)-O[w].r);if(od<24)luz=Math.max(luz,(1-od/24)*O[w].a)}
      var rr=(a.l?a.r+.8:a.r)+luz*3;x.fillStyle=(a.l||luz>.2)?'#D1F53A':'rgba(244,247,252,.75)';x.globalAlpha=a.vida!==undefined?Math.min(1,a.vida/60):1;x.beginPath();x.arc(a.x,a.y,rr,0,7);x.fill();x.globalAlpha=1}
    if(!quieto&&activo)requestAnimationFrame(dib)}
  addEventListener('resize',function(){tam();if(quieto)dib()});
  addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;
    if(e.pointerType==='mouse'){por.style.setProperty('--mx',m.x+'px');por.style.setProperty('--my',m.y+'px');por.style.setProperty('--px',(m.x/W-.5).toFixed(3));por.style.setProperty('--py',(m.y/H-.5).toFixed(3))}},{passive:true});
  por.addEventListener('pointerdown',function(e){if(quieto||e.target.closest('a'))return;var r=c.getBoundingClientRect();onda(e.clientX-r.left,e.clientY-r.top,true)});
  tam();dib();
  /* Botones: efecto imán y onda al pulsar */
  document.querySelectorAll('.boton').forEach(function(b){
    if(!quieto&&b.classList.contains('iman')){
      b.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=b.getBoundingClientRect();b.style.setProperty('--tx',((e.clientX-r.left-r.width/2)*.25)+'px');b.style.setProperty('--ty',((e.clientY-r.top-r.height/2)*.35)+'px')});
      b.addEventListener('pointerleave',function(){b.style.setProperty('--tx','0px');b.style.setProperty('--ty','0px')});}
    b.addEventListener('pointerdown',function(e){if(quieto)return;var r=b.getBoundingClientRect(),s=document.createElement('span');s.className='onda';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(function(){s.remove()},700)});
  });
  var f=document.getElementById('contacto-form'),av=f.querySelector('.aviso'),bt=f.querySelector('button');
  f.addEventListener('submit',function(ev){ev.preventDefault();
    var ok=true;f.querySelectorAll('[required]').forEach(function(el){var v=el.checkValidity();el.classList.toggle('invalido',!v);if(!v)ok=false});
    if(!ok){av.textContent='Revisa los campos marcados.';return}
    var d={nombre:f.nombre.value.trim(),correo:f.correo.value.trim(),motivo:f.motivo.value,mensaje:f.mensaje.value.trim()};
    var acc=f.dataset.accion,ids=f.dataset.campos.split(',');
    if(!acc||ids.some(function(i){return !i})){
      location.href='mailto:'+f.dataset.correo+'?subject='+encodeURIComponent(d.motivo+' · '+d.nombre)+'&body='+encodeURIComponent(d.mensaje+'\\n\\n'+d.nombre+' <'+d.correo+'>');
      av.textContent='Se abrió tu app de correo con el mensaje listo para enviar.';return}
    var b=new URLSearchParams();['nombre','correo','motivo','mensaje'].forEach(function(k,i){b.append(ids[i],d[k])});
    bt.disabled=true;av.textContent='Enviando…';
    fetch(acc,{method:'POST',mode:'no-cors',body:b}).then(function(){f.reset();av.textContent='¡Gracias! Recibimos tu mensaje y te responderemos pronto.'})
      .catch(function(){av.textContent='No se pudo enviar. Escríbenos a '+f.dataset.correo+'.'}).finally(function(){bt.disabled=false});
  });
})();
"""


def portada(E, JUEGOS, F):
    e = html.escape
    tarjetas = []
    for clave, j in JUEGOS.items():
        d = DETALLES[clave]
        c1, c2, _ = j["color"]
        chips = "".join(f"<li>{e(t)}</li>" for t in d["chips"])
        video = ""
        if d.get("video"):
            src, poster = d["video"]
            video = (f'<video class="promo" src="{e(src)}" poster="{e(poster)}" controls playsinline preload="none" '
                     f'aria-label="Video: así se juega {e(d["nombre"])}"></video>\n')
        tarjetas.append(f"""<article class="juego aparece" style="--c1:{c1};--c2:{c2};--acento:{d['acento']}">
{ICONOS[clave]}
<p class="tipo">{e(d['tipo'])}</p>
<h3>{e(d['nombre'])}</h3>
<p>{e(d['texto'])}</p>
<ul class="chips">{chips}</ul>
{video}<div class="pie-juego"><span class="estado">Próximamente en Google Play</span><a href="{clave}/privacidad.html">Política de privacidad</a></div>
</article>""")
    privacidad = "".join(f'<li><a href="{k}/privacidad.html">Privacidad de {e(DETALLES[k]["nombre"])}</a></li>' for k in JUEGOS)
    correo = e(E["correo"])
    campos = ",".join(F[k] for k in ("nombre", "correo", "motivo", "mensaje"))
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(E['nombre'])} · Ideas que cobran vida</title>
<meta name="description" content="Estudio independiente de desarrollo de videojuegos y aplicaciones móviles de {e(E['pais'])}. Creadores de Constelia y Añil, puzzles de lógica para Android.">
<meta name="theme-color" content="#101827">
<meta property="og:title" content="{e(E['nombre'])}">
<meta property="og:description" content="Ideas que cobran vida. Desarrollo independiente de videojuegos y apps móviles desde {e(E['pais'])}.">
<meta property="og:image" content="assets/qs-logo.png">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/inter_700.ttf" as="font" type="font/ttf" crossorigin>
<style>{CSS}</style>
</head><body>
<nav><div class="envoltura">
<a href="#" aria-label="{e(E['nombre'])}, inicio"><img src="assets/qs-logo.png" alt="{e(E['nombre'])}" width="720" height="150"></a>
<ul><li><a href="#juegos">Juegos</a></li><li><a href="#estudio">Estudio</a></li><li><a href="#contacto">Contacto</a></li></ul>
</div></nav>

<header class="portada">
<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="malla" aria-hidden="true"></div>
<canvas id="cielo" aria-hidden="true"></canvas>
<div class="foco" aria-hidden="true"></div>
<div class="envoltura">
<span class="etiqueta entra" style="--d:.05s">Desarrollo independiente de apps móviles · {e(E['pais'])}</span>
<h1><span class="p" style="--i:0">Ideas</span> <span class="p" style="--i:1">que</span> <span class="p" style="--i:2">cobran</span> <span class="p" style="--i:3"><em>vida.</em></span></h1>
<p class="intro entra" style="--d:.75s">Diseñamos y desarrollamos videojuegos y aplicaciones móviles. Puzzles de lógica cuidados al detalle, que respetan tu tiempo y tu privacidad.</p>
<div class="acciones entra" style="--d:.95s"><a class="boton lleno iman" href="#juegos"><span>Conoce nuestros juegos</span> <span class="flecha" aria-hidden="true">→</span></a><a class="boton borde iman" href="#contacto"><span>Escríbenos</span></a></div>
</div>
<a class="bajar" href="#juegos" aria-label="Bajar a los juegos"><span></span></a>
</header>

<main>
<section id="juegos"><div class="envoltura">
<div class="cabecera aparece"><div><span class="etiqueta">Nuestros juegos</span><h2>Pequeños retos,<br>grandes detalles.</h2></div>
<p>Cada juego nace de una idea simple y se pule hasta que cada nivel tenga una solución fascinante.</p></div>
<div class="juegos">
{chr(10).join(tarjetas)}
</div>
</div></section>

<section class="principios"><div class="envoltura rejilla">
<div class="principio aparece"><span class="num">01</span><h3>Nunca mientras juegas</h3><p>Ningún anuncio en los primeros niveles ni a mitad de partida. Los videos con recompensa son siempre opcionales.</p></div>
<div class="principio aparece"><span class="num">02</span><h3>Tu progreso es tuyo</h3><p>Sin cuentas ni registro. Tus partidas se guardan en tu teléfono, no en nuestros servidores.</p></div>
<div class="principio aparece"><span class="num">03</span><h3>Hecho en {e(E['pais'])}</h3><p>Diseño, código, arte y música propios, desarrollados de forma independiente desde Centroamérica para el mundo.</p></div>
</div></section>

<section id="estudio"><div class="envoltura estudio">
<div class="aparece"><span class="etiqueta">El estudio</span><h2>Un estudio pequeño con ideas grandes.</h2>
<p><strong>{e(E['nombre'])}</strong> es un estudio independiente de {e(E['pais'])} dedicado al desarrollo de aplicaciones móviles: videojuegos, herramientas y soluciones a la medida para Android. Trabajamos con una regla sencilla: si no nos encanta usarlo, no sale.</p></div>
<div class="tarjeta aparece">
<img src="assets/qs-logo.png" alt="{e(E['nombre'])}" width="720" height="150">
<dl><dt>Hacemos</dt><dd>Videojuegos y apps móviles</dd><dt>Plataforma</dt><dd>Android</dd><dt>Sede</dt><dd>{e(E['pais'])}</dd></dl>
<div class="lema">Ideas que cobran vida.</div>
</div>
</div></section>

<section id="contacto" class="contacto"><div class="envoltura aparece">
<span class="etiqueta">Contacto</span>
<h2>¿Tienes una idea o una duda?</h2>
<p>Soporte de nuestros juegos, una app a la medida, prensa o colaboraciones: cuéntanos y te respondemos.</p>
<form id="contacto-form" class="formulario" data-accion="{e(F['accion'])}" data-correo="{correo}" data-campos="{e(campos)}" novalidate>
<label>Nombre<input name="nombre" autocomplete="name" required maxlength="120"></label>
<label>Correo<input name="correo" type="email" autocomplete="email" required maxlength="160"></label>
<label class="ancho">Motivo<select name="motivo"><option>Soporte de un juego</option><option>Quiero una app</option><option>Prensa</option><option>Colaboración</option><option>Otro</option></select></label>
<label class="ancho">Mensaje<textarea name="mensaje" rows="5" required maxlength="3000"></textarea></label>
<button class="boton lleno ancho" type="submit">Enviar mensaje <span aria-hidden="true">→</span></button>
<p class="aviso ancho" role="status" aria-live="polite"></p>
</form>
<p class="alterno">O escríbenos directamente a <a href="mailto:{correo}">{correo}</a></p>
</div></section>
</main>

<footer><div class="envoltura">
<img src="assets/qs-logo.png" alt="{e(E['nombre'])}" width="720" height="150" loading="lazy">
<ul>{privacidad}<li><a href="mailto:{correo}">Soporte</a></li></ul>
<span>© 2026 {e(E['nombre'])} · {e(E['pais'])}</span>
</div></footer>
<script>{JS}</script>
</body></html>
"""
