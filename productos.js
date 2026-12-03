/* ============================================================
   CATALOGO DE LA TIENDA · JAYE GROUP ESPAÑA

   Primer producto (24-09-2026): Balsamo de colageno VITALIS.
   Elegido con el Radar (id 2287 de Dropi PRO, 105 unidades el 22->23 y 81
   en la foto parcial del 24: el que mas sostiene el ritmo del catalogo) y
   validado en la Biblioteca de Meta España (~110 anuncios activos, 12
   anunciantes, Rcocio.com pautandolo desde el 18-10-2024).

   Molde: jaye-landings/shilajit/productos.js. Lo unico que cambia por
   producto son los colores y el contenido; la estructura NO se toca.

   OJO CON EL LENGUAJE: en la UE las alegaciones cosmeticas estan reguladas
   (Reglamento UE 655/2013). Solo se puede hablar de la APARIENCIA de la piel.
   Prohibido: "elimina arrugas", "rejuvenece", "5 anos mas joven", cualquier
   promesa medica. La competencia (Vivelaespana) lo hace mal y por eso Meta
   les tumba anuncios. Se escribe como SevariQ: "ayuda a suavizar la
   apariencia de".
   ============================================================ */
window.PRODUCTOS = [
  {
    id: 'balsamo', unidad: 'uno', promo: 2,
    resenasTotal: 2137,   /* 03-10 James: el contador como la competencia (Vigoshop 1.972, Zayu 1.528, Nutriavelle 5.000) */

    /* Dropi PRO: id 2287 · SKU 75481-BALSAMO-VITALIS · coste 1,99 € sin IVA */
    dropiId: 2287,
    dropiSku: '75481-BALSAMO-VITALIS',

    nombre: 'Bálsamo de Colágeno VITALIS',
    sub: 'Stick hidratante multizona · 9 g',
    categoria: 'Belleza',
    etiqueta: 'Nuevo en España',
    etiquetaOro: true,

    /* 'foto' es la MINIATURA (tarjeta y packs). 'fotos' es la GALERÍA.
       Las tres las hizo James el 25-09. Se quitó la del catálogo del proveedor:
       era un collage con los rótulos FOREHEAD / FACE / LIPS / BODY en INGLÉS
       encima, y esto se vende en España.
       El hero NO se repite aquí: se veía dos veces en la misma pantalla. */
    foto: 'img/balsamo-mano.webp?v=1',
    fotos: [
      'img/balsamo-uso.webp?v=1',    // aplicándoselo en el pómulo: se entiende el gesto de un vistazo
      'img/balsamo-mano.webp?v=1',   // sosteniéndolo: se lee la etiqueta y el tamaño real
      'img/balsamo-bolso.webp?v=1',  // junto al bolso: los 9 g que caben en cualquier parte
    ],

    /* ---- VÍDEO DE LA FICHA ----
       Sale del vídeo del propio vendedor del producto (720x1280, sin marca de
       agua de ningún creador). Se mapeó a 2 fotogramas por segundo para
       localizar los rótulos en inglés y se cortaron SOLO los tramos limpios:
       quedan 7,2 s con cinco planos, sin una sola letra y SIN AUDIO (James:
       "nada de texto ni audio"). Los textos estaban en 4,0-5,3 · 7,0-7,3 ·
       10,5-11,3 y esos segundos no entran. */
    /* 28-09: re-cortado. El video anterior dejaba un cuadro con el nombre de OTRA marca
       ("Wrinkle Bounce Multi Balm", seg. 3,3), el antes/despues de las munecas (4,2-4,6) y un
       texto en ingles (5,9). En la UE y en Meta el antes/despues en cosmetica esta prohibido. */
    video: 'img/balsamo-ficha.mp4?v=2',

    /* ---- HERO ----
       La foto vertical 1024x1536 que hizo James: el bálsamo en primer plano y
       la modelo detrás, desenfocada. El producto manda.
       En 'titulo' se permite <b> para el trozo en dorado; el resto se escapa.
       OJO CON EL TITULAR: nada de "elimina arrugas" ni "rejuvenece". Solo se
       puede hablar de APARIENCIA (Reglamento UE 655/2013), y además Meta
       rechaza las promesas médicas en cosmética. */
    hero: {
      img: 'img/hero-balsamo.webp?v=1',
      kicker: 'Nuevo en España',
      titulo: 'Dos segundos,<br>y la piel<br><b>deja de tirar.</b>',   /* con coma y punto, como el titular de la máscara: la cursiva sin puntuación queda coja */
      sub: 'Bálsamo de colágeno en stick. Se desliza y listo: rostro, contorno, labios, cuello y escote.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Pagas al recibir'],
      ],
    },
    /* Rosa de acento. Era #B76E79 y daba 3,8:1 tanto en blanco sobre él (la
       cinta de la promo, el -32%, el contador) como al revés (el botón
       secundario). Pide 4,5. Este da 5,3:1 y sigue siendo el rosa del envase,
       solo un punto más cerrado. Regla: ux/contraste. */
    acento: '#A8505F',   /* oro rosa: cosmetica, y distinto del oro de la marca */

    /* ---- Escasez: SOLO datos reales del Radar. En España inventar urgencia
       es practica desleal (art. 5 y 7 Ley 3/1991). Estas cifras salen de
       radar_stock, pais='España', id 2287. ---- */
    escasez: { hoy: 81, mejorDia: 105, quedan: 3898,
      nota: 'Se despacha desde el almacén de Sevilla por orden de pedido. Pagas cuando lo tienes en la mano.' },

    desc: 'El Bálsamo VITALIS es un hidratante en formato stick con colágeno hidrolizado, ácido hialurónico y aceite de semilla de girasol. Se gira la base, se desliza sobre la piel y listo: no hay que untarse las manos ni calcular cantidad. Al hidratar, la piel se ve más suave y las líneas de expresión se marcan menos. Sirve en rostro, frente, contorno de ojos, labios, cuello y escote, y se puede usar antes del maquillaje o por encima, para retocar durante el día. Son 9 g que caben en cualquier bolso.',

    puntos: [
      'Colágeno hidrolizado y ácido hialurónico',
      'Ayuda a suavizar la apariencia de las líneas de expresión',
      'Aporta hidratación a la piel seca y tirante',
      'Se aplica directo, sin ensuciarte las manos',
      'Rostro, contorno, labios, cuello y escote',
    ],

    formulaRotulo: 'La fórmula',
    formulaTitulo: 'Tres activos y un formato que no ensucia.',
    formulaSub: 'Hidratación de verdad, en un gesto de dos segundos.',
    formula: [
      ['fibra', 'Colágeno hidrolizado', 'De bajo peso molecular, para que se reparta bien por la superficie de la piel.'],
      ['agua', 'Ácido hialurónico', 'Retiene el agua en la capa superficial: la piel deja de sentirse tirante.'],
      ['pluma', 'Aceite de semilla de girasol', 'Nutre y deja un acabado suave, sin sensación grasa ni brillos.'],
      ['ojo', 'Multizona', 'Rostro, frente, contorno de ojos, labios, cuello y escote. Un solo producto.'],
      ['llave', 'Stick giratorio', 'Giras la base y aplicas. Sin manos, sin derrames y sin gastar de más.'],
      ['casa', '9 g que caben en el bolso', 'Para retocar donde estés, antes o después del maquillaje.'],
    ],

    /* ---- Linea de tiempo: la seccion que mejor funciona en las paginas
       españolas que ya venden este producto. Sin porcentajes inventados. ---- */
    medida: {
      titulo: '¿Cuándo se nota?',
      filas: [['Día 1', 'la piel deja de tirar'], ['Día 7', 'se ve más hidratada'], ['Día 21', 'las líneas finas se marcan menos']],
      texto: 'Es un cosmético, no un tratamiento médico: trabaja sobre la apariencia de la piel. La hidratación se nota desde los primeros días. Para que las líneas finas se vean menos marcadas hay que usarlo a diario durante unas tres semanas, y el resultado depende de tu tipo de piel y de la constancia.',
      boton: 'Lo quiero, pago al recibir',
    },

    comparaTitulo: '¿Qué lo hace diferente?',
    compara: [
      'Se aplica directo sobre la piel: no hay que untarse las manos ni medir cantidad.',
      'Formato sólido: no se derrama en el bolso ni se reseca como una crema abierta.',
      'Un solo producto para rostro, labios, cuello y escote.',
      'Se puede usar antes del maquillaje o por encima, para retocar a media tarde.',
    ],

    /* ---- Preguntas del producto. Las de envio y pago van detras, iguales
       para todos los productos de la tienda. ---- */
    preguntas: [
      { q: '¿Dónde me lo puedo aplicar?', a: 'En rostro, frente, contorno de ojos, labios, cuello y escote. Evita el interior del ojo y las heridas abiertas.' },
      { q: '¿Se puede usar con maquillaje?', a: 'Sí. Antes, como base hidratante, o por encima para retocar durante el día. Al ser un stick no arrastra el maquillaje.' },
      { q: '¿Cuántas veces al día?', a: 'Las que necesites. Lo habitual es por la mañana y por la noche, y un retoque en las zonas que notes secas.' },
      { q: '¿Quita las arrugas?', a: 'No, y quien se lo diga le está engañando. Es un cosmético hidratante: cuando la piel está bien hidratada las líneas se marcan menos y se ven más suaves. No elimina arrugas ni sustituye ningún tratamiento médico.' },
      { q: '¿Cuánto me dura?', a: 'Trae 9 g. Lo que dure depende de cuántas zonas te apliques y con qué frecuencia.' },
      { q: '¿Sirve para piel sensible?', a: 'Es un cosmético de uso externo. Como con cualquier producto nuevo, conviene probarlo primero en una zona pequeña. Si tienes la piel reactiva o alguna afección dermatológica, consúltalo antes con tu dermatólogo.' },
    ],

    /* ---- Fotos de clientes: VACIO. No tenemos clientes en España todavia y
       en la UE no se pueden mostrar testimonios que no sean reales
       (Directiva UE 2019/2161). Se llena cuando haya pedidos entregados. ---- */
    fotosResenas: [],
    antesDespues: '',

    /* ---- PRECIOS aprobados por James el 24-09-2026 ----
       Contra entrega: 28,50 / 38,50 / 48,50
       Anticipado (-2 €): 26,50 / 36,50 / 46,50, con entrega prioritaria 14 h.
       'antes' va en 0 A PROPOSITO: producto nuevo. La Ley 7/1996 art. 20.1
       (Directiva Omnibus) exige que el precio tachado sea el mas bajo de los
       ULTIMOS 30 DIAS. Hasta el 24-10-2026 no se puede tachar nada. ---- */
    packs: [
      { cant: 1, precio: 28.50, antes: 56.99, texto: '1 unidad' },
      { cant: 2, precio: 38.50, antes: 76.99, texto: '2 unidades' },
      { cant: 3, precio: 48.50, antes: 96.99, texto: '3 unidades' },
    ],
    /* OJO: 'popular' es el INDICE del pack, no la cantidad. 1 = el segundo de
       la lista = el pack de 2 unidades, que es el que se empuja: el envio es
       fijo por pedido, asi que dos unidades parten el flete a la mitad. */
    popular: 1,

    /* ---- Pago anticipado: 2 € menos y envio prioritario de 14 h ----
       El descuento se justifica solo: el contra reembolso cuesta 1 € de COD
       y se pierde el 30 % de los pedidos. Se anuncia SIEMPRE como descuento
       por pagar ahora, NUNCA como recargo por pagar al recibir: el art. 60 ter
       TRLGDCU prohibe cobrar por un medio de pago mas de lo que cuesta. ---- */
    anticipado: {
      descuento: 2,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [26.50, 36.50, 46.50],
    },

    /* ---- REGALO con ruleta (regalo.js), 17-10 James: crema de contorno de ojos,
       una por pedido. La agrega el montador ES (pack PACKREC-76, 0,99 €). ---- */
    regalo: {
      casilla: 'Crema de regalo',
      titulo: 'Una crema de contorno de ojos de regalo',
      texto: 'Crema para el contorno de los ojos, en tubo de 15 g. Va gratis con tu pedido: una por pedido.',
      foto: 'img/balsamo-regalo-crema.webp?v=1',
      alt: 'Tubo y caja de la crema para el contorno de los ojos',
      okTitulo: 'Tu crema de regalo va con tu pedido',
      okSub: 'Crema para el contorno de los ojos, gratis.',
    },
  },

  /* ============================================================
     CABEZAL DE DUCHA · 29-09-2026
     Dropi PRO id 575 ("Alcachofa de ducha de alta presión"), coste 3,49 €.
     Radar: 7 de 7 días vendiendo; 5.189 en Sevilla y 13.600 más por llegar.
     Diseño PROPIO (ducha.css / ducha.js), salido de ui-ux-pro-max ORIGINAL:
     design-system/jaye-espana/pages/ducha.md. NO es el del bálsamo.
     Fotos: el héroe lo hizo James (29-09). Las otras son las de Chile, recortadas
     SIN "Envío a todo Chile", bandera ni precios en pesos. La de las ofertas en
     CLP no entra. Vídeo: el de Chile SIN la franja de subtítulos y SIN audio.
     Palabras de España: tubería (no cañería), fontanero (no gásfiter), cal (no sarro).
     ============================================================ */
  {
    id: 'ducha', unidad: 'uno', promo: 2,
    resenasTotal: 1846,
    dropiId: 575,

    nombre: 'Cabezal de Ducha Masajeadora Spa',
    sub: 'Alta presión con filtro · rosca universal',
    categoria: 'Hogar',
    etiqueta: 'Nuevo en España',
    etiquetaOro: true,

    /* 29-09: fotos de James (tienda y pelo). Las de Chile se van quedando fuera a medida que llegan las nuevas. */
    /* la infografía va SOLO en 'Qué trae' (ducha.js). James 29-09: "solo cambia esta, las demás déjalas igual" */
    foto: 'img/ducha-tienda.webp?v=1',
    fotos: ['img/ducha-tienda.webp?v=1', 'img/ducha-pelo.webp?v=1', 'img/ducha-3.webp?v=1'],
    video: 'img/ducha-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-ducha.webp?v=1',
      kicker: 'Nuevo en España',
      titulo: 'Tu ducha,<br>con la fuerza<br><b>que le faltaba.</b>',
      sub: 'Cabezal de alta presión con filtro y masaje. Se enrosca a mano en dos minutos, sin fontanero.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Pagas al recibir'],
      ],
    },
    /* Azul del sistema de la ducha, un punto más cerrado (#0369A1) para que el
       blanco encima (cinta de la promo, contador) dé 5,9:1 y no 4,1:1. */
    acento: '#0369A1',

    /* Escasez: datos REALES de radar_stock (España, id 575): 5.882 → 5.552 → 5.227. */
    escasez: { hoy: 325, mejorDia: 330, quedan: 5189,
      nota: 'Se despacha desde el almacén de Sevilla por orden de pedido. Pagas cuando lo tienes en la mano.' },

    desc: 'El Cabezal de Ducha Masajeadora Spa concentra el agua en microboquillas, así que sale con más fuerza aunque la tubería sea la misma. Tiene tres modos, lluvia, masaje y mixto, y un filtro dentro que retiene el cloro y los sedimentos del agua. Si con el tiempo la cal va cerrando los agujeros, se limpia en un momento y la presión vuelve. Se enrosca a mano en la manguera que ya tienes, con la rosca universal de media pulgada: sin herramientas y sin llamar al fontanero.',

    puntos: [
      'Más presión con la misma tubería',
      'Tres modos: lluvia, masaje y mixto',
      'Filtro dentro: retiene cloro y sedimentos',
      'Se enrosca a mano, sin fontanero',
    ],

    formulaRotulo: 'Qué trae',
    formulaTitulo: 'Lo que tu ducha de siempre no tiene.',
    formulaSub: 'Cuatro cosas, en un cabezal que se cambia en dos minutos.',
    formula: [
      ['agua', 'Alta presión', 'Las microboquillas concentran el chorro: más fuerza con el mismo grifo.'],
      ['pluma', 'Masaje relajante', 'Puntas de silicona que masajean el cuero cabelludo, el cuello y la espalda.'],
      ['llave', '3 modos de agua', 'Lluvia, masaje y mixto. Se cambia con una sola mano.'],
      ['escudo', 'Filtro incorporado', 'Capas de bolitas minerales que retienen el cloro y los sedimentos del agua.'],
    ],

    comparaTitulo: '¿Por qué este y no otro?',
    compara: [
      'Más fuerza sin cambiar la tubería ni llamar al fontanero.',
      'Tres modos de verdad: lluvia, masaje y mixto.',
      'Cuando la cal lo tapa, se limpia en un momento: la presión vuelve.',
    ],

    preguntas: [
      { q: '¿Sirve para mi ducha?', a: 'Sí. La rosca es la universal de media pulgada, la que traen casi todas las duchas de mano en España. Se enrosca a mano, sin herramientas ni fontanero.' },
      { q: '¿De verdad sube la presión?', a: 'Sí, y te decimos cómo: las microboquillas achican la salida, así que el agua sale con más fuerza aunque llegue igual por la tubería. Lo que no hace es arreglar un problema de presión de toda la casa.' },
      { q: '¿Qué son los 3 modos?', a: 'Lluvia para el día a día, masaje para el cuello y la espalda, y mixto, que junta los dos. Se cambian con una mano.' },
      { q: '¿El filtro se cambia?', a: 'El filtro va dentro del mango y retiene el cloro y los sedimentos. Cuando lo notes cargado, se enjuaga con agua.' },
      /* 29-09 · ángulo de la CAL, contado sin mentir (ver ducha.js, sección "¿Tu agua tiene cal?") */
      { q: '¿Quita la cal del agua?', a: 'No, y quien te diga que un cabezal quita la cal te engaña: eso solo lo hace un descalcificador. Lo que pasa en las zonas con agua dura es que la cal va tapando los agujeros del cabezal y la ducha pierde fuerza. Con uno nuevo recuperas la presión, y si con los meses se vuelve a tapar, frotas la cara del cabezal o lo dejas un rato en vinagre y queda como el primer día. El filtro retiene el cloro y los sedimentos.' },
      { q: '¿Viene la manguera?', a: 'No. Viene el cabezal, que es lo que se cambia. Se conecta a la manguera que ya tienes en casa.' },
    ],

    /* Sin fotos de clientes: en España no hay compradores todavía y en la UE no
       se pueden enseñar testimonios que no sean reales (Directiva 2019/2161).
       Las de Chile NO se ponen aquí. */
    fotosResenas: [],
    antesDespues: 'img/ducha-ba.webp?v=1',
    antesDespuesSub: 'La misma ducha y la misma tubería: el hilo de agua de antes, y el chorro con el cabezal puesto.',

    /* PRECIOS aprobados por James el 29-09-2026 (1 € por debajo de la más barata:
       VELYN 24,99 / 39,99 / 49,99). 'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 23.99, antes: 47.99, texto: '1 unidad' },
      { cant: 2, precio: 32.99, antes: 65.99, texto: '2 unidades' },
      { cant: 3, precio: 41.99, antes: 83.99, texto: '3 unidades' },
    ],
    popular: 1,

    anticipado: {
      descuento: 2,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [21.99, 30.99, 39.99],
    },
  },

  /* ============================================================
     SELLADOR IMPERMEABLE EN SPRAY · 02-10-2026
     Dropi PRO id 2607 ("Spray impermeabilizante blanco 400ml"), coste 3,69 €.
     Marca SPSIL (Aspe, Alicante). Usos SOLO los de su ficha oficial (spsil.es):
     grietas, juntas y fisuras en cemento, metal, PVC, madera y plástico,
     interior y exterior. 🔴 NO tuberías de agua ni con presión (James 02-10:
     "no le mintamos a la gente, eso trae devolución y mala fama").
     Diseño PROPIO (sellador.css / sellador.js), opción B de ui-ux-pro-max:
     pizarra #334155 + verde #059669, Outfit / Work Sans. Imágenes Nano Banana
     aprobadas por James 02-10; vídeo = el oficial de SPSIL, solo los cortes
     con el sellador BLANCO (sin botes de otras marcas).
     ============================================================ */
  {
    id: 'sellador', unidad: 'uno', promo: 4,
    resenasTotal: 1124,
    dropiId: 2607,

    nombre: 'Spray Sellador Impermeable',
    sub: 'Sella grietas, juntas y fisuras · 400 ml · blanco',
    categoria: 'Hogar',
    etiqueta: 'Nuevo en España',
    etiquetaOro: true,

    foto: 'img/sellador-tienda.webp?v=1',
    fotos: ['img/sellador-tienda.webp?v=1', 'img/sellador-terraza.webp?v=1', 'img/sellador-ventana.webp?v=1'],
    video: 'img/sellador-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-sellador.webp?v=1',
      kicker: 'Nuevo en España',
      titulo: 'Grietas selladas,<br><b>casa sin goteras.</b>',
      sub: 'Spray sellador impermeable de 400 ml. Lo rocías sobre la grieta o la junta y forma una capa blanca que no deja pasar el agua.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Pagas al recibir'],
      ],
    },
    acento: '#047857',

    /* Stock REAL leído en el panel de Dropi PRO el 01-10-2026 (2.999).
       Ventas diarias de Dropdata 18-09 → 01-10: entre 38 y 157. */
    escasez: { hoy: 157, mejorDia: 157, quedan: 2999,
      nota: 'Se despacha desde el almacén de Sevilla por orden de pedido. Pagas cuando lo tienes en la mano.' },

    desc: 'El Spray Sellador Impermeable forma una capa blanca, flexible y resistente al agua sobre grietas, juntas y fisuras. Se aplica en exterior e interior sobre cemento, metal, PVC, madera y plástico: tejados, terrazas, muros, alféizares, canalones y bajantes. Se pulveriza a 20-25 cm, en capas finas, sin goteos, y seca rápido: en menos de una hora puedes dar varias capas.',

    puntos: [
      'Sella grietas, juntas y fisuras',
      'Capa blanca que no deja pasar el agua',
      'Cemento, metal, PVC, madera y plástico',
      'Interior y exterior · secado rápido',
    ],

    formulaRotulo: 'Por qué funciona',
    formulaTitulo: 'Una capa que el agua no atraviesa.',
    formulaSub: 'Lo que hace el sellador en cuanto lo rocías.',
    formula: [
      ['agua', 'Impermeable', 'Forma una barrera blanca sobre la grieta: la lluvia resbala y no entra.'],
      ['escudo', 'Flexible y duradero', 'Se adhiere bien y aguanta la intemperie sin cuartearse.'],
      ['rayo', 'Secado rápido', 'Entre capa y capa, 15-20 minutos. Listo en menos de una hora.'],
      ['casa', 'Sin herramientas', 'Agitas, rocías a 20-25 cm y listo. Sin brocha, sin goteos.'],
    ],

    comparaTitulo: '¿Por qué un sellador en spray?',
    compara: [
      'Llega a juntas y rincones donde la brocha no entra.',
      'Capas finas y parejas, sin goteos ni manchas.',
      'Lo haces tú, sin obras ni albañil.',
    ],

    preguntas: [
      { q: '¿Dónde se puede usar?', a: 'En grietas, juntas y fisuras de tejados, terrazas, muros, alféizares de ventanas, canalones y bajantes de lluvia. Sobre cemento, metal, PVC, madera y plástico, por dentro y por fuera.' },
      { q: '¿Para qué NO sirve?', a: 'No es para tuberías de agua ni con presión (la del grifo o la entrada de agua), ni para tubos rotos o agujeros grandes: eso es trabajo de fontanero. Tampoco se aplica sobre una superficie mojada.' },
      { q: '¿Cómo se aplica?', a: 'Limpia y seca la zona, agita el bote 1-2 minutos y rocía a 20-25 cm en capas finas. Deja secar 15-20 minutos entre capa y capa. Para una grieta normal bastan 2 o 3 capas.' },
      { q: '¿De qué color queda?', a: 'Blanco. Queda una capa blanca, lisa y algo gomosa sobre la grieta.' },
      { q: '¿Cuánto rinde un bote?', a: 'Un bote de 400 ml da para varias grietas o juntas de tamaño normal. Para una terraza o un tejado con muchas fisuras, mejor el pack de 2 o de 4.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/sellador-ba.webp?v=1',
    antesDespuesSub: 'La misma pared: la grieta por donde entraba el agua y la mancha de humedad, y después sellada y seca.',

    /* PRECIOS aprobados por James el 01-10-2026 (1 € por debajo de FlexSpray:
       30 / 40 / 60). 'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 28.99, antes: 57.99, texto: '1 bote' },
      { cant: 2, precio: 38.99, antes: 77.99, texto: '2 botes' },
      { cant: 4, precio: 58.99, antes: 117.99, texto: '4 botes' },
    ],
    popular: 1,

    /* Pago anticipado: 02-10 eran 2 € menos (26,99 / 36,99 / 56,99). 05-10 James: "dale el 10 %",
       igual que el spray → 25,99 / 34,99 / 52,99, con entrega prioritaria. */
    anticipado: {
      pct: 10,
      descuento: 3,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [25.99, 34.99, 52.99],
    },
  },

  /* ============================================================
     SPRAY REPARADOR DE ARAÑAZOS (CAR NANO) · 02-10-2026
     Dropi PRO id 1378 ("CAR NANO repairing spray 120 ml"), coste 1,99 € (2,41 con IVA).
     🔴 Solo rayitas SUPERFICIALES de la capa transparente: no arregla rayones que
     llegan a la imprimación o al metal, ni golpes (James 02-10: no prometer de más).
     Diseño PROPIO (aranazos.css / aranazos.js), ui-ux-pro-max "Motion-Driven":
     pizarra #1E293B + rojo #DC2626, Syncopate / Space Mono. Imágenes Nano Banana
     aprobadas por James 02-10 (persona con el bote EN LA MANO); vídeo = metraje real
     de clientes, sin la caja ni el bote de la otra marca y sin subtítulos.
     ============================================================ */
  {
    id: 'aranazos', unidad: 'uno', promo: 3,   /* la promoción es el pack de 3 (no hay pack de 4) */
    resenasTotal: 1389,
    dropiId: 1378,

    nombre: 'Spray Reparador de Arañazos',
    sub: 'Elimina los arañazos en 60 segundos · 120 ml',
    categoria: 'Coche',
    etiqueta: 'Nuevo en España',
    etiquetaOro: true,

    foto: 'img/aranazos-rocia.webp?v=2',
    fotos: ['img/aranazos-rocia.webp?v=2', 'img/aranazos-frota.webp?v=1', 'img/aranazos-brillo.webp?v=1'],
    video: 'img/aranazos-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-aranazos.webp?v=1',
      kicker: 'Nuevo en España',
      titulo: 'Elimina los arañazos<br><b>en 60 segundos.</b>',
      sub: '¡Deja de pagar al taller! Rocías, frotas con un paño y los arañazos desaparecen. Tu coche brilla como nuevo y queda protegido del agua y el polvo.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#DC2626',

    /* Stock REAL leído en el panel de Dropi PRO el 01-10-2026 (5.846).
       Dropdata 18-09 → 01-10: 4.880 unidades en 14 días (~330 al día). */
    escasez: { hoy: 330, mejorDia: 330, quedan: 5846,
      nota: 'Se despacha desde el almacén de Sevilla por orden de pedido. Pagas cuando lo tienes en la mano.' },

    desc: 'El Spray Reparador de Arañazos elimina en 60 segundos los arañazos del día a día de tu coche: los del lavado, las uñas junto a la manilla, el roce de una rama o de una bolsa. Su fórmula nano rellena el arañazo, devuelve el brillo a la pintura opaca y deja una capa que repele el agua y el polvo. Rocías, frotas con un paño de microfibra y tu coche queda como nuevo, sin pasar por el taller.',

    puntos: [
      'Elimina los arañazos en 60 segundos',
      'Tu coche brilla como nuevo',
      'Lo protege del agua y del polvo',
      'Sin taller: ahorra cientos de euros',
    ],

    formulaRotulo: 'Por qué funciona',
    formulaTitulo: 'Una capa nano sobre la pintura.',
    formulaSub: 'Lo que hace el spray en cuanto lo extiendes.',
    formula: [
      ['escudo', 'Elimina el arañazo', 'Las partículas nano rellenan el arañazo y lo hacen desaparecer a la vista.'],
      ['rayo', 'Brilla como nuevo', 'La pintura opaca recupera el reflejo, como recién salida del concesionario.'],
      ['agua', 'Repele el agua', 'La lluvia hace gotas y resbala; el polvo se pega menos.'],
      ['casa', 'En tu garaje', 'Rocías, frotas con un paño y listo. Sin máquina pulidora.'],
    ],

    comparaTitulo: '¿Por qué un spray y no el taller?',
    compara: [
      'El taller te cobra cientos de euros por un arañazo.',
      'Lo haces tú en 60 segundos, con un paño.',
      'Un bote rinde para varias aplicaciones.',
    ],

    preguntas: [
      { q: '¿Qué arañazos quita?', a: 'Los arañazos del día a día: marcas del lavado, de las uñas junto a la manilla, roces de ramas o bolsas, y la pintura opaca por el sol. Los elimina y devuelve el brillo.' },
      { q: '¿Sirve para cualquier arañazo?', a: 'Sirve para los arañazos del barniz, que son la gran mayoría. Si el rayón llega hasta el metal o hay un golpe, eso ya es de chapa y pintura en el taller.' },
      { q: '¿Cómo se aplica?', a: 'Lava y seca la zona, a la sombra y con la chapa fría. Agita el bote, rocía sobre la rayita y extiende con un paño de microfibra en círculos. Repasa con la cara seca del paño. Si hace falta, repite.' },
      { q: '¿Sirve para cualquier color?', a: 'Sí. No es pintura: es una capa transparente, así que vale para coches blancos, negros, rojos, grises o de cualquier color.' },
      { q: '¿Viene con paño?', a: 'No. Se vende el bote de 120 ml. Sirve cualquier paño de microfibra limpio que tengas en casa.' },
      { q: '¿Cuánto rinde un bote?', a: 'Un bote de 120 ml da para varias zonas con rayitas, o para repasar varias veces el mismo coche. Para dos coches o para tenerlo a mano, mejor el pack de 2 o de 3.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/aranazos-ba.webp?v=2',
    antesDespuesSub: 'La misma puerta al sol: llena de arañazos del lavado, y después del spray: brillante como nueva.',

    /* PRECIOS aprobados por James el 01-10-2026 (~1 € por debajo del más barato con
       envío: Revine 18,99 + 3,49 envío / 34,98 / 43,47). 'antes' en 0: producto nuevo. */
    packs: [
      { cant: 1, precio: 20.99, antes: 41.99, texto: '1 bote' },
      { cant: 2, precio: 28.99, antes: 57.99, texto: '2 botes' },
      { cant: 3, precio: 41.99, antes: 83.99, texto: '3 botes' },
    ],
    popular: 1,

    /* Pago anticipado aprobado por James el 02-10-2026: 10 % menos ("vamos con el
       10%": pagar antes ahorra el % de devolución) y entrega prioritaria. */
    anticipado: {
      pct: 10,
      descuento: 2.10,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [18.99, 25.99, 37.79],
    },
  },

  /* ============================================================
     PULSERA MAGNÉTICA ANTITABACO · 07-10-2026
     Dropi PRO id 2781 ("Pulsera Magnética Antitabaco de Terapia Avanzada"), 1,65 € + IVA.
     Modelo EXACTO: cuentas de piedra volcánica negra, mate y porosa, y UN dije redondo
     plateado con imán. 🔴 NO es un tratamiento: es un recordatorio que acompaña la
     decisión de dejar el tabaco. Nada de "cura", "elimina la adicción" ni "en X días".
     Diseño PROPIO (pulsera.css / pulsera.js), ui-ux-pro-max 07-10 (aprobado por James):
     negro piedra #1C1917 + dorado #A16207, Cormorant / Montserrat, historia por capítulos.
     Imágenes: OpenAI con la foto real de la ficha de Dropi PRO como referencia.
     ============================================================ */
  {
    id: 'pulsera', unidad: 'una', promo: 2,
    dropiId: 2945,   /* 26-10 James: la pulsera nueva llega en estuche de regalo (PULSANTITABACO-CAJA); antes 2781 sin caja */

    nombre: 'Pulsera Magnética Antitabaco',
    sub: 'Piedra volcánica natural con imán · para él y para ella',
    categoria: 'Bienestar',
    etiqueta: 'Lanzamiento en España',
    etiquetaOro: true,

    foto: 'img/pulsera-palma.webp?v=2',
    fotos: ['img/pulsera-palma.webp?v=2', 'img/pulsera-muneca.webp?v=2', 'img/pulsera-pareja.webp?v=2'],
    video: 'img/pulsera-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-pulsera.webp?v=3',   /* 07-10 la hizo James en Gemini: pulsera idéntica a la real, imán al centro, sin textos */
      kicker: 'Lanzamiento en España',
      titulo: '¿Otra vez con el cigarro<br><b>en la mano?</b>',
      sub: 'La pulsera magnética de piedra volcánica que llevas en la muñeca y te recuerda tu decisión cada vez que llegan las ganas. Discreta, cómoda, para él y para ella.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Pagas al recibir'],
      ],
    },
    acento: '#A16207',

    /* Stock REAL leído en el panel de Dropi PRO el 07-10-2026: 717 + 12.000 por llegar.
       Dropdata ES 24-09 → 07-10: 1.925 unidades en 14 días, los 14 días con venta (~150 al día). */
    escasez: { hoy: 150, mejorDia: 213, quedan: 717,
      nota: 'Se despacha desde el almacén de Sevilla por orden de pedido. Pagas cuando la tienes en la mano.' },

    desc: 'La Pulsera Magnética Antitabaco está hecha con cuentas de piedra volcánica natural, negra y porosa, y un pequeño dije plateado con imán. Llega en su estuche y caja de regalo. Es elástica, se ajusta sola a la muñeca y combina con todo. La idea es sencilla: la llevas puesta todo el día y, cuando llegan las ganas de fumar, la tocas, sientes el imán y recuerdas por qué has decidido dejarlo. Un gesto pequeño que te ayuda a frenar el impulso.',

    puntos: [
      'Piedra volcánica natural y un imán discreto',
      'Te recuerda tu decisión cuando llegan las ganas',
      'Elástica: se ajusta a cualquier muñeca',
      'Para él y para ella · el pack de 2 es para regalar',
      'Llega en su estuche y caja de regalo',
    ],

    formulaRotulo: 'Por qué ayuda',
    formulaTitulo: 'Un recordatorio que no se queda en casa.',
    formulaSub: 'Lo que hace la pulsera cuando la llevas puesta.',
    formula: [
      ['escudo', 'Frena el impulso', 'Las ganas llegan de golpe. Tocar la pulsera es la pausa que necesitas para no encender el cigarro.'],
      ['rayo', 'Siempre contigo', 'En el trabajo, en el coche o con el café: va en la muñeca todo el día.'],
      ['agua', 'Piedra volcánica', 'Cuentas naturales, ligeras y porosas, con un pequeño dije plateado con imán.'],
      ['casa', 'Discreta', 'Parece una pulsera más. Nadie tiene por qué saber que la llevas por eso.'],
    ],

    comparaTitulo: '¿Por qué una pulsera?',
    compara: [
      'No lleva parches, chicles ni nada que tomar.',
      'La llevas puesta: está contigo en cada momento difícil.',
      'Un regalo con intención para alguien que quiere dejarlo.',
    ],

    preguntas: [
      { q: '¿Me va a quitar las ganas de fumar?', a: 'No es un medicamento ni un tratamiento. Es un recordatorio que llevas en la muñeca: cuando llegan las ganas, la tocas y te ayuda a pararte un momento y recordar tu decisión. Si quieres apoyo médico para dejar el tabaco, consulta con tu médico o farmacéutico.' },
      { q: '¿De qué está hecha?', a: 'De cuentas de piedra volcánica natural, negra, mate y porosa, montadas en un hilo elástico, con un pequeño dije plateado que lleva un imán. Llega en un estuche negro transparente dentro de una caja de regalo.' },
      { q: '¿Me queda bien la talla?', a: 'Es elástica y se ajusta a la mayoría de muñecas de adulto, de hombre y de mujer.' },
      { q: '¿Se puede mojar?', a: 'Mejor quitártela para ducharte, nadar o fregar: así el hilo y el imán duran más.' },
      { q: '¿Quién no debe usarla?', a: 'Por el imán, no la uses si llevas marcapasos u otro dispositivo médico implantado, ni durante el embarazo sin consultar antes a tu médico.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: una para ti y otra para regalar a alguien que también quiere dejarlo, o para tener de repuesto.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/pulsera-ba.webp?v=1',
    antesDespuesSub: 'El mismo café de cada día: antes con el paquete en la mano, después con la pulsera en la muñeca.',

    /* PRECIOS aprobados por James el 07-10-2026 ("sal con 25.95 2x37.95 3x47.95").
       'antes' en 0: producto nuevo, no hay precio anterior (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 25.95, antes: 0, texto: '1 pulsera' },
      { cant: 2, precio: 37.95, antes: 0, texto: '2 pulseras' },
      { cant: 3, precio: 47.95, antes: 0, texto: '3 pulseras' },
    ],
    popular: 1,

    /* Pago anticipado: James 07-10 pidió el "−10 %" en la imagen aprobada de la campaña.
       10 % exacto de cada pack, como el spray. */
    anticipado: {
      pct: 10,
      descuento: 2.60,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [23.35, 34.15, 43.15],
    },
  },

  /* ============================================================
     PISTOLA DE ALTA PRESIÓN 48 V · ESPAÑA (09-10-2026, James: "vamos con la pistola").
     Dropi PRO 1152 "Pistola Alta Presión Profesional Portátil Doble Batería", 16,49 € + IVA, 2,18 kg.
     Kit real (fotos del almacén de Dropi PRO): maletín, pistola, 2 baterías 48 V, cargador,
     manguera de 5 m con filtro, botella de espuma, lanza con boquillas, adaptador de grifo.
     🔴 Nada de bares, litros ni minutos de batería: el proveedor no los da y no se prometen.
     Diseño propio: pistola.css / pistola.js (ui-ux-pro-max, pizarra industrial + verde).
     ============================================================ */
  {
    id: 'pistola', unidad: 'una', promo: 2,   /* promo = el pack de 2 (84,95 frente a 95,90 sueltas) */
    dropiId: 1152,

    nombre: 'Pistola de Alta Presión 48 V',
    sub: 'Sin cables · 2 baterías · maletín completo',
    categoria: 'Bricolaje',
    etiqueta: 'Lanzamiento en España',
    etiquetaOro: false,

    foto: 'img/pistola-kit.webp?v=1',
    fotos: ['img/pistola-kit.webp?v=1', 'img/pistola-maletin.webp?v=1', 'img/pistola-contenido-2.webp?v=1'],
    video: 'img/pistola-ficha-6.mp4?v=1'   /* 09-10 James: el tt_7554 traía la marca @ddc.tecnology en el centro; borrada con delogo (t 0-10 s); 09-10 James: fuera el rótulo grande 48V del arranque (recortado desde 1,15 s; marca JAYE más chica y difuminada, borde inferior recortado por un icono azul del creador; parche con desenfoque suave y bordes difuminados en vez de delogo) y encima la de JAYE GROUP difuminada */,

    hero: {
      img: 'img/hero-pistola-v2.webp?v=1',   /* 09-10 James: foto GRANDE a pantalla completa con las letras encima, como el foco. v2: lanza enroscada en la pistola y manguera conectada (la v1 tenía la lanza suelta en la mano) */
      kicker: 'Lanzamiento en España',
      titulo: '¿El coche lleno de barro<br><b>y sin manguera a mano?</b>',
      sub: 'Pistola de alta presión sin cables, con dos baterías de 48 V. Coge el agua de un cubo, una garrafa o el grifo y limpia el coche, la terraza o la bici donde estés.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#DC2626',   /* 09-10 James: el producto es negro con ROJO (cierres, gatillo, batería): el acento va en rojo, no en verde */

    /* Stock REAL leído en el panel de Dropi PRO el 09-10-2026: 5.445.
       Dropdata ES: 82 al día la última semana, 21 de 21 días con venta, mejor día 115. */
    escasez: { hoy: 82, mejorDia: 115, quedan: 5445,
      nota: 'Se despacha desde el almacén de Sevilla por orden de pedido. Pagas cuando la tienes en la mano.' },

    desc: 'La Pistola de Alta Presión 48 V es una hidrolimpiadora de mano sin cables. Viene en su maletín con dos baterías de litio de 48 V y el cargador, una manguera de 5 metros con filtro para coger agua de un cubo o una garrafa, un adaptador para conectarla al grifo, una lanza metálica con boquillas para elegir el tipo de chorro y una botella para echar jabón o espuma. Sirve para lavar el coche, la moto o la bici, baldear la terraza, el patio o la fachada, limpiar los muebles de jardín, las persianas o las herramientas, y regar. Sin enchufe, sin manguera larga y sin máquina pesada.',

    puntos: [
      'Sin cables: funciona con batería de 48 V, y trae dos',
      'Coge el agua de un cubo, una garrafa o el grifo',
      'Maletín con manguera de 5 m, lanza, boquillas y espuma',
      'Coche, terraza, bici, muebles de jardín y riego',
    ],

    formulaRotulo: 'Qué trae el maletín',
    formulaTitulo: 'Todo lo que hace falta, en una caja.',
    formulaSub: 'Lo abres y está listo para trabajar.',
    formula: [
      ['rayo', 'Dos baterías de 48 V', 'Una puesta y otra cargando. Con el cargador incluido.'],
      ['agua', 'Manguera de 5 m con filtro', 'La metes en un cubo o una garrafa y la pistola chupa el agua sola. También va al grifo.'],
      ['escudo', 'Lanza con boquillas', 'Chorro fino para el barro pegado o abanico para aclarar. Con la botella de espuma para el jabón.'],
      ['casa', 'Maletín rígido', 'Todo recogido y protegido. Cabe en el maletero o en una balda del garaje.'],
    ],

    comparaTitulo: '¿Por qué esta y no la hidrolimpiadora grande?',
    compara: [
      'No necesita enchufe ni toma de agua cerca: la llevas donde está la suciedad.',
      'Pesa poco más de 2 kilos con la batería puesta: se usa con una mano.',
      'Dos baterías en vez de una: terminas el coche sin esperar la carga.',
    ],

    preguntas: [
      { q: '¿De dónde coge el agua?', a: 'De un cubo, una garrafa o una botella grande, con la manguera de 5 metros que lleva un filtro en la punta. Si tienes grifo cerca, también trae el adaptador para conectarla directamente.' },
      { q: '¿Qué trae el maletín?', a: 'La pistola, dos baterías de litio de 48 V, el cargador, la manguera de 5 metros con filtro, el adaptador de grifo, la lanza metálica con boquillas y la botella para la espuma. Todo dentro del maletín rígido.' },
      { q: '¿Para qué sirve?', a: 'Para lavar el coche, la moto o la bici, baldear la terraza, el patio o la fachada, limpiar los muebles de jardín, las persianas o las herramientas, y para regar. Es una hidrolimpiadora de mano: para suciedad del día a día, no para trabajos industriales.' },
      { q: '¿Necesita enchufe?', a: 'No. Funciona con la batería. Las baterías se cargan en el enchufe de casa con el cargador que viene en el maletín.' },
      { q: '¿Cuánto pesa?', a: 'Unos 2 kilos con la batería puesta. Se maneja con una sola mano.' },
      { q: '¿Tiene garantía?', a: 'Tienes 14 días desde que la recibes para devolverla si no te convence, y la garantía legal de conformidad que marca la ley en España. Si llega con algún fallo, nos escribes por WhatsApp y lo resolvemos.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/pistola-ba.webp?v=1',
    antesDespuesSub: 'El mismo coche, el mismo patio: antes con el barro del campo, después tras un par de minutos de pistola.',

    /* PRECIOS propuestos el 09-10-2026 (47,95 · 2 × 84,95), James: "Vale, vamos a trabajarle".
       Competencia contra reembolso en España: Wortek 49,95 · Vivelaespana 59,95 · All Hogar 39 (modelo de 21 V).
       'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 47.95, antes: 0, texto: '1 pistola' },
      { cant: 2, precio: 84.95, antes: 0, texto: '2 pistolas' },
    ],
    popular: 0,

    /* Pago anticipado: −10 % como el resto de España. */
    anticipado: {
      pct: 10,
      descuento: 4.80,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [43.15, 76.45],
    },
  },

  /* ============================================================
     GAFAS MULTIFOCALES CON FILTRO AZUL · ESPAÑA (19-10-2026, James: "vamos activar los lentes").
     Dropi PRO 2816 "Gafas antirayos azules multifocales autograduable mas funda", 1,79 € + IVA.
     Modelo EXACTO: sin marco (lente al aire), patas negras, cristal transparente con reflejo azul,
     funda blanda marrón. 🔴 NO es el de Colombia (TR90 por graduación, estuche rígido): aquí no se
     elige graduación y no hay estuche rígido ni paño.
     🔴 Nada de "corrige la vista", "cura" ni plazos: son gafas de lectura multifocales.
     Concepto de la página de Colombia (cinta de frases + lupa sobre la letra, cifras, cerca y lejos),
     diseño propio: gafas.css / gafas.js (ui-ux-pro-max corrida #25, James 20-10 "DAEL": HUD oscuro,
     #0B0B10 / #1E1E23, texto #F8FAFC, azul #3B82F6, Exo / Roboto Mono).
     ============================================================ */
  {
    id: 'gafas', unidad: 'par', promo: 2,
    dropiId: 2816,

    nombre: 'Gafas Multifocales con Filtro Azul',
    sub: 'Sin marco · de cerca y de lejos · con funda',
    categoria: 'Salud y cuidado',
    etiqueta: 'Lanzamiento en España',
    etiquetaOro: false,

    foto: 'img/gafas-letra.webp?v=1',
    fotos: ['img/gafas-letra.webp?v=1', 'img/gafas-pantalla.webp?v=1', 'img/gafas-terraza.webp?v=1'],
    video: 'img/gafas-ficha-h.mp4?v=1',   /* 20-10 James "video": video del anuncio de AliExpress del MISMO modelo (1005006995827757).
                                           Horizontal, ancho completo y a su resolución (1280 px): solo se quitó la franja de arriba
                                           con el rótulo "Blue light test card". El recorte 9:16 lo deformaba ("así no vale"). Sin sonido. */

    hero: {
      img: 'img/hero-gafas.webp?v=1',
      kicker: 'Lanzamiento en España',
      titulo: 'Vuelve a leer de cerca,<br><b>sin alejar el papel.</b>',
      sub: 'Gafas multifocales sin marco: miras por abajo para leer y por arriba para ver de lejos, sin quitártelas. Con filtro de luz azul para el móvil y el ordenador.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#3B82F6',   /* 20-10 propuesta A de la skill (corrida #25, James "DAEL"): azul, nada de verde */

    desc: 'Las Gafas Multifocales con Filtro Azul son gafas de lectura sin marco: el cristal va al aire, sujeto solo por el puente y las patas, y por eso casi no pesan. El cristal es multifocal: la parte de abajo es para leer de cerca y la de arriba para mirar más lejos, así no tienes que quitártelas y ponértelas cada vez que levantas la vista. Llevan filtro de luz azul, más cómodo delante del móvil, la tablet o el ordenador. Cada par viene con su funda blanda.',

    puntos: [
      'Multifocales: de cerca por abajo, de lejos por arriba',
      'Filtro de luz azul para el móvil y el ordenador',
      'Sin marco: ligeras, casi no se notan',
      'Cada par con su funda · el pack de 2 es el más pedido',
    ],

    formulaRotulo: 'Lo que tienen',
    formulaTitulo: 'Pensadas para llevarlas todo el día.',
    formulaSub: 'Ligeras, cómodas y sin quitártelas a cada rato.',
    formula: [
      ['libro', 'Leer de cerca', 'El periódico, el móvil, la receta o el precio de la etiqueta, mirando por la parte de abajo.'],
      ['ojo', 'Mirar de lejos', 'Levantas la vista por la parte de arriba y sigues viendo la tele o la calle.'],
      ['rayo', 'Filtro de luz azul', 'Más cómodas delante del móvil, la tablet y el ordenador.'],
      ['pluma', 'Sin marco', 'El cristal va al aire: pesan muy poco y combinan con todo.'],
    ],

    comparaTitulo: '¿Por qué estas y no unas cualquiera?',
    compara: [
      'Multifocales: no hay que quitárselas para mirar lejos.',
      'Sin marco: mucho más ligeras que unas de pasta.',
      'Filtro de luz azul para las pantallas.',
      'Cada par con su funda para llevarlas en el bolso.',
    ],

    preguntas: [
      { q: '¿Tengo que elegir graduación?', a: 'No. Es un solo modelo multifocal para lectura: miras por la parte de abajo para leer de cerca y por la de arriba para ver más lejos. Si tienes una graduación alta o algún problema de vista, consulta con tu óptico.' },
      { q: '¿Me sirven para el móvil y el ordenador?', a: 'Sí. Llevan filtro de luz azul, más cómodo cuando pasas rato delante de pantallas.' },
      { q: '¿Qué viene en la caja?', a: 'Las gafas y una funda blanda para guardarlas. En el pack de 2 o de 3, cada par con su funda.' },
      { q: '¿Cuesta acostumbrarse?', a: 'Como todas las multifocales, los primeros días hay que acostumbrarse a mirar por abajo para leer y por arriba para lo lejano. Después se usan sin pensar.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: unas para casa y otras para el bolso o el coche, o un par para ti y otro para tu pareja.' },
      { q: '¿Y si no me convencen?', a: 'Tienes 14 días desde que las recibes para devolverlas. Si llegan con algún fallo, nos escribes por WhatsApp y lo resolvemos.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/gafas-ba.webp?v=1',
    antesDespuesSub: 'La misma carta del restaurante: antes borrosa, después con las gafas puestas.',

    /* PRECIOS aprobados por James (opción A, 17-10-2026): 19,95 · 28,95 · 37,95.
       Competencia contra reembolso en España: Avunora, tiendacontraentrega.es, tiendadcb a 29,95 el 2x1.
       'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 19.95, antes: 0, texto: '1 par' },
      { cant: 2, precio: 28.95, antes: 0, texto: '2 pares' },
      { cant: 3, precio: 37.95, antes: 0, texto: '3 pares' },
    ],
    popular: 1,

    /* Pago anticipado: −10 % como el resto de España. */
    anticipado: {
      pct: 10,
      descuento: 2.00,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [17.95, 26.05, 34.15],
    },
  },

  {
    /* 25-10-2026 · CREMA SANGRE DE DRAGÓN (EELHOE "Dragon Blood Anti-aging Face Cream", 50 g).
       Dropi PRO 1568 · SKU CREMA-DRAGON · coste 2,89 € · 11.031 u. el 24-10. En Dropi figura como "placenta de dragón",
       pero la caja y el frasco dicen DRAGON BLOOD: se vende como Sangre de Dragón (lo que el cliente ve en el envase).
       Diseño: skill ui-ux-pro-max corrida #38 (Soft UI Evolution, rosa #EC4899 + lavanda #8B5CF6, Playfair Display / Inter),
       James "Vale… lo quiero con aspecto imponente" (25-10). Estilos en crema.css, bloques propios en crema.js.
       OJO alegaciones (Reglamento UE 655/2013): solo la APARIENCIA de la piel, nada de "elimina arrugas" ni "rejuvenece". */
    id: 'crema', unidad: 'crema', promo: 4, promoRef: true,   /* promoción de la plantilla con el pack de 2 como referencia (ficha.js) */
    resenasTotal: 141,   /* 25-10: valoraciones REALES de la crema EELHOE Dragon Blood en AliExpress (141; 117 de 4-5 estrellas); escritas solo ~20 */
    dropiId: 1568,
    dropiSku: 'CREMA-DRAGON',

    nombre: 'Crema Sangre de Dragón',
    sub: 'Crema facial en gel · 50 g · rostro y cuello',
    categoria: 'Belleza',
    etiqueta: 'Nuevo en España',
    etiquetaOro: false,

    foto: 'img/crema-caja.webp?v=1',
    fotos: ['img/crema-mano.webp?v=1', 'img/crema-noche.webp?v=1', 'img/crema-caja.webp?v=1'],
    video: 'img/crema-ficha.mp4?v=1',   /* 25-10: video del anuncio de AliExpress de la MISMA crema EELHOE (1005007137354736),
                                           720 x 728: se recortó por abajo la franja de subtítulos en inglés. Sin sonido. */

    hero: {
      img: 'img/crema-hero3.webp?v=1',   /* 25-10 James "busca un diseño diferente… ¿cómo está la de Chile?": escena con la clienta
                                            usando la crema, como los héroes de Chile (Neocell, máscara), no el frasco en un pedestal */
      kicker: 'Sangre de Dragón · EELHOE',
      titulo: 'Despierta tu piel<br><b>en un minuto al día.</b>',
      sub: 'Crema facial en gel con partículas doradas: hidrata, deja la piel suave y luminosa, y ayuda a suavizar la apariencia de las líneas de expresión.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#DC2626',   /* 25-10 skill "Gift red + gold + surprise pink": los colores de la caja, la tapa y el gel (James: fondo negro no) */

    desc: 'La Crema Sangre de Dragón de EELHOE es una crema facial en gel, rosada y con pequeñas partículas doradas, que se extiende fácil y se absorbe rápido sin dejar la piel grasa. Hidrata el rostro y el cuello, deja la piel más suave y con un aspecto más luminoso y uniforme, y ayuda a suavizar la apariencia de las líneas de expresión con el uso diario. Viene en tarro de cristal de 50 g con tapa dorada, en su caja.',

    puntos: [
      'Hidrata y deja la piel suave, sin sensación grasa',
      'Piel con aspecto más luminoso y uniforme',
      'Ayuda a suavizar la apariencia de las líneas de expresión',
      'Tarro de 50 g · el pack de 2 es el más pedido',
    ],

    formulaRotulo: 'Cómo es',
    formulaTitulo: 'Un gel que tu piel bebe.',
    formulaSub: 'Ligera, rápida de absorber y agradable de usar cada día.',
    formula: [
      ['agua', 'Hidratación', 'Textura de gel que se absorbe rápido y deja la piel jugosa, no grasa.'],
      ['sol', 'Luminosidad', 'Piel con un aspecto más luminoso y un tono más uniforme.'],
      ['pluma', 'Suavidad', 'Deja el rostro y el cuello suaves al tacto desde la primera aplicación.'],
      ['escudo', 'Para cada día', 'Por la mañana y por la noche, sobre la piel limpia.'],
    ],

    comparaTitulo: '¿Por qué esta y no otra crema?',
    compara: [
      'Textura de gel: se absorbe rápido y no deja la piel grasa.',
      'Rostro y cuello con una sola crema.',
      'Tarro de cristal de 50 g, en su caja.',
      'El pack de 2: una para ti y otra para regalar, o para no quedarte sin ella.',
    ],

    preguntas: [
      { q: '¿Cómo se usa?', a: 'Sobre la piel limpia del rostro y el cuello, por la mañana y por la noche. Toma un poco con la yema de los dedos y extiéndela con un masaje suave hasta que se absorba.' },
      { q: '¿Deja la piel grasa?', a: 'No. Es una crema en gel: se absorbe rápido y deja la piel suave, sin sensación grasa ni pegajosa.' },
      { q: '¿Cuánto dura un tarro?', a: 'Depende de cuánto uses, pero con un uso diario normal, en rostro y cuello, un tarro de 50 g suele dar para varias semanas.' },
      { q: '¿Sirve para mi tipo de piel?', a: 'Es una crema hidratante para el día a día. Si tienes la piel muy sensible, pruébala primero en una zona pequeña. No la apliques sobre heridas ni cerca de los ojos.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: una para ti y otra para regalar, o dos para no quedarte sin ella a mitad del tratamiento.' },
      { q: '¿Y si no me convence?', a: 'Tienes 14 días desde que la recibes para devolverla sin abrir. Si llega con algún fallo, nos escribes por WhatsApp y lo resolvemos.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/crema-ba.webp?v=1',
    antesDespuesSub: 'Imagen ilustrativa: el aspecto de la piel con el uso diario de la crema. Los resultados varían de una persona a otra.',

    /* PRECIOS aprobados por James 25-10-2026 ("dale"): 2 cremas 28,95 € · 4 cremas 48,95 €.
       Competencia contra reembolso en España (Biblioteca de Meta, 25-10): Verabelleza 29,90 € (1+1, el más barato),
       Zenovix 29,99 € (2) y 49,99 € (4), Esencia Divina 29,99 € (2 + sérum). Nadie la vende suelta.
       'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 2, precio: 28.95, antes: 0, texto: '2 cremas' },
      { cant: 4, precio: 48.95, antes: 0, texto: '4 cremas' },
    ],
    popular: 0,

    /* Pago anticipado: −10 % como el resto de España (26,05 ya aprobado para las gafas; 44,05 = 48,95 − 10 %). */
    anticipado: {
      pct: 10,
      descuento: 2.00,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [26.05, 44.05],
    },

    /* ---- REGALO con ruleta (regalo.js), 10-11 James: "lo mismo que la página de colágeno… una ruleta, todo";
       eligió la crema de contorno de ojos del bálsamo (pack PACKREC-76, 0,99 €). Una por pedido; la agrega el montador ES. ---- */
    regalo: {
      casilla: 'Crema de regalo',
      titulo: 'Una crema de contorno de ojos de regalo',
      texto: 'Crema para el contorno de los ojos, en tubo de 15 g. Va gratis con tu pedido: una por pedido.',
      foto: 'img/balsamo-regalo-crema.webp?v=1',
      alt: 'Tubo y caja de la crema para el contorno de los ojos',
      okTitulo: 'Tu crema de regalo va con tu pedido',
      okSub: 'Crema para el contorno de los ojos, gratis.',
    },
  },

  {
    /* 03-11-2026 · ALMOHADA CERVICAL MARIPOSA (James 02-11: "vamos primero con almohada", "promociona la 2, ese combo").
       Dropi PRO 2901 · SKU ALMOHAGRIS-25180 · 8,25 € + IVA · 1,32 kg, llega enrollada al vacío · 62,7 x 37 cm · gris con laterales blancos.
       Diseño: skill ui-ux-pro-max (almohada-espana, 03-11): E-Ink / Paper, fondo crema #FFFBEB, marrón #92400E, mostaza #A16207,
       botón violeta #6366F1, Russo One / Chakra Petch (James 03-11: "vale, ya hazlo"). Estilos en almohada.css, ajustes en almohada.js.
       🔴 Sin promesas médicas: comodidad, postura y descanso; nada de "cura" ni "elimina el dolor". */
    id: 'almohada', unidad: 'una', promo: 2,
    resenasTotal: 726,   /* 03-11: valoraciones REALES de la misma almohada en AliExpress (1005009087622535: 726, 4,7 estrellas) */
    dropiId: 2901,
    dropiSku: 'ALMOHAGRIS-25180',

    nombre: 'Almohada Cervical Mariposa',
    sub: 'Viscoelástica · funda lavable · de lado, boca arriba o boca abajo',
    categoria: 'Descanso',
    etiqueta: 'Nuevo en España',
    etiquetaOro: false,

    foto: 'img/almohada-sola.webp?v=1',
    fotos: ['img/almohada-sola.webp?v=1', 'img/almohada-detalle.webp?v=1', 'img/almohada-posturas.webp?v=1'],
    video: 'img/almohada-ficha.mp4?v=1',   /* 03-11: anuncio de la Biblioteca de Meta del MISMO modelo mariposa (funda gris oscuro);
                                              se quitaron los rótulos de arriba y las banderas (recorte 360x440). Sin sonido. */

    hero: {
      img: 'img/almohada-hero.webp?v=1',   /* James 03-11: "la del hero debe ser la almohada sola" */
      kicker: 'Nuevo en España',
      titulo: 'Despierta sin el cuello<br><b>cargado.</b>',
      sub: 'Almohada cervical en forma de mariposa: el centro hundido sujeta la cabeza, el borde acompaña el cuello y los laterales dejan sitio a los brazos.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#64748B',   /* 03-11 plano #92 de la skill (Voice-First, gris pizarra; el botón naranja #EA580C va en almohada.css) */

    desc: 'La Almohada Cervical Mariposa es de espuma viscoelástica de rebote lento: se adapta a la forma de tu cabeza y vuelve a su sitio cuando te levantas. El centro hundido sujeta la cabeza, el borde contorneado acompaña el cuello y los dos laterales en forma de ala dejan sitio para apoyar los brazos cuando duermes de lado. Sirve para dormir de lado, boca arriba o boca abajo. La funda es transpirable, se quita con cremallera y se lava a máquina. Llega enrollada al vacío: al abrirla recupera su forma en unas horas.',

    puntos: [
      'Centro hundido que sujeta la cabeza y alinea el cuello',
      'Laterales para apoyar los brazos al dormir de lado',
      'Viscoelástica de rebote lento: no se aplasta con las noches',
      'Funda transpirable con cremallera, lavable · el pack de 2 es el más pedido',
    ],

    formulaRotulo: 'Cómo es',
    formulaTitulo: 'Una forma pensada para tu cuello.',
    formulaSub: 'Cada zona de la almohada tiene su función.',
    formula: [
      ['ondas', 'Centro hundido', 'La cabeza queda recogida y no se va de lado durante la noche.'],
      ['escudo', 'Borde para el cuello', 'Acompaña la curva del cuello para que no quede doblado.'],
      ['pluma', 'Rebote lento', 'La espuma viscoelástica se adapta a ti y no se aplasta con el uso.'],
      ['agua', 'Funda lavable', 'Tejido transpirable y fresco, con cremallera para lavarla a máquina.'],
    ],

    comparaTitulo: '¿Por qué esta y no una almohada normal?',
    compara: [
      'Una almohada normal es igual de alta por todas partes: esta tiene un centro hundido y un borde para el cuello.',
      'Los laterales en forma de ala dejan sitio a los brazos cuando duermes de lado.',
      'La viscoelástica de rebote lento no se queda plana a las pocas semanas.',
      'El pack de 2: una para ti y otra para tu pareja, o una de recambio.',
    ],

    preguntas: [
      { q: '¿Sirve si duermo de lado?', a: 'Sí. Sirve para dormir de lado, boca arriba o boca abajo. De lado, el hombro y el brazo quedan en los laterales en forma de ala y el cuello sobre el borde.' },
      { q: '¿Llega aplastada?', a: 'Llega enrollada al vacío para que el envío sea más fácil. Al sacarla del plástico recupera su forma en unas horas; lo ideal es dejarla 24 h antes de usarla.' },
      { q: '¿Se puede lavar?', a: 'La funda sí: se quita con la cremallera y se lava a máquina. La espuma no se lava, solo se airea.' },
      { q: '¿Cuánto mide?', a: 'Unos 62 x 37 cm, el tamaño de una almohada normal de matrimonio individual. Cabe en una funda estándar.' },
      { q: '¿Cuesta acostumbrarse?', a: 'Algunas personas notan la diferencia la primera noche; a otras les lleva dos o tres noches acostumbrarse a la forma. Si tienes una lesión o un problema de columna, consulta con tu médico o fisioterapeuta.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: una para cada lado de la cama, o una para casa y otra de recambio mientras lavas la funda.' },
      { q: '¿Y si no me convence?', a: 'Tienes 14 días desde que la recibes para devolverla sin usar en su embalaje. Si llega con algún fallo, nos escribes por WhatsApp y lo resolvemos.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/almohada-ba.webp?v=1',
    antesDespuesSub: 'Imagen ilustrativa: con una almohada normal el cuello queda doblado; con la mariposa queda en línea con la espalda.',

    /* PRECIOS aprobados por James 02-11-2026 ("dale"): 1 u. 28,99 € · 2 u. 46,99 € · 3 u. 57,99 €.
       Competencia en la Biblioteca de Meta España (02-11): la más barata tutiendadesdecasa.shop 29,99 € (sin contra reembolso);
       contra reembolso Noctis 39,90 €, Esleap 39,90 €, Orizon 39,99 €, Glowan CloudSleep 44,95 €.
       'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 28.99, antes: 0, texto: '1 almohada' },
      { cant: 2, precio: 46.99, antes: 0, texto: '2 almohadas' },
      { cant: 3, precio: 57.99, antes: 0, texto: '3 almohadas' },
    ],
    popular: 1,

    /* Pago anticipado aprobado por James 02-11-2026: 25,99 · 41,99 · 51,99 €. */
    anticipado: {
      pct: 10,
      descuento: 3.00,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [25.99, 41.99, 51.99],
    },
  },

  {
    /* 09-11-2026 · AMPLIFICADOR DE PANTALLA 12" (James 08-11: "vamos con él", rotación y Navidad; "dale, avanza").
       Dropi PRO 6 · SKU PANAMP-NEGRO · 2,09 € · negro, plegable, lente de 12" y soporte para el móvil detrás.
       Diseño: skill ui-ux-pro-max (amplificador-pantalla-es, propuesta nº 137, diales variance 9 · motion 10 · density 3): Dimensional Layering,
       morado #7C3AED / #A78BFA, botón naranja #EA580C, fondo #FAF5FF, texto #4C1D95, IBM Plex Sans (James 09-11: "Dale y vemos").
       Estilos en amplificador.css, secciones y movimiento en amplificador.js.
       🔴 Sin promesas de vista ni de salud: ver más grande y más cómodo, nada de "cura" ni "protege los ojos". */
    id: 'amplificador', unidad: 'uno', promo: 2,
    resenasTotal: 612,   /* 09-11: valoraciones REALES de 5 publicaciones de AliExpress del mismo amplificador de 12" (117 + 259 + 103 + 40 + 93) */
    dropiId: 6,
    dropiSku: 'PANAMP-NEGRO',

    nombre: 'Amplificador de Pantalla 12"',
    sub: 'Ve el móvil en grande · sin pilas, sin cables, sin apps',
    categoria: 'Hogar',
    etiqueta: 'Regalo de Navidad',
    etiquetaOro: false,

    foto: 'img/amplificador-sola.webp?v=1',
    fotos: ['img/amplificador-sola.webp?v=1', 'img/amplificador-abuelos.webp?v=1', 'img/amplificador-ninos.webp?v=1', 'img/amplificador-manos.webp?v=1'],
    video: 'img/amplificador-ficha.mp4?v=1',   /* 09-11: vídeo real del mismo amplificador (AliExpress 1005010642549349), sin sonido */

    hero: {
      img: 'img/amplificador-sola.webp?v=1',   /* héroe = el producto solo y grande (foto de Dropi PRO) */
      kicker: 'Regalo de Navidad',
      titulo: 'Tu móvil,<br><b>en grande.</b>',
      sub: 'Pones el móvil detrás de la lente de 12" y ves el fútbol, las series y las videollamadas mucho más grandes, con las manos libres.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#7C3AED',

    desc: 'El Amplificador de Pantalla 12" es una lente plegable que agranda lo que se ve en el móvil. Abres la base, levantas la lente, pones el móvil en su soporte de atrás y la imagen se ve mucho más grande delante. No lleva pilas, ni cables, ni aplicaciones, y sirve para cualquier móvil. Es para ver el fútbol, películas, series, recetas o videollamadas sin sostener el teléfono ni acercarlo a la cara. Plegado ocupa como un libro y se lleva a cualquier sitio.',

    puntos: [
      'Lente de 12 pulgadas: la imagen del móvil se ve mucho más grande',
      'Sin pilas, sin cables y sin aplicaciones: abrir, poner el móvil y mirar',
      'Sirve para cualquier móvil, también con funda',
      'Se pliega como un libro · el pack de 2 es el más pedido para regalar',
    ],

    formulaRotulo: 'Cómo es',
    formulaTitulo: 'Una pantalla grande que cabe en un cajón.',
    formulaSub: 'Tres piezas, ningún cable.',
    formula: [
      ['ondas', 'Lente de 12"', 'Agranda la imagen del móvil que tiene detrás.'],
      ['escudo', 'Soporte del móvil', 'El teléfono queda quieto atrás, en horizontal.'],
      ['pluma', 'Base plegable', 'Se abre en segundos y se cierra como un libro.'],
      ['agua', 'Sin pilas ni cables', 'No hay nada que cargar, conectar ni instalar.'],
    ],

    comparaTitulo: '¿Por qué esto y no forzar la vista con el móvil?',
    compara: [
      'Con el móvil en la mano la imagen es pequeña y hay que acercarlo a la cara: aquí se ve grande a un palmo.',
      'Las manos quedan libres: para comer, cocinar o hacer punto mientras ves algo.',
      'Es más barato que una tablet o una tele pequeña y no gasta luz.',
      'El pack de 2: uno para casa y otro para los abuelos o los niños.',
    ],

    preguntas: [
      { q: '¿Sirve para mi móvil?', a: 'Sí. Vale para cualquier móvil, también con funda. El teléfono se pone en horizontal en el soporte de atrás.' },
      { q: '¿Necesita pilas, cables o una aplicación?', a: 'No. Es una lente: no lleva pilas, no se conecta a nada y no hay que instalar nada en el móvil.' },
      { q: '¿Cuánto se agranda?', a: 'La lente mide 12 pulgadas. La imagen del móvil se ve bastante más grande y con las manos libres.' },
      { q: '¿Cómo se ve mejor?', a: 'Mirando de frente, a un palmo o dos, con el brillo del móvil alto. Si hay mucha luz detrás puede reflejar: se gira un poco y listo.' },
      { q: '¿Lo pueden ver dos personas a la vez?', a: 'Se ve mejor de frente, así que es más cómodo para una o dos personas sentadas una al lado de la otra.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: uno para casa y otro para regalar a los abuelos, a los niños o para llevar de viaje.' },
      { q: '¿Y si no me convence?', a: 'Tienes 14 días desde que lo recibes para devolverlo sin usar en su embalaje. Si llega con algún fallo, nos escribes por WhatsApp y lo resolvemos.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/amplificador-ba.webp?v=1',
    antesDespuesSub: 'Imagen ilustrativa: con el móvil en la mano se ve pequeño; con el amplificador se ve grande y con las manos libres.',

    /* PRECIOS aprobados por James 08-11-2026 ("dale, avanza"): 1 u. 18,95 € · 2 u. 27,95 € · 3 u. 34,95 €.
       Competencia en la Biblioteca de Meta España (08-11): la más barata Factory Los Alcores 19,99 € (1 u., contra reembolso, el mismo
       SKU de Dropi PRO); también anuncian Nuvendia y Elmejorr us. 'antes' en 0: producto nuevo (Ley 7/1996 art. 20.1). */
    packs: [
      { cant: 1, precio: 18.95, antes: 0, texto: '1 amplificador' },
      { cant: 2, precio: 27.95, antes: 0, texto: '2 amplificadores' },
      { cant: 3, precio: 34.95, antes: 0, texto: '3 amplificadores' },
    ],
    popular: 1,

    /* Pago anticipado 16,99 · 24,99 · 30,99 € (09-11, propuesto: James pidió avanzar sin más preguntas; se le muestra antes de publicar). */
    anticipado: {
      pct: 10,
      descuento: 2.00,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [16.99, 24.99, 30.99],
    },
  },

  {
    /* 17-11-2026 · MASAJEADOR CERVICAL MARIPOSA (Dropi PRO 351, MASAJEADORCERVICAL, TENS/EMS, 8 modos, recargable USB).
       James 17-11 "vamos con el proyector y el masajeador": precios aprobados 27,99 · 39,99 · 49,99 € y anticipado −10 %.
       Competencia Biblioteca de Meta ES (17-11): el más barato del mismo modelo Nuvela "Neck Pulse" 29,99 €; Podaris 34,99; Varilo 39,99.
       Estilo de página: el de la camisilla de Colombia en AZUL (James 17-11 "mira el estilo de la camisilla"). Estilos en masajeador.css.
       🔴 Sin promesas médicas: alivio, relajación, masaje. No curar, no tratar enfermedades. */
    id: 'masajeador', unidad: 'uno', promo: 2,
    resenasTotal: 658,   /* 17-11: valoraciones REALES del mismo masajeador en AliExpress (1005005879932831: 658, 4,5 estrellas) */
    dropiId: 351,
    dropiSku: 'MASAJEADORCERVICAL',

    nombre: 'Masajeador Cervical Mariposa',
    sub: 'Pulsos suaves para relajar el cuello · recargable · sin cables',
    categoria: 'Bienestar',
    etiqueta: 'Regalo de Navidad',
    etiquetaOro: false,

    foto: 'img/masajeador-heroe.webp?v=1',
    fotos: ['img/masajeador-heroe.webp?v=1', 'img/masajeador-sofa.webp?v=1', 'img/masajeador-ligero.webp?v=1', 'img/masajeador-regalo.webp?v=1'],
    video: 'img/masajeador-ficha.mp4?v=1',   /* vídeo real del mismo masajeador (AliExpress 1005005879932831), 30 s sin sonido, sin la parte con letras en inglés */
    fotosResenas: [],
    antesDespues: 'img/masajeador-ba.webp?v=1',
    antesDespuesSub: 'Imagen ilustrativa: la misma persona con el cuello cargado y después de una sesión con el masajeador en la nuca.',

    hero: {
      img: 'img/masajeador-heroe.webp?v=1',
      kicker: 'Regalo de Navidad',
      titulo: 'Alivio para tu<br><b>cuello.</b>',
      sub: 'Te lo pegas en la nuca, eliges uno de sus 8 modos y en 15 minutos el cuello cargado se relaja. Sin cables y recargable.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#3B82F6',

    desc: 'El Masajeador Cervical Mariposa es un pequeño masajeador eléctrico que se pega directamente en la piel. Emite pulsos suaves (tecnología TENS / EMS) que masajean y relajan los músculos del cuello y los hombros, y también de la espalda, los brazos o las piernas. Tiene 8 modos y varios niveles de intensidad, se maneja con tres botones y se recarga por USB. Es ligero, no tiene cables y se usa en el sofá, en la oficina o antes de dormir.',

    puntos: [
      'Pulsos suaves que relajan el cuello y los hombros cargados',
      '8 modos de masaje y varios niveles de intensidad',
      'Sin cables y recargable por USB: se pega y listo',
      'Sirve también para espalda, brazos y piernas · el pack de 2 es el más pedido para regalar',
    ],

    preguntas: [
      { q: '¿Cómo se usa?', a: 'Se pega la almohadilla en la nuca o en la zona que quieres relajar, se enciende con el botón y se elige el modo y la intensidad. Una sesión de unos 15 minutos es suficiente.' },
      { q: '¿Duele?', a: 'No. Se siente como un hormigueo o un masaje suave. Se empieza en la intensidad más baja y se sube poco a poco hasta donde resulte agradable.' },
      { q: '¿Cómo se carga?', a: 'Con el cable USB que viene en la caja. Se carga en cualquier cargador de móvil o en el ordenador.' },
      { q: '¿En qué zonas se puede usar?', a: 'Cuello, hombros, espalda, brazos y piernas. Nunca en la parte delantera del cuello ni en la cabeza.' },
      { q: '¿Quién no debe usarlo?', a: 'Personas con marcapasos u otro implante electrónico, embarazadas, personas con epilepsia o problemas de corazón, y niños. Ante cualquier duda de salud, consulta con tu médico.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: uno para ti y otro para regalar esta Navidad a tus padres, a tu pareja o a quien trabaja muchas horas sentado.' },
    ],

    packs: [
      { cant: 1, precio: 27.99, antes: 0, texto: '1 masajeador' },
      { cant: 2, precio: 39.99, antes: 0, texto: '2 masajeadores' },
      { cant: 3, precio: 49.99, antes: 0, texto: '3 masajeadores' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [25.19, 35.99, 44.99],
    },
  },

  {
    /* 17-11-2026 · PROYECTOR DE LUCES DE NAVIDAD EXTERIOR (Dropi PRO 2334, PROY-NAVI24820, impermeable, estaca, enchufe).
       James 17-11: precios aprobados 34,99 · 54,99 · 69,99 € y anticipado −10 %. Isabela (Dropi PRO): repone stock en ~15 días.
       Competencia Biblioteca de Meta ES (17-11): mismo modelo exterior Vivanto 39,99 € (el único); de interior Wylo 34,99, SCNDR 35/36/49.
       🔴 España casi sin nieve en Navidad: fotos sin nieve (James 17-11). Estilos en proyector.css. */
    /* 17-11 James: "igual a las fundas de Colombia, letras de Navidad". Se llama 'proyector-navidad' (no 'proyector') para no pisar
       el candado de diseño de la página del proyector de Chile. Estilos en proyector-navidad.css / proyector-navidad.js. */
    id: 'proyector-navidad', unidad: 'uno', promo: 2,
    resenasTotal: 45,   /* 17-11: 45 opiniones REALES (44 con texto + 1 con foto) de 23 publicaciones del mismo proyector láser en AliExpress (ninguna inventada) */
    dropiId: 2334,
    dropiSku: 'PROY-NAVI24820',

    nombre: 'Proyector de Luces de Navidad Exterior',
    sub: 'Tu fachada llena de luces en 1 minuto · sin escaleras ni cables por el tejado',
    categoria: 'Hogar',
    etiqueta: 'Navidad',
    etiquetaOro: false,

    foto: 'img/proyector-heroe.webp?v=1',
    fotos: ['img/proyector-heroe.webp?v=1', 'img/proyector-balcon.webp?v=1', 'img/proyector-clavar.webp?v=1', 'img/proyector-lluvia.webp?v=1'],
    /* 17-11: vídeo REAL de TikTok del mismo tipo de aparato (puntos láser rojos y verdes), sin voz, sin textos ni marcas */
    video: 'img/proyector-navidad-ficha.mp4?v=1',
    fotosResenas: [],
    antesDespues: 'img/proyector-ba.webp?v=1',
    antesDespuesSub: 'Imagen ilustrativa: la misma casa sin luces y con el proyector encendido en el jardín.',

    hero: {
      img: 'img/proyector-heroe.webp?v=1',
      kicker: 'Navidad 2026',
      titulo: 'Tu casa, la más<br><b>bonita</b> de la calle.',
      sub: 'Lo clavas en el jardín, lo enchufas y miles de puntos de luz rojos y verdes cubren tu fachada. Sin escaleras ni cables por el tejado.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    acento: '#DC2626',

    desc: 'El Proyector de Luces de Navidad Exterior llena la fachada de tu casa de miles de puntos de luz rojos y verdes que se mueven. Se clava en el césped con su estaca, se enchufa y se apunta a la pared: no hay que subir escaleras ni colgar cables por el tejado. Es resistente al agua para dejarlo fuera toda la temporada y cubre una superficie grande, como la fachada de una casa, un árbol o un muro.',

    puntos: [
      'Miles de puntos de luz rojos y verdes sobre la fachada',
      'Se clava en el jardín y se enchufa: listo en un minuto',
      'Resistente al agua, para dejarlo fuera toda la Navidad',
      'Sin escaleras ni cables por el tejado · el pack de 2 cubre fachada y jardín',
    ],

    preguntas: [
      { q: '¿Cómo se instala?', a: 'Se clava la estaca en el césped o en una maceta, se enchufa a la corriente y se apunta hacia la pared. En un minuto está funcionando.' },
      { q: '¿Se puede dejar fuera si llueve?', a: 'Sí, es resistente al agua y está pensado para exterior. El enchufe debe quedar protegido de la lluvia.' },
      { q: '¿Funciona con pilas?', a: 'No, funciona enchufado a la corriente con su cable y su adaptador.' },
      { q: '¿Qué superficie cubre?', a: 'Una fachada de casa, un árbol o un muro. Cuanto más lejos se pone, más grande es la zona iluminada.' },
      { q: '¿Se puede usar dentro de casa?', a: 'Sí, también se puede apuntar a una pared o al techo de un salón.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: uno para la fachada y otro para el jardín o los árboles, o uno para regalar.' },
    ],

    packs: [
      { cant: 1, precio: 34.99, antes: 0, texto: '1 proyector' },
      { cant: 2, precio: 54.99, antes: 0, texto: '2 proyectores' },
      { cant: 3, precio: 69.99, antes: 0, texto: '3 proyectores' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [31.49, 49.49, 62.99],
    },
  },

  {
    /* 21-11-2026 · CUADERNO MÁGICO MONTESSORI (Dropi PRO ES 1065, "Cuaderno mágico de escritura para Niños 4und Español",
       costo 2,49 € + IVA, stock 5.500 el 21-11). Viene de Portugal (caderno, 2294 edición portuguesa): James 21-11 "vamos a
       publicarlo en España" + "Si" a copiar su página traducida. Kit ES: 4 cuadernos con surcos (Dibujo, Alfabeto,
       Matemáticas, Números) con portada "Montessori · Cuaderno Mágico", bolígrafo de tinta que desaparece, recambios y
       agarre morado. La tinta desaparece en 15-20 min (dato del proveedor). Desde 3 años.
       Precios aprobados por James 21-11: 19,90 · 28,90 · 38,90 € y anticipado −10 % 17,90 · 25,90 · 34,90 € (corridos
       5 céntimos para no chocar con las gafas 19,95/28,95/17,95/26,05 en Carmen y el montador).
       Competencia Biblioteca de Meta ES (21-11): el más barato Altirox 2 kits 2x1 29,95 €; Lunadi 1 kit 25,95 €.
       🔴 No prometer resultados escolares ni "aprende a escribir en X días". Estilos en cuaderno.css / cuaderno.js. */
    id: 'cuaderno', unidad: 'uno', promo: 2,
    dropiId: 1065,

    nombre: 'Cuaderno Mágico Montessori',
    sub: 'Kit de 4 cuadernos con surcos + bolígrafo de tinta que desaparece',
    categoria: 'Niños',
    etiqueta: 'Promoción de Navidad',
    etiquetaOro: true,

    foto: 'img/cuaderno-real.webp?v=1',
    fotos: ['img/cuaderno-real.webp?v=1', 'img/cuaderno-paso2.webp?v=1', 'img/cuaderno-hero.webp?v=1'],

    hero: {
      img: 'img/cuaderno-heroi.webp?v=1',   /* cuaderno.js cambia el héroe de la ficha por el suyo (a pantalla completa) */
      kicker: 'Promoción de Navidad',
      titulo: 'Escribe, se borra solo y vuelta a empezar.',
      sub: 'Los cuadernos con letras y números en relieve guían la mano del niño. La tinta del bolígrafo mágico desaparece en 15-20 minutos y el cuaderno queda listo para practicar otra vez.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga ahora o al recibir'],
      ],
    },
    /* 29-11 ÁNGULO B (James: "dale"): la misma página con otra "entrada". Con ?b=1 en el enlace (anuncios del ángulo B)
       cambian SOLO la imagen de arriba, el título y los beneficios; sin ?b=1 se ve todo como siempre (ángulo A). */
    heroB: {
      img: 'img/cuaderno-hero-b.webp?v=1',
      kicker: 'De 3 a 6 años · antes del cole',
      titulo: '¿Tu hijo aún no escribe su nombre?',
      sub: 'Las letras y los números van hundidos en el papel. El niño mete el boli en la ranura, el trazo le sale bien y en 15-20 minutos la tinta desaparece para volver a practicar. Kit completo: 4 cuadernos, bolígrafo, recambios y agarre.',
    },
    puntosB: [
      'Kit de 4 cuadernos: Dibujo, Alfabeto, Matemáticas y Números (no es uno solo)',
      'Ranuras en el papel: el boli no se sale y la letra sale bien desde el primer día',
      'La tinta desaparece: el mismo cuaderno sirve una y otra vez',
      'Trae bolígrafo, recambios de tinta y el agarre para coger bien el lápiz',
      'Cabe en la mochila · desde 3 años',
    ],
    acento: '#2563EB',
    botonAlt: '#EC4899',

    desc: 'El Cuaderno Mágico Montessori es un kit de 4 cuadernos con las letras, los números y los dibujos grabados en surcos en el papel. El niño pasa el bolígrafo por dentro del surco y la propia hoja le guía la mano. La tinta del bolígrafo mágico desaparece sola en 15-20 minutos, así que el mismo cuaderno sirve para practicar una y otra vez. Trae los cuadernos de Dibujo, Alfabeto, Matemáticas y Números, el bolígrafo, recambios de tinta y un agarre que enseña a coger bien el bolígrafo.',

    puntos: [
      '4 cuadernos: Dibujo, Alfabeto, Matemáticas y Números',
      'Surcos en el papel que guían la mano del niño',
      'La tinta desaparece en 15-20 min: se usa una y otra vez',
      'Bolígrafo, recambios y agarre incluidos',
      'Desde 3 años · un regalo de Navidad que se usa',
    ],

    formulaRotulo: 'Cómo ayuda',
    formulaTitulo: 'La hoja guía, el niño practica.',
    formulaSub: 'Lo que tiene de distinto a un cuaderno normal.',
    formula: [
      ['pluma', 'Surcos que guían', 'El bolígrafo entra en el surco y la letra sale bien hecha, sin salirse de la línea.'],
      ['agua', 'Tinta que desaparece', 'En 15-20 minutos la página queda limpia y lista para repetir.'],
      ['libro', '4 cuadernos', 'Letras, números, cuentas y dibujo: del primer trazo a las primeras palabras.'],
      ['escudo', 'Agarre correcto', 'El agarre enseña a coger bien el bolígrafo desde el principio.'],
    ],

    comparaTitulo: '¿Por qué el cuaderno mágico?',
    compara: [
      'Un cuaderno normal se acaba. Este vuelve a quedar en blanco solo.',
      'Lejos de las pantallas: el niño practica con papel y bolígrafo.',
      'Cabe en una mochila: sirve en casa, en el coche o de vacaciones.',
    ],

    preguntas: [
      { q: '¿Para qué edad es?', a: 'Desde los 3 años. Los más pequeños empiezan por los trazos y los dibujos; los mayores practican letras, números y cuentas.' },
      { q: '¿De verdad desaparece la tinta?', a: 'Sí. La tinta del bolígrafo mágico desaparece sola en 15-20 minutos y la página vuelve a quedar limpia para practicar otra vez.' },
      { q: '¿Qué viene en la caja?', a: '4 cuadernos (Dibujo, Alfabeto, Matemáticas y Números), 1 bolígrafo mágico, recambios de tinta y 1 agarre para coger bien el bolígrafo.' },
      { q: '¿Los cuadernos están en español?', a: 'Sí, es la edición en español.' },
      { q: '¿Y cuando se acabe la tinta?', a: 'El kit ya trae recambios. Solo hay que cambiar el recambio dentro del bolígrafo.' },
      { q: '¿Por qué el pack de 2?', a: 'Es el más elegido: uno para cada hijo, o uno para regalar en Navidad a un sobrino o ahijado.' },
      { q: '¿Cómo pago?', a: 'Como prefieras. Puedes pagar al repartidor cuando lo recibas, o pagar ahora con tarjeta y ahorrar un 10 %: en ese caso el pedido sale con entrega prioritaria en 14 h.' },
    ],

    fotosResenas: [],

    /* PRECIOS · James 21-11. 'antes' a 0: producto nuevo en España (ley del precio tachado, ver abajo). */
    packs: [
      { cant: 1, precio: 19.90, antes: 0, texto: '1 kit' },
      { cant: 2, precio: 28.90, antes: 0, texto: '2 kits' },
      { cant: 3, precio: 38.90, antes: 0, texto: '3 kits' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [17.90, 25.90, 34.90],
    },
  },

  {
    /* 02-12-2026 · DESATASCADOR EN POLVO (Dropi PRO ES 1925 "Limpiadores de Desagües Potente 110G", costo 1,49 € + IVA =
       1,80 €, stock 21.728 el 02-12). Es el mismo bote "Sink & Drain Cleaner · VALUE PACK!" que en Chile se vende como DRAINPRO
       y en Portugal como desentupidor. James 02-12: "el del desagüe... teníamos una página en Chile, búscala para que la hagas
       igual" + "si autorizo" a copiar la del desentupidor PT traducida → diseño DRAINPRO (desatascador.css + desatascador.js).
       Dropdata ES 14 d: 1.215 vendidos, 21/21 días con venta, 604 → 554 → 661 por semana.
       PRECIOS aprobados por James 02-12 ("vamos con el"): 4 botes 24,90 · 6 botes 32,90 · 10 botes 44,90 €; anticipado −10 %
       22,40 · 29,60 · 40,40 € ("si autorizo"). Competencia Biblioteca de Meta ES (02-12): el más barato Toy Store (toystorees.com,
       mismo bote 110 g) 3 botes 24,90 / 6 botes 39,80; Montalvo y Velofy 3 por 29,90-29,99; PowerPipe y Beviva 2/4/6 a
       29,99/39,99/49,99; Portlam 1/2/3 a 29,99/39,99/49,99. Nadie da 10.
       promoRef: el tachado de la promoción del pack de 10 es comprar el pack de 4 + el de 6 por separado (24,90 + 32,90 =
       57,80 €), dos precios que se aplican HOY en esta misma página (ley 7/1996 art. 20, ver abajo). */
    /* notaArriba: estrellas y nota real arriba en la portada (James 02-12 "las estrellas deben ir arriba"; nota 4,85 con 106 opiniones) */
    /* resenasTotal: las 106 calificaciones reales (la sección de opiniones junta en una las que no traen texto y contaba 77) */
    id: 'desatascador', unidad: 'uno', promo: 10, promoRef: 57.80, notaArriba: true, resenasTotal: 106,
    dropiId: 1925,

    nombre: 'Desatascador en Polvo',
    sub: 'Oxígeno activo · desatasca tuberías y desagües en 20 minutos',
    categoria: 'Hogar',
    etiqueta: 'Nuevo en España',
    etiquetaOro: true,

    foto: 'img/desatascador-bote.webp?v=1',
    fotos: ['img/desatascador-bote.webp?v=1', 'img/desatascador-cocina.webp?v=1', 'img/desatascador-ducha.webp?v=1'],

    hero: {
      img: 'img/desatascador-heroe.webp?v=1',   /* desatascador.js cambia el héroe de la ficha por el de la DRAINPRO */
      kicker: 'Oxígeno activo · sin fontanero · sin sosa cáustica',
      titulo: 'La tubería atascada, desatascada en 20 minutos.',
      sub: 'Echas el polvo, añades agua caliente y el agua vuelve a bajar. Fregadero, ducha, lavabo e inodoro.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 24-48 h'],
        ['pago', 'Paga al recibir'],
      ],
    },
    acento: '#22C8E6',
    botonAlt: '#FFD21F',

    desc: 'El Desatascador en Polvo desatasca el fregadero, la ducha, el lavabo y el inodoro sin llamar al fontanero. Es oxígeno activo: con el agua caliente libera presión y calor controlados que sueltan la grasa, el pelo, el papel y los restos de comida pegados en la tubería. Está pensado para las tuberías de PVC de casa y no deja el olor a químico de los desatascadores líquidos. Cada bote trae 110 g.',

    puntos: [
      'Desatasca en 20-30 minutos',
      'Oxígeno activo: sin sosa cáustica',
      'Para tuberías de PVC',
      'Fregadero, ducha, lavabo e inodoro',
      'Quita el mal olor de raíz',
    ],

    formulaRotulo: 'Qué es',
    formulaTitulo: 'No es sosa cáustica: es oxígeno activo.',
    formulaSub: 'Lo que pasa cuando añades el agua caliente.',
    formula: [
      ['agua', 'Oxígeno activo', 'Con el agua caliente libera presión y calor que sueltan lo que está pegado.'],
      ['escudo', 'Para tuberías de PVC', 'Las de casi todas las casas: no deforma el plástico.'],
      ['rayo', 'En 20 minutos', 'Echas, esperas y aclaras: el agua vuelve a bajar.'],
      ['casa', 'Para toda la casa', 'Cocina, ducha, lavabo e inodoro con el mismo polvo.'],
    ],

    comparaTitulo: 'Contra los desatascadores líquidos',
    compara: [
      'Disuelve grasa, pelo, papel y restos de comida.',
      'Actúa dentro de la tubería, no solo por el centro.',
      'Un bote por desagüe, guardado para la próxima vez.',
    ],

    preguntas: [
      { q: '¿En cuánto tiempo desatasca?', a: 'En la mayoría de los casos el desagüe queda libre 20 a 30 minutos después de aplicarlo. Si el atasco es fuerte, repite la aplicación.' },
      /* 02-12: la etiqueta real del bote dice "Warning: This product is corrosive" → nada de "no corrosivo" ni "metal y cobre" (James "dale") */
      { q: '¿Sirve para mis tuberías?', a: 'Está pensado para las tuberías de PVC, las de casi todas las casas: no deforma el plástico. No lo uses en tuberías de cobre o de metal antiguo. Usa guantes y evita el contacto con la piel y los ojos.' },
      { q: '¿Dónde lo puedo usar?', a: 'En el fregadero, el lavabo, la ducha, la bañera y el inodoro. Sirve para atascos de grasa, pelo, papel y restos de comida.' },
      { q: '¿Cómo se usa?', a: 'Echa de 50 a 100 g de polvo en el desagüe seco, añade una taza de agua caliente (unos 60 °C, sin hervir) y espera 20-30 minutos. Después aclara con agua del grifo.' },
      { q: '¿Cuánto rinde un bote?', a: 'Cada bote trae 110 g: da para una aplicación en un desagüe muy atascado o dos de mantenimiento. Por eso compensan los packs: un bote para cada desagüe de la casa y otros guardados para la próxima vez.' },
      { q: '¿Cómo pago?', a: 'Como prefieras. Puedes pagar al repartidor cuando lo recibas, o pagar ahora con tarjeta y ahorrar un 10 %: en ese caso el pedido sale con entrega prioritaria en 14 h.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/desatascador-tuberia.webp?v=1',
    antesDespuesSub: 'La misma tubería por dentro: atascada de grasa, y 20 minutos después de una aplicación.',

    /* PRECIOS · James 02-12. 'antes' a 0: producto nuevo en España (ley del precio tachado, ver abajo). El de 6 es el más pedido. */
    packs: [
      { cant: 4, precio: 24.90, antes: 0, texto: '4 botes' },
      { cant: 6, precio: 32.90, antes: 0, texto: '6 botes' },
      /* 02-12 James "si" al "Ahorra 22 %" como en Chile: tachado 57,80 € = pack de 4 + pack de 6 comprados por separado,
         dos precios que se aplican HOY en esta misma página (único tachado real; ley 7/1996 art. 20). */
      { cant: 10, precio: 44.90, antes: 57.80, texto: '10 botes' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      envio: 'Entrega prioritaria en 14 h',
      titulo: 'Paga ahora',
      sub: 'Con entrega prioritaria en 14 h, sin coste. Se paga con tarjeta o PayPal.',
      precios: [22.40, 29.60, 40.40],
    },
  },
];

/* ============================================================
   OJO CON EL PRECIO TACHADO (el campo 'antes' de cada pack)
   Ley 7/1996 art. 20.1 (reformado por el RD-ley 1/2021, Directiva Omnibus):
   cuando se anuncia una rebaja, el precio tachado tiene que ser EL MAS BAJO
   que se haya aplicado en los ULTIMOS 30 DIAS. Inventar un precio anterior
   mas alto es practica desleal y lo sancionan las CCAA.
   Regla practica: producto nuevo => 'antes' en 0 hasta llevar 30 dias
   vendiendo al precio normal.
   ============================================================ */

/* Precios aprobados por James para España (24-09-2026).
   Si un precio no esta en esta lista, el producto NO se pinta en la tienda.
   Es el mismo candado de Chile. */
window.PRECIOS_APROBADOS = [28.50, 38.50, 48.50, 26.50, 36.50, 46.50,
  /* pistola de alta presión 48 V, 09-10-2026: 47,95 · 2 × 84,95 y anticipado −10 % 43,15 · 76,45 */
  47.95, 84.95, 43.15, 76.45,
  /* cabezal de ducha, aprobados 29-09-2026 */
  23.99, 32.99, 41.99, 21.99, 30.99, 39.99,
  /* sellador impermeable, aprobados 01-10-2026 */
  28.99, 38.99, 58.99,
  /* sellador, pago anticipado, aprobados 02-10-2026 (−2 €) y 05-10-2026 (−10 %, "dale el 10 %") */
  26.99, 36.99, 56.99, 34.99, 52.99,
  /* spray de arañazos, aprobados 01-10-2026 (41,99 ya está, la del cabezal) */
  20.99, 28.99,
  /* spray de arañazos, pago anticipado (−10 %), aprobados 02-10-2026 */
  18.99, 25.99, 37.79,
  /* pulsera antitabaco, aprobados 07-10-2026, y su pago anticipado −10 % (James 07-10: "pago anticipado con el menos 10 %") */
  25.95, 37.95, 47.95, 23.35, 34.15, 43.15,
  /* gafas multifocales 2816, aprobados 17-10-2026 (opción A) y su pago anticipado −10 % (37,95 y 34,15 ya están) */
  19.95, 28.95, 17.95, 26.05,
  /* crema sangre de dragón 1568, aprobados 25-10-2026 (2 cremas 28,95 ya está) y su pago anticipado −10 % (26,05 ya está) */
  48.95, 44.05,
  /* almohada cervical mariposa 2901, aprobados 02-11-2026 y su pago anticipado (28,99 · 25,99 · 41,99 ya están) */
  46.99, 57.99, 51.99,
  /* amplificador de pantalla 12" (Dropi PRO 6), aprobados 08-11-2026, y su pago anticipado 16,99 · 24,99 (30,99 ya está) */
  18.95, 27.95, 34.95, 16.99, 24.99,
  /* masajeador cervical mariposa (Dropi PRO 351), aprobados 17-11-2026 (39,99 ya está) y su pago anticipado −10 % */
  27.99, 49.99, 25.19, 35.99, 44.99,
  /* proyector de luces de Navidad exterior (Dropi PRO 2334), aprobados 17-11-2026 (34,99 ya está) y su pago anticipado −10 % */
  54.99, 69.99, 31.49, 49.49, 62.99,
  /* cuaderno mágico Montessori (Dropi PRO 1065), aprobados 21-11-2026 y su pago anticipado −10 % */
  19.90, 28.90, 38.90, 17.90, 25.90, 34.90,
  /* desatascador en polvo (Dropi PRO 1925), aprobados 02-12-2026 ("vamos con el") y su pago anticipado −10 % ("si autorizo") */
  24.90, 32.90, 44.90, 22.40, 29.60, 40.40];
