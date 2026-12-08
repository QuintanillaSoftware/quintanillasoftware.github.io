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
    # Tres tubos de ensayo con tintes ordenados.
    "anil": """<svg viewBox="0 0 108 108" aria-hidden="true"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2A6C"/><stop offset="1" stop-color="#0B1233"/></linearGradient>
<clipPath id="t1"><path d="M28 26h14v50a7 7 0 0 1-14 0z"/></clipPath><clipPath id="t2"><path d="M47 26h14v50a7 7 0 0 1-14 0z"/></clipPath><clipPath id="t3"><path d="M66 26h14v50a7 7 0 0 1-14 0z"/></clipPath></defs>
<rect width="108" height="108" rx="24" fill="url(#ga)"/>
<g clip-path="url(#t1)"><rect x="28" y="38" width="14" height="46" fill="#3458F5"/><rect x="28" y="54" width="14" height="30" fill="#2B3FC0"/></g>
<g clip-path="url(#t2)"><rect class="tinte" x="47" y="46" width="14" height="38" fill="#E9B949"/></g>
<g clip-path="url(#t3)"><rect x="66" y="30" width="14" height="54" fill="#C2417A"/><rect x="66" y="58" width="14" height="26" fill="#8E2C5C"/></g>
<g fill="none" stroke="#F4F7FC" stroke-opacity=".7" stroke-width="1.6"><path d="M28 26h14v50a7 7 0 0 1-14 0zM47 26h14v50a7 7 0 0 1-14 0zM66 26h14v50a7 7 0 0 1-14 0z"/></g>
<path stroke="#F4F7FC" stroke-width="2.4" stroke-linecap="round" d="M25 26h20M44 26h20M63 26h20"/></svg>""",
}

# Lo que hace especial a cada juego (tomado de su ficha; cámbialo aquí).
DETALLES = {
    "constelia": {
        "nombre": "Constelia",
        "tipo": "Puzle de estrellas",
        "texto": "Una estrella por fila, una por columna y una por zona, sin que se toquen. Al resolver el tablero nace una constelación real del cielo nocturno.",
        "chips": ["Constelaciones reales", "6 culturas ancestrales", "Contra el reloj"],
        "acento": "#F2C14E",
    },
    "anil": {
        "nombre": "Añil",
        "tipo": "Color Sort Puzzle",
        "texto": "Ordena los tintes del taller en el menor número de movimientos. Cada nivel tiene un par perfecto, y cada día llega un Tinte del día nuevo.",
        "chips": ["Par perfecto en cada nivel", "Tinte del día", "Patrones y rutas"],
        "acento": "#E9B949",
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
.portada::after{content:"";position:absolute;inset:auto 0 0;height:180px;background:linear-gradient(transparent,var(--grafito));pointer-events:none}
.portada .envoltura{position:relative;z-index:1;width:100%;padding-top:72px}
.etiqueta{display:inline-flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--tenue)}
.etiqueta::before{content:"";width:28px;height:2px;background:var(--lima)}
h1{font-weight:700;font-size:clamp(46px,8.4vw,112px);line-height:.98;letter-spacing:-.035em;margin:22px 0 26px;max-width:11ch}
h1 em{font-style:normal;color:var(--lima)}
.intro{font-size:clamp(17px,1.6vw,20px);color:var(--tenue);max-width:560px;margin:0 0 38px}
.acciones{display:flex;flex-wrap:wrap;gap:14px}
.boton{display:inline-flex;align-items:center;gap:10px;padding:15px 26px;border-radius:999px;font-weight:700;font-size:16px;text-decoration:none;transition:transform .2s,box-shadow .2s,background .2s}
.boton.lleno{background:var(--lima);color:var(--grafito)}
.boton.lleno:hover{transform:translateY(-2px);box-shadow:0 10px 30px -8px rgba(209,245,58,.55)}
.boton.borde{border:1.5px solid rgba(244,247,252,.25)}
.boton.borde:hover{border-color:var(--niebla);background:rgba(244,247,252,.05)}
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
.tinte{transition:transform .8s cubic-bezier(.3,1.4,.5,1)}
.juego:hover .tinte{transform:translateY(-14px)}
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
  section{padding:88px 0}
  .estudio{grid-template-columns:1fr;gap:40px}
  .juego{padding:28px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before{animation:none!important;transition:none!important}
  .aparece{opacity:1;transform:none}
}
"""

# Fondo de la portada: puntos que se unen con vectores (Lima Vector y Azul Pulso) y siguen al cursor.
JS = """
(function(){
  var nav=document.querySelector('nav');
  function n(){nav.classList.toggle('solida',scrollY>30)} n(); addEventListener('scroll',n,{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.aparece').forEach(function(el){io.observe(el)});
  var c=document.getElementById('cielo'),x=c.getContext('2d'),quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W,H,R,P=[],m={x:-1e4,y:-1e4};
  function tam(){R=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*R;c.height=H*R;x.setTransform(R,0,0,R,0,0);
    var k=Math.round(Math.min(110,W*H/11000));P=[];for(var i=0;i<k;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.6,l:Math.random()<.14});}
  function dib(){x.clearRect(0,0,W,H);var D=130;
    for(var i=0;i<P.length;i++){var a=P[i];
      if(!quieto){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
        var dx=a.x-m.x,dy=a.y-m.y,d=Math.sqrt(dx*dx+dy*dy);if(d<160){a.x+=dx/d*.9;a.y+=dy/d*.9}}
      for(var j=i+1;j<P.length;j++){var b=P[j],ex=a.x-b.x,ey=a.y-b.y,q=ex*ex+ey*ey;
        if(q<D*D){var o=1-Math.sqrt(q)/D;x.strokeStyle=(a.l||b.l)?'rgba(209,245,58,'+o*.45+')':'rgba(52,88,245,'+o*.55+')';x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
      x.fillStyle=a.l?'#D1F53A':'rgba(244,247,252,.75)';x.beginPath();x.arc(a.x,a.y,a.l?a.r+.8:a.r,0,7);x.fill()}
    if(!quieto)requestAnimationFrame(dib)}
  addEventListener('resize',function(){tam();if(quieto)dib()});
  addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top},{passive:true});
  tam();dib();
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
        tarjetas.append(f"""<article class="juego aparece" style="--c1:{c1};--c2:{c2};--acento:{d['acento']}">
{ICONOS[clave]}
<p class="tipo">{e(d['tipo'])}</p>
<h3>{e(d['nombre'])}</h3>
<p>{e(d['texto'])}</p>
<ul class="chips">{chips}</ul>
<div class="pie-juego"><span class="estado">Próximamente en Google Play</span><a href="{clave}/privacidad.html">Política de privacidad</a></div>
</article>""")
    privacidad = "".join(f'<li><a href="{k}/privacidad.html">Privacidad de {e(DETALLES[k]["nombre"])}</a></li>' for k in JUEGOS)
    correo = e(E["correo"])
    campos = ",".join(F[k] for k in ("nombre", "correo", "motivo", "mensaje"))
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(E['nombre'])} · Ideas que cobran vida</title>
<meta name="description" content="Estudio independiente de desarrollo de videojuegos y aplicaciones móviles de {e(E['pais'])}. Creadores de Constelia y Añil, puzles de lógica para Android.">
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
<canvas id="cielo" aria-hidden="true"></canvas>
<div class="envoltura">
<span class="etiqueta">Desarrollo independiente de apps móviles · {e(E['pais'])}</span>
<h1>Ideas que cobran <em>vida.</em></h1>
<p class="intro">Diseñamos y desarrollamos videojuegos y aplicaciones móviles. Puzles de lógica cuidados al detalle, que respetan tu tiempo y tu privacidad.</p>
<div class="acciones"><a class="boton lleno" href="#juegos">Conoce nuestros juegos <span aria-hidden="true">→</span></a><a class="boton borde" href="#contacto">Escríbenos</a></div>
</div>
</header>

<main>
<section id="juegos"><div class="envoltura">
<div class="cabecera aparece"><div><span class="etiqueta">Nuestros juegos</span><h2>Pequeños retos,<br>gran detalle.</h2></div>
<p>Cada juego nace de una idea simple y se pule hasta que cada nivel tenga una solución elegante.</p></div>
<div class="juegos">
{chr(10).join(tarjetas)}
</div>
</div></section>

<section class="principios"><div class="envoltura rejilla">
<div class="principio aparece"><span class="num">01</span><h3>Nunca mientras juegas</h3><p>Ningún anuncio en los primeros niveles ni a mitad de partida. Los vídeos con recompensa son siempre opcionales.</p></div>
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
