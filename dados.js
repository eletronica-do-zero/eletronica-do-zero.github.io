/*
  TUDO QUE MUDA NO SITE FICA NESTE ARQUIVO.
  Edite, salve e recarregue a página.

  Comissão: quando o AliExpress Portals aprovar seu cadastro, gere o link de
  cada peça no painel e cole em "afiliado". O botão passa a usar esse link e o
  aviso de publicidade aparece sozinho. Com "afiliado" vazio, vale o "link".

  "comprado" só existe quando o anúncio do site não é o mesmo em que eu comprei
  a peça. Guarda o endereço original e não aparece na página.
*/

const PROJETO = {
  // De 0 a 100. É o "carregando..." do vídeo.
  montagem: 0,

  // Aparece no destaque do começo, logo acima dos botões das redes.
  convite: "No próximo eu ligo tudo na protoboard. Siga para ver se ele acorda:",

  // Cole o endereço completo do perfil. Rede vazia não aparece no site.
  redes: {
    TikTok: "https://www.tiktok.com/@duzeiro7",
    Instagram: "https://www.instagram.com/edu7.code/",
    YouTube: "https://www.youtube.com/@Edu7Code",
  },
};

const PECAS = [
  {
    papel: "Rosto",
    nome: "Tela redonda de 2,1″ (GC9B72, 360×360)",
    foto: "fotos/tela.jpg",
    alt: "Verso azul da tela redonda, com o nome do chip GC9B72 impresso",
    texto: "É aqui que os olhos vão aparecer. Os pinos vêm soltos, então esta peça precisa de solda.",
    opcao: "",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005012548806421.html",
    afiliado: "https://s.click.aliexpress.com/e/_c2vg2vIt",
  },
  {
    papel: "Cérebro",
    nome: "Placa ESP32-S3 N16R8",
    foto: "fotos/esp32.jpg",
    alt: "Placa preta ESP32-S3 com duas entradas USB-C na palma da mão",
    texto: "Manda em tudo: escuta pelo microfone, mexe os olhos e conecta o robô ao Wi-Fi. Esta versão já vem com os pinos soldados.",
    opcao: "N16R8 Soldered",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005007010345446.html",
    afiliado: "https://s.click.aliexpress.com/e/_c36lEzW5",
    comprado: "https://pt.aliexpress.com/item/1005009330328373.html",
  },
  {
    papel: "Ouvido",
    nome: "Microfone INMP441",
    foto: "fotos/microfone.jpg",
    alt: "Microfone redondo minúsculo ao lado de uma barra de pinos amarela",
    texto: "É menor que uma moeda, e é por ele que o robô vai me ouvir. Também vem com os pinos soltos para soldar.",
    opcao: "",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005010798450348.html",
    afiliado: "https://s.click.aliexpress.com/e/_c3x0Tr6p",
  },
  {
    papel: "Voz",
    nome: "Alto-falante 3525, 4 Ω e 3 W",
    foto: "fotos/alto-falante.jpg",
    alt: "Alto-falante retangular branco e preto com fio vermelho e preto",
    texto: "É por aqui que ele vai me responder. O anúncio tem vários modelos: o meu é o branco.",
    opcao: "3525 4ohm 3W-2.0port",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005005699690954.html",
    afiliado: "",
  },
  {
    papel: "Pulmão",
    nome: "Amplificador MAX98357A",
    foto: "fotos/amplificador.jpg",
    alt: "Plaquinha roxa do amplificador com conector verde de parafuso",
    texto: "O som que sai da placa é fraco demais, e esta plaquinha dá o fôlego. Para ligar o alto-falante, corte o plugue dele, desencape a ponta dos dois fios e prenda no conector verde: vermelho no + e preto no −.",
    opcao: "1Pcs MAX98357-1",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005009601886478.html",
    afiliado: "https://s.click.aliexpress.com/e/_c3oZP7zr",
    comprado: "https://pt.aliexpress.com/item/1005007629020891.html",
  },
  {
    papel: "Esqueleto",
    nome: "Protoboard de 830 furos",
    foto: "fotos/protoboard-esp32.jpg",
    alt: "Uma protoboard branca com o ESP32 encaixado",
    texto: "Uma só basta para montar o robô. Você encaixa as peças e os fios nos furos e pode mudar as ligações sem solda.",
    opcao: "830 holes white",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005012141258503.html",
    afiliado: "https://s.click.aliexpress.com/e/_c3UoshkH",
  },
  {
    papel: "Nervos",
    nome: "Jumpers de 15 cm",
    foto: "fotos/jumpers.jpg",
    alt: "Maços de fios coloridos com pontas pretas",
    texto: "Levam energia e sinal de uma peça para a outra. O robô usa 14 macho–macho e 8 macho–fêmea. O kit misto traz os dois, e ainda sobra.",
    opcao: "3Kinds 120Pin, 15cm",
    quantidade: 1,
    link: "https://pt.aliexpress.com/item/1005007791959958.html",
    afiliado: "https://s.click.aliexpress.com/e/_c4FYFUTn",
    comprado: "https://pt.aliexpress.com/item/1005012169812598.html",
  },
];

// A novidade mais recente vem primeiro.
// "video" é opcional: cole o endereço do episódio para aparecer o link.
// O episódio mais recente com "video" e "capa" vira o destaque do começo do site.
const DIARIO = [
  {
    quando: "A seguir",
    titulo: "Montar na protoboard",
    texto: "Primeiro eu soldo os pinos da tela e do microfone. Depois ligo tudo e descubro se ele acorda.",
    video: "",
    futuro: true,
  },
  {
    quando: "Dezembro de 2026",
    titulo: "Episódio 1: as peças chegaram",
    texto: "Mostrei cada peça na mesa e uma prévia dos olhos dele. Ligado de verdade? Ainda não.",
    video: "https://www.instagram.com/reel/Dg-ygv_RSSB/",
    capa: "fotos/ep1.jpg",
  },
];
