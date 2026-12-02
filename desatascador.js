/* ============================================================
   DESATASCADOR EN POLVO · ESPAÑA · página propia (02-12-2026) = desentupidor de Portugal (11-11) traducido.
   James 02-12: "el del desagüe... teníamos una página en Chile, búscala para que la hagas igual" + "si autorizo" a copiar
   la del desentupidor de Portugal (que ya es la DRAINPRO de Chile) a España.
   → Las secciones y el orden son los de la DRAINPRO de Chile: héroe con el bote y las burbujas, cifras, 3 pasos,
     antes/después de la tubería, dónde se usa, qué es (oxígeno activo), vídeo, contra los líquidos, opiniones,
     promoción, garantía + preguntas y el pedido.
   → Conectada a la tienda: el pedido es el formulario de la tienda (#pedir: packs 4/6/10, pago anticipado, panel, Carmen),
     y se quedan las opiniones, el "con quién enviamos" y los otros productos. El resto de la ficha queda escondido.
   Imágenes con el bote REAL del Dropi 1925. La clase del body sigue siendo p-desentupidor (desatascador.css la usa).
   Solo actúa con ?p=desatascador. Si este archivo falla, se ve la ficha normal de la tienda.
   ============================================================ */
(function () {
  'use strict';
  var pid = '';
  try { pid = (window.__P || new URLSearchParams(location.search).get('p')) || ''; } catch (e) {}
  if (pid !== 'desatascador') return;

  var QUIETO = false;
  try { QUIETO = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var P = null;
  (window.PRODUCTOS || []).forEach(function (x) { if (x.id === 'desatascador') P = x; });
  if (!P) return;
  function eur(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  var K = P.packs;   /* [4, 6, 10] */
  var TOP = typeof P.popular === 'number' ? P.popular : K.length - 1;

  /* elegir el pack en el formulario de la tienda y bajar hasta él */
  function irPedido(i) {
    if (typeof i === 'number') {
      var b = document.querySelector('#packsForm .pack[data-i="' + i + '"]');
      if (b) b.click();
    }
    var f = document.getElementById('pedir');
    if (f) f.scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth', block: 'start' });
  }

  function pal(txt, d0) {
    return txt.split(' ').map(function (w, k) {
      return '<span class="dp-pal" style="--d:' + (d0 + k * 0.09).toFixed(2) + 's">' + w + '</span>';
    }).join(' ');
  }

  /* 02-12 James: "las estrellas de calificación deben ir arriba" → nota y número de opiniones REALES (las de resenas.js) */
  function estrellas() {
    var R = (window.RESENAS || []).filter(function (r) { return String(r.producto || '').toLowerCase() === 'desatascador en polvo'; });
    /* apagadas hasta que James decida cómo llegar a su nota mínima (4,5; él pide 4,8) con opiniones REALES */
    if (!R.length || !P.notaArriba) return '';
    var prom = R.reduce(function (s, r) { return s + (+r.estrellas || 0); }, 0) / R.length;
    var llenas = Math.round(prom);
    return '<a class="dp-nota dp-casc" style="--d:.05s" href="#resenas"><span class="dp-st" aria-hidden="true">'
      + '★★★★★'.slice(0, llenas) + '<i>' + '★★★★★'.slice(llenas) + '</i></span>'
      + '<b>' + prom.toFixed(1).replace('.', ',') + '</b><span>(' + R.length + ' opiniones)</span></a>';
  }

  function heroi() {
    return '<section class="dp-hero" id="inicio">'
      + '<div class="dp-hero-foto">'
      +   '<img src="img/desatascador-heroe.webp?v=1" alt="Bote del desatascador en polvo junto al desagüe de un fregadero con el agua burbujeando" width="1000" height="1500" fetchpriority="high">'
      +   '<div class="dp-burbujas" aria-hidden="true"></div>'
      +   '<div class="dp-sobre">'
      +     estrellas()
      +     '<span class="dp-rot dp-casc" style="--d:.1s">Oxígeno activo · sin fontanero · sin sosa cáustica</span>'
      +     '<h1 class="dp-h1">'
      +       '<span class="dp-ln">' + pal('La tubería atascada,', 0.25) + '</span>'
      +       '<span class="dp-ln"><em>' + pal('desatascada en 20 minutos.', 0.55) + '</em></span>'
      +     '</h1>'
      +     '<p class="dp-frase dp-casc" style="--d:1s">Echas el polvo, añades agua caliente y el agua vuelve a bajar. Fregadero, ducha, lavabo e inodoro.</p>'
      +   '</div>'
      + '</div>'
      + '<div class="dp-hero-pie">'
      /* 02-12 James "hazla igual a Chile": como la DRAINPRO, el botón del héroe va con el pack del medio (6) y su precio */
      +   '<div class="dp-hero-cta dp-casc" style="--d:1.15s">'
      +     '<button type="button" class="dp-btn" data-i="' + TOP + '">Quiero desatascarlo <span>' + K[TOP].cant + ' botes · ' + eur(K[TOP].precio) + '</span></button>'
      +     '<span class="dp-hero-nota">Envío gratis · pagas al recibir</span>'
      +   '</div>'
      + '</div>'
      + '</section>';
  }

  function cifras() {
    return '<section class="dp-sec dp-agua dp-cifras" id="dp-cifras">'
      + '<div class="dp-med">'
      +   '<div><b data-hasta="20">20</b><span>minutos y el agua baja</span></div>'
      +   '<div><b data-hasta="0" data-depois=" €" data-rodillo="1">0 €</b><span>de fontanero</span></div>'
      +   '<div><b data-hasta="4">4</b><span>desagües: cocina, ducha, lavabo e inodoro</span></div>'
      + '</div>'
      + '</section>';
  }

  function compra() {
    return '<section class="dp-sec dp-compra">'
      /* 02-12 James "le hace falta imágenes" → el pack de 6 (el más pedido) arriba de la compra */
      + '<div class="dp-wrap"><div class="dp-foto dp-rev" style="margin-bottom:24px"><img src="img/desatascador-pack6.webp?v=1" alt="Pack de 6 botes del desatascador en polvo a 32,90 €, envío gratis y pago al recibir" width="900" height="900" loading="lazy"></div></div>'
      + '<div class="dp-wrap dp-compra-grid">'
      +   '<div class="dp-frasco-caja">'
      +     '<img src="img/desatascador-bote.webp?v=1" alt="Bote del desatascador en polvo Sink &amp; Drain Cleaner" width="1000" height="1500">'
      +     '<span class="dp-sello">Pack de 4, 6 o 10</span>'
      +   '</div>'
      +   '<div class="dp-compra-txt">'
      +     '<h2 class="dp-h2">Desatascador en polvo</h2>'
      +     '<p class="dp-sub">Un bote para cada desagüe de la casa. El pack de 6 es el más pedido: cocina, ducha, lavabo e inodoro, y dos guardados para la próxima vez.</p>'
      +     '<div class="dp-escalera">' + K.map(function (k, i) {
              return '<button type="button" class="dp-esc' + (i === TOP ? ' dp-esc--top' : '') + '" data-i="' + i + '">'
                + (i === TOP ? '<i>Más pedido</i>' : '') + '<b>' + k.cant + ' botes</b><span>' + eur(k.precio) + '</span></button>';
            }).join('') + '</div>'
      +     '<button type="button" class="dp-btn dp-btn--ancho" data-i="' + TOP + '">Pedir ' + K[TOP].cant + ' por ' + eur(K[TOP].precio) + '</button>'
      +     '<div class="dp-cuenta"><span>La oferta termina en</span>'
      +       '<div class="dp-cd"><b data-cd="h">00</b><i>h</i><b data-cd="m">00</b><i>m</i><b data-cd="s">00</b><i>s</i></div></div>'
      +   '</div>'
      + '</div>'
      + '</section>';
  }

  function passos() {
    return '<section class="dp-sec dp-agua dp-pasos-sec">'
      + '<div class="dp-wrap">'
      +   '<span class="dp-rot">Cómo se usa</span>'
      +   '<h2 class="dp-h2">Tres pasos, <em>sin herramientas.</em></h2>'
      +   '<div class="dp-linea">'
      +     '<span class="dp-riel" aria-hidden="true"><i></i></span>'
      +     '<ol class="dp-pasos">'
      +       '<li class="dp-paso"><span class="dp-nodo" aria-hidden="true">1</span><h3>Echa el polvo</h3><p>De 50 a 100 g directamente en el desagüe seco: fregadero, ducha, lavabo o inodoro.</p></li>'
      +       '<li class="dp-paso"><span class="dp-nodo" aria-hidden="true">2</span><h3>Añade agua caliente</h3><p>Una taza, a unos 60 °C (sin hervir). El oxígeno activo empieza a burbujear y a soltar la grasa, el pelo y los restos.</p></li>'
      +       '<li class="dp-paso"><span class="dp-nodo" aria-hidden="true">3</span><h3>Espera 20 minutos y aclara</h3><p>El agua vuelve a bajar y se lleva todo lo que atascaba. Si el atasco es fuerte, repite la aplicación.</p></li>'
      +     '</ol>'
      +   '</div>'
      + '</div>'
      + '</section>';
  }

  function cambio() {
    return '<section class="dp-sec dp-ba">'
      + '<div class="dp-wrap">'
      +   '<span class="dp-rot">El cambio</span>'
      +   '<h2 class="dp-h2">La misma tubería, <em>20 minutos después.</em></h2>'
      +   '<p class="dp-sub">Así queda por dentro una tubería con grasa acumulada después de una sola aplicación.</p>'
      +   '<div class="dp-foto dp-rev">'
      +     '<img src="img/desatascador-tuberia.webp?v=1" alt="Antes y después: tubería atascada con grasa y pelo, y la misma tubería limpia con el agua bajando" width="1000" height="1500" loading="lazy">'
      +     '<span class="dp-scan" aria-hidden="true"></span><span class="dp-mira" aria-hidden="true"></span>'
      +   '</div>'
      + '</div>'
      + '</section>'
      + '<div class="dp-cta-franja"><button type="button" class="dp-btn dp-btn--ancho" data-i="' + TOP + '">Quiero ese cambio</button></div>';
  }

  function svg(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function usos() {
    var t = [
      [svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M7 8h4"/>'), 'Fregadero', 'Grasa y restos de comida endurecidos'],
      [svg('<path d="M4 20V8a4 4 0 0 1 8 0v1"/><path d="M14 9h6M17 9v3M13 15l1 3M17 15v3M21 15l-1 3"/>'), 'Ducha', 'Pelo y jabón: el agua se queda encharcada'],
      [svg('<path d="M6 4h12v6H6z"/><path d="M4 10h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M9 19v2M15 19v2"/>'), 'Inodoro', 'Papel y atascos sin desmontar nada'],
      [svg('<path d="M4 12h16l-2 6H6z"/><path d="M12 4v5M9 9h6"/>'), 'Lavabo', 'El mal olor que vuelve aunque limpies'],
    ];
    return '<section class="dp-sec dp-agua dp-usos">'
      + '<div class="dp-wrap">'
      +   '<span class="dp-rot">Dónde lo usas</span>'
      +   '<h2 class="dp-h2">Un solo polvo <em>para toda la casa.</em></h2>'
      /* 02-12 James "le hace falta imágenes" → escena del bote en el baño, sin letras */
      +   '<div class="dp-foto dp-rev" style="margin:6px 0 20px"><img src="img/desatascador-bano.webp?v=1" alt="Bote del desatascador en polvo junto al lavabo de un baño limpio con el agua bajando por el desagüe" width="900" height="900" loading="lazy"></div>'
      +   '<p class="dp-pista">Pasa el dedo por las tarjetas</p>'
      +   '<div class="dp-grid">' + t.map(function (x, i) {
            return '<button type="button" class="dp-tar dp-rev" style="--i:' + i + '"><span class="dp-tar-ico">' + x[0] + '</span><b>' + x[1] + '</b><span>' + x[2] + '</span></button>';
          }).join('') + '</div>'
      + '</div>'
      + '</section>';
  }

  function formula() {
    return '<section class="dp-sec dp-formula">'
      + '<div class="dp-wrap">'
      +   '<span class="dp-rot">Qué es</span>'
      +   '<h2 class="dp-h2">No es sosa cáustica: <em>es oxígeno activo.</em></h2>'
      +   '<p class="dp-sub">Con el agua caliente libera presión y calor controlados que sueltan la grasa, el pelo y los residuos pegados. No es corrosivo, así que no estropea tuberías de PVC, metal ni cobre, y no deja el olor a químico de los desatascadores líquidos.</p>'
      +   '<div class="dp-fichas">'
      +     '<figure class="dp-fi dp-rev"><div class="dp-fi-foto"><img src="img/desatascador-cocina.webp?v=1" alt="Antes y después: fregadero sucio y con el desagüe lento, y el mismo fregadero limpio con el agua bajando" width="900" height="900" loading="lazy"><span class="dp-telon dp-t1"></span><span class="dp-telon dp-t2"></span></div>'
      +       '<figcaption><span class="dp-rot">Cocina</span><b>De lento y con olor, a bajar de golpe</b><p>La grasa se endurece dentro de la tubería y un día ya no baja nada. El oxígeno activo la suelta sin alambres y sin desmontar el sifón.</p></figcaption></figure>'
      /* 02-12 James "repites dos veces el antes y después" → en lugar del antes/después de la ducha, el producto en uso */
      +     '<figure class="dp-fi dp-rev"><div class="dp-fi-foto"><img src="img/desatascador-uso.webp?v=1" alt="Una mano echa el polvo del bote en el desagüe del fregadero y empieza a salir espuma" width="900" height="900" loading="lazy"><span class="dp-telon dp-t1"></span><span class="dp-telon dp-t2"></span></div>'
      +       '<figcaption><span class="dp-rot">En uso</span><b>Lo echas y empieza a hacer espuma</b><p>Con el agua caliente el oxígeno activo burbujea dentro de la tubería y suelta la grasa, el pelo y el jabón pegados, sin desmontar nada.</p></figcaption></figure>'
      +   '</div>'
      + '</div>'
      + '</section>';
  }

  function video() {
    return '<section class="dp-sec dp-video-sec">'
      + '<div class="dp-wrap">'
      +   '<span class="dp-rot">Míralo en acción</span>'
      +   '<h2 class="dp-h2">Así funciona <em>en una casa de verdad.</em></h2>'
      +   '<div class="dp-video-caja dp-rev">'
      +     '<video class="dp-video-prod" autoplay muted loop playsinline controls preload="metadata" poster="img/desatascador-video-poster.webp?v=1">'
      +       '<source src="img/desatascador-video.mp4?v=1" type="video/mp4">'
      +     '</video>'
      +   '</div>'
      + '</div>'
      + '</section>';
  }

  function compara() {
    var f = [
      ['Disuelve grasa, pelo, papel y restos de comida', 'Sí', 'Más o menos'],
      ['Seguro para PVC, metal y cobre', 'Sí', 'No: son corrosivos'],
      ['Quita el mal olor de raíz', 'Sí', 'Lo tapa un rato'],
      ['Un bote por desagüe, guardado para la próxima', 'Sí', 'Se acaba de una vez'],
    ];
    return '<section class="dp-sec dp-agua dp-cmp">'
      + '<div class="dp-wrap">'
      +   '<span class="dp-rot">Qué lo hace distinto</span>'
      +   '<h2 class="dp-h2">Contra los <em>desatascadores líquidos.</em></h2>'
      +   '<table class="dp-tabla"><thead><tr><th></th><th class="us">En polvo</th><th>Líquidos</th></tr></thead><tbody>'
      +     f.map(function (x) { return '<tr><td>' + x[0] + '</td><td class="us">' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('')
      +   '</tbody></table>'
      + '</div>'
      + '</section>';
  }

  function garantia() {
    return '<section class="dp-sec dp-agua dp-gar">'
      + '<div class="dp-wrap">'
      +   '<div class="dp-gar-caja">'
      +     '<span class="dp-rot">Garantía</span>'
      +     '<h2 class="dp-h2">Si no desatasca, <em>te devolvemos el dinero.</em></h2>'
      +     '<p class="dp-sub">Y como pagas al recibir, no arriesgas nada: solo pagas cuando ya lo tienes en la mano.</p>'
      +   '</div>'
      +   '<div class="dp-faq">' + (P.preguntas || []).map(function (x, i) {
            return '<details' + (i === 0 ? ' open' : '') + '><summary>' + x.q + '</summary><div class="a">' + x.a + '</div></details>';
          }).join('') + '</div>'
      + '</div>'
      + '</section>';
  }

  function nodos(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return [].slice.call(t.content.children); }

  function armar() {
    var prod = document.getElementById('prod');
    if (!prod) return false;
    var heroFicha = prod.querySelector('.heroP');
    if (!heroFicha || !document.getElementById('pedir')) return false;
    if (document.body.classList.contains('p-desentupidor')) return true;
    document.body.classList.add('p-desentupidor');

    if (!document.getElementById('dp-letras')) {
      var l = document.createElement('link');
      l.id = 'dp-letras'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&family=Inter:wght@400;600;800&display=swap';
      document.head.appendChild(l);
    }

    /* 02-12 James "hazla igual a Chile": de la tienda solo se quedan las opiniones, el pago anticipado (regla de España:
       todo producto con pago anticipado) y el pedido. La promoción, el "con quién enviamos" y los otros productos NO están
       en la DRAINPRO de Chile → quedan escondidos (no se borran). */
    function fica(n) {
      return n.id === 'resenas' || n.id === 'pedir' || n.classList.contains('pagoAntES');
    }
    [].slice.call(prod.children).forEach(function (n) { if (!fica(n)) n.classList.add('dp-oculto'); });

    /* las secciones de la DRAINPRO, en el orden de Chile, delante de todo:
       héroe · cifras · compra 4/6/10 · pasos · el cambio · dónde lo usas · qué es · vídeo · contra los líquidos */
    var antes = prod.firstElementChild;
    /* 02-12 James: "no me armes videos con imágenes" + "¿dónde está el video?" → va el MISMO vídeo real de la DRAINPRO de Chile
       (img/dp-producto.mp4: un señor con el bote), como en Chile */
    /* 02-12 James: "esta sección [cómo se usa] debe ir antes de la promoción" → pasos antes de la compra 4/6/10 */
    var todas = nodos(heroi() + cifras() + passos() + compra() + cambio() + usos() + formula() + video() + compara());
    todas.forEach(function (n) { prod.insertBefore(n, antes); });

    /* opiniones → garantía + preguntas → pedido, como en Chile */
    var res = document.getElementById('resenas');
    var ped = document.getElementById('pedir');
    if (res && res.parentNode === prod) prod.insertBefore(res, antes);
    var gar = nodos(garantia())[0];
    prod.insertBefore(gar, antes);
    var pa = prod.querySelector('.pagoAntES');
    if (pa && ped && ped.parentNode === prod) prod.insertBefore(pa, ped);

    prod.querySelectorAll('[data-i]').forEach(function (b) {
      if (!b.closest('#pedir') && /dp-/.test(b.className)) b.addEventListener('click', function () { irPedido(Number(b.getAttribute('data-i'))); });
    });
    var flota = document.querySelector('.btn-flota');
    if (flota) flota.textContent = 'Quiero desatascar';
    return true;
  }

  /* ---------- efectos (los mismos de la DRAINPRO, dp.js) ---------- */
  function efeitos() {
    var caja = document.querySelector('.p-desentupidor .dp-burbujas');
    if (caja) {
      var h = '';
      for (var i = 0; i < 22; i++) {
        h += '<i style="--x:' + (Math.random() * 100).toFixed(1) + '%;--t:' + (5 + Math.random() * 6).toFixed(2) + 's;--r:' + (Math.random() * 6).toFixed(2) + 's;--s:' + (0.5 + Math.random() * 1.6).toFixed(2) + '"></i>';
      }
      caja.innerHTML = h;
    }
    if (!QUIETO) {
      document.body.classList.add('dp-arranca');
      setTimeout(function () { void document.body.offsetWidth; document.body.classList.add('dp-listo'); }, 400);
    }

    /* cifras: cuenta con golpe de luz */
    var fila = document.querySelector('.p-desentupidor .dp-med');
    if (fila && !QUIETO && 'IntersectionObserver' in window) {
      var fin = function (el) { el.classList.add('dp-fin'); };
      var subir = function (el, ate, dep) {
        var ini = Date.now(), dur = 1500;
        var t = setInterval(function () {
          var p = Math.min((Date.now() - ini) / dur, 1);
          el.textContent = Math.round(ate * (1 - Math.pow(1 - p, 3))) + (dep || '');
          if (p >= 1) { clearInterval(t); el.textContent = ate + (dep || ''); fin(el); }
        }, 30);
      };
      var rolo = function (el, dep) {
        var i = 0, total = 24, t = setInterval(function () {
          i++; el.textContent = (i >= total ? '0' : Math.floor(Math.random() * 9) + 1) + (dep || '');
          if (i >= total) { clearInterval(t); fin(el); }
        }, 70);
      };
      var obsM = new IntersectionObserver(function (vs) {
        vs.forEach(function (v) {
          if (!v.isIntersecting) return;
          obsM.unobserve(v.target);
          v.target.querySelectorAll('b[data-hasta]').forEach(function (b, k) {
            setTimeout(function () {
              var dep = b.getAttribute('data-depois') || '';
              if (b.getAttribute('data-rodillo')) rolo(b, dep); else subir(b, Number(b.getAttribute('data-hasta')), dep);
            }, k * 240);
          });
        });
      }, { threshold: 0.4 });
      obsM.observe(fila);
    }

    /* la línea de los pasos se llena al bajar */
    var linha = document.querySelector('.p-desentupidor .dp-linea');
    var riel = linha && linha.querySelector('.dp-riel i');
    if (linha && riel) {
      var passosEl = linha.querySelectorAll('.dp-paso');
      if (QUIETO) { riel.style.transform = 'scaleY(1)'; passosEl.forEach(function (p) { p.classList.add('dp-on'); }); }
      else {
        var pide = false;
        var pintar = function () {
          pide = false;
          var r = linha.getBoundingClientRect();
          var p = Math.max(0, Math.min(1, (window.innerHeight * 0.62 - r.top) / r.height));
          riel.style.transform = 'scaleY(' + p.toFixed(3) + ')';
          passosEl.forEach(function (li) { li.classList.toggle('dp-on', p * r.height >= li.offsetTop + 14); });
        };
        var pedir = function () { if (!pide) { pide = true; requestAnimationFrame(pintar); } };
        window.addEventListener('scroll', pedir, { passive: true });
        window.addEventListener('resize', pedir);
        pintar();
      }
    }

    /* linterna en las tarjetas */
    document.querySelectorAll('.p-desentupidor .dp-tar').forEach(function (t) {
      function mover(e) {
        var p = e.touches ? e.touches[0] : e; var r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (p.clientX - r.left).toFixed(0) + 'px');
        t.style.setProperty('--my', (p.clientY - r.top).toFixed(0) + 'px');
      }
      t.addEventListener('pointermove', mover, { passive: true });
      t.addEventListener('touchmove', mover, { passive: true });
      t.addEventListener('pointerdown', function (e) { mover(e); t.classList.add('dp-luz'); });
      t.addEventListener('pointerleave', function () { t.classList.remove('dp-luz'); });
      t.addEventListener('pointerup', function () { setTimeout(function () { t.classList.remove('dp-luz'); }, 650); });
    });

    /* cuenta atrás hasta medianoche (la oferta del día) */
    var cd = document.querySelector('.p-desentupidor .dp-cd');
    if (cd) {
      var dois = function (n) { return (n < 10 ? '0' : '') + n; };
      var tic = function () {
        var a = new Date(), m = new Date(a); m.setHours(24, 0, 0, 0);
        var s = Math.max(0, Math.floor((m - a) / 1000));
        cd.querySelector('[data-cd="h"]').textContent = dois(Math.floor(s / 3600));
        cd.querySelector('[data-cd="m"]').textContent = dois(Math.floor(s % 3600 / 60));
        cd.querySelector('[data-cd="s"]').textContent = dois(s % 60);
      };
      tic(); setInterval(tic, 1000);
    }

    /* entradas al aparecer (con red de seguridad) */
    if (!QUIETO && 'IntersectionObserver' in window) {
      var els = document.querySelectorAll('.p-desentupidor .dp-rev');
      document.body.classList.add('dp-anima');
      var obs = new IntersectionObserver(function (vs) {
        vs.forEach(function (v) { if (!v.isIntersecting) return; v.target.classList.add('dp-in'); obs.unobserve(v.target); });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
      els.forEach(function (e) {
        if (e.getBoundingClientRect().top < window.innerHeight * 0.9) { e.classList.add('dp-in'); return; }
        e.classList.add('dp-pre'); obs.observe(e);
      });
      var rede = setInterval(function () {
        var faltam = 0;
        document.querySelectorAll('.p-desentupidor .dp-pre:not(.dp-in)').forEach(function (e) {
          if (e.getBoundingClientRect().top < window.innerHeight) e.classList.add('dp-in'); else faltam++;
        });
        if (!faltam) clearInterval(rede);
      }, 400);
    }
  }

  var tentativas = 0;
  (function esperar() {
    if (armar()) { efeitos(); return; }
    if (++tentativas > 60) return;
    setTimeout(esperar, 100);
  })();
})();
