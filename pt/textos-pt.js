/* ============================================================
   TEXTOS EM PORTUGUÊS DE PORTUGAL · Jaye Group

   Este ficheiro é o ÚNICO que traduz a página. ficha.js é o mesmo dos dois
   países: lê estas chaves e, se alguma faltar, fica o texto espanhol. Por isso
   um arranjo faz-se UMA vez e serve para Espanha e para Portugal.

   OJO (nota para mí, no para el cliente): esto es portugués DE PORTUGAL, no de
   Brasil. Nada de "você", "time", "celular", "legal" ni gerundio brasileño. En
   Portugal se usa "está a receber" y no "está recebendo". Un portugués nota la
   diferencia en dos frases y desconfía.
   ============================================================ */
window.TEXTOS = {
  _pais: 'PT',
  locale: 'pt-PT',
  marca: 'Jaye Group Portugal',
  /* 22-10: o botão verde do herói saía em espanhol ("¿Dudas? Pídelo por WhatsApp") */
  pideWa: 'Dúvidas? Encomende pelo WhatsApp',
  correo: 'apoio@jayegroup.com.es',

  /* ---- indicativos: Portugal primeiro ---- */
  paises: [
    ['PT', '+351', 9, 'Portugal'],
    ['BR', '+55', 11, 'Brasil'],
    ['ES', '+34',  9, 'Espanha'],
    ['AO', '+244', 9, 'Angola'],
    ['CV', '+238', 7, 'Cabo Verde'],
    ['FR', '+33',  9, 'França'],
    ['GB', '+44', 10, 'Reino Unido'],
    ['DE', '+49', 11, 'Alemanha'],
    ['CH', '+41',  9, 'Suíça'],
    ['MZ', '+258', 9, 'Moçambique'],
  ],

  /* ---- formulário ---- */
  lNombre: 'Nome completo',
  phNombre: 'Ex: Maria Silva Costa',
  eNombre: 'Escreva o seu nome completo.',
  lMovil: 'Telemóvel',
  phMovil: '912 345 678',
  eMovil: 'Verifique o seu telemóvel: em Portugal são 9 algarismos e começa por 9.',
  eMovilOtro: 'Verifique o seu número de telemóvel.',
  lCorreo: 'Correio eletrónico (opcional)',
  phCorreo: 'Ex: maria@gmail.com',
  eCorreo: 'Escreva um correio válido: é aí que lhe enviamos a confirmação da encomenda.',
  lDir: 'Morada',
  phDir: 'Rua, número, andar e porta',
  eDir: 'Escreva a rua e o número.',
  eDirNum: 'Falta o número da morada: sem isso a transportadora não consegue entregar.',
  lRef: 'Indicações para o estafeta',
  opcional: '(opcional)',
  phRef: 'Portão, campainha, horário em que está em casa…',
  lCP: 'Código postal',
  phCP: '1000-001',
  eCP: 'O código postal são 4 algarismos, um hífen e mais 3. Exemplo: 1000-001.',
  lCiudad: 'Localidade',
  phCiudad: 'Ex: Lisboa',
  eCiudad: 'Escreva a sua localidade.',
  lProvincia: 'Distrito',
  elige: 'Selecione…',
  eProvincia: 'Selecione o seu distrito.',
  sinCobertura: 'Lamentamos: ainda não entregamos nos Açores nem na Madeira. Entregamos em todo o Portugal continental.',

  /* ---- botão e notas ----
     O texto do botão é obrigatório: o artigo 4.º do Decreto-Lei 24/2014 exige
     que se diga que a encomenda obriga a pagar. */
  /* "Comprar" e inequivoco em linguagem corrente e cumpre o art. 4.º do
     DL 24/2014, que pede a mesma clareza que a diretiva europeia (e o TJUE,
     no acordao de 7-4-2022, confirmou que nao ha formula obrigatoria). */
  btnPedir: 'Comprar · pagamento na entrega',
  enviando: 'A enviar…',
  /* Ja nao diz "nao paga nada agora": com duas formas de pagamento no mesmo
     ecra, essa frase deixa de ser verdade assim que o cliente escolhe pagar
     adiantado. */
  notaCod: 'Paga ao estafeta quando receber a encomenda. Confirmamos a encomenda por WhatsApp.',
  notaPre: 'Ao enviar a encomenda levamo-lo à página de pagamento. A sua encomenda segue com entrega prioritária.',
  /* ---- saida por WhatsApp para quem se atrapalha no formulario ----
     Antes apontava para o correio porque nao havia numero. O mesmo numero
     de Espanha (+34), por decisao de James em 26-09-2026. A mensagem vai
     pre-preenchida com o produto, como no Chile. */
  dudas: 'Complica-se preencher? ',
  msgWa: 'Olá, quero encomendar ',
  msgWaHero: 'Olá, tenho interesse em: ',
  interesar: 'Também lhe pode interessar',
  desdeOtros: 'desde ',
  conQuien: 'Com quem enviamos',
  msgWa2: ' e o formulário está a complicar-se',
  ayudaWa: 'Escreva-nos por WhatsApp',
  yTeAyudamos: ' e tratamos nós.',
  seTeComplica: 'Está com dificuldades? Escreva-nos para ',
  pedidoPagar: 'Último passo: pague a sua encomenda',
  gracias: 'Obrigado, ',
  pagaTxt: 'Pague agora com cartão ou PayPal e a sua encomenda segue com entrega prioritária.',
  pagarBtn: 'Pagar ',
  pagarBtn2: 'com cartão ou PayPal',
  /* 27-10: textos do link pessoal de pagamento e do pagamento com cartão/PayPal (saíam em espanhol) */
  escribenosWa: 'Escreva-nos por WhatsApp',
  totalPagar: 'Total a pagar: ',
  ppCargando: 'A carregar o pagamento seguro…',
  ppComprobando: 'A confirmar o pagamento…',
  ppCancelado: 'O pagamento não foi concluído. Pode tentar de novo quando quiser.',
  ppError: 'Não foi possível iniciar o pagamento. Tente de novo ou use a outra opção abaixo.',
  ppNoConfirma: 'Não conseguimos confirmar o pagamento. Se lhe foi cobrado, escreva-nos por WhatsApp e vemos isso de imediato.',
  ppPagadoTit: 'Pagamento recebido!',
  ppPagadoTxt: 'A sua encomenda está paga e segue com entrega prioritária. Escrevemos-lhe por WhatsApp quando estiver a caminho.',
  ppYaPagado: 'Esta encomenda já está paga. Escrevemos-lhe por WhatsApp quando estiver a caminho.',
  ppEnlaceMal: 'Este link de pagamento não está disponível',
  ppEnlaceMal2: 'Escreva-nos e ajudamos com a sua encomenda.',
  ppEnlaceMal3: 'Verifique a ligação à internet ou escreva-nos.',
  pagaCaptura: 'Depois de pagar, envie-nos a captura do pagamento por WhatsApp e deixamos tudo confirmado.',
  mandarCaptura: 'Enviar a captura por WhatsApp',
  msgPagado: 'Olá, já paguei a minha encomenda de ',
  msgPagado2: '. Envio a captura do pagamento.',
  pedidoRecibido: 'Encomenda recebida',
  teEscribimos: 'Escrevemos-lhe por WhatsApp para o ',
  paraConfirmar: ' para confirmar o envio.',
  pagasRecibes: 'Paga quando receber.',
  huellaSoloPre: 'Como a sua encomenda anterior não pôde ser entregue, esta fica com pagamento antecipado: com cartão ou PayPal, mais barata e com entrega prioritária. Reveja o total e carregue outra vez no botão.',
  avisoEntrega: 'A sua encomenda chega em 24-48 h úteis. Como paga ao receber, o estafeta entrega-a em mão: se nesses dias não estiver, avise-nos pelo WhatsApp e indicamos outro dia ou que a deixe a alguém de confiança. Assim chega à primeira 🚚',
  falloBtnWa: 'Escrever-nos por WhatsApp',
  pagaAhoraAhorra: 'Pague agora e poupe ',
  yPrioritaria: 'e receba com entrega prioritária',
  seTeComplicaWa: 'Está com dificuldades? Escreva-nos por WhatsApp e tratamos nós da encomenda',
  asuntoPedido: 'Encomenda de ',
  asuntoQuiero: 'Quero encomendar ',

  /* ---- pagamento ---- */
  pagoCod: 'Paga ao receber',
  pagoCodSub: 'Portes grátis · 24-48 h',
  pagaAhora: 'Pague agora',
  ahorras: 'Poupa ',
  subtotal: 'Subtotal',
  descuento: 'Desconto',
  envio: 'Portes',
  gratis: 'Grátis',
  totalCod: 'Total a pagar na entrega',
  totalPre: 'Total a pagar agora',

  /* ---- opiniões do produto ----
     A linha da fonte é OBRIGATÓRIA e não se esconde: são avaliações de
     compradores DO PRODUTO, não de clientes da nossa loja. */
  revTit: 'Opiniões do produto',
  revFuente: 'Avaliações de compradores verificados deste produto.',
  compraVerificada: 'Compra verificada',
  resenas: 'avaliações',

  /* ---- textos soltos da ficha ---- */
  desde: 'Desde',
  desdePie: '· portes grátis e paga quando o receber em casa.',
  pedirAhora: 'Quero encomendar o meu',
  saleHoy: 'Sai hoje do nosso armazém em Sevilha. Paga quando o receber.',
  masVendido: 'Mais vendido',
  mejorPrecio: 'Melhor preço',
  verMas: 'Ver mais avaliações',
  masExp: 'Mais opiniões de compradores deste produto',

  /* ---- cabeçalho e botão grande ---- */
  ctaGrande: 'Quero o meu, pago na entrega',
  ctaSub: 'Portes grátis · Não paga nada adiantado',
  recienLlegado: 'Acabado de chegar a Portugal · seja das primeiras a experimentar',
  pideTit: 'Encomende o seu',
  faqTit: 'Perguntas frequentes',

  /* ---- transportadoras ---- */
  enviamosCon: 'Enviamos com',
  carriers: ['CTT Express', 'MRW'],
  sellos: [
    ['CTT Express', 'Em 24/48 h em todo o continente'],
    ['MRW', 'Entrega ao domicílio'],
    ['Paga na entrega', 'Ao estafeta, quando já o tem na mão'],
    ['Portes grátis', 'Sem custos de envio'],
  ],

  /* ---- o que garantimos ---- */
  resRotulo: 'O que lhe garantimos',
  resTit: 'Sem letras pequenas',
  resDatos: [
    ['24-48 h', 'de entrega em Portugal continental'],
    ['0 €', 'de portes de envio'],
    ['14', 'dias para desistir da compra'],
    ['2', 'formas de pagamento: na entrega ou já com cartão'],
  ],
  /* 28-10: para os produtos sem pagamento antecipado (caderno) a última fica esta */
  resDatoSinAnticipo: ['0 €', 'adiantado: paga na entrega'],

  /* ---- garantia ----
     Em Portugal o direito de livre resolução são 14 dias (Decreto-Lei 24/2014)
     e a garantia legal são 3 anos (Decreto-Lei 84/2021). E o Livro de
     Reclamações Eletrónico é OBRIGATÓRIO com ligação visível (Lei 144/2015). */
  selloArriba: 'GARANTIA',
  selloAbajo: 'DO PRODUTO',
  dias: 'DIAS',
  garTit: 'Compra sem risco',
  garTxt: 'Se a sua encomenda chegar danificada, com defeito ou diferente do descrito, trocamos ou devolvemos o dinheiro sem custos. Além disso, tem <b>14 dias</b> a contar da entrega para desistir da compra, com o produto sem uso e na embalagem original; o custo da devolução é por sua conta.',
  garChips: ['Troca ou devolução', '14 dias para desistir', 'Paga na entrega'],
  garPie: 'Para usar a garantia basta escrever-nos para ',
  garPie2: ' ou por WhatsApp.',
  livroReclamacoes: true,

  /* ---- saída ---- */
  exitTit: 'Falta pouco?',
  exitTxt: 'A sua encomenda chega em <b>24 a 48 h</b> com <b>portes grátis</b>. Não paga nada agora: <b>paga ao estafeta</b> quando a receber em casa.',
  exitBtn: 'Quero terminar a minha encomenda',
  exitMail: 'ou escreva-nos para ',

  /* ---- falha de ligação ---- */
  falloTit: 'Não conseguimos registar a sua encomenda',
  falloTxt: 'A ligação falhou mesmo no momento do envio, e não lhe queremos dizer que ficou registada se não é verdade.<br>Os seus dados ficaram guardados: tente novamente daqui a pouco, ou escreva-nos que tratamos disso nós.',
  falloBtn: 'Escrever para o apoio',
  asuntoFallo: 'A minha encomenda não foi confirmada',
  cuerpoFallo: 'Olá, fiz a minha encomenda de ',
  cuerpoFallo2: ' na página e não foi confirmada. O meu nome é ',

  /* ---- os dois passos do formulário ---- */
  paso1: 'Quantas quer?',
  paso2: 'Como quer pagar?',
  btnPedirPre: 'Pagar agora ',

  /* ============================================================
     DESENHO DO BÁLSAMO (balsamo.js) — o mesmo de Espanha, em português.
     O ficheiro balsamo.js é partilhado: se estas chaves não existirem,
     cai para o espanhol. Os caminhos das fotos vão sem ../ : o próprio
     balsamo.js põe-no quando o país é PT.
     ============================================================ */
  baCifra1: 'gramas que cabem na mala',
  baCifra2: 'ativos na fórmula',
  baCifra3: 'mãos sujas',

  baPasosRot: 'Como se usa',
  baPasosH2: 'Três gestos, <em>e está feito.</em>',
  baPasos: [
    ['Roda a base', 'Um giro e assoma um pouco de bálsamo. Não é preciso sujar as mãos nem calcular quantidade: sai o que precisa.'],
    ['Deslize-o', 'Passe o stick pelo malar, o contorno, os lábios, o pescoço ou o decote. Absorve rápido e não deixa sensação oleosa.'],
    ['Quando quiser', 'De manhã, à noite ou a meio da tarde para retocar. Vai antes da maquilhagem ou por cima, sem a arrastar.'],
  ],

  baTraeRot: 'O que o torna diferente',
  baTraeH2: 'Não é um creme: <em>é um gesto.</em>',

  baFotos: [
    ['img/balsamo-uso.webp?v=1',
     'Uma mulher de cerca de cinquenta anos a deslizar o bálsamo VITALIS pelo malar',
     'O gesto', 'Dois segundos e está feito',
     'Desliza diretamente sobre a pele, sem mãos e sem medir quantidade. Por isso se usa mesmo todos os dias, e não fica na gaveta.'],
    ['img/balsamo-mano.webp?v=1',
     'O stick de bálsamo de colagénio VITALIS na mão, com o seu rótulo dourado',
     'Onde se aplica', 'Rosto, lábios, pescoço e decote',
     'Um só produto para todas as zonas que ficam secas. Nada de ter um frasco diferente para cada parte da cara.'],
    ['img/balsamo-bolso.webp?v=1',
     'O stick ao lado de uma mala, uns óculos de sol e um frasco de perfume sobre uma mesa de mármore',
     'Vai consigo', 'Nove gramas, e pronto',
     'É sólido: não se entorna na mala nem seca como um frasco aberto. Leva-o consigo e retoca onde estiver.'],
  ],
};
