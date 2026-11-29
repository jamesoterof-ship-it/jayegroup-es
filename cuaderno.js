/* ============================================================
   CUADERNO MÁGICO MONTESSORI · ESPAÑA · página propia (21-11-2026).
   James 21-11: "vamos a publicarlo en España" + "Si" a copiar la página del cuaderno de Portugal traducida.
   Diseño de Portugal (ui-ux-pro-max, plano aprobado por James 28-10, "Sí, ese diseño"):
   design-system/caderno-caligrafia-infantil · Claymorphism (juguete suave, bordes gruesos,
   sombra doble, esquinas 16-24 px), azul #2563EB + amarillo #F59E0B + rosa #EC4899 (acción),
   fondo #EFF6FF, Baloo 2 / Comic Neue.
   🔴 El kit de España (Dropi PRO 1065) NO es el de Portugal: portadas "Montessori · Cuaderno Mágico ·
   EDAD 3+ · PARA PREESCOLAR" (rosa Dibujo, verde Alfabeto, amarillo Matemáticas, verde claro Números),
   bolígrafo negro y agarre MORADO en forma de delfín. Las fotos son nuevas, con esas portadas (James 21-11 "ok").
   HÉROE: la escena a pantalla completa, sin tarjetas, con el título gigante encima de la foto y la palabra clave
   en azul; el efecto del propio producto (letras en tinta azul que se escriben solas y después desaparecen)
   y tres datos cortos debajo. La cabecera de la ficha (nombre, estrellas, precio) va justo después.
   Orden: héroe → compra → capítulo 1 "cómo funciona" (3 pasos con foto) → capítulo 2 "lo que viene en la
   caja" (foto REAL del kit) → cómo ayuda → descripción → promoción → quedan → comparativa → opiniones →
   formulario. Botón de compra al final de cada capítulo.
   🔴 Textos: nada de resultados escolares ni plazos ("aprende a escribir en X días").
   Solo actúa con ?p=cuaderno. Si este archivo falla, la ficha se ve igual.
   ============================================================ */
(function () {
  'use strict';
  var pid = '';
  try { pid = (window.__P || new URLSearchParams(location.search).get('p')) || ''; } catch (e) {}
  if (pid !== 'cuaderno') return;

  var QUIETO = false;
  try { QUIETO = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function nodo(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function svg(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function aComprar() { var f = document.getElementById('pedir'); if (f) f.scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth', block: 'start' }); }
  var IR = svg('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>');
  function boton(txt) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cta cm-cta'; b.innerHTML = '<span>' + txt + '</span>' + IR;
    b.addEventListener('click', aComprar);
    return b;
  }

  /* LETRAS EN CASCADA (James 28-10: los textos no van dentro de las imágenes, aparecen letra a letra).
     partes = [['texto', azul?], null (= salto de línea), …]. Cada palabra en una caja para que no se parta,
     y el índice --k corre por todo el título para que la cascada no empiece de nuevo en cada línea. */
  function letras(partes, cls) {
    var k = 0;
    return partes.map(function (p) {
      if (!p) return '<span class="hCas__salto"></span>';
      return p[0].split(' ').map(function (palabra) {
        return '<span class="hCas__w' + (p[1] ? ' es-oro' : '') + '" translate="no">'
          + palabra.split('').map(function (ch) {
              return '<span class="' + cls + '" style="--k:' + (k++) + '">' + ch.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
            }).join('') + '</span>';
      }).join(' ');
    }).join(' ');
  }

  /* ---- HÉROE · la escena entera, el título encima y la tinta que se escribe y desaparece ---- */
  /* 29-11 ÁNGULO B (James: "dale"): con ?b=1 en el enlace (anuncios del ángulo B) el héroe cambia de imagen, etiqueta y título:
     "el surco le lleva la mano", para padres de niños a los que les cuesta coger el lápiz. Sin ?b=1 queda el de siempre. */
  var B = false; try { B = /[?&]b=1(&|$)/.test(location.search); } catch (e) {}
  function heroi() {
    if (B) return '<section class="cm-heroi">'
      + '<img class="cm-heroi__img" src="img/cuaderno-hero-b.webp?v=1" alt="Vista desde arriba de una mesa de cocina: la mano de un niño con el agarre morado termina de escribir su nombre dentro de los surcos del cuaderno; al lado, los cuatro cuadernos mágicos Montessori, los recambios, una mochila y un estuche" width="1000" height="1500" fetchpriority="high">'
      + '<div class="cm-heroi__txt">'
      +   '<span class="cm-heroi__kicker">' + svg('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>') + '¿Le cuesta coger el lápiz? · 3 a 7 años</span>'
      +   '<h1 class="cm-heroi__h1 hCas" aria-label="El surco le lleva la mano.">'
      +     letras([['El surco'], null, ['le lleva', true], null, ['la mano.']], 'hCas__l') + '</h1>'
      +   '<div class="cm-tinta" aria-hidden="true"><svg viewBox="0 0 220 64"><text x="4" y="48">a b c</text></svg><span>… y la tinta desaparece</span></div>'
      + '</div>'
      + '</section>'
      + '<div class="cm-heroi__datos">'
      +   '<div><b>4</b><span>cuadernos</span></div>'
      +   '<div><b>15-20</b><span>min y la tinta se va</span></div>'
      +   '<div><b>19,90 €</b><span>por kit</span></div>'
      +   '<a class="cm-heroi__ahorra" href="#pedir">' + svg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>')
      +     '<span><b>Paga ahora y ahorra un 10 %</b> y recíbelo con entrega prioritaria en 14 h</span></a>'
      + '</div>';
    return '<section class="cm-heroi">'
      + '<img class="cm-heroi__img" src="img/cuaderno-heroi.webp?v=1" alt="La mano de un niño con el agarre morado escribe las letras a, b, c en tinta azul en el cuaderno con surcos; al lado, los cuatro cuadernos mágicos Montessori" width="1000" height="1500" fetchpriority="high" decoding="async">'
      + '<div class="cm-heroi__txt">'
      +   '<span class="cm-heroi__kicker">' + svg('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>') + 'Promoción de Navidad · 3+ años</span>'
      +   '<h1 class="cm-heroi__h1 hCas" aria-label="Escribe, se borra solo y vuelta a empezar.">'
      +     letras([['Escribe,'], null, ['se borra solo', true], null, ['y vuelta a empezar.']], 'hCas__l') + '</h1>'
      /* la tinta mágica: "a b c" se escribe en azul y, unos segundos después, desaparece */
      +   '<div class="cm-tinta" aria-hidden="true"><svg viewBox="0 0 220 64"><text x="4" y="48">a b c</text></svg><span>… y la tinta desaparece</span></div>'
      + '</div>'
      + '</section>'
      + '<div class="cm-heroi__datos">'
      +   '<div><b>4</b><span>cuadernos</span></div>'
      +   '<div><b>15-20</b><span>min y la tinta se va</span></div>'
      +   '<div><b>19,90 €</b><span>por kit</span></div>'
      /* 28-10 James: el pago anticipado se anuncia ya en el héroe, como en los demás productos */
      +   '<a class="cm-heroi__ahorra" href="#pedir">' + svg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>')
      +     '<span><b>Paga ahora y ahorra un 10 %</b> y recíbelo con entrega prioritaria en 14 h</span></a>'
      + '</div>';
  }

  /* ---- CAPÍTULO 1 · cómo funciona (tres fotos con las portadas del kit español) ---- */
  function capituloFunciona() {
    var pasos = [
      ['img/cuaderno-hero.webp?v=1', 'Una niña escribe en el cuaderno de caligrafía con su madre al lado, sonriente; en la mesa, los cuadernos mágicos Montessori', '1', 'Sigue el surco', 'El bolígrafo entra en el surco de la letra y la mano aprende el camino correcto, sin salirse de la línea.'],
      ['img/cuaderno-paso2.webp?v=1', 'El cuaderno de números abierto con los números escritos en azul, junto a los cuatro cuadernos mágicos y el bolígrafo con el agarre morado', '2', 'La tinta desaparece', 'En 15-20 minutos la tinta se va sola y la página vuelve a quedar en blanco.'],
      ['img/cuaderno-paso3.webp?v=1', 'Un niño enseña orgulloso el cuaderno a su abuela, que le aplaude, con el árbol de Navidad al fondo', '3', 'Vuelve a practicar', 'El mismo cuaderno sirve una y otra vez: un ratito cada día, sin gastar hojas.'],
    ];
    return '<section class="bloque cm-sec cm-funciona">'
      + '<span class="cm-cap">' + svg('<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>') + 'Cómo funciona</span>'
      + '<h2 class="cm-h2">Escribe, desaparece, <em>vuelta a empezar.</em></h2>'
      + '<p class="cm-lead">Las letras y los números están grabados en el papel. El niño solo tiene que seguir el camino.</p>'
      + '<ol class="cm-pasos">' + pasos.map(function (p, i) {
          return '<li class="cm-paso cm-entra" style="--i:' + i + '">'
            + '<div class="cm-paso-img"><img src="' + p[0] + '" alt="' + p[1] + '" loading="lazy" width="1000" height="1500"></div>'
            + '<div class="cm-paso-txt"><i aria-hidden="true">' + p[2] + '</i><b>' + p[3] + '</b><span>' + p[4] + '</span></div></li>';
        }).join('') + '</ol>'
      + '</section>';
  }

  /* ---- CAPÍTULO 2 · lo que viene en la caja (foto REAL del kit español, Dropi PRO 1065) ---- */
  function capituloCaixa() {
    var itens = [
      ['#2563EB', 'Alfabeto', 'las letras del abecedario'],
      ['#F59E0B', 'Números', 'los primeros números'],
      ['#EC4899', 'Matemáticas', 'primeras cuentas'],
      ['#DC2626', 'Dibujo', 'trazos y figuras'],
    ];
    return '<section class="bloque cm-sec cm-caixa">'
      + '<span class="cm-cap">' + svg('<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>') + 'Lo que viene en la caja</span>'
      + '<h2 class="cm-h2">4 cuadernos, <em>1 bolígrafo mágico.</em></h2>'
      + '<p class="cm-lead">Este es el kit que llega a casa, en español.</p>'
      + '<figure class="cm-real cm-entra"><img src="img/cuaderno-real.webp?v=1" alt="El kit completo: los cuatro cuadernos mágicos Montessori en español (Dibujo, Alfabeto, Matemáticas y Números), el bolígrafo, los recambios de tinta y el agarre morado" loading="lazy" width="800" height="819"></figure>'
      + '<ul class="cm-itens">' + itens.map(function (x, i) {
          return '<li class="cm-entra" style="--i:' + i + ';--cor:' + x[0] + '">' + svg('<path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h6M8 11h6"/>')
            + '<div><b>' + x[1] + '</b><span>' + x[2] + '</span></div></li>';
        }).join('')
      + '<li class="cm-entra cm-item-caneta" style="--i:4">' + svg('<path d="M14 4l6 6-11 11H3v-6z"/><path d="M12 6l6 6"/>')
      + '<div><b>Bolígrafo + recambios + agarre</b><span>la tinta desaparece en 15-20 min</span></div></li>'
      + '</ul>'
      + '</section>';
  }

  function armar() {
    var prod = document.getElementById('prod');
    if (!prod) return false;
    var heroFicha = prod.querySelector('.heroP'), arriba = prod.querySelector('.arriba2');
    if (!heroFicha || !arriba) return false;
    if (document.body.classList.contains('p-caderno')) return true;
    document.body.classList.add('p-caderno');

    if (!document.getElementById('cm-letras')) {
      var l = document.createElement('link');
      l.id = 'cm-letras'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700&family=Comic+Neue:wght@300;400;700&display=swap';
      document.head.appendChild(l);
    }

    /* sale el héroe de la ficha y entra el de esta página (el h1 pasa a ser el del héroe nuevo) */
    heroFicha.insertAdjacentHTML('beforebegin', heroi());
    var datos = prod.querySelector('.cm-heroi__datos');
    heroFicha.remove();

    var hijos = [].slice.call(prod.children);
    var porQue = prod.querySelector('.form-sec');
    var descripcion = prod.querySelector('section.desc');
    var oferta = prod.querySelector('.promo-sec');
    var quedan = prod.querySelector('.esc-sec');
    var compara = prod.querySelector('.cmp-sec');
    var tras = hijos[hijos.indexOf(arriba) + 1];
    if (tras && (tras.className || '').trim() !== 'bloque') tras = null;

    /* la galería repetía las fotos de los capítulos: fuera */
    ['.gal', '.miniz'].forEach(function (s) { var e = arriba.querySelector(s); if (e) e.remove(); });

    var ancla = datos;
    function pon(n) { if (!n) return; ancla.insertAdjacentElement('afterend', n); ancla = n; }
    pon(arriba); pon(tras);
    var funciona = nodo(capituloFunciona()); pon(funciona); funciona.appendChild(boton('Quiero el mío, pago al recibir'));
    var caixa = nodo(capituloCaixa()); pon(caixa); caixa.appendChild(boton('Quiero el kit completo'));
    pon(porQue); pon(descripcion); pon(oferta); pon(quedan); pon(compara);

    var flota = document.querySelector('.btn-flota');
    if (flota) flota.textContent = 'Quiero el mío';
    if (porQue) porQue.appendChild(boton('Quiero el mío, pago al recibir'));
    if (oferta) {
      var ot = oferta.querySelector('h2') || oferta.firstElementChild;
      /* 28-10 James: nada de letras dentro de la imagen; el título va en la página y cae en cascada */
      if (ot) ot.insertAdjacentHTML('afterend', '<div class="cm-promo">'
        + '<p class="cm-promo__tit cm-casc cm-entra" aria-label="4 cuadernos mágicos + bolígrafo">' + letras([['4 cuadernos'], ['mágicos', true], null, ['+ bolígrafo']], 'cm-l') + '</p>'
        + '<p class="cm-promo__sub cm-casc cm-entra" aria-label="Escribe, la tinta desaparece y vuelta a empezar">' + letras([['Escribe, la tinta desaparece y vuelta a empezar']], 'cm-l') + '</p>'
        + '<figure class="cm-foto"><img src="img/cuaderno-kit.webp?v=1" alt="Los cuatro cuadernos mágicos Montessori en abanico, con el bolígrafo, el agarre morado y los recambios" loading="lazy" width="1000" height="1500"></figure>'
        + '</div>');
    }
    if (compara) { var us = compara.querySelector('th.us'); if (us) us.textContent = 'Cuaderno mágico'; }
    return true;
  }

  /* la tinta mágica del héroe: escribe "a b c", espera, desaparece y vuelve a escribir */
  function tinta() {
    var t = document.querySelector('.cm-tinta');
    if (!t) return;
    if (QUIETO) { t.classList.add('cm-tinta--quieta'); return; }
    function ciclo() {
      t.classList.remove('cm-tinta--some', 'cm-tinta--escreve');
      void t.offsetWidth;
      t.classList.add('cm-tinta--escreve');
      setTimeout(function () { t.classList.add('cm-tinta--some'); }, 3600);
    }
    ciclo();
    setInterval(ciclo, 6400);
  }

  /* barra de avance de la lectura, amarilla como un lápiz */
  function avance() {
    if (QUIETO) return;
    var b = document.createElement('div');
    b.className = 'cm-avance'; b.setAttribute('aria-hidden', 'true');
    document.body.appendChild(b);
    var pide = false;
    function pinta() {
      pide = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      b.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, (window.scrollY || 0) / h) : 0).toFixed(3) + ')';
    }
    window.addEventListener('scroll', function () { if (!pide) { pide = true; requestAnimationFrame(pinta); } }, { passive: true });
    pinta();
  }

  /* bloques que suben suaves al llegar a ellos */
  function alLeer() {
    var ent = document.querySelectorAll('.p-caderno .cm-entra');
    if (QUIETO || !('IntersectionObserver' in window)) { ent.forEach(function (e) { e.classList.add('cm-visto'); }); return; }
    document.body.classList.add('cm-mueve');
    var obs = new IntersectionObserver(function (vs) {
      vs.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('cm-visto'); obs.unobserve(v.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    ent.forEach(function (e) { obs.observe(e); });
    /* si algo no llega a verse, a los 4 s queda todo visible */
    setTimeout(function () { ent.forEach(function (e) { e.classList.add('cm-visto'); }); }, 4000);
  }

  var intentos = 0;
  (function esperar() {
    if (armar()) { tinta(); avance(); alLeer(); return; }
    if (++intentos > 60) return;
    setTimeout(esperar, 100);
  })();
})();
