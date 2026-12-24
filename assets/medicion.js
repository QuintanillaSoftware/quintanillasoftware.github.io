/* Medición de visitas con Google Analytics, solo con permiso del visitante.
   Hasta que alguien toca «Aceptar» no se carga nada de Google ni se guardan cookies. */
(function(){
  var ID='G-WXP6E7KE4B',SITIO='quintanillasoftware.github.io',CLAVE='qs-medicion',cargada=false,aviso=null;
  function lee(){try{return localStorage.getItem(CLAVE)}catch(e){return null}}
  function guarda(v){try{localStorage.setItem(CLAVE,v)}catch(e){}}
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}

  function carga(){
    // Solo mide en el sitio publicado: las copias de prueba no cuentan como visitas.
    if(cargada||location.hostname!==SITIO)return;
    cargada=true;
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:36720000}); // 425 días
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function evento(nombre,datos){if(cargada)gtag('event',nombre,datos||{})}

  function borraCookies(){
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
      if(n.indexOf('_ga')===0)['','; domain='+location.hostname,'; domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d})});
  }
  function elige(si){
    guarda(si?'si':'no');
    if(aviso){aviso.remove();aviso=null}
    if(si){carga();return}
    window['ga-disable-'+ID]=true;borraCookies();
    if(cargada)location.reload();
  }
  function muestra(enfoca){
    if(!aviso){
      aviso=document.createElement('section');aviso.className='aviso-cookies';aviso.setAttribute('aria-label','Aviso de cookies');
      aviso.innerHTML='<p>¿Nos dejas contar tu visita? Usamos cookies de Google Analytics para saber cuántas personas llegan y qué les interesa. Sin anuncios. <a href="privacidad.html">Más información</a></p><div><button type="button" data-si="0">Rechazar</button><button type="button" data-si="1">Aceptar</button></div>';
      aviso.addEventListener('click',function(e){var b=e.target.closest('button');if(b)elige(b.dataset.si==='1')});
      document.body.appendChild(aviso);
    }
    if(enfoca)aviso.querySelector('button').focus();
  }

  var css=document.createElement('style');
  css.textContent='.aviso-cookies{position:fixed;z-index:20;right:16px;bottom:16px;width:min(440px,calc(100vw - 32px));box-sizing:border-box;padding:20px 22px;border-radius:20px;background:#16203A;color:#F4F7FC;border:1px solid rgba(244,247,252,.18);box-shadow:0 24px 60px -20px rgba(0,0,0,.8);font-size:15px;line-height:1.5}'
    +'.aviso-cookies p{margin:0 0 16px}.aviso-cookies a{color:#D1F53A}.aviso-cookies div{display:flex;gap:10px}'
    +'.aviso-cookies button{flex:1;min-height:44px;padding:10px 16px;border-radius:999px;border:1.5px solid #D1F53A;background:transparent;color:#D1F53A;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}'
    +'.aviso-cookies button:hover,.aviso-cookies button:focus-visible{background:#D1F53A;color:#101827}'
    +'.enlace-cookies{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.enlace-cookies:hover{color:#D1F53A}';
  document.head.appendChild(css);

  document.querySelectorAll('[data-cookies]').forEach(function(b){b.addEventListener('click',function(){muestra(true)})});

  // Clics en redes: qué red y en qué parte de la página.
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var r=/(tiktok|instagram|facebook|youtube)\.com/.exec(a.hostname);if(!r)return;
    var j=a.closest('.juego'),z=j?j.querySelector('h3').textContent:a.closest('nav')?'menu':a.closest('footer')?'pie':'seccion redes';
    evento('clic_red_social',{red:r[1],lugar:z});
  });
  // Videos de los juegos: primera reproducción y final.
  document.querySelectorAll('.juego video').forEach(function(v){
    var j=v.closest('.juego').querySelector('h3').textContent,visto=false;
    v.addEventListener('play',function(){if(!visto){visto=true;evento('ver_video',{juego:j})}});
    v.addEventListener('ended',function(){evento('video_completo',{juego:j})});
  });
  // Formulario: solo que se envió, nunca lo que se escribió.
  document.addEventListener('qs:mensaje',function(){evento('mensaje_enviado')});

  var antes=lee();
  if(antes==='si')carga();else if(antes!=='no')muestra(false);
})();
