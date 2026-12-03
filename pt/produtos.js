/* ============================================================
   PRODUTO · JAYE GROUP PORTUGAL
   Bálsamo de colagénio VITALIS · Dropi PRO id 2287 · custo 1,99 € sem IVA.
   Envio desde o armazém de Sevilha com CTT 24 h (7,39 € tudo incluído).

   OJO con el idioma (nota mia, no del cliente): alegaciones cosmeticas UE
   (Reglamento 655/2013). Solo se habla de la APARIENCIA de la piel. Prohibido
   "elimina rugas", "rejuvenesce" o cualquier promesa medica.
   ============================================================ */
window.PRODUTOS = [

  /* ============================================================
     SPRAY REPARADOR DE RISCOS · PORTUGAL (23-10-2026)
     Dropi PRO id 1378, 1,99 € sem IVA. Mesmo produto e MESMOS PREÇOS de Espanha
     (James 23-10: "dale", 20,99 / 28,99 / 41,99). Em packs já somos os mais baratos
     de Portugal: 2 un. = 14,50 €/un. contra os 16,99 da Vigoshop; 3 un. = 14,00 contra 15,99.
     🔴 O DESENHO é o de Espanha (../aranazos.css + ../aranazos.js, sem tocar);
     traduz-pt.js só troca textos e fotos.
     🔴 Só riscos do verniz (os do dia a dia). Se o risco chega ao metal, isso é chapa e pintura.
     ============================================================ */
  {
    id: 'aranazos', enlace: 'riscos', unidad: 'um', promo: 3,
    resenasTotal: 1389,
    dropiId: 1378,

    nombre: 'Spray Reparador de Riscos',
    sub: 'Elimina os riscos em 60 segundos · 120 ml',
    categoria: 'Carro',
    etiqueta: 'Novo em Portugal',
    etiquetaOro: true,

    foto: 'img/aranazos-rocia-pt.webp?v=2',
    fotos: ['img/aranazos-rocia-pt.webp?v=2', 'img/aranazos-frota-pt.webp?v=2', 'img/aranazos-brillo-pt.webp?v=2'],
    video: 'img/aranazos-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-aranazos-pt.webp?v=2',
      kicker: 'Novo em Portugal',
      titulo: 'Elimina os riscos<br><b>em 60 segundos.</b>',
      sub: 'Deixe de pagar à oficina! Pulveriza, esfrega com um pano e os riscos desaparecem. O seu carro brilha como novo e fica protegido da água e do pó.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Pague agora ou na entrega'],
      ],
    },
    acento: '#DC2626',

    escasez: { hoy: 330, mejorDia: 330, quedan: 3207,
      nota: 'Sai do nosso armazém em Sevilha por ordem de encomenda. Paga quando já o tem na mão.' },

    desc: 'O Spray Reparador de Riscos elimina em 60 segundos os riscos do dia a dia do seu carro: os da lavagem, as unhas junto ao puxador, o roçar de um ramo ou de um saco. A fórmula nano preenche o risco, devolve o brilho à pintura baça e deixa uma camada que repele a água e o pó. Pulveriza, esfrega com um pano de microfibra e o carro fica como novo, sem passar pela oficina.',

    puntos: [
      'Elimina os riscos em 60 segundos',
      'O seu carro brilha como novo',
      'Protege-o da água e do pó',
      'Sem oficina: poupa centenas de euros',
    ],

    formulaRotulo: 'Porque funciona',
    formulaTitulo: 'Uma camada nano sobre a pintura.',
    formulaSub: 'O que o spray faz assim que o espalha.',
    formula: [
      ['escudo', 'Elimina o risco', 'As partículas nano preenchem o risco e fazem-no desaparecer à vista.'],
      ['rayo', 'Brilha como novo', 'A pintura baça recupera o reflexo, como acabado de sair do stand.'],
      ['agua', 'Repele a água', 'A chuva faz gotas e escorre; o pó agarra-se menos.'],
      ['casa', 'Na sua garagem', 'Pulveriza, esfrega com um pano e está feito. Sem máquina de polir.'],
    ],

    comparaTitulo: 'Porquê um spray e não a oficina?',
    compara: [
      'A oficina cobra centenas de euros por um risco.',
      'Faz você mesmo em 60 segundos, com um pano.',
      'Uma lata dá para várias aplicações.',
    ],

    preguntas: [
      { q: 'Que riscos é que tira?', a: 'Os riscos do dia a dia: marcas da lavagem, das unhas junto ao puxador, roçadelas de ramos ou sacos, e a pintura baça por causa do sol. Elimina-os e devolve o brilho.' },
      { q: 'Serve para qualquer risco?', a: 'Serve para os riscos do verniz, que são a grande maioria. Se o risco chega ao metal ou se houve um amolgamento, isso já é chapa e pintura na oficina.' },
      { q: 'Como se aplica?', a: 'Lave e seque a zona, à sombra e com a chapa fria. Agite a lata, pulverize sobre o risco e espalhe com um pano de microfibra em círculos. Repasse com a face seca do pano. Se for preciso, repita.' },
      { q: 'Serve para qualquer cor?', a: 'Sim. Não é tinta: é uma camada transparente, por isso serve para carros brancos, pretos, vermelhos, cinzentos ou de qualquer cor.' },
      { q: 'Vem com pano?', a: 'Não. Vende-se a lata de 120 ml. Serve qualquer pano de microfibra limpo que tenha em casa.' },
      { q: 'Quanto rende uma lata?', a: 'Uma lata de 120 ml dá para várias zonas com riscos, ou para repassar várias vezes o mesmo carro. Para dois carros ou para ter à mão, é melhor o pack de 2 ou de 3.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 10 % — nesse caso a encomenda segue com entrega prioritária.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/aranazos-ba-pt.webp?v=1',
    antesDespuesSub: 'A mesma porta ao sol: cheia de riscos da lavagem, e depois do spray: brilhante como nova.',

    /* PREÇOS · os mesmos de Espanha (James 23-10). O envio para Portugal custa 7,39 €. */
    packs: [
      { cant: 1, precio: 20.99, antes: 41.99, texto: '1 frasco' },
      { cant: 2, precio: 28.99, antes: 57.99, texto: '2 frascos' },
      { cant: 3, precio: 41.99, antes: 83.99, texto: '3 frascos' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      descuento: 2.10,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [18.99, 25.99, 37.79],
    },
  },

  {
    id: 'balsamo', enlace: 'balsamo', unidad: 'um', promo: 2,
    resenasTotal: 2137,

    dropiId: 2287,
    dropiSku: '75481-BALSAMO-VITALIS',

    nombre: 'Bálsamo de Colagénio VITALIS',
    sub: 'Stick hidratante multizona · 9 g',
    categoria: 'Beleza',
    etiqueta: 'Novo em Portugal',
    etiquetaOro: true,

    /* As mesmas três de Espanha. Tirou-se a do catálogo do fornecedor: era uma
       montagem com FOREHEAD / FACE / LIPS / BODY em INGLÊS por cima. */
    foto: 'img/balsamo-mano.webp?v=1',
    fotos: [
      'img/balsamo-uso.webp?v=1',    // a aplicar no malar
      'img/balsamo-mano.webp?v=1',   // na mão: lê-se o rótulo e o tamanho real
      'img/balsamo-bolso.webp?v=1',  // ao lado da mala: os 9 g cabem em qualquer lado
    ],

    /* Vídeo do próprio vendedor do produto, cortado só nos trechos limpos:
       7,2 s, sem uma única letra e SEM ÁUDIO. */
    video: 'img/balsamo-ficha.mp4?v=2',
    acento: '#A8505F',   /* o mesmo de Espanha: o anterior dava 3,8:1 */

    /* ---- HERO ----
       Faltava: sem este bloco, ficha.js punha o nome do produto como título e
       Portugal ficava sem o titular. É o mesmo de Espanha, em português, com a
       mesma pontuação (vírgula e ponto final), porque a letra é a Bodoni em
       itálico e sem pontuação fica coxa.
       Só se pode falar da APARÊNCIA da pele (Regulamento UE 655/2013). */
    hero: {
      img: 'img/hero-balsamo.webp?v=1',
      kicker: 'Novo em Portugal',
      titulo: 'Dois segundos,<br>e a pele<br><b>deixa de repuxar.</b>',
      sub: 'Bálsamo de colagénio em stick. Desliza e está feito: rosto, contorno, lábios, pescoço e decote.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Paga na entrega'],
      ],
    },

    escasez: { hoy: 81, mejorDia: 105, quedan: 3898,
      nota: 'Sai do nosso armazém em Sevilha por ordem de encomenda. Paga quando já o tem na mão.' },

    desc: 'O Bálsamo VITALIS é um hidratante em formato stick com colagénio hidrolisado, ácido hialurónico e óleo de semente de girassol. Roda-se a base, desliza-se sobre a pele e está feito: não é preciso sujar as mãos nem calcular a quantidade. Ao hidratar, a pele fica com um aspeto mais suave e as linhas de expressão ficam menos marcadas. Serve para o rosto, testa, contorno dos olhos, lábios, pescoço e decote, e pode usar-se antes da maquilhagem ou por cima, para retocar durante o dia. São 9 g que cabem em qualquer mala.',

    puntos: [
      'Colagénio hidrolisado e ácido hialurónico',
      'Ajuda a suavizar o aspeto das linhas de expressão',
      'Dá hidratação à pele seca e repuxada',
      'Aplica-se diretamente, sem sujar as mãos',
      'Rosto, contorno, lábios, pescoço e decote',
    ],

    formulaRotulo: 'A fórmula',
    formulaTitulo: 'Três ativos e um formato que não suja.',
    formulaSub: 'Hidratação a sério, num gesto de dois segundos.',
    formula: [
      ['fibra', 'Colagénio hidrolisado', 'De baixo peso molecular, para se espalhar bem pela superfície da pele.'],
      ['agua', 'Ácido hialurónico', 'Retém a água na camada superficial: a pele deixa de repuxar.'],
      ['pluma', 'Óleo de semente de girassol', 'Nutre e deixa um acabamento suave, sem sensação oleosa nem brilhos.'],
      ['ojo', 'Multizona', 'Rosto, testa, contorno dos olhos, lábios, pescoço e decote. Um só produto.'],
      ['llave', 'Stick rotativo', 'Roda a base e aplica. Sem mãos, sem derrames e sem gastar a mais.'],
      ['casa', '9 g que cabem na mala', 'Para retocar onde estiver, antes ou depois da maquilhagem.'],
    ],

    medida: {
      titulo: 'Quando é que se nota?',
      filas: [['Dia 1', 'a pele deixa de repuxar'], ['Dia 7', 'fica com um aspeto mais hidratado'], ['Dia 21', 'as linhas finas ficam menos marcadas']],
      texto: 'É um cosmético, não um tratamento médico: atua sobre o aspeto da pele. A hidratação nota-se logo nos primeiros dias. Para que as linhas finas fiquem menos marcadas é preciso usá-lo todos os dias durante cerca de três semanas, e o resultado depende do seu tipo de pele e da constância.',
      boton: 'Quero o meu, pago na entrega',
    },

    comparaTitulo: 'O que o torna diferente?',
    compara: [
      'Aplica-se diretamente sobre a pele: não é preciso sujar as mãos nem medir quantidade.',
      'Formato sólido: não se entorna na mala nem seca como um creme aberto.',
      'Um só produto para rosto, lábios, pescoço e decote.',
      'Pode usar-se antes da maquilhagem ou por cima, para retocar a meio da tarde.',
    ],

    preguntas: [
      { q: 'Onde é que o posso aplicar?', a: 'No rosto, testa, contorno dos olhos, lábios, pescoço e decote. Evite o interior do olho e as feridas abertas.' },
      { q: 'Posso usá-lo com maquilhagem?', a: 'Sim. Antes, como base hidratante, ou por cima para retocar durante o dia. Como é um stick, não arrasta a maquilhagem.' },
      { q: 'Quantas vezes por dia?', a: 'As que precisar. O habitual é de manhã e à noite, e um retoque nas zonas que sentir mais secas.' },
      { q: 'Tira as rugas?', a: 'Não, e quem lhe disser isso está a enganá-la. É um cosmético hidratante: quando a pele está bem hidratada as linhas ficam menos marcadas e com um aspeto mais suave. Não elimina rugas nem substitui qualquer tratamento médico.' },
      { q: 'Quanto tempo dura?', a: 'Traz 9 g. Quanto dura depende de quantas zonas aplicar e com que frequência.' },
      { q: 'Serve para pele sensível?', a: 'É um cosmético de uso externo. Como com qualquer produto novo, convém experimentar primeiro numa zona pequena. Se tem a pele reativa ou alguma doença dermatológica, fale antes com o seu dermatologista.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 2 € — nesse caso a encomenda segue com entrega prioritária.' },
    ],

    fotosResenas: [],
    antesDespues: '',

    /* PREÇOS · os mesmos de Espanha. O envio para Portugal custa 7,39 € em vez
       de 6,19 €, portanto a margem é 1,20 € mais baixa por encomenda.
       'antes' a 0: produto novo, não se pode riscar nenhum preço até levar 30
       dias a vender (Decreto-Lei 70/2007, o mesmo critério da diretiva Omnibus). */
    packs: [
      { cant: 1, precio: 28.50, antes: 56.99, texto: '1 unidade' },
      { cant: 2, precio: 38.50, antes: 76.99, texto: '2 unidades' },
      { cant: 3, precio: 48.50, antes: 96.99, texto: '3 unidades' },
    ],
    popular: 1,

    anticipado: {
      descuento: 2,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [26.50, 36.50, 46.50],
    },
  },

  /* ============================================================
     SPRAY SELANTE IMPERMEÁVEL · PORTUGAL (22-10-2026)
     Dropi PRO id 2607 (branco). Mesmo produto e mesmos preços de Espanha (James 22-10).
     🔴 James 22-10: "lo único que tienes que cambiar era traducirla". O DESENHO é o de Espanha
     (../sellador.css + ../sellador.js, sem tocar); traduz-pt.js só troca textos e fotos.
     Fotos com textos em português (OpenAI).
     🔴 Não é para canos de água nem com pressão (como em Espanha: não prometer de mais).
     ============================================================ */
  {
    id: 'sellador', enlace: 'selante', unidad: 'uma', promo: 4,
    resenasTotal: 1124,
    dropiId: 2607,

    nombre: 'Spray Selante Impermeável',
    sub: 'Sela fissuras, juntas e frestas · 400 ml · branco',
    categoria: 'Casa',
    etiqueta: 'Novo em Portugal',
    etiquetaOro: true,

    foto: 'img/sellador-tienda.webp?v=1',
    fotos: ['img/sellador-tienda.webp?v=1', 'img/sellador-terraza-pt.webp?v=1', 'img/sellador-ventana-pt.webp?v=1'],
    video: 'img/sellador-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-sellador.webp?v=1',
      kicker: 'Novo em Portugal',
      titulo: 'Fissuras seladas,<br><b>casa sem goteiras.</b>',
      sub: 'Spray selante impermeável de 400 ml. Pulveriza sobre a fissura ou a junta e forma uma camada branca que não deixa passar a água.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Paga na entrega'],
      ],
    },
    acento: '#047857',   /* o mesmo de Espanha */

    desc: 'O Spray Selante Impermeável forma uma camada branca, flexível e resistente à água sobre fissuras, juntas e frestas. Aplica-se no exterior e no interior sobre cimento, metal, PVC, madeira e plástico: telhados, terraços, muros, parapeitos, caleiras e tubos de queda. Pulveriza-se a 20-25 cm, em camadas finas, sem escorrer, e seca depressa: em menos de uma hora pode dar várias camadas.',

    puntos: [
      'Sela fissuras, juntas e frestas',
      'Camada branca que não deixa passar a água',
      'Cimento, metal, PVC, madeira e plástico',
      'Interior e exterior · secagem rápida',
    ],

    formulaRotulo: 'Porque funciona',
    formulaTitulo: 'Uma camada que a água não atravessa.',
    formulaSub: 'O que o selante faz assim que o pulveriza.',
    formula: [
      ['agua', 'Impermeável', 'Forma uma barreira branca sobre a fissura: a chuva escorre e não entra.'],
      ['escudo', 'Flexível e resistente', 'Agarra bem e aguenta o tempo sem estalar.'],
      ['rayo', 'Secagem rápida', 'Entre camadas, 15-20 minutos. Pronto em menos de uma hora.'],
      ['casa', 'Sem ferramentas', 'Agita, pulveriza a 20-25 cm e está feito. Sem pincel nem pingos.'],
    ],

    comparaTitulo: 'Porquê um selante em spray?',
    compara: [
      'Chega a juntas e cantos onde o pincel não entra.',
      'Camadas finas e uniformes, sem escorrer nem manchar.',
      'Faz-se sozinho, sem obras nem pedreiro.',
    ],

    preguntas: [
      { q: 'Onde é que se pode usar?', a: 'Em fissuras, juntas e frestas de telhados, terraços, muros, parapeitos de janelas, caleiras e tubos de queda. Sobre cimento, metal, PVC, madeira e plástico, por dentro e por fora.' },
      { q: 'Para que é que NÃO serve?', a: 'Não é para canos de água nem com pressão (o da torneira ou a entrada de água), nem para tubos partidos ou buracos grandes: isso é trabalho de canalizador. Também não se aplica sobre uma superfície molhada.' },
      { q: 'Como se aplica?', a: 'Limpe e seque a zona, agite a lata 1-2 minutos e pulverize a 20-25 cm em camadas finas. Deixe secar 15-20 minutos entre camadas. Para uma fissura normal chegam 2 ou 3 camadas.' },
      { q: 'De que cor fica?', a: 'Branco. Fica uma camada branca, lisa e um pouco borrachosa sobre a fissura.' },
      { q: 'Quanto rende uma lata?', a: 'Uma lata de 400 ml dá para várias fissuras ou juntas de tamanho normal. Para um terraço ou um telhado com muitas fissuras, é melhor o pack de 2 ou de 4.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 10 % — nesse caso a encomenda segue com entrega prioritária.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/sellador-ba-pt.webp?v=1',
    antesDespuesSub: 'A mesma parede: a fissura por onde entrava a água e a mancha de humidade, e depois selada e seca.',

    /* PREÇOS · os mesmos de Espanha (James 22-10: "los mesmos precios de España").
       O envio para Portugal custa 7,39 € em vez de 6,59 €. */
    packs: [
      { cant: 1, precio: 28.99, antes: 57.99, texto: '1 lata' },
      { cant: 2, precio: 38.99, antes: 77.99, texto: '2 latas' },
      { cant: 4, precio: 58.99, antes: 117.99, texto: '4 latas' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      descuento: 3,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [25.99, 34.99, 52.99],
    },
  },

  /* ============================================================
     PULSEIRA MAGNÉTICA ANTITABACO · PORTUGAL (22-10-2026)
     Dropi PRO id 2945 (SKU nova com caixa, 26-10; a 2781 ficou sem stock). Mesmos preços de Espanha (James 22-10 e 26-10).
     🔴 27-10: /pt/ é INDEPENDENTE. O desenho é o de Espanha, mas os ficheiros são os desta pasta
     (pt/pulsera.css + pt/pulsera.js, já em português). O id continua 'pulsera' porque o pulsera.js
     só atua com ?p=pulsera.
     🔴 NÃO é um tratamento: é um lembrete que acompanha a decisão de deixar o tabaco.
     Nada de "cura", "elimina o vício" nem "em X dias".
     ============================================================ */
  {
    id: 'pulsera', enlace: 'pulseira', unidad: 'uma', promo: 2,
    dropiId: 2945,

    nombre: 'Pulseira Magnética Antitabaco',
    sub: 'Pedra vulcânica natural com íman · para ele e para ela',
    categoria: 'Bem-estar',
    etiqueta: 'Lançamento em Portugal',
    etiquetaOro: true,

    foto: 'img/pulseira-palma-pt.webp?v=1',
    fotos: ['img/pulseira-palma-pt.webp?v=1', 'img/pulseira-muneca-pt.webp?v=1', 'img/pulseira-pareja-pt.webp?v=1'],
    video: 'img/pulsera-ficha.mp4?v=1',

    hero: {
      img: 'img/hero-pulsera.webp?v=3',
      kicker: 'Lançamento em Portugal',
      titulo: 'Outra vez com o cigarro<br><b>na mão?</b>',
      sub: 'A pulseira magnética de pedra vulcânica que leva no pulso e lhe lembra a sua decisão sempre que a vontade chega. Discreta, confortável, para ele e para ela.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Paga na entrega'],
      ],
    },
    acento: '#A16207',   /* o mesmo de Espanha */

    desc: 'A Pulseira Magnética Antitabaco é feita com contas de pedra vulcânica natural, preta e porosa, e um pequeno íman redondo prateado. Chega no seu estojo e caixa de oferta. É elástica, ajusta-se sozinha ao pulso e combina com tudo. A ideia é simples: usa-a o dia todo e, quando a vontade de fumar chega, toca-lhe, sente o íman e lembra-se de porque decidiu deixar. Um gesto pequeno que o ajuda a travar o impulso.',

    puntos: [
      'Pedra vulcânica natural e um íman discreto',
      'Lembra-lhe a sua decisão quando a vontade chega',
      'Elástica: ajusta-se a qualquer pulso',
      'Chega no seu estojo e caixa de oferta',
      'Para ele e para ela · o pack de 2 é para oferecer',
    ],

    formulaRotulo: 'Porque ajuda',
    formulaTitulo: 'Um lembrete que não fica em casa.',
    formulaSub: 'O que a pulseira faz quando a usa.',
    formula: [
      ['escudo', 'Trava o impulso', 'A vontade chega de repente. Tocar na pulseira é a pausa de que precisa para não acender o cigarro.'],
      ['rayo', 'Sempre consigo', 'No trabalho, no carro ou com o café: vai no pulso o dia todo.'],
      ['agua', 'Pedra vulcânica', 'Contas naturais, leves e porosas, com um íman redondo prateado.'],
      ['casa', 'Discreta', 'Parece mais uma pulseira. Ninguém tem de saber porque a usa.'],
    ],

    comparaTitulo: 'Porquê uma pulseira?',
    compara: [
      'Não leva adesivos, pastilhas nem nada para tomar.',
      'Está no seu pulso: acompanha-o em cada momento difícil.',
      'Um presente com intenção para quem quer deixar de fumar.',
    ],

    preguntas: [
      { q: 'Vai tirar-me a vontade de fumar?', a: 'Não é um medicamento nem um tratamento. É um lembrete que leva no pulso: quando a vontade chega, toca-lhe e ajuda-o a parar um momento e a lembrar-se da sua decisão. Se quer apoio médico para deixar o tabaco, fale com o seu médico ou farmacêutico.' },
      { q: 'De que é feita?', a: 'De contas de pedra vulcânica natural, preta, mate e porosa, montadas num fio elástico, com um pendente redondo prateado que leva um íman. Chega num estojo preto transparente dentro de uma caixa de oferta.' },
      { q: 'O tamanho serve-me?', a: 'É elástica e ajusta-se à maioria dos pulsos de adulto, de homem e de mulher.' },
      { q: 'Pode molhar-se?', a: 'É melhor tirá-la para tomar banho, nadar ou lavar a loiça: assim o fio e o íman duram mais.' },
      { q: 'Quem não a deve usar?', a: 'Por causa do íman, não a use se tiver pacemaker ou outro dispositivo médico implantado, nem durante a gravidez sem perguntar antes ao seu médico.' },
      { q: 'Porquê o pack de 2?', a: 'É o mais escolhido: uma para si e outra para oferecer a alguém que também quer deixar de fumar, ou para ter de reserva.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 10 % — nesse caso a encomenda segue com entrega prioritária.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/pulseira-ba-pt.webp?v=1',
    antesDespuesSub: 'O mesmo café de todos os dias: antes com o maço na mão, depois com a pulseira no pulso.',

    /* PREÇOS · os mesmos de Espanha (James 22-10). 'antes' a 0: produto novo. */
    packs: [
      { cant: 1, precio: 25.95, antes: 0, texto: '1 pulseira' },
      { cant: 2, precio: 37.95, antes: 0, texto: '2 pulseiras' },
      { cant: 3, precio: 47.95, antes: 0, texto: '3 pulseiras' },
    ],
    popular: 1,

    anticipado: {
      pct: 10,
      descuento: 2.60,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [23.35, 34.15, 43.15],
    },
  },

  /* ============================================================
     CADERNO MÁGICO DE CALIGRAFIA · PORTUGAL (28-10-2026)
     Dropi PRO id 2294 (edição em português). Kit: 4 cadernos com sulcos (Alfabeto, Números,
     Matemática, Desenho) + caneta mágica com recargas e apoio de dedos. A tinta desaparece
     em 15-20 min (dado do fornecedor). A partir dos 3 anos.
     Preços aprovados por James 28-10: 19,95 / 29,95 / 39,95 €. Só pagamento na entrega
     (o pagamento antecipado ainda não foi aprovado: por isso não leva 'anticipado').
     🔴 Não prometer resultados escolares nem "aprende a escrever em X dias".
     ============================================================ */
  {
    id: 'caderno', enlace: 'caderno', unidad: 'um', promo: 2,
    dropiId: 2294,

    nombre: 'Caderno Mágico de Caligrafia',
    sub: 'Kit de 4 cadernos com sulcos + caneta de tinta que desaparece',
    categoria: 'Criança',
    etiqueta: 'Promoção de Natal',
    etiquetaOro: true,

    foto: 'img/caderno-real.webp?v=1',
    fotos: ['img/caderno-real.webp?v=1', 'img/caderno-passo2.webp?v=1', 'img/caderno-hero.webp?v=1'],

    hero: {
      img: 'img/caderno-heroi.webp?v=1',   /* 28-10: o caderno.js troca o herói da ficha pelo seu (a ecrã inteiro) */
      kicker: 'Promoção de Natal',
      titulo: 'Escreve, apaga sozinho e volta a começar.',
      sub: 'Os cadernos com letras e números em relevo guiam a mão da criança. A tinta da caneta mágica desaparece em 15-20 minutos e o caderno fica pronto para praticar outra vez.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Paga na entrega'],
      ],
    },
    acento: '#2563EB',
    botonAlt: '#EC4899',

    desc: 'O Caderno Mágico de Caligrafia é um kit de 4 cadernos com as letras, os números e os desenhos gravados em sulcos no papel. A criança passa a caneta por dentro do sulco e a própria folha guia-lhe a mão. A tinta da caneta mágica desaparece sozinha em 15-20 minutos, por isso o mesmo caderno serve para praticar uma e outra vez. Traz os cadernos de Alfabeto, Números, Matemática e Desenho, a caneta, recargas de tinta e um apoio de dedos que ensina a pegar bem na caneta.',

    puntos: [
      '4 cadernos: Alfabeto, Números, Matemática e Desenho',
      'Sulcos no papel que guiam a mão da criança',
      'A tinta desaparece em 15-20 min: usa-se vezes sem conta',
      'Caneta, recargas e apoio de dedos incluídos',
      'A partir dos 3 anos · um presente de Natal com utilidade',
    ],

    formulaRotulo: 'Como ajuda',
    formulaTitulo: 'A folha guia, a criança pratica.',
    formulaSub: 'O que tem de diferente de um caderno normal.',
    formula: [
      ['pluma', 'Sulcos que guiam', 'A caneta entra no sulco e a letra sai bem feita, sem sair da linha.'],
      ['agua', 'Tinta que desaparece', 'Em 15-20 minutos a página fica limpa e pronta para repetir.'],
      ['libro', '4 cadernos', 'Letras, números, contas e desenho: do primeiro traço às primeiras palavras.'],
      ['escudo', 'Pega correta', 'O apoio de dedos ensina a segurar bem a caneta desde o início.'],
    ],

    comparaTitulo: 'Porquê o caderno mágico?',
    compara: [
      'Um caderno normal acaba-se. Este volta a ficar em branco sozinho.',
      'Longe dos ecrãs: a criança pratica com papel e caneta.',
      'Cabe numa mochila: serve em casa, no carro ou nas férias.',
    ],

    preguntas: [
      { q: 'Para que idade é?', a: 'A partir dos 3 anos. Os mais pequenos começam pelos traços e desenhos; os maiores praticam letras, números e contas.' },
      { q: 'A tinta desaparece mesmo?', a: 'Sim. A tinta da caneta mágica desaparece sozinha em 15-20 minutos e a página volta a ficar limpa para praticar outra vez.' },
      { q: 'O que vem na caixa?', a: '4 cadernos (Alfabeto, Números, Matemática e Desenho), 1 caneta mágica, recargas de tinta e 1 apoio de dedos para segurar bem a caneta.' },
      { q: 'Os cadernos estão em português?', a: 'Sim, esta é a edição em português.' },
      { q: 'E quando a tinta acabar?', a: 'O kit já traz recargas. Basta trocar a recarga dentro da caneta.' },
      { q: 'Porquê o pack de 2?', a: 'É o mais escolhido: um para cada filho, ou um para oferecer no Natal a um sobrinho ou afilhado.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 10 % — nesse caso a encomenda segue com entrega prioritária.' },
    ],

    fotosResenas: [],

    /* PREÇOS · James 28-10. 'antes' a 0: produto novo. */
    packs: [
      { cant: 1, precio: 19.95, antes: 0, texto: '1 kit' },
      { cant: 2, precio: 29.95, antes: 0, texto: '2 kits' },
      { cant: 3, precio: 39.95, antes: 0, texto: '3 kits' },
    ],
    popular: 1,

    /* 28-10 James: "¿dónde está el pago anticipado?" — como nos outros produtos de Portugal: −10 % e
       entrega prioritária. Preços 17,95 / 26,95 / 35,95 € À ESPERA DO OK de James antes de publicar. */
    anticipado: {
      pct: 10,
      descuento: 2.00,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [17.95, 26.95, 35.95],
    },
  },

  /* ============================================================
     CREME SANGUE DE DRAGÃO · PORTUGAL (02-11-2026)
     Dropi PRO 1568 · SKU CREMA-DRAGON · custo 2,89 €. É a mesma ficha de Espanha (productos.js 'crema'), traduzida;
     o crema.js (cópia do de Espanha, textos em português) troca o herói da ficha pelo seu.
     Rotação real (Dropdata ES, mesmo armazém): 212/dia em 14 dias, 236/dia nos últimos 7.
     Concorrência em Portugal (Biblioteca de Meta, 02-11): só Velofy (velofy-portugal.com), 28 anúncios desde 19-10,
     Pack 2×1 a 39,99 €. Preços aprovados por James 02-11 ("Sí, la crema"): 2 cremes 34,95 € · 4 cremes 54,95 €.
     🔴 Alegações só de APARÊNCIA (Regulamento UE 655/2013): nada de "elimina rugas" nem "rejuvenesce".
     ============================================================ */
  {
    id: 'crema', enlace: 'creme', unidad: 'creme', promo: 4, promoRef: true,
    resenasTotal: 141,   /* avaliações REAIS do creme EELHOE Dragon Blood no AliExpress (141); escritas só ~20 */
    dropiId: 1568,
    dropiSku: 'CREMA-DRAGON',

    nombre: 'Creme Sangue de Dragão',
    sub: 'Creme facial em gel · 50 g · rosto e pescoço',
    categoria: 'Beleza',
    etiqueta: 'Novo em Portugal',
    etiquetaOro: false,

    foto: 'img/crema-caja.webp?v=1',
    fotos: ['img/crema-mano.webp?v=1', 'img/crema-noche.webp?v=1', 'img/crema-caja.webp?v=1'],
    video: 'img/crema-ficha.mp4?v=1',

    hero: {
      img: 'img/crema-hero3.webp?v=1',
      kicker: 'Sangue de Dragão · EELHOE',
      titulo: 'Desperte a sua pele num minuto por dia.',
      sub: 'Creme facial em gel com partículas douradas: hidrata, deixa a pele suave e luminosa, e ajuda a suavizar a aparência das linhas de expressão.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Pague agora ou ao receber'],
      ],
    },
    acento: '#DC2626',

    desc: 'O Creme Sangue de Dragão da EELHOE é um creme facial em gel, rosado e com pequenas partículas douradas, que se espalha com facilidade e absorve depressa sem deixar a pele oleosa. Hidrata o rosto e o pescoço, deixa a pele mais suave e com um aspeto mais luminoso e uniforme, e ajuda a suavizar a aparência das linhas de expressão com o uso diário. Vem num boião de vidro de 50 g com tampa dourada, na sua caixa.',

    puntos: [
      'Hidrata e deixa a pele suave, sem sensação oleosa',
      'Pele com aspeto mais luminoso e uniforme',
      'Ajuda a suavizar a aparência das linhas de expressão',
      'Boião de 50 g · o pack de 2 é o mais pedido',
    ],

    formulaRotulo: 'Como é',
    formulaTitulo: 'Um gel que a sua pele bebe.',
    formulaSub: 'Leve, rápido a absorver e agradável de usar todos os dias.',
    formula: [
      ['agua', 'Hidratação', 'Textura de gel que absorve depressa e deixa a pele fresca, não oleosa.'],
      ['sol', 'Luminosidade', 'Pele com um aspeto mais luminoso e um tom mais uniforme.'],
      ['pluma', 'Suavidade', 'Deixa o rosto e o pescoço suaves ao toque desde a primeira aplicação.'],
      ['escudo', 'Para todos os dias', 'De manhã e à noite, sobre a pele limpa.'],
    ],

    comparaTitulo: 'Porquê este e não outro creme?',
    compara: [
      'Textura de gel: absorve depressa e não deixa a pele oleosa.',
      'Rosto e pescoço com um só creme.',
      'Boião de vidro de 50 g, na sua caixa.',
      'O pack de 2: um para si e outro para oferecer, ou para não ficar sem ele.',
    ],

    preguntas: [
      { q: 'Como se usa?', a: 'Sobre a pele limpa do rosto e do pescoço, de manhã e à noite. Tire um pouco com a ponta dos dedos e espalhe com uma massagem suave até absorver.' },
      { q: 'Deixa a pele oleosa?', a: 'Não. É um creme em gel: absorve depressa e deixa a pele suave, sem sensação oleosa nem pegajosa.' },
      { q: 'Quanto dura um boião?', a: 'Depende de quanto usar, mas com um uso diário normal, no rosto e no pescoço, um boião de 50 g costuma dar para várias semanas.' },
      { q: 'Serve para o meu tipo de pele?', a: 'É um creme hidratante para o dia a dia. Se tiver a pele muito sensível, experimente primeiro numa zona pequena. Não aplique sobre feridas nem perto dos olhos.' },
      { q: 'Porquê o pack de 2?', a: 'É o mais escolhido: um para si e outro para oferecer, ou dois para não ficar sem creme a meio do tratamento.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 10 % — nesse caso a encomenda segue com entrega prioritária.' },
      { q: 'E se não me convencer?', a: 'Tem 14 dias desde que o recebe para o devolver por abrir. Se chegar com algum defeito, escreva-nos por WhatsApp e resolvemos.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/crema-ba-pt.webp?v=1',
    antesDespuesSub: 'Imagem ilustrativa: o aspeto da pele com o uso diário do creme. Os resultados variam de pessoa para pessoa.',

    /* PREÇOS · James 02-11. 'antes' a 0: produto novo. Não há unidade solta (como em Espanha e na Velofy). */
    packs: [
      { cant: 2, precio: 34.95, antes: 0, texto: '2 cremes' },
      { cant: 4, precio: 54.95, antes: 0, texto: '4 cremes' },
    ],
    popular: 0,

    /* Pagamento antecipado −10 % como os outros produtos de Portugal: 31,45 / 49,45 € aprovado por James 02-11. */
    anticipado: {
      pct: 10,
      descuento: 2.00,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [31.45, 49.45],
    },
  },

  /* ============================================================
     DESENTUPIDOR EM PÓ · PORTUGAL (11-11-2026)
     Dropi PRO id 1925 "Limpiadores de Desagües Potente 110G" · custo 1,49 € sem IVA (1,80 € com IVA).
     É o mesmo frasco "Sink & Drain Cleaner · VALUE PACK!" que no Chile se vende como DRAINPRO.
     James 11-11: "arma la misma página que tenemos en Chile, solamente cámbiale cosas de Portugal" + "Sí, autorizo"
     → desenho da DRAINPRO do Chile (desentupidor.css + desentupidor.js, só atuam com body.p-desentupidor),
     ligado à loja: o formulário, os packs, o pagamento antecipado e o painel são os da loja.
     PREÇOS 03-12 James ("dale hazlo así"): 4 frascos 28,99 · 6 frascos 36,99 · 10 frascos 49,99 € (antecipado 26,09 · 33,29 · 44,99).
     (11-11 eram 2/4/10 a 27,99/37,99/54,99.) O mais barato na Biblioteca da Meta PT (03-12) é a PowerPipe:
     2 por 29,99 · 4 por 39,99 · 6 por 49,99 €. Dropi PRO plataforma Portugal: id 1906 (mesmo SKU LIMPIADOR-24446).
     ============================================================ */
  {
    /* promo: 10 = a secção de promoção da loja empurra o pack de 10. promoRef 65.98: o preço riscado é o de comprar
       esses 10 frascos como pack de 4 + pack de 6 separados (28,99 + 36,99), um preço que se aplica HOJE nesta mesma
       página (igual que no desatascador de Espanha). */
    /* notaArriba + resenasTotal: nota real em cima e as 106 opiniões (James 03-12 "4,8 mínimo", igual a Espanha 02-12) */
    id: 'desentupidor', enlace: 'desentupidor', unidad: 'um', promo: 10, promoRef: 65.98, notaArriba: true, resenasTotal: 106,
    dropiId: 1925,

    nombre: 'Desentupidor em Pó',
    sub: 'Oxigénio ativo · desentope canos e ralos em 20 minutos',
    categoria: 'Casa',
    etiqueta: 'Novo em Portugal',
    etiquetaOro: true,

    foto: 'img/desentupidor-frasco.webp?v=1',
    fotos: ['img/desentupidor-frasco.webp?v=1', 'img/desentupidor-cozinha.webp?v=1', 'img/desentupidor-duche.webp?v=1'],

    hero: {
      img: 'img/desentupidor-heroi.webp?v=1',   /* o desentupidor.js troca o herói da ficha pelo da DRAINPRO */
      kicker: 'Oxigénio ativo · sem canalizador · sem soda cáustica',
      titulo: 'O cano entupido, desentupido em 20 minutos.',
      sub: 'Deita o pó, junta água quente e a água volta a escoar. Lava-loiça, duche, lavatório e sanita.',
      datos: [
        ['envio', 'Portes grátis'],
        ['reloj', 'Em 24-48 h'],
        ['pago', 'Paga na entrega'],
      ],
    },
    acento: '#22C8E6',
    botonAlt: '#FFD21F',

    desc: 'O Desentupidor em Pó desentope o lava-loiça, o duche, o lavatório e a sanita sem chamar o canalizador. É oxigénio ativo: em contacto com a água quente liberta pressão e calor controlados que soltam a gordura, o cabelo, o papel e os restos de comida presos no cano. Foi pensado para os canos de PVC de casa e não deixa o cheiro a químico dos desentupidores líquidos. Cada frasco traz 110 g.',

    puntos: [
      'Desentope em 20-30 minutos',
      'Oxigénio ativo: sem soda cáustica',
      'Para canos de PVC',
      'Lava-loiça, duche, lavatório e sanita',
      'Tira o mau cheiro de raiz',
    ],

    formulaRotulo: 'O que é',
    formulaTitulo: 'Não é soda cáustica: é oxigénio ativo.',
    formulaSub: 'O que acontece quando junta a água quente.',
    formula: [
      ['agua', 'Oxigénio ativo', 'Com a água quente liberta pressão e calor que soltam o que está preso.'],
      ['escudo', 'Para canos de PVC', 'Os de quase todas as casas: não deforma o plástico.'],
      ['rayo', 'Em 20 minutos', 'Deita, espera e enxagua: a água volta a escoar.'],
      ['casa', 'Para toda a casa', 'Cozinha, duche, lavatório e sanita com o mesmo pó.'],
    ],

    comparaTitulo: 'Contra os desentupidores líquidos',
    compara: [
      'Dissolve gordura, cabelo, papel e restos de comida.',
      'Atua dentro do cano, não só pelo centro.',
      'Um frasco por ralo, guardado para a próxima vez.',
    ],

    preguntas: [
      { q: 'Em quanto tempo desentope?', a: 'Na maioria dos casos o ralo fica livre 20 a 30 minutos depois de aplicar. Num entupimento forte, repita a aplicação.' },
      /* 03-12: a etiqueta real do frasco diz "Warning: This product is corrosive" → nada de "não corrosivo" nem "metal e cobre" (James "como España") */
      { q: 'Serve para os meus canos?', a: 'Foi pensado para os canos de PVC, os de quase todas as casas: não deforma o plástico. Não o use em canos de cobre ou de metal antigo. Use luvas e evite o contacto com a pele e os olhos.' },
      { q: 'Onde posso usar?', a: 'No lava-loiça, no lavatório, no duche, na banheira e na sanita. Funciona com entupimentos de gordura, cabelo, papel e restos de comida.' },
      { q: 'Como se usa?', a: 'Deite 50 a 100 g de pó no ralo seco, junte uma chávena de água quente (cerca de 60 °C, sem ferver) e espere 20-30 minutos. Depois enxague com água da torneira.' },
      { q: 'Quanto rende um frasco?', a: 'Cada frasco traz 110 g: dá para uma aplicação num ralo muito entupido ou duas de manutenção. Por isso compensa o pack de 10: um para cada ralo da casa e outros guardados para a próxima.' },
      { q: 'Como é que pago?', a: 'À escolha. Pode pagar ao estafeta quando receber a encomenda, ou pagar agora com cartão e poupar 10 % — nesse caso a encomenda segue com entrega prioritária.' },
    ],

    fotosResenas: [],
    antesDespues: 'img/desentupidor-cano.webp?v=1',
    antesDespuesSub: 'O mesmo cano por dentro: entupido de gordura, e 20 minutos depois de uma aplicação.',

    /* PREÇOS · James 03-12 ("dale hazlo así"). 'antes' a 0: produto novo. O pack de 10 é o destacado. */
    packs: [
      { cant: 4, precio: 28.99, antes: 0, texto: '4 frascos' },
      { cant: 6, precio: 36.99, antes: 0, texto: '6 frascos' },
      { cant: 10, precio: 49.99, antes: 0, texto: '10 frascos' },
    ],
    popular: 2,

    /* Pagamento antecipado −10 % (James 03-12): 26,09 / 33,29 / 44,99 €. */
    anticipado: {
      pct: 10,
      descuento: 2.90,
      envio: 'Entrega prioritária',
      titulo: 'Pague agora',
      sub: 'Com entrega prioritária, sem custo. Paga-se com cartão ou PayPal.',
      precios: [26.09, 33.29, 44.99],
    },
  },
];

/* ficha.js procura window.PRODUCTOS. Em Portugal o catálogo chama-se PRODUTOS,
   por isso aponta-se aqui: é o mesmo objeto, não uma cópia. */
window.PRODUCTOS = window.PRODUTOS;
/* A loja de Portugal vive em /pt/: o logótipo e os "outros produtos" ficam dentro dela (/pt/selante/),
   nunca mandam para a loja de Espanha. */
window.BASE_TIENDA = '/pt/';
/* 23-10-2026: Portugal já tem o seu próprio WhatsApp (+351 918 470 538), dado por James.
   ficha.js usa (window.WA_NUM || '34672423735'), por isso Espanha fica como estava. */
/* 10-11-2026: o +351 foi bloqueado pela Meta (07-11). Enquanto não há número português novo, Portugal atende pelo +34 661 72 98 24 (Inês já responde aí). */
/* 10-11-2026 (tarde): número português novo +351 913 080 531 (Konecta conexão 42). Inês responde aí. */
window.WA_NUM = '351913080531';

window.PRECIOS_APROBADOS = [28.50, 38.50, 48.50, 26.50, 36.50, 46.50,
  /* 22-10 James: selante e pulseira com os mesmos preços de Espanha (com e sem pagamento antecipado) */
  28.99, 38.99, 58.99, 25.99, 34.99, 52.99,
  25.95, 37.95, 47.95, 23.35, 34.15, 43.15,
  /* 23-10 James "dale": spray reparador de riscos com os mesmos preços de Espanha */
  20.99, 28.99, 41.99, 18.99, 25.99, 37.79,
  /* 28-10 James: caderno mágico (na entrega) + pagamento antecipado −10 % */
  19.95, 29.95, 39.95, 17.95, 26.95, 35.95,
  /* 02-11 James "Sí, la crema": creme sangue de dragão 2 × 34,95 · 4 × 54,95 (antecipado 31,45 / 49,45 à espera do OK) */
  34.95, 54.95, 31.45, 49.45,
  /* 03-12 James "dale hazlo así": desentupidor 4 × 28,99 · 6 × 36,99 · 10 × 49,99 (antecipado 26,09 / 33,29 / 44,99) */
  28.99, 36.99, 49.99, 26.09, 33.29, 44.99];
