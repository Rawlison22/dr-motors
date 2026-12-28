// Catálogo completo DR Motors — dados e fotos do site oficial da Shineray do Brasil
// (shineray.com.br/produto/<slug>/), coletados em 2026-12-26. Sem preços.
// Fotos são hotlink do site oficial: se a Shineray trocar a foto lá, troca aqui.
// Exceção: Jet 125C, com fotos/vídeo próprios da loja (modelo fora de linha).
export type CatalogColor = { name: string; image: string };
export type CatalogModel = {
  name: string; officialName: string; slug: string; page: string;
  category: string; cc: number | null; tagline?: string; description?: string;
  specs: [string, string][]; colors: CatalogColor[]; colorNames: string[];
  cover: string; gallery: string[]; video?: string; youtubeId?: string; poster?: string; local?: boolean;
};
const B = import.meta.env.BASE_URL;
export const catalog: CatalogModel[] = [
{
 "name": "Phoenix 50C",
 "slug": "phoenix-50",
 "page": "https://www.shineray.com.br/produto/phoenix-50/",
 "youtubeId": "l6JdIPUgUuU",
 "category": "Ciclomotor",
 "cc": 50,
 "tagline": "Um ciclomotor que entrega alta economia e um visual arrojado.",
 "description": "Ciclomotor econômico e de visual arrojado, com iluminação Full LED, garfo telescópico na dianteira e suspensão bi-shock na traseira. Partida elétrica e pedal.",
 "specs": [
  [
   "Câmbio",
   "4 marchas"
  ],
  [
   "Embreagem",
   "Semiautomática centrífuga, multidiscos em óleo"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "47,6 cc"
  ],
  [
   "Potência máxima",
   "5,6 CV / 8500 RPM"
  ],
  [
   "Torque máximo",
   "6,6 N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1950mm"
  ],
  [
   "Largura Total",
   "680mm"
  ],
  [
   "Altura Total",
   "1100mm"
  ],
  [
   "Altura do assento",
   "760mm"
  ],
  [
   "Distância entre eixos",
   "1300mm"
  ],
  [
   "Distância do solo",
   "120mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso bruto",
   "93kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "3,5L"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "2.75 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=220mm)"
  ],
  [
   "Traseiro",
   "Tambor (Ø=110mm)"
  ],
  [
   "Alimentação",
   "Carburador"
  ],
  [
   "Iluminação",
   "Full LED"
  ],
  [
   "Ignição",
   "CDI (Ignição por descarga capacitiva)"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S-Cor-4.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S-Cor-1.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S-Cor-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S-Cor-3.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Branco-Marrom",
  "Cinza",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/07/Galeria-01.webp"
 ],
 "officialName": "PHOENIX 50 S"
},
{
 "name": "Jet 125C",
 "officialName": "Jet 125C (estoque da loja)",
 "slug": "jet-125c",
 "page": "https://www.shineray.com.br/produto/jet-125/",
 "category": "Cub",
 "cc": 125,
 "tagline": "Carburada · fotos reais da loja",
 "description": "Modelo de estoque da DR Motors, com fotos e vídeo reais da moto na loja. A Shineray parou de fabricar esta versão carburada.",
 "specs": [
  [
   "Motor",
   "123,67 cc"
  ],
  [
   "Potência máxima",
   "8,15 CV / 7.500 RPM"
  ],
  [
   "Câmbio",
   "4 marchas"
  ],
  [
   "Alimentação",
   "Carburador"
  ],
  [
   "Tanque",
   "3L"
  ],
  [
   "Torque máximo",
   "8,0N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1910mm"
  ],
  [
   "Largura Total",
   "660mm"
  ],
  [
   "Altura Total",
   "1105mm"
  ],
  [
   "Altura do assento",
   "750mm"
  ],
  [
   "Distância entre eixos",
   "1275mm"
  ],
  [
   "Distância do solo",
   "110mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso líquido",
   "92kg"
  ],
  [
   "Peso em ordem de marcha",
   "96kg"
  ],
  [
   "Peso bruto total",
   "246kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "80 / 100 / 14”"
  ],
  [
   "Dianteiro",
   "Disco (Ø = 220mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø = 111mm) com acionamento mecânico"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": B + "motos/jet-125c/JET_125.png"
  }
 ],
 "colorNames": [
  "Vermelho"
 ],
 "cover": B + "motos/jet-125c/JET_125.png",
 "gallery": [
  B + "motos/jet-125c/IMG_3718.jpg",
  B + "motos/jet-125c/IMG_3719.jpg",
  B + "motos/jet-125c/IMG_3721.jpg",
  B + "motos/jet-125c/IMG_3725.jpg",
  B + "motos/jet-125c/IMG_3726.jpg",
  B + "motos/jet-125c/IMG_3727.jpg",
  B + "motos/jet-125c/IMG_3728.jpg"
 ],
 "video": B + "motos/jet-125c/IMG_3736_720p.mp4",
 "poster": B + "motos/jet-125c/thumbnail.jpg",
 "local": true
},
{
 "name": "New Jet 125C",
 "slug": "jet-125",
 "page": "https://www.shineray.com.br/produto/jet-125/",
 "youtubeId": "bnt1FeZ1d5Y",
 "category": "Cub",
 "cc": 125,
 "tagline": "NEW JET 125: equilíbrio entre desempenho arrebatador e economia inteligente.",
 "description": "Cub com painel digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco, farol full LED, setas em LED e guarda-volumes. Acessórios: porta USB 5V, gancho para bolsa, protetor de escapamento, cavalete central e descanso lateral.",
 "specs": [
  [
   "Câmbio",
   "4 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "123,67 cc"
  ],
  [
   "Potência máxima",
   "8,15 CV / 7.500 RPM"
  ],
  [
   "Torque máximo",
   "8,0N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1910mm"
  ],
  [
   "Largura Total",
   "660mm"
  ],
  [
   "Altura Total",
   "1105mm"
  ],
  [
   "Altura do assento",
   "750mm"
  ],
  [
   "Distância entre eixos",
   "1275mm"
  ],
  [
   "Distância do solo",
   "110mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso líquido",
   "92kg"
  ],
  [
   "Peso em ordem de marcha",
   "96kg"
  ],
  [
   "Peso bruto total",
   "246kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "3L"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "80 / 100 / 14”"
  ],
  [
   "Dianteiro",
   "Disco (Ø = 220mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø = 111mm) com acionamento mecânico"
  ],
  [
   "Alimentação",
   "Carburador"
  ],
  [
   "Painel",
   "Digital (gasolina, marcha, farol alto, velocidade e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve, aro 17\" dianteira e 14\" traseira"
  ],
  [
   "Iluminação",
   "Farol full LED, setas em LED e nova lanterna traseira"
  ],
  [
   "Acessórios",
   "Porta USB 5V, gancho para bolsa, protetor de escapamento, cavalete central e descanso lateral"
  ],
  [
   "Guarda-volumes",
   "Espaço para itens essenciais e capacete"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp"
  },
  {
   "name": "Branco-Rosa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-2.webp"
  },
  {
   "name": "Marrom-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-3.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-4.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-5.webp"
  },
  {
   "name": "Rosa-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-6.webp"
  },
  {
   "name": "Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-7.webp"
  }
 ],
 "colorNames": [
  "Cinza-azulado",
  "Branco-Rosa",
  "Marrom-Preto",
  "Branco-Marrom",
  "Vermelho",
  "Rosa-Preto",
  "Bege"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/02/01-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/02-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/03-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/04-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/05-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/06-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/07-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/08-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/09-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/10-scaled.webp"
 ],
 "officialName": "JET 125"
},
{
 "name": "JET 125 EFI",
 "slug": "jet-125ss-efi",
 "page": "https://www.shineray.com.br/produto/jet-125ss-efi/",
 "youtubeId": "XtXGbtz0WIs",
 "category": "Cub",
 "cc": 125,
 "tagline": "Equilíbrio entre desempenho e economia inteligente, graças à injeção eletrônica.",
 "description": "Cub com injeção eletrônica, painel digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco e guarda-volumes. Acessórios: porta USB 5V, gancho para bolsa e protetor de escapamento.",
 "specs": [
  [
   "Câmbio",
   "4 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "123,67 cc"
  ],
  [
   "Potência máxima",
   "8 CV / 7.500 RPM"
  ],
  [
   "Torque máximo",
   "9,0 N.M / 5500 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica / Pedal"
  ],
  [
   "Comprimento Total",
   "1910mm"
  ],
  [
   "Largura Total",
   "660mm"
  ],
  [
   "Altura Total",
   "1105mm"
  ],
  [
   "Altura do assento",
   "750mm"
  ],
  [
   "Distância entre eixos",
   "1275mm"
  ],
  [
   "Distância do solo",
   "110mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso bruto",
   "90kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "3L"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "80 / 100 / 14”"
  ],
  [
   "Dianteiro",
   "Disco (Ø = 220mm)"
  ],
  [
   "Traseiro",
   "Tambor (Ø = 111mm)"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Painel",
   "Digital (gasolina, marcha, farol alto, velocidade e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve, aro 17\" dianteira e 14\" traseira"
  ],
  [
   "Acessórios",
   "Porta USB 5V, gancho para bolsa e protetor de escapamento"
  ],
  [
   "Guarda-volumes",
   "Espaço para itens essenciais e capacete"
  ],
  [
   "Ignição",
   "Sistema EFI"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp"
  },
  {
   "name": "Branco-Rosa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-2.webp"
  },
  {
   "name": "Marrom-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-3.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-4.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-5.webp"
  },
  {
   "name": "Rosa-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-6.webp"
  },
  {
   "name": "Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-7.webp"
  }
 ],
 "colorNames": [
  "Cinza-azulado",
  "Branco-Rosa",
  "Marrom-Preto",
  "Branco-Marrom",
  "Vermelho",
  "Rosa-Preto",
  "Bege"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-10-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-1-scaled.webp"
 ],
 "officialName": "JET 125 EFI"
},
{
 "name": "Rio 125 EFI",
 "slug": "rio-125-efi",
 "page": "https://www.shineray.com.br/produto/rio-125-efi/",
 "youtubeId": "5EVzFzM7Yck",
 "category": "Cub",
 "cc": 125,
 "tagline": "Injeção eletrônica e 125 cilindradas, com setas em LED e luzes em DRL.",
 "description": "Cub 125 com injeção eletrônica, painel 100% digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco, iluminação Full LED com DRL e guarda-volumes. Acessórios: porta USB 5V, cavalete central, descanso lateral e protetor de escapamento.",
 "specs": [
  [
   "Câmbio",
   "4 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "123,67 cc"
  ],
  [
   "Potência máxima",
   "8 CV / 8000 RPM"
  ],
  [
   "Torque máximo",
   "9,0N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "1910mm"
  ],
  [
   "Largura Total",
   "660mm"
  ],
  [
   "Altura Total",
   "1105mm"
  ],
  [
   "Altura do assento",
   "750mm"
  ],
  [
   "Distância entre eixos",
   "1275mm"
  ],
  [
   "Distância do solo",
   "110mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso bruto",
   "90kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "4,2L"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "80 / 100 / 14”"
  ],
  [
   "Dianteiro",
   "Hidráulico Disco (Ø = 220mm)"
  ],
  [
   "Traseiro",
   "Tambor (Ø = 111mm)"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Painel",
   "100% digital"
  ],
  [
   "Iluminação",
   "Full LED com luz DRL"
  ],
  [
   "Acessórios",
   "Guarda volume, porta USB carregamento 5v, cavalete central, descanso lateral e protetor de escapamento"
  ],
  [
   "Rodas",
   "Liga leve, aro 17\" dianteira e 14\" traseira"
  ]
 ],
 "colors": [
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/12/Cor-RIO-125-EFI-02.webp"
  },
  {
   "name": "Branco-Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/12/Cor-RIO-125-EFI-03.webp"
  },
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/12/Cor-RIO-125-EFI-04.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/12/Cor-RIO-125-EFI-preta.webp"
  }
 ],
 "colorNames": [
  "Branco-Marrom",
  "Branco-Azul",
  "Cinza-azulado",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/12/Cor-RIO-125-EFI.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Itens-de-Serie-RIO-125-EFI-3-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Itens-de-Serie-RIO-125-EFI-4-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Itens-de-Serie-RIO-125-EFI-5-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Itens-de-Serie-RIO-125-EFI-2-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Itens-de-Serie-RIO-125-EFI-1-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-1-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-2-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-3-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-4-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-5-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-6-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-9-1.webp"
 ],
 "officialName": "RIO 125 EFI"
},
{
 "name": "New JEF 150",
 "slug": "jef-150",
 "page": "https://www.shineray.com.br/produto/jef-150/",
 "youtubeId": "lntfM4BTstE",
 "category": "Street",
 "cc": 150,
 "tagline": "A atualização que eleva sua experiência de pilotagem.",
 "description": "Street com design moderno, painel digital, farol em LED, rodas de liga leve aro 17, freio dianteiro a disco, garfo telescópico na dianteira e balança monoamortecedora (monoshock) na traseira. Acessórios: protetor de escapamento, porta USB, cavalete central e descanso lateral.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "149,48 cc"
  ],
  [
   "Potência máxima",
   "13,5 CV / 7.500 RPM"
  ],
  [
   "Torque máximo",
   "14 N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 7AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1990mm"
  ],
  [
   "Largura Total",
   "770mm"
  ],
  [
   "Altura Total",
   "1100mm"
  ],
  [
   "Altura do assento",
   "780mm"
  ],
  [
   "Distância do solo",
   "215mm"
  ],
  [
   "Distância entre eixos",
   "1330mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Peso líquido",
   "122kg"
  ],
  [
   "Peso em ordem de marcha",
   "135kg"
  ],
  [
   "Peso bruto total",
   "285kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "12L"
  ],
  [
   "Roda dianteira/Aro",
   "90/90- 17”"
  ],
  [
   "Roda traseira/Aro",
   "120/80- 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=235mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø=128mm) com acionamento mecânico"
  ],
  [
   "Painel",
   "Digital"
  ],
  [
   "Rodas",
   "Liga leve aro 17”"
  ],
  [
   "Iluminação",
   "Farol FULL LED e lanternas full led"
  ],
  [
   "Acessórios",
   "Protetor de escapamento, porta USB, cavalete central e descanso lateral"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150.png"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-1.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-2.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-3.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-05.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Preto",
  "Branco",
  "Cinza",
  "Azul"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150.png",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JEF-150-5-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/GALERIA-JEF-150-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/GALERIA-JEF-150-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JEF-150-1-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/GALERIA-JEF-150-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JEF-150-2-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/GALERIA-JEF-150-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JEF-150-3-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/GALERIA-JEF-150-10-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JEF-150-4-1-scaled.webp"
 ],
 "officialName": "JEF 150"
},
{
 "name": "New JEF 170",
 "slug": "jef-170",
 "page": "https://www.shineray.com.br/produto/jef-170/",
 "youtubeId": "t2n1Wj24ZDA",
 "category": "Street",
 "cc": 169,
 "tagline": "O que era bom ficou ainda melhor, agora com motor com mais cilindradas.",
 "description": "Street de design moderno e proposta versátil, com motor de maior cilindrada para acompanhar a rotina na cidade, mantendo o custo-benefício da linha JEF.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "169,30 cc"
  ],
  [
   "Potência máxima",
   "13,59 CV / 8.000 RPM"
  ],
  [
   "Torque máximo",
   "15 N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 7AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1990mm"
  ],
  [
   "Largura Total",
   "770mm"
  ],
  [
   "Altura Total",
   "1100mm"
  ],
  [
   "Altura do assento",
   "780mm"
  ],
  [
   "Distância do solo",
   "215mm"
  ],
  [
   "Distância entre eixos",
   "1330mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Peso líquido",
   "122kg"
  ],
  [
   "Peso em ordem de marcha",
   "135kg"
  ],
  [
   "Peso bruto total",
   "285kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "12L"
  ],
  [
   "Roda dianteira/Aro",
   "90/90- 17”"
  ],
  [
   "Roda traseira/Aro",
   "120/80- 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=235mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø=128mm) com acionamento mecânico"
  ]
 ],
 "colors": [
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cores-JEF-170-1.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cores-JEF-170-2.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cores-JEF-170-3.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cores-JEF-170-4.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cor-JEF-150-06.webp"
  }
 ],
 "colorNames": [
  "Azul",
  "Preto",
  "Branco",
  "Cinza",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/06/JEF-170-500x500-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/06/01-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-1-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-2-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-3-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-4-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-5-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-6-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-7-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-8-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-JEF-170-10-1-scaled.webp"
 ],
 "officialName": "JEF 170"
},
{
 "name": "New SHI 175 S",
 "slug": "shi-175",
 "page": "https://www.shineray.com.br/produto/shi-175/",
 "youtubeId": "iZZSooND1R0",
 "category": "Trail",
 "cc": 175,
 "tagline": "A SHI 175 evolui para acompanhar o seu ritmo com ainda mais estilo. Um modelo trail que combina versatilidade e desempenho para encarar a cidade e diferentes trajetos com confiança.",
 "description": "Conheça a SHI 175: A SHI 175 evolui para acompanhar o seu ritmo com ainda mais estilo. Um modelo trail que combina versatilidade e desempenho para encarar a cidade e diferentes trajetos com confiança. O painel digital da SHI 175 chega com visual atualizado, oferecendo uma leitura ainda mais clara e intuitiva das informações. O modelo segue com rodas raiadas; roda dianteira aro 19 e traseira aro 17. Os freios a disco nas duas rodas oferecem frenagens mais precisas e seguras. Na dianteira, o garfo telescópico contribui para melhor absorção de impactos, enquanto a suspensão traseira monoshock garante mais estabilidade e conforto. Iluminação full LED com DRL. Acessórios: Protetor de escapamento, porta USB e USB C, descanso lateral, controlador de mídia no punho, alarme anti furto e partida remota.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "175,11 cc"
  ],
  [
   "Potência máxima",
   "15,63 CV / 8500 RPM"
  ],
  [
   "Torque máximo",
   "14N.M / 6.500 RPM"
  ],
  [
   "Bateria",
   "12V / 6,5AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "2080mm"
  ],
  [
   "Largura Total",
   "860mm"
  ],
  [
   "Altura Total",
   "1270mm"
  ],
  [
   "Altura do assento",
   "875mm"
  ],
  [
   "Distância entre eixos",
   "1365mm"
  ],
  [
   "Distância do solo",
   "260mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico Convencional"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "176mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "176mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – Suspensão",
   "40mm"
  ],
  [
   "Curso da suspensão traseira – Roda",
   "150mm"
  ],
  [
   "Peso líquido",
   "129kg"
  ],
  [
   "Peso em ordem de marcha",
   "145kg"
  ],
  [
   "Peso bruto total",
   "295kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "14,5L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 – 19”"
  ],
  [
   "Roda traseira/ARO",
   "110/90 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=265mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Alimentação",
   "Carburador"
  ],
  [
   "Painel",
   "Digital"
  ],
  [
   "Rodas",
   "Raiadas, aro 19\" dianteira e 17\" traseira"
  ],
  [
   "Iluminação",
   "Full LED com DRL"
  ],
  [
   "Acessórios",
   "Protetor de escapamento, porta USB e USB-C, descanso lateral, controlador de mídia no punho, alarme antifurto e partida remota"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-2.webp"
  },
  {
   "name": "Preto-Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-3.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-4.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Vermelho",
  "Preto-Bege",
  "Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/500x500-SHI-175.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-10.webp"
 ],
 "officialName": "SHI 175"
},
{
 "name": "SHI 175s EFI",
 "slug": "shi-175s-efi",
 "page": "https://www.shineray.com.br/produto/shi-175s-efi/",
 "youtubeId": "owWaam5AZCY",
 "category": "Trail",
 "cc": 175,
 "tagline": "Um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica.",
 "description": "Conheça a SHI 175s EFI: um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica. O painel é 100% digital e exibe indicador de combustível, velocidade, marcha, neutro, conta giros, pisca alerta e lampejador de farol. Rodas raiadas, aro 19'' na dianteira e 17'' na traseira; freios dianteiro e traseiro à disco. Suspensão dianteira com garfo telescópico e traseira monoshock. Iluminação Full LED combinada com luz DRL. Acessórios: Protetor de escapamento, porta USB e USB C, descanso lateral, controlador de mídia no punho, alarme anti furto e partida remota.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC."
  ],
  [
   "Cilindrada",
   "175,11 cc"
  ],
  [
   "Potência máxima",
   "15,63 CV / 8500 RPM"
  ],
  [
   "Torque máximo",
   "14N.M / 6.500 RPM"
  ],
  [
   "Bateria",
   "12V / 6,5AH"
  ],
  [
   "Ignição",
   "Sistema EFI"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "2080mm"
  ],
  [
   "Largura Total",
   "860mm"
  ],
  [
   "Altura Total",
   "1270mm"
  ],
  [
   "Altura do assento",
   "875mm"
  ],
  [
   "Distância entre eixos",
   "1365mm"
  ],
  [
   "Distância do solo",
   "260mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "176mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "176mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "40mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "150mm"
  ],
  [
   "Peso líquido",
   "129kg"
  ],
  [
   "Peso em ordem de marcha",
   "145kg"
  ],
  [
   "Peso bruto total",
   "295kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "14,5L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 – 19”"
  ],
  [
   "Roda traseira/ARO",
   "110/90 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=265mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Painel",
   "100% digital (combustível, velocidade, marcha, neutro, conta-giros, pisca alerta e lampejador de farol)"
  ],
  [
   "Rodas",
   "Raiadas, aro 19\" dianteira e 17\" traseira"
  ],
  [
   "Iluminação",
   "Full LED com luz DRL"
  ],
  [
   "Acessórios",
   "Protetor de escapamento, porta USB e USB-C, descanso lateral, controlador de mídia no punho, alarme antifurto e partida remota"
  ]
 ],
 "colors": [
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-4.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/Cores-SHI-175s-1.webp"
  },
  {
   "name": "Preto-Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/Cores-SHI-175s-2.webp"
  }
 ],
 "colorNames": [
  "Branco",
  "Preto",
  "Vermelho",
  "Preto-Bege"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-4.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-10.webp"
 ],
 "officialName": "SHI 175s EFI"
},
{
 "name": "SHI 175 SS EFI",
 "slug": "shi-175ss",
 "page": "https://www.shineray.com.br/produto/shi-175ss/",
 "youtubeId": "1Y598CuK7kg",
 "category": "Trail",
 "cc": 175,
 "tagline": "Um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica.",
 "description": "Conheça a SHI 175ss: um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica. O painel da SHI 175ss é 100% digital, oferecendo uma visão clara das informações essenciais. Ele exibe o indicador de combustível, velocidade, marcha, neutro, conta giros, pisca alerta e lampejador de farol. A SHI 175ss possui rodas raiadas, que garantem maior resistência a impactos. A roda dianteira conta com aro 19'', proporcionando um desempenho ideal para uso off-road, já a traseira conta com aro 17''. Os freios dianteiro e traseiro são à disco. Na parte dianteira conta com garfo telescópico; na traseira, a suspensão é monoshock. Iluminação Full LED combinada com luz DRL. Acessórios: Protetor de escapamento, porta USB e USB C, descanso lateral, controlador de mídia no punho, alarme anti furto e partida remota.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC."
  ],
  [
   "Cilindrada",
   "176,6 cc"
  ],
  [
   "Potência máxima",
   "15,63 CV / 8500 RPM"
  ],
  [
   "Torque máximo",
   "15,5N.M / 6.500 RPM"
  ],
  [
   "Bateria",
   "12V / 6AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "2080mm"
  ],
  [
   "Largura Total",
   "860mm"
  ],
  [
   "Altura Total",
   "1140mm"
  ],
  [
   "Altura do assento",
   "845mm"
  ],
  [
   "Distância entre eixos",
   "1365mm"
  ],
  [
   "Distância do solo",
   "260mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico Convencional"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "155 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "155 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "40 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "130 mm"
  ],
  [
   "Peso líquido",
   "122kg"
  ],
  [
   "Peso em ordem de marcha",
   "133kg"
  ],
  [
   "Peso bruto total",
   "283kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "12L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 – 19”"
  ],
  [
   "Roda traseira/ARO",
   "110/90 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=275mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Painel",
   "100% digital (combustível, velocidade, marcha, neutro, conta-giros, pisca alerta e lampejador de farol)"
  ],
  [
   "Rodas",
   "Raiadas, aro 19\" dianteira e 17\" traseira"
  ],
  [
   "Iluminação",
   "Full LED com luz DRL"
  ],
  [
   "Acessórios",
   "Protetor de escapamento, porta USB e USB-C, descanso lateral, controlador de mídia no punho, alarme antifurto e partida remota"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-1.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-3.webp"
  },
  {
   "name": "Branco-Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-4.webp"
  },
  {
   "name": "Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-5.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-6.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Azul",
  "Branco-Cinza",
  "Bege",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-10.webp"
 ],
 "officialName": "SHI 175ss EFI"
},
{
 "name": "Flash 250 EFI",
 "slug": "250f",
 "page": "https://www.shineray.com.br/produto/250f/",
 "youtubeId": "1uazzlNGq-E",
 "category": "Street",
 "cc": 250,
 "tagline": "A 250F é para quem busca desempenho e agilidade em um modelo street de 250cc. O modelo possui painel digital, freios a disco ABS de dois canais e injeção eletrônica.",
 "description": "Conheça a 250F: A 250F é para quem busca desempenho e agilidade em um modelo street de 250cc. O modelo possui painel digital, freios a disco ABS de dois canais e injeção eletrônica. O painel é 100% digital e exibe indicador de combustível, velocidade, marcha, neutro, conta giros e odômetro. Rodas de liga leve com ABS de dois canais; freios dianteiro e traseiro à disco. Suspensão dianteira com garfo telescópico invertido e traseira com balança monoamortecedora (monoshock). Iluminação Full LED combinada com luz DRL. Acessórios: Protetor de escapamento, porta USB, banco bi partido e descanso lateral com sensor.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "72 mm x 61,2 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4T, 4 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "248,92cc"
  ],
  [
   "Potência máxima",
   "27,9 CV / 9500 RPM"
  ],
  [
   "Torque máximo",
   "22,5N.M / 7.250 RPM"
  ],
  [
   "Bateria",
   "12V / 8,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2065mm"
  ],
  [
   "Largura Total",
   "810mm"
  ],
  [
   "Altura Total",
   "1065mm"
  ],
  [
   "Altura do assento",
   "780mm"
  ],
  [
   "Distância entre eixos",
   "1360mm"
  ],
  [
   "Distância do solo",
   "190mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Peso bruto",
   "305kg"
  ],
  [
   "Peso líquido",
   "137kg"
  ],
  [
   "Peso em ordem de marcha",
   "155kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de Combustível",
   "13,5L"
  ],
  [
   "Roda dianteira/ARO",
   "100/80 – 17”"
  ],
  [
   "Roda traseira/ARO",
   "130/70 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=280mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Painel",
   "100% digital (combustível, velocidade, marcha, neutro, conta-giros e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve"
  ],
  [
   "Iluminação",
   "Full LED com luz DRL"
  ],
  [
   "Acessórios",
   "Protetor de escapamento, porta USB, banco bipartido e descanso lateral com sensor"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-1-1.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-2-1.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-3-1.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Branco",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-1-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-9-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-10.webp"
 ],
 "officialName": "250F"
},
{
 "name": "JET 50",
 "slug": "jet-50",
 "page": "https://www.shineray.com.br/produto/jet-50/",
 "youtubeId": "FlzFr5aDlDs",
 "category": "Ciclomotor",
 "cc": 50,
 "tagline": "Equilíbrio entre desempenho arrebatador e economia inteligente.",
 "description": "Ciclomotor com painel digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco, farol full LED, setas em LED e guarda-volumes. Acessórios: porta USB 5V, gancho para bolsa, protetor de escapamento, cavalete central e descanso lateral.",
 "specs": [
  [
   "Câmbio",
   "4 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "49,4 cc"
  ],
  [
   "Potência máxima",
   "2,71 CV / 5.000 RPM"
  ],
  [
   "Torque máximo",
   "2,6N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1910mm"
  ],
  [
   "Largura Total",
   "660mm"
  ],
  [
   "Altura Total",
   "1105mm"
  ],
  [
   "Altura do assento",
   "750mm"
  ],
  [
   "Distância entre eixos",
   "1275mm"
  ],
  [
   "Distância do solo",
   "110mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso líquido",
   "91kg"
  ],
  [
   "Peso em ordem de marcha",
   "95kg"
  ],
  [
   "Peso bruto total",
   "245kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "3L"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "80 / 100 / 14”"
  ],
  [
   "Dianteiro",
   "Disco (Ø = 220mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø = 111mm) com acionamento mecânico"
  ],
  [
   "Painel",
   "Digital (gasolina, marcha, farol alto, velocidade e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve, aro 17\" dianteira e 14\" traseira"
  ],
  [
   "Iluminação",
   "Farol full LED, setas em LED e nova lanterna traseira"
  ],
  [
   "Acessórios",
   "Porta USB 5V, gancho para bolsa, protetor de escapamento, cavalete central e descanso lateral"
  ],
  [
   "Guarda-volumes",
   "Espaço para itens essenciais e capacete"
  ],
  [
   "Alimentação",
   "Carburador"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-JET-50.webp"
  },
  {
   "name": "Branco-Rosa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-1.webp"
  },
  {
   "name": "Marrom-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-2.webp"
  },
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-3.webp"
  },
  {
   "name": "Rosa-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-4.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-6.webp"
  },
  {
   "name": "Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-7.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Branco-Rosa",
  "Marrom-Preto",
  "Cinza-azulado",
  "Rosa-Preto",
  "Branco-Marrom",
  "Bege"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-JET-50.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/03/01-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/02-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-10.webp"
 ],
 "officialName": "JET 50"
},
{
 "name": "PHOENIX 50 EFI",
 "slug": "phoenix-50-efi",
 "page": "https://www.shineray.com.br/produto/phoenix-50-efi/",
 "youtubeId": "rvPkg7DSvDY",
 "category": "Ciclomotor",
 "cc": 50,
 "tagline": "O revolucionário ciclomotor que inaugura a era da injeção eletrônica.",
 "description": "Ciclomotor com injeção eletrônica, desempenho e eficiência econômica, iluminação Full LED, garfo telescópico na dianteira e suspensão bi-shock na traseira. Partida elétrica.",
 "specs": [
  [
   "Câmbio",
   "4 Marchas (Sistema Rotativo)"
  ],
  [
   "Embreagem",
   "Semiautomática centrífuga, multidiscos em óleo"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "47,6 cc"
  ],
  [
   "Potência máxima",
   "6,79 CV / 8000 RPM"
  ],
  [
   "Torque máximo",
   "6,7 N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 5,0AH"
  ],
  [
   "Partida",
   "Elétrica / Pedal"
  ],
  [
   "Comprimento Total",
   "1950mm"
  ],
  [
   "Largura Total",
   "680mm"
  ],
  [
   "Altura Total",
   "1100mm"
  ],
  [
   "Altura do assento",
   "760mm"
  ],
  [
   "Distância entre eixos",
   "1300mm"
  ],
  [
   "Distância do solo",
   "120mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Bi-shock"
  ],
  [
   "Peso bruto",
   "93kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "3,5L"
  ],
  [
   "Roda dianteira/Aro",
   "2.50 – 17”"
  ],
  [
   "Roda traseira/Aro",
   "2.75 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=220mm)"
  ],
  [
   "Traseiro",
   "Tambor (Ø=110mm)"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Iluminação",
   "Full LED"
  ],
  [
   "Ignição",
   "Sistema EFI"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Phoenix-S-EFI-Cor-3.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Phoenix-S-EFI-Cor-1.webp"
  },
  {
   "name": "Preto-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Phoenix-S-EFI-Cor-2.webp"
  },
  {
   "name": "Rosa-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/PHOENIX-S-EFI-COR-04.webp"
  }
 ],
 "colorNames": [
  "Cinza-azulado",
  "Vermelho",
  "Preto-azulado",
  "Rosa-Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/08/Phoenix-S-EFI.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-9-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-Phoenix-S-EFI-10-1.webp"
 ],
 "officialName": "PHOENIX 50 EFI"
},
{
 "name": "URBAN LITE 150",
 "slug": "urban-lite",
 "page": "https://www.shineray.com.br/produto/urban-lite/",
 "youtubeId": "sH9StImEoEo",
 "category": "Scooter",
 "cc": 149,
 "tagline": "Economia no dia a dia sem abrir mão de praticidade e estilo.",
 "description": "Scooter compacta, ágil e fácil de pilotar, que une custo-benefício e desempenho para o dia a dia.",
 "specs": [
  [
   "Câmbio",
   "Automático CVT"
  ],
  [
   "Embreagem",
   "Centrífuga Automática Seca"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "149,48 cc"
  ],
  [
   "Potência máxima",
   "13,5 cv / 7500 RPM"
  ],
  [
   "Torque máximo",
   "11N.m / 5.000 RPM"
  ],
  [
   "Bateria",
   "12V / 7Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "1960mm"
  ],
  [
   "Largura Total",
   "760mm"
  ],
  [
   "Altura Total",
   "1240mm"
  ],
  [
   "Altura do assento",
   "785mm"
  ],
  [
   "Distância entre eixos",
   "1320mm"
  ],
  [
   "Distância do solo",
   "130mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico convencional"
  ],
  [
   "Suspensão traseira",
   "Convencional (dois amortecedores)"
  ],
  [
   "Peso líquido",
   "116 kg"
  ],
  [
   "Peso em ordem de marcha",
   "120 kg"
  ],
  [
   "Peso bruto total",
   "275 kg"
  ],
  [
   "Carga máxima",
   "155 kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de Combustível",
   "8L"
  ],
  [
   "Roda dianteira/ARO",
   "130/60 – 13”"
  ],
  [
   "Roda traseira/ARO",
   "130/60 – 13”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=230mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø=130mm) com acionamento mecânico"
  ],
  [
   "Tipo de freio",
   "CBS com acionamento mecânico"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/COR-URBAN-LITE-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-URBAN-LITE-3.webp"
  }
 ],
 "colorNames": [
  "Cinza-azulado",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/COR-URBAN-LITE-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-URBAN-LITE-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-URBAN-LITE-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-URBAN-LITE-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-URBAN-LITE-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-URBAN-LITE-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/03-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/05-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/01-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/06-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/10-1.webp"
 ],
 "officialName": "URBAN LITE"
},
{
 "name": "URBAN 150",
 "slug": "urban-150",
 "page": "https://www.shineray.com.br/produto/urban-150/",
 "youtubeId": "CP7pHieXSdo",
 "category": "Scooter",
 "cc": 150,
 "tagline": "Tecnologia, potência e conforto na medida certa.",
 "description": "Scooter com painel reformulado com espelhamento de celular, sistema Start/Stop, rodas 14 na frente e 13 atrás com pneus de uso misto, freio ABS de dois canais, iluminação Full LED com DRL e para-brisa ajustável.",
 "specs": [
  [
   "Câmbio",
   "Automático"
  ],
  [
   "Embreagem",
   "Centrífuga Automática Seca"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, OHC"
  ],
  [
   "Cilindrada",
   "149 cc"
  ],
  [
   "Potência máxima",
   "12,9 cv / 8500 RPM"
  ],
  [
   "Torque máximo",
   "13N.m / 5.000 RPM"
  ],
  [
   "Bateria",
   "12V / 8,6Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "1950mm"
  ],
  [
   "Largura Total",
   "745mm"
  ],
  [
   "Altura Total",
   "1180mm"
  ],
  [
   "Altura do assento",
   "795mm"
  ],
  [
   "Distância entre eixos",
   "1340mm"
  ],
  [
   "Distância do solo",
   "165mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Suspensão à gás (duplo amortecedor)"
  ],
  [
   "Peso bruto",
   "145kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "13,5L"
  ],
  [
   "Roda dianteira/ARO",
   "100/80 – 14”"
  ],
  [
   "Roda traseira/ARO",
   "130/70 – 13”"
  ],
  [
   "Dianteiro ABS",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Traseiro ABS",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Painel",
   "Digital com espelhamento da tela do celular (relógio, combustível, velocímetro, hodômetro total/parcial, conta-giros e tensão da bateria)"
  ],
  [
   "Sistema Start/Stop",
   "Desliga o motor após alguns segundos de parada e religa ao acelerar"
  ],
  [
   "Rodas",
   "14” dianteira e 13” traseira, pneus de uso misto"
  ],
  [
   "Freios",
   "ABS de dois canais"
  ],
  [
   "Iluminação",
   "Full LED combinada com luz DRL"
  ],
  [
   "Para-brisa",
   "Ajustável"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Ignição",
   "Sistema EFI"
  ]
 ],
 "colors": [
  {
   "name": "Vermelha",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/URBAN-150-VERMELHA.png"
  },
  {
   "name": "Preta",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/URBAN-150-PRETA.png"
  },
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/URBAN-150-AZUL.png"
  },
  {
   "name": "Roxa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/URBAN-150-ROXA.webp"
  }
 ],
 "colorNames": [
  "Vermelha",
  "Preta",
  "Azul-turquesa",
  "Roxa"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/URBAN-150-VERMELHA.png",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-URBAN-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-URBAN-2-1.webp"
 ],
 "officialName": "URBAN 150"
},
{
 "name": "FREE 150",
 "slug": "free-150",
 "page": "https://www.shineray.com.br/produto/free-150/",
 "youtubeId": "SEebxVqolME",
 "category": "Street",
 "cc": 150,
 "tagline": "Liberdade, versatilidade, utilidade!",
 "description": "Street 150 com painel digital, injeção eletrônica, freio a disco na roda dianteira, rodas de liga leve aro 18 e design moderno. Iluminação com luz DRL, farol e setas em LED.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4 T, 2 válvulas, OHV"
  ],
  [
   "Cilindrada",
   "149 cc"
  ],
  [
   "Potência máxima",
   "11,96 cv / 8.500 rpm"
  ],
  [
   "Torque máximo",
   "9,8 N.m/7.500 rpm"
  ],
  [
   "Bateria",
   "12V 6,5Ah"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1935mm"
  ],
  [
   "Largura Total",
   "760mm"
  ],
  [
   "Altura Total",
   "1004mm"
  ],
  [
   "Distância entre eixos",
   "1270mm"
  ],
  [
   "Altura do assento",
   "765mm"
  ],
  [
   "Distância do solo",
   "130mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Suspensão Traseira",
   "Convencional (duplo amortecedor)"
  ],
  [
   "Peso bruto",
   "112kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "12L"
  ],
  [
   "Roda dianteira/Aro",
   "80/100 – 18”"
  ],
  [
   "Roda traseira/Aro",
   "90/90 – 18″"
  ],
  [
   "Dianteiro",
   "Disco (Ø=210mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø=130mm)"
  ],
  [
   "Alimentação",
   "Injeção eletrônica"
  ],
  [
   "Painel",
   "100% digital"
  ],
  [
   "Iluminação",
   "Luz DRL, farol e setas em LED"
  ],
  [
   "Acessórios",
   "Protetor de perna, alça de apoio lateral, espaço para bagageiro e suporte para celular"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/COR-FREE-150-2.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/COR-FREE-150-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-3-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-2-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-1-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-4-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-9-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-FREE-150-10-1.webp"
 ],
 "officialName": "FREE 150"
},
{
 "name": "JEF 150s EFI",
 "slug": "jef-150s-efi",
 "page": "https://www.shineray.com.br/produto/jef-150s-efi/",
 "youtubeId": "ngexK-6wBKc",
 "category": "Street",
 "cc": 150,
 "tagline": "Design agressivo com injeção eletrônica e painel digital.",
 "description": "Street com injeção eletrônica, painel digital, rodas de liga leve aro 17, freio dianteiro a disco, garfo telescópico na dianteira e balança monoamortecedora (monoshock) na traseira. Lanternas full led e farol halógeno.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, OHC"
  ],
  [
   "Cilindrada",
   "149 cc"
  ],
  [
   "Potência máxima",
   "13,5 CV / 7.500 RPM"
  ],
  [
   "Torque máximo",
   "14 N.M / 6000 RPM"
  ],
  [
   "Bateria",
   "12V / 7AH"
  ],
  [
   "Partida",
   "Elétrica/Pedal"
  ],
  [
   "Comprimento Total",
   "1990mm"
  ],
  [
   "Largura Total",
   "770mm"
  ],
  [
   "Altura Total",
   "1100mm"
  ],
  [
   "Altura do assento",
   "780mm"
  ],
  [
   "Distância do solo",
   "190mm"
  ],
  [
   "Distância entre eixos",
   "1330mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Peso bruto",
   "271kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de Combustível",
   "12L"
  ],
  [
   "Roda dianteira/Aro",
   "90/90- 17”"
  ],
  [
   "Roda traseira/Aro",
   "120/80- 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø=128mm)"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ],
  [
   "Painel",
   "Digital"
  ],
  [
   "Rodas",
   "Liga leve aro 17”"
  ],
  [
   "Iluminação",
   "Lanternas full led e farol halógeno"
  ],
  [
   "Acessórios",
   "Protetor de escapamento, porta USB, cavalete central e descanso lateral"
  ],
  [
   "Ignição",
   "Sistema EFI"
  ],
  [
   "Peso líquido",
   "121kg"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/02/JEF-150s-EFI-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/02/JEF-150s-EFI-2.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/02/JEF-150s-EFI-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/02/07.webp"
 ],
 "officialName": "JEF 150s EFI"
},
{
 "name": "SHI 170 CS",
 "slug": "shi-170-cs",
 "page": "https://www.shineray.com.br/produto/shi-170-cs/",
 "youtubeId": "6c1ze1DGwyY",
 "category": "Street",
 "cc": 169,
 "tagline": "Versátil, econômica e pronta para o dia a dia.",
 "description": "Moto de design moderno que entrega praticidade, conforto e eficiência em cada trajeto, ideal para quem busca uma moto versátil e econômica para o dia a dia.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "169,30 cc"
  ],
  [
   "Potência máxima",
   "13,59 CV / 8.000 RPM"
  ],
  [
   "Torque máximo",
   "11,45 N.M / 7200 RPM"
  ],
  [
   "Bateria",
   "12V / 6,5AH"
  ],
  [
   "Partida",
   "Elétrica e Pedal"
  ],
  [
   "Comprimento Total",
   "1970mm"
  ],
  [
   "Largura Total",
   "750mm"
  ],
  [
   "Altura Total",
   "1060mm"
  ],
  [
   "Altura do assento",
   "760mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Distância entre eixos",
   "1305mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Curso da suspensão dianteira – Suspensão",
   "100mm"
  ],
  [
   "Curso da suspensão dianteira Roda – Suspensão",
   "100mm"
  ],
  [
   "Suspensão traseira",
   "Convencional (dois amortecedores)"
  ],
  [
   "Curso da suspensão traseira – Suspensão",
   "60mm"
  ],
  [
   "Curso da suspensão traseira – Roda",
   "60mm"
  ],
  [
   "Peso líquido",
   "104kg"
  ],
  [
   "Peso em ordem de marcha",
   "118kg"
  ],
  [
   "Peso bruto total",
   "268kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "12,5L"
  ],
  [
   "Roda dianteira/Aro",
   "2.75 – 18”"
  ],
  [
   "Roda traseira/Aro",
   "3.00 – 18”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Tambor (Ø=130mm) com acionamento mecânico"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/COR-SHI-170-2.webp"
  },
  {
   "name": "Preto-Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/COR-SHI-170-3.webp"
  }
 ],
 "colorNames": [
  "Preto-Vermelho",
  "Preto-Verde"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SHI-170.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-9-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-170-10.webp"
 ],
 "officialName": "SHI 170 CS"
},
{
 "name": "STORM 200 EFI",
 "slug": "storm-200",
 "page": "https://www.shineray.com.br/produto/storm-200/",
 "youtubeId": "qVYPuIwMrJ4",
 "category": "Street",
 "cc": 200,
 "tagline": "Crossover com design arrojado, mais potência, desempenho e segurança.",
 "description": "Crossover 200 com injeção eletrônica, freio ABS de dois canais, painel digital com cores alteráveis, rodas de liga leve aro 17, freios a disco dianteiro e traseiro, garfo telescópico invertido e balança monoamortecedora (monoshock). Iluminação Full LED com DRL.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4T, 4 Válvulas, SOHC, balanceado."
  ],
  [
   "Cilindrada",
   "198,1cc"
  ],
  [
   "Potência máxima",
   "20,4 CV / 9000 RPM"
  ],
  [
   "Torque máximo",
   "18N.M / 7.500 RPM"
  ],
  [
   "Bateria",
   "12V / 9,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Diamond Frame"
  ],
  [
   "Comprimento Total",
   "2000mm"
  ],
  [
   "Largura Total",
   "780mm"
  ],
  [
   "Altura Total",
   "1285mm"
  ],
  [
   "Altura do assento",
   "790mm"
  ],
  [
   "Distância entre eixos",
   "1340mm"
  ],
  [
   "Distância do solo",
   "180mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Peso líquido",
   "153kg"
  ],
  [
   "Peso em ordem de marcha",
   "167,3kg"
  ],
  [
   "Carga máxima",
   "150kg (incluindo condutor)"
  ],
  [
   "Tanque de Combustível",
   "13L"
  ],
  [
   "Roda dianteira/ARO",
   "100/80 – 17”"
  ],
  [
   "Roda traseira/ARO",
   "130/70 – 17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=300mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Peso bruto",
   "194kg"
  ],
  [
   "Ignição",
   "Sistema EFI"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-4.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-7.webp"
  },
  {
   "name": "Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-6.webp"
  },
  {
   "name": "Preto-Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-5.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Cinza",
  "Amarelo",
  "Preto-Amarelo"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-4.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/08/Galeria-STORM-10-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/06.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/Galeria-STORM-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/05.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/Galeria-STORM-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/Galeria-STORM-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/08/03.webp"
 ],
 "officialName": "STORM 200 EFI"
},
{
 "name": "SHI 250",
 "slug": "shi-250",
 "page": "https://www.shineray.com.br/produto/shi-250/",
 "youtubeId": "dYrPSaA4fQI",
 "category": "Trail",
 "cc": 250,
 "tagline": "A SHI 250 é a escolha ideal para quem busca aventura dentro e fora da cidade. Com motor de 250cc, ela entrega força, versatilidade e robustez para encarar qualquer terreno.",
 "description": "Conheça a SHI 250: A SHI 250 é a escolha ideal para quem busca aventura dentro e fora da cidade. Com motor de 250cc, ela entrega força, versatilidade e robustez para encarar qualquer terreno.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "72 mm x 61,4 mm"
  ],
  [
   "Refrigeração",
   "Ar"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4T, 2 Válvulas, SOHC balanceado"
  ],
  [
   "Cilindrada",
   "249,9cc"
  ],
  [
   "Potência máxima",
   "19,3 CV / 8000 RPM"
  ],
  [
   "Torque máximo",
   "18 N.M / 6.000 RPM"
  ],
  [
   "Bateria",
   "12V / 8,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Berço Duplo"
  ],
  [
   "Comprimento Total",
   "2140mm"
  ],
  [
   "Largura Total",
   "880mm"
  ],
  [
   "Altura Total",
   "1280mm"
  ],
  [
   "Altura do assento",
   "870mm"
  ],
  [
   "Distância entre eixos",
   "1380mm"
  ],
  [
   "Distância do solo",
   "300mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira",
   "150 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira",
   "40 mm"
  ],
  [
   "Peso bruto",
   "156kg"
  ],
  [
   "Carga máxima",
   "150kg (incluindo condutor)"
  ],
  [
   "Tanque de Combustível",
   "18L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 – 21″"
  ],
  [
   "Roda traseira/ARO",
   "120/80 – 18″ ou 4.6 – 18”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=267mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "CBS (Sistema de freio combinado)"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/04/SHI-COR-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/04/SHI-COR-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/04/SHI250-Cores.webp"
  }
 ],
 "colorNames": [
  "Preto-Amarelo",
  "Vermelho",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/04/SHI-250-COR-02.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/04/GALERIA-SHI-250-10.webp"
 ],
 "officialName": "SHI 250"
},
{
 "name": "DENVER 250",
 "slug": "denver",
 "page": "https://www.shineray.com.br/produto/denver/",
 "youtubeId": "LdAS55vDIKA",
 "category": "Custom",
 "cc": 250,
 "tagline": "Para quem valoriza cada quilometro da viagem. A Denver 250 une conforto e estilo em um modelo clássico e acabamentos cromado.",
 "description": "Conheça a Denver: Para quem valoriza cada quilometro da viagem. A Denver 250 une conforto e estilo em um modelo clássico e acabamentos cromado. O modelo possui motor bicilíndrico em V, freios à disco com sistema ABS de dois canais e sistema de injeção eletrônica.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Bicilíndrico em V, 4T, 4 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "248,92 cc"
  ],
  [
   "Potência máxima",
   "19 CV / 8000 RPM"
  ],
  [
   "Torque máximo",
   "18,5N.M / 6.000 RPM"
  ],
  [
   "Bateria",
   "12V / 10AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "2300mm"
  ],
  [
   "Largura Total",
   "1000mm"
  ],
  [
   "Altura Total",
   "1100mm"
  ],
  [
   "Altura do assento",
   "680mm"
  ],
  [
   "Distância entre eixos",
   "1520mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "346,7kg"
  ],
  [
   "Peso líquido",
   "178kg"
  ],
  [
   "Peso em ordem de marcha",
   "196,7kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de Combustível",
   "17L"
  ],
  [
   "Roda dianteira/ARO",
   "110/90 – 18”"
  ],
  [
   "Roda traseira/ARO",
   "130/90 – 15”"
  ],
  [
   "Dianteiro ABS",
   "Disco (Ø=320mm) com acionamento hidráulico"
  ],
  [
   "Traseiro ABS",
   "Disco (Ø=260mm) com acionamento hidráulico"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Denver-Cor-2-1.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Denver-Cor-1-1.webp"
  }
 ],
 "colorNames": [
  "Cinza-azulado",
  "Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/Principal-Denver.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-6-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-4-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-3-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-5-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-2-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-4-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-3-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-2-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-2-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Denver-1-8.webp"
 ],
 "officialName": "DENVER"
},
{
 "name": "IRON 250",
 "slug": "iron",
 "page": "https://www.shineray.com.br/produto/iron/",
 "youtubeId": "nu_n-RPhO_k",
 "category": "Custom",
 "cc": 250,
 "tagline": "Design sofisticado e potência pra enfrentar qualquer desafio! Com a Iron você une estilo e performance em um modelo com motor de 250cc e 27,67 cv.",
 "description": "Conheça a Iron: Design sofisticado e potência pra enfrentar qualquer desafio! Com a Iron você une estilo e performance em um modelo com motor de 250cc e 27,67 cv. Painel digital e analógico com indicador de combustível, marcha, neutro e conta giros. Roda dianteira aro 16'' e traseira aro 15'', rodas de liga leve e freios à disco com ABS de dois canais. Suspensão dianteira com garfo telescópico e traseira convencional (dois amortecedores). Iluminação Full LED. Acessórios: Cavalete central, descanso lateral, porta USB e USB-C.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4T, 4 Válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "249,60 cc"
  ],
  [
   "Potência máxima",
   "27,67 CV / 9000 RPM"
  ],
  [
   "Torque máximo",
   "23N.M / 7.000 RPM"
  ],
  [
   "Bateria",
   "12V / 9AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "2230mm"
  ],
  [
   "Largura Total",
   "910mm"
  ],
  [
   "Altura Total",
   "1090mm"
  ],
  [
   "Altura do assento",
   "710mm"
  ],
  [
   "Distância entre eixos",
   "1500mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto total",
   "330,4kg"
  ],
  [
   "Peso líquido",
   "165kg"
  ],
  [
   "Peso em ordem de marcha",
   "180,4kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de Combustível",
   "14L"
  ],
  [
   "Roda dianteira/ARO",
   "110/90 – 16”"
  ],
  [
   "Roda traseira/ARO",
   "130/90 – 15”"
  ],
  [
   "Dianteiro ABS",
   "Disco (Ø=280mm) com acionamento hidráulico"
  ],
  [
   "Traseiro ABS",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cor-IRON-3.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cor-IRON-1.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cor-IRON-2.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Branco-Marrom",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/Iron.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/07/360-Iron-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-3-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-1-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-2-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-4-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-05-1-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-9-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-8-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-10-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-7-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-6-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-1-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-5-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-Iron-4-4.webp"
 ],
 "officialName": "IRON"
},
{
 "name": "TITANIUM 250",
 "slug": "titanium",
 "page": "https://www.shineray.com.br/produto/titanium/",
 "youtubeId": "PcRuHFX2A80",
 "category": "Custom",
 "cc": 250,
 "tagline": "Estilo também é atitude! Pensada para despertar seu espírito livre, a Titanium 250cc possui design inovador, motor em V e o desempenho ideal para te acompanhar na estrada.",
 "description": "Conheça a Titanium: Estilo também é atitude! Pensada para despertar seu espírito livre, a Titanium 250cc possui design inovador, motor em V e o desempenho ideal para te acompanhar na estrada. Painel 100% digital com indicador de combustível, marcha, neutro, conta giros, pisca alerta e lampejador de farol. Rodas de liga leve, aro 18'' na dianteira e 15'' na traseira; freios à disco com ABS de dois canais. Suspensão dianteira com garfo telescópico e traseira convencional (dois amortecedores). Iluminação Full LED. Acessórios: Protetor de escapamento, porta USB e USB-C e cavalete lateral.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo."
  ],
  [
   "Tipo do motor",
   "Bicilíndrico em V, 4T, 4 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "248,92 cc"
  ],
  [
   "Potência máxima",
   "19 CV / 8000 RPM"
  ],
  [
   "Torque máximo",
   "18,5N.M / 6.000 RPM"
  ],
  [
   "Bateria",
   "12V / 10AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "2235mm"
  ],
  [
   "Largura Total",
   "925mm"
  ],
  [
   "Altura Total",
   "1070mm"
  ],
  [
   "Altura do assento",
   "690mm"
  ],
  [
   "Distância entre eixos",
   "1540mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "349,7kg"
  ],
  [
   "Peso líquido",
   "185kg"
  ],
  [
   "Peso em ordem de marcha",
   "199,7kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de Combustível",
   "13L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 – 18”"
  ],
  [
   "Roda traseira/ARO",
   "130/90 – 15”"
  ],
  [
   "Dianteiro ABS",
   "Disco (Ø=320mm) com acionamento hidráulico"
  ],
  [
   "Traseiro ABS",
   "Disco (Ø=260mm) com acionamento hidráulico"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/TITANIUM-COR-3-1.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/TITANIUM-COR-2-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Titanium-Cor-4.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Branco",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/TITANIUM-COR-1-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/08/360-SBM-Titanium-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-01-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-02-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-03-2-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-04-3-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-05-1-1024x682.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-10-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-1-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-3-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-4-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-5-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-6-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-1-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-Titanium-2-4.webp"
 ],
 "officialName": "TITANIUM"
},
{
 "name": "DENVER 400",
 "slug": "denver-400-2",
 "page": "https://www.shineray.com.br/produto/denver-400-2/",
 "youtubeId": "tPsgm7BOY4Q",
 "category": "Custom",
 "cc": 400,
 "tagline": "Uma nova opção para quem busca mais potência sem abrir mão do estilo clássico das custom. A Denver 400 chega para quem busca a liberdade de viver a estrada do seu jeito.",
 "description": "Uma nova opção para quem busca mais potência sem abrir mão do estilo clássico das custom. A Denver 400 chega para quem busca a liberdade de viver a estrada do seu jeito. O modelo possui motor de dois cilindros em V, câmbio de seis marchas e transmissão por correia. O painel LCD em LED traz leitura clara com visual que conversa com a proposta clássica da moto. Roda dianteira 18'' e traseira 15'', freios a disco nas duas rodas, ABS de duplo canal e controle de tração com função ON/OFF pelo comando no guidão. Suspensão dianteira com garfo telescópico convencional e traseira com dois amortecedores. Iluminação Full LED.",
 "specs": [
  [
   "Tipo do motor",
   "Dois cilindros em V, 4T, 8 Válvulas, DOHC"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Cilindrada",
   "397 cm³"
  ],
  [
   "Diâmetro x Curso",
   "61 x 68 mm"
  ],
  [
   "Taxa de compressão",
   "11,2 : 1"
  ],
  [
   "Potência máxima",
   "39,43 cv/8500 rpm"
  ],
  [
   "Torque máximo",
   "37 N.m/6000 rpm"
  ],
  [
   "Bateria",
   "12 V 11,2 Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "2370 mm"
  ],
  [
   "Largura total",
   "910 mm"
  ],
  [
   "Altura total",
   "1070 mm"
  ],
  [
   "Distância entre eixos",
   "1557 mm"
  ],
  [
   "Altura do assento",
   "690 mm"
  ],
  [
   "Distância mínima do solo",
   "135 mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "360kg"
  ],
  [
   "Peso líquido",
   "190kg"
  ],
  [
   "Peso em ordem de marcha",
   "210kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de Combustível",
   "15L"
  ],
  [
   "Velocidade máxima",
   "139 km/h"
  ],
  [
   "Roda dianteira",
   "120/80 – 18″"
  ],
  [
   "Roda traseira",
   "180/70 – 15″"
  ],
  [
   "Freio Dianteiro/Diâmetro",
   "Disco (Ø=320 mm) com acionamento hidráulico"
  ],
  [
   "Freio Traseiro/Diâmetro",
   "Disco (Ø=260 mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS duplo canal"
  ],
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ],
  [
   "Transmissão final",
   "Correia"
  ],
  [
   "Painel",
   "LCD em LED"
  ],
  [
   "Controle de tração",
   "Com função ON/OFF pelo comando no guidão"
  ],
  [
   "Iluminação",
   "Full LED"
  ]
 ],
 "colors": [
  {
   "name": "Preto/dourado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-Denver-400.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-Denver-400@1x_1.png"
  },
  {
   "name": "Preto/prata",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cromado-Denver-400.webp"
  }
 ],
 "colorNames": [
  "Preto/dourado",
  "Preto",
  "Preto/prata"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-Denver-400.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/08/01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/04.png",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/05.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/06.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/07-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/08.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/09.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/10.webp"
 ],
 "officialName": "DENVER 400"
},
{
 "name": "SHI 400sc",
 "slug": "shi-400sc",
 "page": "https://www.shineray.com.br/produto/shi-400sc/",
 "youtubeId": "o9GJ-vGV0NY",
 "category": "Custom",
 "cc": 400,
 "tagline": "É um modelo scrambler pensado pra quem busca liberdade em diferentes trajetos. Uma moto versátil que te acompanha tanto na cidade quanto na estrada, com motor de 400cc que entrega desempenho com agilidade.",
 "description": "Conheça a SHI 400sc: É um modelo scrambler pensado pra quem busca liberdade em diferentes trajetos. Uma moto versátil que te acompanha tanto na cidade quanto na estrada, com motor de 400cc que entrega desempenho com agilidade. O design combina elementos clássicos com um toque atual, garantindo estilo em qualquer caminho.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Embreagem",
   "Manual, Multi discos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 4 Válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "399,7 cc"
  ],
  [
   "Potência máxima",
   "26,5 CV / 7000 RPM"
  ],
  [
   "Torque máximo",
   "30N.M / 5.500 RPM"
  ],
  [
   "Bateria",
   "12V / 9AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento Total",
   "2140mm"
  ],
  [
   "Largura Total",
   "760mm"
  ],
  [
   "Altura Total",
   "1430mm"
  ],
  [
   "Altura do assento",
   "815mm"
  ],
  [
   "Distância entre eixos",
   "1400mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico Convencional"
  ],
  [
   "Curso da suspensão dianteira – Suspensão",
   "100mm"
  ],
  [
   "Curso da suspensão dianteira – Roda",
   "100mm"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Curso da suspensão traseira – Suspensão",
   "55mm"
  ],
  [
   "Curso da suspensão traseira – Roda",
   "80mm"
  ],
  [
   "Peso líquido",
   "155kg"
  ],
  [
   "Peso em ordem de marcha",
   "168kg"
  ],
  [
   "Peso bruto total",
   "318kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "14L"
  ],
  [
   "Roda dianteira/ARO",
   "110/90 – 19”"
  ],
  [
   "Roda traseira/ARO",
   "130/70 – 18”"
  ],
  [
   "Dianteiro ABS",
   "Disco (Ø=275mm) com acionamento hidráulico"
  ],
  [
   "Traseiro ABS",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS duplo canal"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SHI-400sc-2.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SHI-400sc.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-400sc-9.webp"
 ],
 "officialName": "SHI 400sc"
},
{
 "name": "SBM 150s",
 "slug": "sbm-150",
 "page": "https://www.shineray.com.br/produto/sbm-150/",
 "youtubeId": "Lqnio1Vw2zE",
 "category": "SBM",
 "cc": 149,
 "tagline": "Naked",
 "description": "Criada para quem vive a rotina sobre duas rodas, a SBM 150s oferece uma pilotagem leve, confortável e segura. Com design moderno e tecnologia que faz a diferença no dia a dia, ela chega para transformar cada percurso em uma experiência ainda mais ágil e prazerosa.",
 "specs": [
  [
   "Câmbio",
   "5 marchas"
  ],
  [
   "Diâmetro x Curso",
   "57,3 mm x 57,8 mm"
  ],
  [
   "Refrigeração",
   "Ar"
  ],
  [
   "Embreagem",
   "Manual, Multidisco banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Monocilindro, 4T, 2 Válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "149,05cc"
  ],
  [
   "Potência máxima",
   "12,34 CV / 8500 RPM"
  ],
  [
   "Torque máximo",
   "11,2 N.M / 6.500 RPM"
  ],
  [
   "Bateria",
   "12V / 6 AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond"
  ],
  [
   "Comprimento Total",
   "2100mm"
  ],
  [
   "Largura Total",
   "790mm"
  ],
  [
   "Altura Total",
   "1030mm"
  ],
  [
   "Altura do assento",
   "780mm"
  ],
  [
   "Distância entre eixos",
   "1350mm"
  ],
  [
   "Distância mínima do solo",
   "185mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico convencional"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "107 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "107 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "31 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "60 mm"
  ],
  [
   "Peso bruto total",
   "286 kg"
  ],
  [
   "Peso líquido",
   "125 kg"
  ],
  [
   "Peso em ordem de marcha",
   "136 kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "14,5L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 – 17″"
  ],
  [
   "Roda traseira/ARO",
   "120/80 – 17″"
  ],
  [
   "Dianteiro",
   "Disco ABS (Ø=260mm)"
  ],
  [
   "Traseiro",
   "Disco (Ø=190mm)"
  ],
  [
   "Tipo de freio",
   "ABS de canal único"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ],
  [
   "Painel",
   "Digital (relógio, odômetro e velocímetro)"
  ],
  [
   "Rodas",
   "Liga leve aro 17\""
  ],
  [
   "Iluminação",
   "Full LED"
  ],
  [
   "Acessórios",
   "Porta USB, tampa estilo aviador, cavalete central e descanso lateral"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-150-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-150-Cor-2.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-150-Cor-2.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-150-painel.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Rodas.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-150-suspensao.webp"
 ],
 "officialName": "SBM 150s"
},
{
 "name": "SBM 250s",
 "slug": "sbm-250s",
 "page": "https://www.shineray.com.br/produto/sbm-250s/",
 "youtubeId": "8Fw4Dun0ViU",
 "category": "SBM",
 "cc": 249,
 "tagline": "Esportiva",
 "description": "A SBM 250s é uma esportiva que une velocidade, estilo e performance em cada detalhe. Uma moto feita para quem quer transformar a rotina em uma experiência de alto nível.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "72 mm x 61,2 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4T, 4 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "249cc"
  ],
  [
   "Potência máxima",
   "27,5 CV / 9500 RPM"
  ],
  [
   "Torque máximo",
   "22,5N.M / 7.250 RPM"
  ],
  [
   "Bateria",
   "12V / 7 AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2030mm"
  ],
  [
   "Largura Total",
   "760mm"
  ],
  [
   "Altura Total",
   "1140mm"
  ],
  [
   "Altura do assento",
   "820mm"
  ],
  [
   "Distância entre eixos",
   "1375mm"
  ],
  [
   "Distância mínima do solo",
   "140mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "110 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "110 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "44 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "90,7 mm"
  ],
  [
   "Peso bruto total",
   "308 kg"
  ],
  [
   "Peso líquido",
   "145 kg"
  ],
  [
   "Peso em ordem de marcha",
   "158kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "12,5L"
  ],
  [
   "Roda dianteira/ARO",
   "110/70 R17"
  ],
  [
   "Roda traseira/ARO",
   "140/60 R17"
  ],
  [
   "Dianteiro",
   "Disco (Ø=300mm)"
  ],
  [
   "Traseiro",
   "Disco (Ø=240mm)"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho-Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Vermelha-Cinza.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Vermelha-250s-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Preta-1.webp"
  },
  {
   "name": "Branco-Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-250s-Amarela.webp"
  }
 ],
 "colorNames": [
  "Vermelho-Branco",
  "Vermelho",
  "Preto",
  "Branco-Amarelo"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Vermelha-Cinza.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-1.webp"
 ],
 "officialName": "SBM 250s"
},
{
 "name": "SBM 250t",
 "slug": "sbm-250t",
 "page": "https://www.shineray.com.br/produto/sbm-250t/",
 "youtubeId": "72uChYjqbrU",
 "category": "SBM",
 "cc": 249,
 "tagline": "Trail",
 "description": "Versátil e pronta para diferentes trajetos, a SBM 250T combina desempenho e estilo com motor de 250cc e câmbio de seis marchas. Um modelo que entrega força na medida certa e uma condução equilibrada, tanto na cidade quanto em percursos mais exigentes.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "69,2 mm x 66,2 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Manual, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Monocilíndrico, 4T, 4 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "249cc"
  ],
  [
   "Potência máxima",
   "30,8CV / 9.000 RPM"
  ],
  [
   "Torque máximo",
   "25,5N.M / 7.000 RPM"
  ],
  [
   "Bateria",
   "12V / 8 AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2050mm"
  ],
  [
   "Largura Total",
   "870mm"
  ],
  [
   "Altura Total",
   "1410mm"
  ],
  [
   "Altura do assento",
   "850mm"
  ],
  [
   "Distância entre eixos",
   "1280mm"
  ],
  [
   "Distância mínima do solo",
   "290mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "152 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "152 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "40 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "120 mm"
  ],
  [
   "Peso bruto total",
   "271 kg"
  ],
  [
   "Peso líquido",
   "128 kg"
  ],
  [
   "Peso em ordem de marcha",
   "143kg"
  ],
  [
   "Carga máxima",
   "170kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "13L"
  ],
  [
   "Roda dianteira/ARO",
   "90/90 R19"
  ],
  [
   "Roda traseira/ARO",
   "130/80 R17"
  ],
  [
   "Dianteiro",
   "Disco (Ø=265mm)"
  ],
  [
   "Traseiro",
   "Disco (Ø=220mm)"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SBM-200T-Azul.webp"
  },
  {
   "name": "Vermelha",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SBM-200T-Vermelha.webp"
  },
  {
   "name": "Cinza-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SBM-200T-Cinza-Preta.webp"
  }
 ],
 "colorNames": [
  "Azul",
  "Vermelha",
  "Cinza-Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SBM-200T-Azul.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/07.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/04-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/05-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/06.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/09-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/08-1.webp"
 ],
 "officialName": "SBM 250t"
},
{
 "name": "SBM 400ss",
 "slug": "sbm-400ss-2",
 "page": "https://www.shineray.com.br/produto/sbm-400ss-2/",
 "youtubeId": "dIkqpEDDjxU",
 "category": "SBM",
 "cc": 378,
 "tagline": "Trail",
 "description": "Um modelo trail para quem busca liberdade além do asfalto, sem abrir mão de tecnologia e controle. A SBM 400ss eleva sua experiência na estrada com um conjunto completo de itens de série, como ABS de duplo canal, painel TFT e motor bicilindríco.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "66 mm x 55,2 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Manual, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Bicilíndrico em Linha, 4T, 8 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "378 cc"
  ],
  [
   "Potência máxima",
   "45,5 CV / 9.500 RPM"
  ],
  [
   "Torque máximo",
   "36,5 N.M / 7.500 RPM"
  ],
  [
   "Bateria",
   "12V / 11,2 AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2085mm"
  ],
  [
   "Largura Total",
   "925mm e 940mm (com baú)"
  ],
  [
   "Altura Total",
   "1040 mm; 1480 mm com bolha no máximo"
  ],
  [
   "Altura do assento",
   "800mm"
  ],
  [
   "Distância entre eixos",
   "1415mm"
  ],
  [
   "Distância mínima do solo",
   "155mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "75 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "75 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "30 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "90 mm"
  ],
  [
   "Peso bruto total",
   "373kg"
  ],
  [
   "Peso líquido",
   "201kg"
  ],
  [
   "Peso em ordem de marcha",
   "223kg"
  ],
  [
   "Capacidade máxima de carga",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "19L"
  ],
  [
   "Roda dianteira/ARO",
   "110/70 – 17”"
  ],
  [
   "Roda traseira/ARO",
   "160/60 – 17”"
  ],
  [
   "Dianteiro",
   "Duplo Disco Flutuante (Ø=300mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=230mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Branco-Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/Cor-SBM-400ss.webp"
  },
  {
   "name": "Preto com Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/Cor-SBM-400ss-2.webp"
  }
 ],
 "colorNames": [
  "Branco-Amarelo",
  "Preto com Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/01/Cor-SBM-400ss.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-9.webp"
 ],
 "officialName": "SBM 400ss"
},
{
 "name": "SBM 400rr",
 "slug": "sbm-400rr",
 "page": "https://www.shineray.com.br/produto/sbm-400rr/",
 "youtubeId": "DcxNvsDr3Y0",
 "category": "SBM",
 "cc": 400,
 "tagline": "Esportiva",
 "description": "A SBM 400rr é uma esportiva feita para quem busca alto desempenho, adrenalina e precisão sobre duas rodas. Esse é um modelo pronto para te acompanhar em novas aventuras com motor de quatro cilindros de 400cc.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "4 Cilindros em linha, 4T, 16 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "421 cm³"
  ],
  [
   "Bateria",
   "12V 8Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, quadro perimetral com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2030mm"
  ],
  [
   "Largura Total",
   "770mm"
  ],
  [
   "Altura Total",
   "1185mm"
  ],
  [
   "Altura do assento",
   "800mm"
  ],
  [
   "Distância entre eixos",
   "1390mm"
  ],
  [
   "Distância mínima do solo",
   "130mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – Suspensão",
   "126mm"
  ],
  [
   "Curso da suspensão dianteira – Roda",
   "126mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – Suspensão",
   "29mm"
  ],
  [
   "Curso da suspensão traseira – Roda",
   "75mm"
  ],
  [
   "Peso bruto",
   "345kg"
  ],
  [
   "Peso líquido",
   "164kg"
  ],
  [
   "Peso em ordem de marcha",
   "185kg"
  ],
  [
   "Carga máxima",
   "160kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "16L"
  ],
  [
   "Roda dianteira/ARO",
   "120/70 – R17”"
  ],
  [
   "Roda traseira/ARO",
   "160/60 – R17”"
  ],
  [
   "Dianteiro",
   "Duplo disco flutuante (Ø=300mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=240mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ],
  [
   "Potência máxima",
   "77,49 CV / 14.000 RPM"
  ],
  [
   "Torque máximo",
   "39 N.M / 13.000 RPM"
  ],
  [
   "Diâmetro x Curso",
   "57 mm x 41,2 mm"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/07/Cor-SBM-400rr.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/07/SBM-400rr-500x500-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/07/Galeria-SBM-400rr-10.webp"
 ],
 "officialName": "SBM 400rr"
},
{
 "name": "SBM 400s",
 "slug": "sbm-400",
 "page": "https://www.shineray.com.br/produto/sbm-400/",
 "youtubeId": "3LWzW03VFsI",
 "category": "SBM",
 "cc": 400,
 "tagline": "Naked",
 "description": "Um modelo naked para quem busca emoção e desempenho de verdade. Com motor bicilíndrico, câmbio de seis marchas e 41 CV, ela combina estilo, potência e agilidade para transformar cada momento do seu trajeto.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "70,5 mm x 51,2 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Bicilíndrico em Linha, 4T, 8 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "399,73cc"
  ],
  [
   "Potência máxima",
   "41,46 CV / 9.000 RPM"
  ],
  [
   "Torque máximo",
   "37 N.M / 7.500 RPM"
  ],
  [
   "Bateria",
   "12V / 8 AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2050mm"
  ],
  [
   "Largura Total",
   "820mm"
  ],
  [
   "Altura Total",
   "1070mm"
  ],
  [
   "Altura do assento",
   "820mm"
  ],
  [
   "Distância entre eixos",
   "1400mm"
  ],
  [
   "Distância mínima do solo",
   "140mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "100 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "100 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "45 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "116,65 mm"
  ],
  [
   "Peso bruto total",
   "372kg"
  ],
  [
   "Peso líquido",
   "167kg"
  ],
  [
   "Peso em ordem de marcha",
   "186kg"
  ],
  [
   "Capacidade máxima de carga",
   "186kg"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "13,5L"
  ],
  [
   "Roda dianteira/ARO",
   "110/70 – R17”"
  ],
  [
   "Roda traseira/ARO",
   "150/60 – R17”"
  ],
  [
   "Dianteiro",
   "Disco (Ø=300mm)"
  ],
  [
   "Traseiro",
   "Disco (Ø=240mm)"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Branco-Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-400s-3.webp"
  },
  {
   "name": "Preto-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-400s-4.webp"
  },
  {
   "name": "Vermelho-Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-400s-5.webp"
  }
 ],
 "colorNames": [
  "Branco-Verde",
  "Preto-Vermelho",
  "Vermelho-Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cor-SBM-400s-3.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400s-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400s-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400s-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400s-6.webp"
 ],
 "officialName": "SBM 400s"
},
{
 "name": "SBM 600",
 "slug": "sbm-600",
 "page": "https://www.shineray.com.br/produto/sbm-600/",
 "youtubeId": "QhMXMzazk_k",
 "category": "SBM",
 "cc": 554,
 "tagline": "Custom",
 "description": "O modelo conta com força de sobra com seu motor bicilíndrico de 600cc, ergonomia que abraça longas distâncias e o estilo cruiser que convida você a viver a aventura com conforto e personalidade.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "70,5 mm x 71 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Bicilíndrico em linha, 4T, 8 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "554cc"
  ],
  [
   "Potência máxima",
   "56,1 CV / 10.500 RPM"
  ],
  [
   "Torque máximo",
   "54N.M / 5.500 RPM"
  ],
  [
   "Bateria",
   "12V /11,2Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond"
  ],
  [
   "Comprimento Total",
   "2230mm"
  ],
  [
   "Largura Total",
   "780mm"
  ],
  [
   "Altura Total",
   "1115mm"
  ],
  [
   "Altura do assento",
   "735mm"
  ],
  [
   "Distância entre eixos",
   "1520mm"
  ],
  [
   "Distância do solo",
   "150mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "86 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "86 mm"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "32 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "80 mm"
  ],
  [
   "Peso bruto",
   "375kg"
  ],
  [
   "Peso líquido",
   "194kg"
  ],
  [
   "Peso em ordem de marcha",
   "205kg"
  ],
  [
   "Carga máxima",
   "170kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "15L"
  ],
  [
   "Roda dianteira/ARO",
   "130/90 – 16”"
  ],
  [
   "Roda traseira/ARO",
   "150/80 – 16”"
  ],
  [
   "Dianteiro",
   "Disco flutuante (Ø=320mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=260 mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cores-SBM-600C-1.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cores-SBM-600C-2.webp"
  },
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cores-SBM-600C-3.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cores-SBM-600C-4.webp"
  }
 ],
 "colorNames": [
  "Branco",
  "Cinza",
  "Laranja",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cores-SBM-600C-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/11/04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/06.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/07.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/08.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/09.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/Galeria-05-SBM-600C.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/11/Galeria-SBM-600C-10.webp"
 ],
 "officialName": "SBM 600"
},
{
 "name": "SBM 600t",
 "slug": "sbm-600t",
 "page": "https://www.shineray.com.br/produto/sbm-600t/",
 "youtubeId": "bzc45jd7vL0",
 "category": "SBM",
 "cc": 554,
 "tagline": "Trail",
 "description": "Uma trail feita para ir além do asfalto na cidade e levar você mais longe a cada jornada. Com motor de 600c com 56CV de potência, bicilíndrico, painel TFT, suspensão Marzocchi, freios Brembo e tecnologia de ponta, ela combina potência, controle e conforto em qualquer terreno.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "70,5 mm x 71 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "Bicilíndrico em Linha, 4T, 8 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "554cc"
  ],
  [
   "Potência máxima",
   "56 CV /8.250 RPM"
  ],
  [
   "Torque máximo",
   "54 N.M / 5.500 RPM"
  ],
  [
   "Bateria",
   "12V / 11,2 AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, diamond com estrutura em treliça"
  ],
  [
   "Comprimento Total",
   "2210mm"
  ],
  [
   "Largura Total",
   "815mm"
  ],
  [
   "Altura Total",
   "1380mm"
  ],
  [
   "Altura do assento",
   "820mm"
  ],
  [
   "Distância entre eixos",
   "1480mm"
  ],
  [
   "Distância mínima do solo",
   "205mm"
  ],
  [
   "Suspensão dianteira (Marzocchi)",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "125 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "125 mm"
  ],
  [
   "Suspensão traseira (Marzocchi)",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "60 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "90 mm"
  ],
  [
   "Peso bruto total",
   "395kg"
  ],
  [
   "Peso líquido",
   "198kg"
  ],
  [
   "Peso em ordem de marcha",
   "215kg"
  ],
  [
   "Capacidade máxima de carga",
   "180kg"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "20L"
  ],
  [
   "Roda dianteira/ARO",
   "110/80 – R19”"
  ],
  [
   "Roda traseira/ARO",
   "150/70 – R17”"
  ],
  [
   "Dianteiro",
   "Duplo disco flutuante (Ø=320mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=260mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ],
  [
   "Freios",
   "Brembo"
  ]
 ],
 "colors": [
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-TRAIL-1.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-TRAIL-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-TRAIL-3.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-TRAIL-4.webp"
  }
 ],
 "colorNames": [
  "Azul-turquesa",
  "Cinza",
  "Preto",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-TRAIL-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-2.webp"
 ],
 "officialName": "SBM 600t"
},
{
 "name": "SBM 600rc v2",
 "slug": "sbm-600rc-v2",
 "page": "https://www.shineray.com.br/produto/sbm-600rc-v2/",
 "youtubeId": "k9Rj-0UDskw",
 "category": "SBM",
 "cc": 561,
 "tagline": "Esportiva",
 "description": "Foi desenvolvida para quem busca desempenho, tecnologia e um visual marcante. Com novo conjunto mecânico e carenagem redesenhada, ela entrega uma pilotagem esportiva e precisa pronta para transformar cada trajeto em uma experiência única.",
 "specs": [
  [
   "Câmbio",
   "Câmbio quickshifter de 6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "61 x 48 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "4 Cilindros em linha, 4T, 16 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "561,11 cm³"
  ],
  [
   "Potência máxima",
   "96,53 cv/11.500 rpm"
  ],
  [
   "Torque máximo",
   "64,0 N.m/9.000 rpm"
  ],
  [
   "Bateria",
   "12V 10Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, quadro perimetral com estrutura treliça"
  ],
  [
   "Comprimento Total",
   "2130mm"
  ],
  [
   "Largura Total",
   "775mm"
  ],
  [
   "Altura Total",
   "1145mm"
  ],
  [
   "Altura do assento",
   "790mm"
  ],
  [
   "Distância entre eixos",
   "1445mm"
  ],
  [
   "Distância do solo",
   "135mm"
  ],
  [
   "Suspensão dianteira (Marzocchi)",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Suspensão traseira (Marzocchi)",
   "Monoamortecedor regulável (Monoshock)"
  ],
  [
   "Peso bruto",
   "366kg"
  ],
  [
   "Peso líquido",
   "201kg"
  ],
  [
   "Peso em ordem de marcha",
   "216kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "15L"
  ],
  [
   "Roda dianteira/ARO",
   "120/70 – ZR17”"
  ],
  [
   "Roda traseira/ARO",
   "180/55 – ZR17”"
  ],
  [
   "Dianteiro",
   "Duplo disco flutuante (Ø=320mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=260mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ],
  [
   "Freios",
   "Brembo"
  ]
 ],
 "colors": [
  {
   "name": "Vermelha",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-SBM-600rc-v2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-SBM-600rc2-v2.webp"
  }
 ],
 "colorNames": [
  "Vermelha",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-SBM-600rc-v2.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-3-1.webp"
 ],
 "officialName": "SBM 600rc v2"
},
{
 "name": "SBM 600v",
 "slug": "sbm-600v",
 "page": "https://www.shineray.com.br/produto/sbm-600v/",
 "youtubeId": "8JMnsvi_R70",
 "category": "SBM",
 "cc": 562,
 "tagline": "Custom",
 "description": "Uma moto pensada para quem busca presença, conforto e performance em cada detalhe. A SBM 600V une força, estilo e resposta imediata para sua jornada. Um motor V4 de 600cc que eleva a experiência, além de disco duplo na dianteira e freios ABS de duplo canal.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "61 mm x 48 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "4 Cilindros em V, 4T, 16 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "561,9cc"
  ],
  [
   "Potência máxima",
   "68,7 CV / 10.500 RPM"
  ],
  [
   "Torque máximo",
   "53N.M / 8500 RPM"
  ],
  [
   "Bateria",
   "12V 11,2 Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, berço duplo"
  ],
  [
   "Comprimento Total",
   "2280mm"
  ],
  [
   "Largura Total",
   "775mm"
  ],
  [
   "Altura Total",
   "1135mm"
  ],
  [
   "Altura do assento",
   "740mm"
  ],
  [
   "Distância entre eixos",
   "1580mm"
  ],
  [
   "Distância do solo",
   "150mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "115 mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "115 mm"
  ],
  [
   "Suspensão traseira",
   "Convencional (dois Amortecedores)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "38 mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "62 mm"
  ],
  [
   "Peso bruto total",
   "407kg"
  ],
  [
   "Peso líquido",
   "204kg"
  ],
  [
   "Peso em ordem de marcha",
   "227kg"
  ],
  [
   "Carga máxima",
   "180 kg(piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "16,5L"
  ],
  [
   "Roda dianteira/ARO",
   "130/90-16″"
  ],
  [
   "Roda traseira/ARO",
   "180/65 – 16”"
  ],
  [
   "Dianteiro",
   "Duplo disco flutuante (Ø=300 mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=260 mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/12/SBM-600v-Cores-1.webp"
  },
  {
   "name": "Cinza-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/12/SBM-600v-Cores-2.webp"
  }
 ],
 "colorNames": [
  "Cinza",
  "Cinza-Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/12/SBM-600v-Cores-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/12/02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/05.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/06.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/07-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/08.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/10-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/12/Galeria-SBM-600V.webp"
 ],
 "officialName": "SBM 600v"
},
{
 "name": "SBM 600rc",
 "slug": "sbm-600rc",
 "page": "https://www.shineray.com.br/produto/sbm-600rc/",
 "youtubeId": "HbhtExCZ38g",
 "category": "SBM",
 "cc": 600,
 "tagline": "Esportiva",
 "description": "Uma esportiva criada para quem busca velocidade com presença e controle. Com motor quatro cilindros de 600 cc e 88,4 cv, o modelo possui freios ABS de duplo canal com duplo disco dianteiro e mantém respostas rápidas e estabilidade segura quando o ritmo aumenta.",
 "specs": [
  [
   "Câmbio",
   "6 marchas"
  ],
  [
   "Diâmetro x Curso",
   "65 mm x 45,2 mm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Embreagem",
   "Assistida e deslizante, Multidiscos banhado a óleo"
  ],
  [
   "Tipo do motor",
   "4 Cilindros em linha, 4T, 16 Válvulas, DOHC"
  ],
  [
   "Cilindrada",
   "600cc"
  ],
  [
   "Potência máxima",
   "88,4 CV / 11.500 RPM"
  ],
  [
   "Torque máximo",
   "56 N.M / 10.500 RPM"
  ],
  [
   "Bateria",
   "12V 10Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Aço, quadro perimetral com estrutura treliça"
  ],
  [
   "Comprimento Total",
   "2130mm"
  ],
  [
   "Largura Total",
   "770mm"
  ],
  [
   "Altura Total",
   "1145mm"
  ],
  [
   "Altura do assento",
   "790mm"
  ],
  [
   "Distância entre eixos",
   "1480mm"
  ],
  [
   "Distância do solo",
   "135mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico (Invertido)"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (monoshock)"
  ],
  [
   "Peso bruto",
   "377kg"
  ],
  [
   "Peso líquido",
   "213kg"
  ],
  [
   "Peso em ordem de marcha",
   "227kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "18L"
  ],
  [
   "Roda dianteira/ARO",
   "120/70 – ZR17”"
  ],
  [
   "Roda traseira/ARO",
   "180/55 – ZR17”"
  ],
  [
   "Dianteiro",
   "Duplo disco flutuante (Ø=320mm) com acionamento hidráulico"
  ],
  [
   "Traseiro",
   "Disco (Ø=260mm) com acionamento hidráulico"
  ],
  [
   "Tipo de freio",
   "ABS de duplo canal"
  ],
  [
   "Curso da suspensão dianteira (suspensão)",
   "100 mm"
  ],
  [
   "Curso da suspensão dianteira (roda)",
   "100 mm"
  ],
  [
   "Curso da suspensão traseira (suspensão)",
   "38 mm"
  ],
  [
   "Curso da suspensão traseira (roda)",
   "130 mm"
  ],
  [
   "Garantia",
   "3 anos de garantia e revisão com preço fixo"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/Cores-SBM-600R-2.webp"
  },
  {
   "name": "Vermelho-Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/Cores-SBM-600R-1.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Vermelho-Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/01/Cores-SBM-600R-2.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-10-scaled.webp"
 ],
 "officialName": "SBM 600rc"
},
{
 "name": "PT-STAND",
 "slug": "pt-stand",
 "page": "https://www.shineray.com.br/produto/pt-stand/",
 "youtubeId": "jSX4jFugKm8",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Sinta a liberdade de se locomover de forma sustentável e eficiente, com um companheiro confiável que combina inovação, segurança e comodidade em um design elegante e funcional.",
 "description": "Conheça o PT-STAND: Sinta a liberdade de se locomover de forma sustentável e eficiente, com um companheiro confiável que combina inovação, segurança e comodidade em um design elegante e funcional.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência",
   "350w"
  ],
  [
   "Velocidade máxima",
   "Até 35km/h"
  ],
  [
   "Tempo de carga",
   "Em média 7 horas"
  ],
  [
   "Autonomia",
   "Até 30km."
  ],
  [
   "Comprimento total",
   "1230mm"
  ],
  [
   "Largura total",
   "160mm"
  ],
  [
   "Altura total",
   "1260mm"
  ],
  [
   "Peso bruto",
   "25kg"
  ],
  [
   "Carga máxima",
   "120kg"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Bateria",
   "Lítio 36V/10Ah"
  ],
  [
   "Painel",
   "100% digital"
  ],
  [
   "Rodas e freios",
   "Rodas de liga leve e freio a disco nas duas rodas"
  ],
  [
   "Acessórios",
   "Controle dos faróis, luz traseira e dianteira, placa antideslizante e guidão rebatível"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__PT-STAND-CORES.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__PT-STAND-CORES.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Galeria-PT-STAND-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Itens-de-Serie01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Itens-de-Serie02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Itens-de-Serie03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Itens-de-Serie05.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Itens-de-Serie04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__@oricardohenri-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__@oricardohenri-4-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__@oricardohenri-2-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__@oricardohenri-2-1.webp"
 ],
 "officialName": "PT-STAND"
},
{
 "name": "PT1",
 "slug": "pt1",
 "page": "https://www.shineray.com.br/produto/pt1/",
 "youtubeId": "0m7D3MDRPoI",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Painel 100% digital, rodas de liga leve aro 10 e cesta dianteira para carregar itens diversos.",
 "description": "Painel 100% digital, rodas de liga leve aro 10 e cesta dianteira para carregar itens diversos.",
 "specs": [
  [
   "Tipo do motor",
   "Brushless"
  ],
  [
   "Potência",
   "350w"
  ],
  [
   "Velocidade máxima",
   "Até 32km/h"
  ],
  [
   "Bateria",
   "Chumbo-Ácido 48V/20Ah (4 baterias de 12V/20Ah)"
  ],
  [
   "Tempo de carga",
   "Até 8 horas"
  ],
  [
   "Autonomia",
   "Até 25km."
  ],
  [
   "Comprimento total",
   "1500mm"
  ],
  [
   "Largura total",
   "650mm"
  ],
  [
   "Altura total",
   "1270mm"
  ],
  [
   "Distância entre eixos",
   "1305mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso seco",
   "50kg"
  ],
  [
   "Carga máxima",
   "80kg"
  ],
  [
   "Roda dianteira / Aro",
   "14/2.75-10″"
  ],
  [
   "Roda traseira / Aro",
   "14/2.75-10″"
  ],
  [
   "Freio dianteiro",
   "tambor"
  ],
  [
   "Freio traseiro",
   "tambor"
  ],
  [
   "Painel",
   "100% digital"
  ],
  [
   "Rodas",
   "Liga leve aro 10"
  ],
  [
   "Acessórios",
   "Cesta dianteira, suporte para os pés, cavalete traseiro e lateral e sissy bar (encosto para passageiro)"
  ]
 ],
 "colors": [
  {
   "name": "Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT1-Cores01.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT1-Cores02.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT1-Cores03.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-Cores-4.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-Cores-2.webp"
  },
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-Cores-3.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-Cores-1.webp"
  }
 ],
 "colorNames": [
  "Amarelo",
  "Branco",
  "Vermelho",
  "Azul",
  "Preto",
  "Verde",
  "Cinza"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__Itens-de-Serie01-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__Itens-de-Serie02-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__Itens-de-Serie03-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__Itens-de-Serie04-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__Itens-de-Serie05-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-4.webp"
 ],
 "officialName": "PT1"
},
{
 "name": "PT1s",
 "slug": "pt1s",
 "page": "https://www.shineray.com.br/produto/pt1s/",
 "youtubeId": "YK-lZ5YUfe0",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Esse é um modelo pensado para levar mais praticidade para seus passeios. A PT1 S oferece agilidade e conforto em uma scooter estilosa e compacta.",
 "description": "Conheça o PT1s: Esse é um modelo pensado para levar mais praticidade para seus passeios. A PT1 S oferece agilidade e conforto em uma scooter estilosa e compacta.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência nominal",
   "800w"
  ],
  [
   "Velocidade máxima",
   "Até 32km/h"
  ],
  [
   "Bateria",
   "Chumbo-Ácido 60V/20Ah (5 baterias de 12V/20Ah)"
  ],
  [
   "Tempo de carga",
   "Até 7 horas"
  ],
  [
   "Autonomia",
   "Até 25km"
  ],
  [
   "Central de alarme antifurto",
   "NFC com alarme antifurto"
  ],
  [
   "Comprimento total",
   "1540mm"
  ],
  [
   "Largura total",
   "700mm"
  ],
  [
   "Altura total",
   "1075mm"
  ],
  [
   "Altura do assento",
   "715mm"
  ],
  [
   "Distância entre eixos",
   "1105mm"
  ],
  [
   "Distância do solo",
   "140mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "90kg"
  ],
  [
   "Peso líquido",
   "50kg"
  ],
  [
   "Peso em ordem de marcha",
   "80kg"
  ],
  [
   "Carga máxima",
   "80 kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "3.0 – 10″"
  ],
  [
   "Roda traseira / Aro",
   "3.0 – 10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=190mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Tambor (Ø=110mm) com acionamento a cabo"
  ],
  [
   "Acessórios",
   "Cesta dianteira"
  ]
 ],
 "colors": [
  {
   "name": "Azul-Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/COR-PT1s.webp"
  },
  {
   "name": "Vermelho-Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cor-PT1s-1.webp"
  },
  {
   "name": "Preto-Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cor-PT1s-1-preto.webp"
  }
 ],
 "colorNames": [
  "Azul-Laranja",
  "Vermelho-Laranja",
  "Preto-Laranja"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/COR-PT1s.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-PT1s-10-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-PT1s-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-PT1s-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-PT1s-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-PT1s-4-1.webp"
 ],
 "officialName": "PT1s"
},
{
 "name": "PT2",
 "slug": "pt2",
 "page": "https://www.shineray.com.br/produto/pt2/",
 "youtubeId": "YUTK6v-M4ck",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Motor livre de manutenção com 2000W de potência. Suporte para os pés e sissy bar (encosto para passageiro).",
 "description": "Motor livre de manutenção com 2000W de potência. Suporte para os pés e sissy bar (encosto para passageiro).",
 "specs": [
  [
   "Tipo do motor",
   "Brushless"
  ],
  [
   "Potência",
   "2000w"
  ],
  [
   "Velocidade máxima",
   "Até 50km/h"
  ],
  [
   "Bateria",
   "Lítio não removível"
  ],
  [
   "Capacidade",
   "60V 20AH"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Autonomia",
   "Até 50km"
  ],
  [
   "Comprimento total",
   "1760mm"
  ],
  [
   "Largura total",
   "380mm"
  ],
  [
   "Altura total",
   "800mm"
  ],
  [
   "Distância entre eixos",
   "1535mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso seco",
   "74kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Roda dianteira / Aro",
   "225/55 – 8″"
  ],
  [
   "Roda traseira / Aro",
   "225/55 – 8″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Acessórios",
   "Suporte para os pés e sissy bar (encosto para passageiro)"
  ]
 ],
 "colors": [
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-1.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-2.webp"
  },
  {
   "name": "Verde-Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-3.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-4.webp"
  },
  {
   "name": "Preto-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-5.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-6.webp"
  },
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-7.webp"
  }
 ],
 "colorNames": [
  "Laranja",
  "Azul",
  "Verde-Amarelo",
  "Preto",
  "Preto-Marrom",
  "Vermelho",
  "Verde"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT21.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT22.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT23.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT24.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT25.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT26.webp"
 ],
 "officialName": "PT2"
},
{
 "name": "PT2N",
 "slug": "pt2n",
 "page": "https://www.shineray.com.br/produto/pt2n/",
 "youtubeId": "RHDRDOhn-9E",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Uma scooter elétrica que reúne tecnologia, conforto e praticidade em um modelo pensado para acompanhar diferentes momentos do seu dia. Com visual moderno e uma proposta versátil, ela oferece uma nova forma de se locomover pela cidade.",
 "description": "Conheça a PT2N: Uma scooter elétrica que reúne tecnologia, conforto e praticidade em um modelo pensado para acompanhar diferentes momentos do seu dia. Com visual moderno e uma proposta versátil, ela oferece uma nova forma de se locomover pela cidade.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico indutivo Brushless"
  ],
  [
   "Potência nominal",
   "1000w"
  ],
  [
   "Velocidade máxima",
   "Até 32km/h"
  ],
  [
   "Bateria",
   "Ion-lítio removível"
  ],
  [
   "Capacidade",
   "60V 20AH"
  ],
  [
   "Tempo de recarga",
   "Em média 6 horas"
  ],
  [
   "Autonomia",
   "Até 40km (Em condições favoráveis e modo de condução I)"
  ],
  [
   "Comprimento total",
   "1720mm"
  ],
  [
   "Largura total",
   "675mm"
  ],
  [
   "Altura total",
   "1170mm"
  ],
  [
   "Altura do assento",
   "770mm"
  ],
  [
   "Distância entre eixos",
   "1235mm"
  ],
  [
   "Distância do solo",
   "205mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Curso da suspensão dianteira – Suspensão",
   "60mm"
  ],
  [
   "Curso da suspensão dianteira – Roda",
   "60mm"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Curso da suspensão traseira – Suspensão",
   "30mm"
  ],
  [
   "Curso da suspensão traseira – Roda",
   "40mm"
  ],
  [
   "Peso líquido",
   "67Kg"
  ],
  [
   "Peso em ordem de marcha",
   "75Kg"
  ],
  [
   "Peso bruto total",
   "155kg"
  ],
  [
   "Carga máxima",
   "120kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "225/40-10″"
  ],
  [
   "Roda traseira / Aro",
   "225/40-10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=170mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=170mm) com acionamento hidráulico"
  ],
  [
   "Torque nominal",
   "32,1 N.m"
  ],
  [
   "Painel",
   "LED 100% digital com NFC (velocidade, nível de bateria e hodômetro)"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/Cor-PT2N.webp"
  }
 ],
 "colorNames": [
  "Preto-Marrom"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/09/Cor-PT2N.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-10-scaled.webp"
 ],
 "officialName": "PT2N"
},
{
 "name": "PT2XS",
 "slug": "pt2xs",
 "page": "https://www.shineray.com.br/produto/pt2xs/",
 "youtubeId": "7wZ3QL2aLaE",
 "category": "Elétrica",
 "cc": null,
 "tagline": "A scooter elétrica para quem busca praticidade e estilo. Compacta e ágil na medida certa para proporcionar momentos de lazer.",
 "description": "Conheça a PT2XS: A scooter elétrica para quem busca praticidade e estilo. Compacta e ágil na medida certa para proporcionar momentos de lazer.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico indutivo Brushless"
  ],
  [
   "Potência nominal",
   "500w"
  ],
  [
   "Velocidade máxima",
   "Até 25km/h"
  ],
  [
   "Bateria",
   "Ion-lítio removível"
  ],
  [
   "Capacidade",
   "48V 12AH"
  ],
  [
   "Tempo de recarga",
   "Em média 6 horas"
  ],
  [
   "Autonomia",
   "Até 25km (Em condições favoráveis)"
  ],
  [
   "Comprimento total",
   "1520mm"
  ],
  [
   "Largura total",
   "750mm"
  ],
  [
   "Altura total",
   "1000mm"
  ],
  [
   "Altura do assento",
   "650mm"
  ],
  [
   "Distância entre eixos",
   "1150mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "61Kg"
  ],
  [
   "Peso líquido",
   "45Kg"
  ],
  [
   "Peso em ordem de marcha",
   "54Kg"
  ],
  [
   "Carga máxima",
   "80kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "15×6.00 – 6”"
  ],
  [
   "Roda traseira / Aro",
   "15×6.00 – 6”"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=140mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=140mm) com acionamento hidráulico"
  ],
  [
   "Rodas",
   "Liga leve aro 6"
  ],
  [
   "Freios",
   "À disco"
  ],
  [
   "Painel",
   "Velocímetro, nível de carga da bateria, modo de condução e odômetro parcial"
  ],
  [
   "Acessórios",
   "Suporte para os pés e sissy bar (encosto para passageiro)"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-1.webp"
  },
  {
   "name": "Preto-Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-3.webp"
  },
  {
   "name": "Preto-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-4.webp"
  }
 ],
 "colorNames": [
  "Preto-Laranja",
  "Preto-Cinza",
  "Preto",
  "Preto-Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-10-scaled.webp"
 ],
 "officialName": "PT2XS"
},
{
 "name": "PT3",
 "slug": "pt3",
 "page": "https://www.shineray.com.br/produto/pt3/",
 "youtubeId": "2jwiDw1qyNc",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Líder absoluta em vendas no segmento de scooter elétricas, a combinação ideal entre tecnologia, economia e qualidade.",
 "description": "Conheça a PT3: Líder absoluta em vendas no segmento de scooter elétricas, a combinação ideal entre tecnologia, economia e qualidade.",
 "specs": [
  [
   "Tipo do motor",
   "Brushless"
  ],
  [
   "Potência",
   "2000w"
  ],
  [
   "Velocidade máxima",
   "Até 50km/h"
  ],
  [
   "Bateria",
   "Lítio removível"
  ],
  [
   "Capacidade",
   "60V 20AH"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Autonomia",
   "Até 50km"
  ],
  [
   "Comprimento total",
   "1980mm"
  ],
  [
   "Largura total",
   "380mm"
  ],
  [
   "Altura total",
   "800mm"
  ],
  [
   "Distância entre eixos",
   "1535mm"
  ],
  [
   "Peso seco",
   "85kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Roda dianteira / Aro",
   "225/55 – 8″"
  ],
  [
   "Roda traseira / Aro",
   "225/55 – 8″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Rodas",
   "Liga leve aro 8"
  ],
  [
   "Freios",
   "À disco"
  ],
  [
   "Painel",
   "100% digital com indicador de velocidade, modo de condução, nível de carga da bateria e odômetro"
  ],
  [
   "Acessórios",
   "Suporte para os pés e sissy bar (encosto para passageiro)"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-1.webp"
  },
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-2.webp"
  },
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-3.webp"
  },
  {
   "name": "Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-4.webp"
  },
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-5.webp"
  },
  {
   "name": "Azul-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-6.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Azul-turquesa",
  "Verde",
  "Amarelo",
  "Laranja",
  "Azul-Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-8-1.webp"
 ],
 "officialName": "PT3"
},
{
 "name": "PT3 M1",
 "slug": "pt3-m1",
 "page": "https://www.shineray.com.br/produto/pt3-m1/",
 "youtubeId": "dbR2YPP8TJA",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Uma scooter elétrica que combina praticidade, tecnologia e conforto para proporcionar uma experiência de mobilidade mais simples e eficiente. Com capacidade para duas pessoas e um conjunto pensado para facilitar os deslocamentos do dia a dia, o modelo une funcionalidade e inovação em uma proposta moderna.",
 "description": "Conheça a PT3 M1: Uma scooter elétrica que combina praticidade, tecnologia e conforto para proporcionar uma experiência de mobilidade mais simples e eficiente. Com capacidade para duas pessoas e um conjunto pensado para facilitar os deslocamentos do dia a dia, o modelo une funcionalidade e inovação em uma proposta moderna.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico indutivo Brushless"
  ],
  [
   "Potência nominal",
   "1000w"
  ],
  [
   "Velocidade máxima",
   "Até 32km/h"
  ],
  [
   "Bateria",
   "Ion-lítio"
  ],
  [
   "Capacidade",
   "60V 20AH"
  ],
  [
   "Tempo de recarga",
   "4 a 6 horas"
  ],
  [
   "Autonomia",
   "Até 40km (Em condições favoráveis e modo de condução I)"
  ],
  [
   "Comprimento total",
   "1720mm"
  ],
  [
   "Largura total",
   "690mm"
  ],
  [
   "Altura total",
   "1210mm"
  ],
  [
   "Altura do assento",
   "800mm"
  ],
  [
   "Distância entre eixos",
   "1245mm"
  ],
  [
   "Distância do solo",
   "160mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Curso da suspensão dianteira – Suspensão",
   "60mm"
  ],
  [
   "Curso da suspensão dianteira – Roda",
   "60mm"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Curso da suspensão traseira – Suspensão",
   "30mm"
  ],
  [
   "Curso da suspensão traseira – Roda",
   "50mm"
  ],
  [
   "Peso líquido",
   "61Kg"
  ],
  [
   "Peso em ordem de marcha",
   "68Kg"
  ],
  [
   "Peso bruto total",
   "148kg"
  ],
  [
   "Carga máxima",
   "120kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "225/40-10″"
  ],
  [
   "Roda traseira / Aro",
   "225/40-10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=170mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=170mm) com acionamento hidráulico"
  ],
  [
   "Torque nominal",
   "32,1 N.m"
  ],
  [
   "Rodas",
   "Aro 10"
  ],
  [
   "Freios",
   "Disco com acionamento hidráulico nas rodas dianteira e traseira"
  ],
  [
   "Painel",
   "LED com tecnologia NFC, velocidade, nível de bateria e hodômetro"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/COR-PT3M1.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/02/COR-PT3M1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT3-M1-01-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-8-scaled.webp"
 ],
 "officialName": "PT3 M1"
},
{
 "name": "PT3S",
 "slug": "pt3s",
 "page": "https://www.shineray.com.br/produto/pt3s/",
 "youtubeId": "qyTKRJ_2K_A",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Essa scooter carrega alguns traços da sua irmã, porém, com um pouco mais de potência e robustez.",
 "description": "Conheça a PT3S: Essa scooter carrega alguns traços da sua irmã, porém, com um pouco mais de potência e robustez.",
 "specs": [
  [
   "Tipo do motor",
   "Brushless"
  ],
  [
   "Potência",
   "3000w"
  ],
  [
   "Velocidade máxima",
   "Até 45km/h"
  ],
  [
   "Bateria",
   "Lítio Removível"
  ],
  [
   "Capacidade",
   "60V 20AH"
  ],
  [
   "Tempo de recarga",
   "4 a 6 horas"
  ],
  [
   "Autonomia",
   "Até 40km"
  ],
  [
   "Comprimento total",
   "1910mm"
  ],
  [
   "Largura total",
   "830mm"
  ],
  [
   "Altura total",
   "1020mm"
  ],
  [
   "Distância entre eixos",
   "1400mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso seco",
   "85kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Roda dianteira / Aro",
   "225/40 – 10″"
  ],
  [
   "Roda traseira / Aro",
   "225/40 – 10″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Painel",
   "100% digital (velocidade, modo de condução, nível de carga da bateria e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve aro 10"
  ],
  [
   "Freios",
   "À disco"
  ],
  [
   "Acessórios",
   "Suporte para os pés e sissy bar (encosto para passageiro)"
  ]
 ],
 "colors": [
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-1.webp"
  },
  {
   "name": "Azul-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-2.webp"
  },
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-3.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-4.webp"
  },
  {
   "name": "Preto-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-5.webp"
  },
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-6.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-7.webp"
  }
 ],
 "colorNames": [
  "Azul",
  "Azul-Vermelho",
  "Laranja",
  "Preto",
  "Preto-Marrom",
  "Verde",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3s8.webp"
 ],
 "officialName": "PT3S"
},
{
 "name": "PT4-PRO",
 "slug": "pt4-pro",
 "page": "https://www.shineray.com.br/produto/pt4-pro/",
 "youtubeId": "kWN6Qfid-0A",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Uma scooter que entrega um acabamento premium e um comportamento para pessoas exigentes.",
 "description": "Conheça o PT4-PRO: Uma scooter que entrega um acabamento premium e um comportamento para pessoas exigentes.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência",
   "3000w"
  ],
  [
   "Velocidade máxima",
   "Até 45km/h"
  ],
  [
   "Bateria",
   "Lítio removível"
  ],
  [
   "Capacidade",
   "60V 26AH"
  ],
  [
   "Tempo de carga",
   "4 a 5 horas"
  ],
  [
   "Autonomia",
   "Até 40km"
  ],
  [
   "Comprimento total",
   "2200mm"
  ],
  [
   "Largura total",
   "930mm"
  ],
  [
   "Altura total",
   "1400mm"
  ],
  [
   "Distância entre eixos",
   "1510mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso seco",
   "85kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Roda dianteira / Aro",
   "225/40-10″"
  ],
  [
   "Roda traseira / Aro",
   "225/40-10″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Acessórios",
   "Sistema de alarme e acionamento a distância"
  ]
 ],
 "colors": [
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-1.webp"
  },
  {
   "name": "Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-2.webp"
  },
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-3.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-4.webp"
  },
  {
   "name": "Preto-Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-5.webp"
  },
  {
   "name": "Preto-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cor-PT4.webp"
  }
 ],
 "colorNames": [
  "Azul",
  "Amarelo",
  "Laranja",
  "Vermelho",
  "Preto-Cinza",
  "Preto-Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/01-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/03-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Azul.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/04-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/08.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/01.webp"
 ],
 "officialName": "PT4-PRO"
},
{
 "name": "PT4-PRO S",
 "slug": "pt4-pro-s",
 "page": "https://www.shineray.com.br/produto/pt4-pro-s/",
 "youtubeId": "iDBczpjYtAQ",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Uma scooter elétrica elegante, ágil e prática para tornar completa sua experiência de pilotagem.",
 "description": "Conheça o PT4-PRO S: Uma scooter elétrica elegante, ágil e prática para tornar completa sua experiência de pilotagem.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência nominal",
   "3000 W"
  ],
  [
   "Potência de pico",
   "4800 W"
  ],
  [
   "Velocidade máxima",
   "Até 45 km/h"
  ],
  [
   "Bateria",
   "Ion-lítio"
  ],
  [
   "Capacidade",
   "60V 30Ah"
  ],
  [
   "Tempo de carga",
   "4 a 5 horas"
  ],
  [
   "Autonomia",
   "Até 40km"
  ],
  [
   "Comprimento total",
   "1990mm"
  ],
  [
   "Largura total",
   "750mm"
  ],
  [
   "Altura total",
   "1040mm"
  ],
  [
   "Altura do assento",
   "720mm"
  ],
  [
   "Distância entre eixos",
   "1500mm"
  ],
  [
   "Distância do solo",
   "170mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo Telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "105 kg"
  ],
  [
   "Peso líquido",
   "78 kg"
  ],
  [
   "Carga máxima",
   "150 kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "165/45-12″ 46J"
  ],
  [
   "Roda traseira / Aro",
   "215/40-12″ 56J"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=210mm) com acionamento hidráulico"
  ],
  [
   "Acessórios",
   "FULL LED, sistema de alarme com partida remota, sensor de cavalete lateral e porta objetos"
  ]
 ],
 "colors": [
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-1.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-2.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-3.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-4.webp"
  }
 ],
 "colorNames": [
  "Laranja",
  "Azul",
  "Preto",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/PT4-PRO-S-Galeria-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/PT4-PRO-S-Galeria-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/pt4-pro-s-Rodas-e-Freios.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/pt4-pro-s-Bateria.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/pt4-pro-s-Acessorios.webp"
 ],
 "officialName": "PT4-PRO S"
},
{
 "name": "PTXR",
 "slug": "ptxr",
 "page": "https://www.shineray.com.br/produto/ptxr/",
 "youtubeId": "ulW6TFQ19xE",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Todos os detalhes desse patinete elétrico entregam a excelência que você procurava.",
 "description": "Conheça o PTXR: Todos os detalhes desse patinete elétrico entregam a excelência que você procurava.",
 "specs": [
  [
   "Tipo do motor",
   "Brushless"
  ],
  [
   "Potência",
   "500w"
  ],
  [
   "Velocidade máxima",
   "Até 25km/h"
  ],
  [
   "Capacidade",
   "48V 10AH"
  ],
  [
   "Tempo de carga",
   "Em média 6 horas"
  ],
  [
   "Autonomia",
   "Até 25km"
  ],
  [
   "Comprimento total",
   "1120mm"
  ],
  [
   "Largura total",
   "550mm"
  ],
  [
   "Altura total",
   "1130mm"
  ],
  [
   "Distância entre eixos",
   "900mm"
  ],
  [
   "Peso seco",
   "30kg"
  ],
  [
   "Carga máxima",
   "100kg"
  ],
  [
   "Roda dianteira / Aro",
   "85/65 – 6,5″"
  ],
  [
   "Roda traseira / Aro",
   "85/65 – 6,5″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Bateria",
   "Lítio"
  ],
  [
   "Painel",
   "100% digital (velocidade, modo de condução, nível de carga da bateria e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve aro 6,5″"
  ],
  [
   "Acessórios",
   "Banco e guidão dobráveis, banco ajustável"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-1.webp"
  },
  {
   "name": "Preto-Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-2.webp"
  },
  {
   "name": "Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-3.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-4.webp"
  }
 ],
 "colorNames": [
  "Preto-Azul",
  "Amarelo",
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PTXR1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PTXR2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PTXR3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PTXR4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PTXR5.webp"
 ],
 "officialName": "PTXR"
},
{
 "name": "PTXS",
 "slug": "ptxs",
 "page": "https://www.shineray.com.br/produto/ptxs/",
 "youtubeId": "eq7vCZVmy70",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Um estilo de patinete que você já viu, mas com uma praticidade que ainda não experimentou. Esqueça empurrar com o pé: apenas acelere.",
 "description": "Conheça o PTXS: Um estilo de patinete que você já viu, mas com uma praticidade que ainda não experimentou. Esqueça empurrar com o pé: apenas acelere.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência",
   "350w"
  ],
  [
   "Velocidade máxima",
   "Até 25km/h"
  ],
  [
   "Bateria",
   "Ion lítio 36V 7,8Ah"
  ],
  [
   "Autonomia",
   "Até 25km"
  ],
  [
   "Comprimento total",
   "1120mm"
  ],
  [
   "Largura total",
   "550mm"
  ],
  [
   "Altura total",
   "1130mm"
  ],
  [
   "Peso bruto",
   "30kg"
  ],
  [
   "Carga máxima",
   "100kg"
  ],
  [
   "Roda dianteira / Aro",
   "85/65 – 6,5″"
  ],
  [
   "Roda traseira / Aro",
   "85/65 – 6,5″"
  ],
  [
   "Freio dianteiro",
   "tambor"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Painel",
   "100% digital"
  ],
  [
   "Rodas",
   "Liga leve"
  ],
  [
   "Acessórios",
   "Descanso lateral"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/03/PTXS-Cores.webp"
  }
 ],
 "colorNames": [
  "Cinza-azulado"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/03/PTXS-Cores.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-6-scaled.webp"
 ],
 "officialName": "PTXS"
},
{
 "name": "SE1",
 "slug": "se1",
 "page": "https://www.shineray.com.br/produto/se1/",
 "youtubeId": "X7AKNONR-zs",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Conheça a SE1, uma scooter compacta e elegante, com linhas modernas e acabamento premium.",
 "description": "Conheça a SE1, uma scooter compacta e elegante, com linhas modernas e acabamento premium.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless (Bosch)"
  ],
  [
   "Potência",
   "2000w"
  ],
  [
   "Velocidade máxima",
   "Até 59km/h"
  ],
  [
   "Bateria",
   "Lítio removível"
  ],
  [
   "Capacidade",
   "60V 23,4AH"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Autonomia",
   "Até 60km por bateria"
  ],
  [
   "Comprimento total",
   "1960mm"
  ],
  [
   "Largura total",
   "700mm"
  ],
  [
   "Altura total",
   "1140mm"
  ],
  [
   "Distância entre eixos",
   "1400mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso seco",
   "86kg"
  ],
  [
   "Carga máxima",
   "120kg"
  ],
  [
   "Roda dianteira / Aro",
   "90/90 – 12″"
  ],
  [
   "Roda traseira / Aro",
   "90/90 – 12″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Painel",
   "100% digital (velocidade, temperatura, modo de condução, nível de carga da bateria e odômetro)"
  ],
  [
   "Rodas",
   "Liga leve aro 12"
  ],
  [
   "Freios",
   "À disco"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-Roxo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-1.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-2.webp"
  },
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-3.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-4.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cor-SE1.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cor-SE1-02.webp"
  },
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cor-SE1-03.webp"
  }
 ],
 "colorNames": [
  "Cinza-Roxo",
  "Branco-Marrom",
  "Azul-turquesa",
  "Branco",
  "Cinza"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-10.webp"
 ],
 "officialName": "SE1"
},
{
 "name": "SE2",
 "slug": "se2",
 "page": "https://www.shineray.com.br/produto/se2/",
 "youtubeId": "6QhaF-cSaGU",
 "category": "Elétrica",
 "cc": null,
 "tagline": "um modelo de scooter para quem se importa com sustentabilidade e exige qualidade.",
 "description": "Conheça a SE2: um modelo de scooter para quem se importa com sustentabilidade e exige qualidade.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência nominal",
   "2000w"
  ],
  [
   "Potência de pico",
   "2400w"
  ],
  [
   "Velocidade máxima",
   "Até 60km/h"
  ],
  [
   "Bateria",
   "Lítio removível"
  ],
  [
   "Capacidade",
   "60V 23,4AH"
  ],
  [
   "Tempo de recarga",
   "8 a 10 horas"
  ],
  [
   "Autonomia",
   "Até 60km (em condições favoráveis)"
  ],
  [
   "Comprimento total",
   "1870mm"
  ],
  [
   "Largura total",
   "650mm"
  ],
  [
   "Altura total",
   "1150mm"
  ],
  [
   "Altura do assento",
   "865mm"
  ],
  [
   "Distância entre eixos",
   "1350mm"
  ],
  [
   "Distância mínima do solo",
   "170mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico convencional"
  ],
  [
   "Curso da suspensão dianteira – suspensão",
   "79mm"
  ],
  [
   "Curso da suspensão dianteira – roda",
   "79mm"
  ],
  [
   "Suspensão traseira",
   "Convencional (dois amortecedores)"
  ],
  [
   "Curso da suspensão traseira – suspensão",
   "45mm"
  ],
  [
   "Curso da suspensão traseira – roda",
   "60mm"
  ],
  [
   "Peso líquido",
   "80kg"
  ],
  [
   "Peso em ordem de marcha",
   "93kg"
  ],
  [
   "Peso bruto total",
   "243kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "90/90 – 12″"
  ],
  [
   "Roda traseira / Aro",
   "90/90 – 12″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=180mm) com acionamento hidráulico"
  ],
  [
   "Torque nominal",
   "15,3 N.m"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-1.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-2.webp"
  },
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-3.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-4.webp"
  },
  {
   "name": "Azul-violeta",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/SE2-Cor-3.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/SE2-Cor.webp"
  },
  {
   "name": "Rosa-Bege",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/SE2-Cor-2.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Branco",
  "Verde",
  "Azul",
  "Azul-violeta",
  "Preto",
  "Rosa-Bege"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-2.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-1-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-10-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-5-1.webp"
 ],
 "officialName": "SE2"
},
{
 "name": "SHE-S",
 "slug": "she-s",
 "page": "https://www.shineray.com.br/produto/she-s/",
 "youtubeId": "ziwWpwHtEqI",
 "category": "Elétrica",
 "cc": null,
 "tagline": "Motor livre de manutenção com 3000W de potência e resistente à água com certificado IP67.",
 "description": "Motor livre de manutenção com 3000W de potência e resistente à água com certificado IP67.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência",
   "3000w"
  ],
  [
   "Velocidade máxima",
   "Até 75,5km/h"
  ],
  [
   "Bateria",
   "LiFePO4 removível"
  ],
  [
   "Capacidade",
   "72V 35AH"
  ],
  [
   "Tempo de recarga",
   "3 a 5 horas"
  ],
  [
   "Autonomia",
   "Até 80km por bateria"
  ],
  [
   "Comprimento total",
   "1926mm"
  ],
  [
   "Largura total",
   "710mm"
  ],
  [
   "Altura total",
   "1100mm"
  ],
  [
   "Distância entre eixos",
   "1400mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico (Invertida)"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (Monoshock)"
  ],
  [
   "Peso seco",
   "83kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Roda dianteira / Aro",
   "90/80 – 17″"
  ],
  [
   "Roda traseira / Aro",
   "110/70 – 17″"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Painel",
   "Digital TFT (velocidade, nível de bateria, modo de condução, hodômetro, temperatura e indicadores de direção)"
  ],
  [
   "Rodas",
   "Liga leve aro 17"
  ],
  [
   "Freios",
   "À disco"
  ],
  [
   "Acessórios",
   "Espaço para segunda bateria"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-2.webp"
  },
  {
   "name": "Branco-Marrom",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-3.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-4.webp"
  },
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-5.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-6.webp"
  },
  {
   "name": "Cinza",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-7.webp"
  },
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-8.webp"
  },
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-10.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-9.webp"
  }
 ],
 "colorNames": [
  "Preto-Marrom",
  "Vermelho",
  "Branco-Marrom",
  "Azul",
  "Verde",
  "Preto",
  "Cinza",
  "Laranja",
  "Azul-turquesa",
  "Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-2.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-10.webp"
 ],
 "officialName": "SHE-S"
},
{
 "name": "ATV 125 EFI",
 "slug": "atv-125-efi",
 "page": "https://www.shineray.com.br/produto/atv-125-efi/",
 "youtubeId": "nYn62ZHaVFY",
 "category": "ATV",
 "cc": 120,
 "tagline": "Além de praticidade e desempenho que você já conhece, o ATV 125 EFI chega para trazer ainda mais economia com o sistema de injeção eletrônica.",
 "description": "Conheça o ATV 125 EFI: Além de praticidade e desempenho que você já conhece, o ATV 125 EFI chega para trazer ainda mais economia com o sistema de injeção eletrônica.",
 "specs": [
  [
   "Câmbio",
   "D-N-R"
  ],
  [
   "Embreagem",
   "Semi-automatica"
  ],
  [
   "Diâmetro x Curso",
   "52,5 mm x 57,8 mm"
  ],
  [
   "Tipo do motor",
   "Monocilindrico, 4 T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "120cc"
  ],
  [
   "Potência máxima",
   "4,3 cv / 8.000 rpm"
  ],
  [
   "Torque máximo",
   "5,8 n.m / 5.000 rpm"
  ],
  [
   "Bateria",
   "12V 5,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Chassi",
   "Berço duplo"
  ],
  [
   "Comprimento total",
   "1470mm"
  ],
  [
   "Largura total",
   "980mm"
  ],
  [
   "Altura total",
   "902mm"
  ],
  [
   "Altura do assento",
   "670mm"
  ],
  [
   "Distância entre eixos",
   "990mm"
  ],
  [
   "Distância do solo",
   "100mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Monoshock"
  ],
  [
   "Peso bruto",
   "120kg"
  ],
  [
   "Carga máxima",
   "60kg (apenas condutor)"
  ],
  [
   "Tanque de combustível",
   "3,5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "19×7 – 8″"
  ],
  [
   "Roda traseira / Aro",
   "18×9.5 – 8″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=110 mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=190 mm) com acionamento hidráulico"
  ],
  [
   "Alimentação",
   "Injeção eletrônica"
  ],
  [
   "Painel",
   "100% digital com indicador de velocidade, marchas, odômetro, neutro e conta-giros"
  ],
  [
   "Rodas",
   "Aro 8"
  ],
  [
   "Freios",
   "Dianteiro e traseiro a disco"
  ],
  [
   "Acessórios",
   "Duas portas USB com carregamento de 5v"
  ]
 ],
 "colors": [
  {
   "name": "Branco-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-1.webp"
  },
  {
   "name": "Branco-Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-2.webp"
  },
  {
   "name": "Azul-Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-3.webp"
  },
  {
   "name": "Preto-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-4.webp"
  }
 ],
 "colorNames": [
  "Branco-Vermelho",
  "Branco-Verde",
  "Azul-Laranja",
  "Preto-Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-10.webp"
 ],
 "officialName": "ATV 125 EFI"
},
{
 "name": "ATV 125",
 "slug": "atv-125",
 "page": "https://www.shineray.com.br/produto/atv-125/",
 "youtubeId": "44d7zU3qcrc",
 "category": "ATV",
 "cc": 124,
 "tagline": "Compacto, prático e econômico, a sua melhor alternativa para iniciar no universo de 4 rodas.",
 "description": "Conheça o ATV 125: Compacto, prático e econômico, a sua melhor alternativa para iniciar no universo de 4 rodas.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilindrico, 4 T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "124cc"
  ],
  [
   "Potência máxima",
   "4,3 cv / 8.000 rpm"
  ],
  [
   "Torque máximo",
   "5,8 n.m / 5.000 rpm"
  ],
  [
   "Bateria",
   "12V 9,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "1320mm"
  ],
  [
   "Largura total",
   "770mm"
  ],
  [
   "Altura total",
   "695mm"
  ],
  [
   "Altura do assento",
   "670mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Monoshock"
  ],
  [
   "Peso bruto",
   "120kg"
  ],
  [
   "Carga máxima",
   "60kg"
  ],
  [
   "Tanque de combustível",
   "5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "19×7 – 8″"
  ],
  [
   "Roda traseira / Aro",
   "18×9.5 – 8″"
  ],
  [
   "Freio dianteiro",
   "Mecânico/Tambor"
  ],
  [
   "Freio traseiro",
   "Hidráulico/Disco (eixo)"
  ],
  [
   "Painel",
   "100% digital com indicador de velocidade, marchas, odômetro, neutro e conta-giros"
  ],
  [
   "Rodas",
   "Aro 8"
  ],
  [
   "Acessórios",
   "Duas portas USB com carregamento de 5v"
  ]
 ],
 "colors": [
  {
   "name": "Preto-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/07/ATV-125-COR.webp"
  }
 ],
 "colorNames": [
  "Preto-Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/07/ATV-125-COR.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-10.webp"
 ],
 "officialName": "ATV 125"
},
{
 "name": "ATV 200",
 "slug": "atv-200",
 "page": "https://www.shineray.com.br/produto/atv-200/",
 "youtubeId": "33NMBWRSglA",
 "category": "ATV",
 "cc": 199,
 "tagline": "design arrojado e potência na medida certa, o quadriciclo acessível para pessoas exigentes.",
 "description": "Conheça o ATV 200: design arrojado e potência na medida certa, o quadriciclo acessível para pessoas exigentes.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, refrigerado a ar, OHC"
  ],
  [
   "Cilindrada",
   "199cc"
  ],
  [
   "Potência máxima",
   "10 cv / 7.500 rpm"
  ],
  [
   "Torque máximo",
   "1,0 kgfm / 6.000 rpm"
  ],
  [
   "Bateria",
   "12V 9,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "1850mm"
  ],
  [
   "Largura total",
   "1060mm"
  ],
  [
   "Altura total",
   "1130mm"
  ],
  [
   "Altura do assento",
   "820mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (Monoshock)"
  ],
  [
   "Peso bruto",
   "180kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Tanque de combustível",
   "5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "23×7 – 10″"
  ],
  [
   "Roda traseira / Aro",
   "22×10 – 10″"
  ],
  [
   "Freio dianteiro",
   "Hidráulico disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Câmbio",
   "Transmissão automática"
  ],
  [
   "Painel",
   "100% digital com indicador de velocidade, odômetro, neutro e conta-giros"
  ],
  [
   "Rodas",
   "Aro 10"
  ],
  [
   "Freios",
   "Dianteiro e traseiro a disco"
  ],
  [
   "Marcha ré",
   "Sim"
  ],
  [
   "Acessórios",
   "Duas portas USB com carregamento de 5v"
  ]
 ],
 "colors": [
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200-COR-1-1.webp"
  },
  {
   "name": "Verde-camuflado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200-COR-2.webp"
  },
  {
   "name": "Verde-camuflado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200-COR-2-1.webp"
  }
 ],
 "colorNames": [
  "Azul",
  "Verde-camuflado"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200-COR-1-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-6-1.webp"
 ],
 "officialName": "ATV 200"
},
{
 "name": "ATV 200 EFI",
 "slug": "atv-200-efi",
 "page": "https://www.shineray.com.br/produto/atv-200-efi/",
 "youtubeId": "Qjj0MFJ9x1g",
 "category": "ATV",
 "cc": 199,
 "tagline": "Design robusto e potência na medida certa, o quadriciclo acessível para quem não abre mão de emoção e desempenho.",
 "description": "Conheça o ATV 200 EFI: Design robusto e potência na medida certa, o quadriciclo acessível para quem não abre mão de emoção e desempenho.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, refrigerado a ar, OHC"
  ],
  [
   "Cilindrada",
   "199cc"
  ],
  [
   "Potência máxima",
   "10 cv / 7.500 rpm"
  ],
  [
   "Torque máximo",
   "1,0 kgfm / 6.000 rpm"
  ],
  [
   "Bateria",
   "12V 9,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "1850mm"
  ],
  [
   "Largura total",
   "1060mm"
  ],
  [
   "Altura total",
   "1130mm"
  ],
  [
   "Altura do assento",
   "820mm"
  ],
  [
   "Distância do solo",
   "130mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (Monoshock)"
  ],
  [
   "Peso bruto total (Peso Líquido + Carga)",
   "330kg"
  ],
  [
   "Carga máxima",
   "150kg (incluindo condutor)"
  ],
  [
   "Tanque de combustível",
   "5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "23×7 – 10″"
  ],
  [
   "Roda traseira / Aro",
   "22×10 – 10″"
  ],
  [
   "Freio dianteiro",
   "Hidráulico Disco"
  ],
  [
   "Freio traseiro",
   "Hidráulico Disco"
  ],
  [
   "Câmbio",
   "Transmissão automática"
  ],
  [
   "Acessórios",
   "Duas portas USB de 5V"
  ],
  [
   "Alimentação",
   "Injeção eletrônica (EFI)"
  ]
 ],
 "colors": [
  {
   "name": "Cinza-Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-ATV-200-EFI.webp"
  }
 ],
 "colorNames": [
  "Cinza-Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-ATV-200-EFI.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-10.webp"
 ],
 "officialName": "ATV 200 EFI"
},
{
 "name": "ATV 250",
 "slug": "atv-250",
 "page": "https://www.shineray.com.br/produto/atv-250/",
 "youtubeId": "ohsdbOBB3D0",
 "category": "ATV",
 "cc": 249,
 "tagline": "um quadriciclo que une um design audacioso com a potência ideal, perfeito para aqueles que buscam qualidade sem abrir mão da segurança.",
 "description": "Conheça o ATV 250: um quadriciclo que une um design audacioso com a potência ideal, perfeito para aqueles que buscam qualidade sem abrir mão da segurança.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 2 Válvulas, refrigerado a ar, OHC"
  ],
  [
   "Cilindrada",
   "249cc"
  ],
  [
   "Câmbio",
   "R-N-1-2-3-4"
  ],
  [
   "Potência máxima",
   "15,22 cv / 7.500 rpm"
  ],
  [
   "Torque máximo",
   "17,5 N.m / 5.500 rpm"
  ],
  [
   "Bateria",
   "12V 7,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "1755mm"
  ],
  [
   "Largura total",
   "1000mm"
  ],
  [
   "Altura total",
   "1050mm"
  ],
  [
   "Altura do assento",
   "800mm"
  ],
  [
   "Distância entre eixos",
   "1125mm"
  ],
  [
   "Distância do solo",
   "220mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (Monoshock)"
  ],
  [
   "Peso bruto",
   "191,5kg"
  ],
  [
   "Carga máxima",
   "120kg"
  ],
  [
   "Tanque de combustível",
   "4,5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "21/7 – 10″"
  ],
  [
   "Roda traseira / Aro",
   "20/10 – 10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=160mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=210mm) com acionamento hidráulico"
  ],
  [
   "Painel",
   "100% digital com indicador de velocidade, odômetro, neutro e conta-giros"
  ],
  [
   "Rodas",
   "Aro 10"
  ],
  [
   "Freios",
   "Dianteiro e traseiro a disco"
  ],
  [
   "Marcha ré",
   "Sim"
  ],
  [
   "Acessórios",
   "Duas portas USB com carregamento de 5v"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/ATV-250-COR.webp"
  }
 ],
 "colorNames": [
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/ATV-250-COR.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-4.webp"
 ],
 "officialName": "ATV 250"
},
{
 "name": "ATV 300",
 "slug": "atv-300",
 "page": "https://www.shineray.com.br/produto/atv-300/",
 "youtubeId": "ym2WInbRjpo",
 "category": "ATV",
 "cc": 300,
 "tagline": "O ATV 300 combina potência, tecnologia e estilo. Um modelo pensado para quem busca desempenho e controle em cada trajeto.",
 "description": "Conheça o ATV 300: O ATV 300 combina potência, tecnologia e estilo. Um modelo pensado para quem busca desempenho e controle em cada trajeto.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilindrico, 4T, 4 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "289,08cc"
  ],
  [
   "Potência máxima",
   "23,25 cv / 7.000 rpm"
  ],
  [
   "Torque máximo",
   "27,2 Nm / 5.500 rpm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Bateria",
   "12V 11,2AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "2005mm"
  ],
  [
   "Largura total",
   "1112mm"
  ],
  [
   "Altura total",
   "1240mm"
  ],
  [
   "Altura do assento",
   "880mm"
  ],
  [
   "Distância do solo",
   "190mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Balança monoamortecedora (Monoshock)"
  ],
  [
   "Peso líquido",
   "258,3kg"
  ],
  [
   "Peso em ordem de marcha",
   "276,8kg"
  ],
  [
   "Peso bruto total",
   "496,8kg"
  ],
  [
   "Carga máxima",
   "220kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "14 litros"
  ],
  [
   "Roda dianteira / Aro",
   "24×8.00 – 10″"
  ],
  [
   "Roda traseira / Aro",
   "24×10.00 – 10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=170 mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=220 mm) com acionamento hidráulico"
  ],
  [
   "Transmissão",
   "Automática"
  ],
  [
   "Marcha ré",
   "Sim"
  ],
  [
   "Acessórios",
   "Portas USB e USB-C, bagageiro"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-300-1.webp"
  },
  {
   "name": "Cinza-azulado",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-300-2.webp"
  }
 ],
 "colorNames": [
  "Vermelho",
  "Cinza-azulado"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-300-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-10.webp"
 ],
 "officialName": "ATV 300"
},
{
 "name": "ATV 1000",
 "slug": "atv-1000",
 "page": "https://www.shineray.com.br/produto/atv-1000/",
 "youtubeId": "jGQ4GyFxZi0",
 "category": "ATV",
 "cc": 1000,
 "tagline": "Design robusto com foco em desempenho, o ATV 1000 reúne potência, tecnologia e tração 4×4. Um modelo preparado para quem busca encarar trilhas com mais controle, estabilidade e confiança.",
 "description": "Conheça o ATV 1000: Design robusto com foco em desempenho, o ATV 1000 reúne potência, tecnologia e tração 4×4. Um modelo preparado para quem busca encarar trilhas com mais controle, estabilidade e confiança.",
 "specs": [
  [
   "Tipo do motor",
   "Bicilindrico em V, 4T, 8 válvulas, SOHC"
  ],
  [
   "Cilindrada",
   "975,58cc"
  ],
  [
   "Potência máxima",
   "88,37 cv / 7.250 rpm"
  ],
  [
   "Torque máximo",
   "93 Nm / 6.250 rpm"
  ],
  [
   "Refrigeração",
   "Líquida"
  ],
  [
   "Sistema de transmissão final",
   "4×2 (2WD) ou 4×4 (4WD) com função de bloqueio selecionável dos diferenciais (dianteiro e traseiro)"
  ],
  [
   "Bateria",
   "12V 32AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "2295mm"
  ],
  [
   "Largura total",
   "1275mm"
  ],
  [
   "Altura total",
   "1472mm"
  ],
  [
   "Altura do assento",
   "1005mm"
  ],
  [
   "Distância do solo",
   "295mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Suspensão Independente Traseira (IRS)"
  ],
  [
   "Peso líquido",
   "458,5kg"
  ],
  [
   "Peso em ordem de marcha",
   "491,5kg"
  ],
  [
   "Peso bruto total",
   "776,5kg"
  ],
  [
   "Carga máxima",
   "285kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Capacidade do tanque de combustível (incluindo reserva)",
   "23,5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "27 x 9.00R-14 74J. CST"
  ],
  [
   "Roda traseira / Aro",
   "27 x 11.00R-14 81J. CST"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=210 mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=210 mm) com acionamento hidráulico"
  ],
  [
   "Tração",
   "4×4"
  ],
  [
   "Acessórios",
   "Portas USB e USB-C, bagageiro, sissy bar removível e guincho elétrico"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-1000.webp"
  }
 ],
 "colorNames": [
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-1000.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-10.webp"
 ],
 "officialName": "ATV 1000"
},
{
 "name": "KART 125",
 "slug": "kart-125",
 "page": "https://www.shineray.com.br/produto/kart-125/",
 "youtubeId": "cJuGKNGqzDc",
 "category": "Outros",
 "cc": 120,
 "tagline": "Prático e econômico para suas aventuras!",
 "description": "Conheça o KART 125: Prático e econômico para suas aventuras!",
 "specs": [
  [
   "Tipo do motor",
   "Monocilindrico, 4 T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "120cc"
  ],
  [
   "Potência máxima",
   "7,2 cv / 7.500 rpm"
  ],
  [
   "Torque máximo",
   "8,0 N.m / 6.000 rpm"
  ],
  [
   "Bateria",
   "12V 5,0Ah"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "1820mm"
  ],
  [
   "Largura total",
   "1340mm"
  ],
  [
   "Altura total",
   "1290mm"
  ],
  [
   "Altura do assento",
   "300mm"
  ],
  [
   "Distância entre eixos",
   "1380mm"
  ],
  [
   "Distância do solo",
   "90mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Oscilante (Swingarm)"
  ],
  [
   "Peso bruto",
   "189kg"
  ],
  [
   "Peso líquido",
   "164kg"
  ],
  [
   "Peso em ordem de marcha",
   "168kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de combustível",
   "3,5 litros"
  ],
  [
   "Roda dianteira / Aro",
   "16×8.00-7″ (sem câmara)"
  ],
  [
   "Roda traseira / Aro",
   "16×8.00-7″ (sem câmara)"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=130mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=190mm) com acionamento hidráulico"
  ],
  [
   "Acessórios",
   "Bagageiro traseiro, cinto de segurança 4 pontos e porta USB com carregamento de 5v"
  ],
  [
   "Marcha ré",
   "Sim"
  ],
  [
   "Freios",
   "Dianteiro e traseiro a disco hidráulico"
  ]
 ],
 "colors": [
  {
   "name": "Branco-Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-125-Cores.webp"
  }
 ],
 "colorNames": [
  "Branco-Amarelo"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-125.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Itens-de-Serie-Kart-125-04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/1-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/2-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/9-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/1-1.webp"
 ],
 "officialName": "KART 125"
},
{
 "name": "KART 200",
 "slug": "kart-200",
 "page": "https://www.shineray.com.br/produto/kart-200/",
 "youtubeId": "gvIMvuHDhjE",
 "category": "Outros",
 "cc": 196,
 "tagline": "Compacto, potente e econômico. O Kart 200 possui um design aerodinâmico e é ideal para levar mais diversão para seu dia.",
 "description": "Conheça o KART 200: Compacto, potente e econômico. O Kart 200 possui um design aerodinâmico e é ideal para levar mais diversão para seu dia.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilíndrico, 4 T, 2 Válvulas, Estacionário"
  ],
  [
   "Cilindrada",
   "196cc"
  ],
  [
   "Potência máxima",
   "4,9 cv / 3.600 rpm"
  ],
  [
   "Torque máximo",
   "11 N.m / 2.500 rpm"
  ],
  [
   "Partida",
   "Pull start"
  ],
  [
   "Comprimento total",
   "1710mm"
  ],
  [
   "Largura total",
   "970mm"
  ],
  [
   "Altura total",
   "1190mm"
  ],
  [
   "Altura do assento",
   "330mm"
  ],
  [
   "Distância entre eixos",
   "1260mm"
  ],
  [
   "Distância do solo",
   "90mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Oscilante (Swingarm)"
  ],
  [
   "Peso bruto",
   "137kg"
  ],
  [
   "Peso líquido",
   "121kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+passageiro+bagagem+acessórios)"
  ],
  [
   "Tanque de combustível",
   "3 litros"
  ],
  [
   "Roda dianteira / Aro",
   "145/70-6″"
  ],
  [
   "Roda traseira / Aro",
   "16/8-7″"
  ],
  [
   "Freio traseiro",
   "Disco com acionamento hidráulico"
  ],
  [
   "Acessórios",
   "Bagageiro traseiro com tela, cinto de segurança 4 pontos"
  ],
  [
   "Freio dianteiro",
   "Não possui"
  ],
  [
   "Peso em ordem de marcha",
   "125,5kg"
  ],
  [
   "Câmbio",
   "Variável CVT + Reverso"
  ]
 ],
 "colors": [
  {
   "name": "Verde",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200-Cores-2.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200-Cores.webp"
  }
 ],
 "colorNames": [
  "Verde",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200-Cores.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Itens-de-Serie-Kart-200-02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Itens-de-Serie-Kart-200-04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/1.webp"
 ],
 "officialName": "KART 200"
},
{
 "name": "KART 200s",
 "slug": "kart-200s",
 "page": "https://www.shineray.com.br/produto/kart-200s/",
 "youtubeId": "byB9IQ6x-Gs",
 "category": "Outros",
 "cc": 199,
 "tagline": "Mais aventura em cada curva! O Kart 200s tem design robusto, conforto e qualidade para você aproveitar ainda mais as suas aventuras.",
 "description": "Conheça o KART 200s: Mais aventura em cada curva! O Kart 200s tem design robusto, conforto e qualidade para você aproveitar ainda mais as suas aventuras.",
 "specs": [
  [
   "Tipo do motor",
   "Monocilíndrico, 4 T, 2 Válvulas, OHC"
  ],
  [
   "Cilindrada",
   "199cc"
  ],
  [
   "Potência máxima",
   "10 cv / 7.500 rpm"
  ],
  [
   "Torque máximo",
   "9,8 N.M / 5.500 rpm"
  ],
  [
   "Bateria",
   "12V 7,0AH"
  ],
  [
   "Partida",
   "Elétrica"
  ],
  [
   "Comprimento total",
   "2400mm"
  ],
  [
   "Largura total",
   "1495mm"
  ],
  [
   "Altura total",
   "1370mm"
  ],
  [
   "Altura do assento",
   "370mm"
  ],
  [
   "Distância entre eixos",
   "1820mm"
  ],
  [
   "Distância do solo",
   "100mm"
  ],
  [
   "Suspensão dianteira",
   "Double wishbone"
  ],
  [
   "Suspensão traseira",
   "Oscilante (Swingarm)"
  ],
  [
   "Peso bruto",
   "280kg"
  ],
  [
   "Carga máxima",
   "150kg (incluindo condutor)"
  ],
  [
   "Tanque de combustível",
   "6 litros"
  ],
  [
   "Roda dianteira / Aro",
   "19×7-8″"
  ],
  [
   "Roda traseira / Aro",
   "18×9.5-8″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=130mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Disco (Ø=220mm) com acionamento hidráulico"
  ],
  [
   "Câmbio",
   "D-N-R / Variável CVT + Reverso"
  ],
  [
   "Painel",
   "Digital"
  ],
  [
   "Acessórios",
   "Bagageiro traseiro"
  ],
  [
   "Marcha ré",
   "Sim"
  ]
 ],
 "colors": [
  {
   "name": "Branco-Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200s-Cores.webp"
  }
 ],
 "colorNames": [
  "Branco-Laranja"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200s-Cores.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/1-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/2-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/5-2.webp"
 ],
 "officialName": "KART 200s"
},
{
 "name": "CGE2 Scout",
 "slug": "cge2-scout",
 "page": "https://www.shineray.com.br/produto/cge2-scout/",
 "youtubeId": "NT61F55IBMI",
 "category": "Outros",
 "cc": null,
 "tagline": "um modelo funcional para quem busca praticidade e conforto na mobilidade. Com capacidade para dois passageiros e carga útil de até 250 kg, ele combina desempenho e autonomia para diferentes momentos de lazer.",
 "description": "Conheça o CGE2 Scout: um modelo funcional para quem busca praticidade e conforto na mobilidade. Com capacidade para dois passageiros e carga útil de até 250 kg, ele combina desempenho e autonomia para diferentes momentos de lazer.",
 "specs": [
  [
   "Tipo do motor",
   "48V AC 5KW Motor"
  ],
  [
   "Potência",
   "5kW (6,8CV)"
  ],
  [
   "Velocidade máxima",
   "Até 40km/h"
  ],
  [
   "Bateria",
   "Lithium iron battery 51.2V105Ah(5.376kwh)"
  ],
  [
   "Capacidade",
   "105Ah"
  ],
  [
   "Autonomia",
   "Até 85km"
  ],
  [
   "Tempo de recarga",
   "4 a 6 horas"
  ],
  [
   "Comprimento total",
   "2350mm"
  ],
  [
   "Largura total",
   "1230mm"
  ],
  [
   "Altura total",
   "1850mm"
  ],
  [
   "Distância entre eixos",
   "1655mm"
  ],
  [
   "Distância mínima ao solo",
   "105mm"
  ],
  [
   "Suspensão dianteira",
   "Duplo A"
  ],
  [
   "Suspensão traseira",
   "Eixo rígido com amortecimento hidráulico por cilindro"
  ],
  [
   "Peso líquido",
   "350kg"
  ],
  [
   "Capacidade de passageiros",
   "2"
  ],
  [
   "Peso máximo de carga",
   "250kg"
  ],
  [
   "Roda dianteira / Aro",
   "215/40-12” (Aluminium wheel)"
  ],
  [
   "Roda traseira / Aro",
   "215/40-12” (Aluminium wheel)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Capacidade de inclinação",
   "Até 25°"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE2-Scout.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/10/Home-CGE2-Scout.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-8-scaled.webp"
 ],
 "officialName": "CGE2 Scout"
},
{
 "name": "CGE4 Nomad",
 "slug": "cge4-nomad",
 "page": "https://www.shineray.com.br/produto/cge4-nomad/",
 "youtubeId": "sZpMHBxR_y8",
 "category": "Outros",
 "cc": null,
 "tagline": "O desempenho e acabamento premium que você já conhece, agora com mais tecnologia para tornar seu passeio mais confortável e prático.",
 "description": "Conheça o CGE4 Nomad: O desempenho e acabamento premium que você já conhece, agora com mais tecnologia para tornar seu passeio mais confortável e prático.",
 "specs": [
  [
   "Tipo do motor",
   "48V AC 5KW Motor"
  ],
  [
   "Velocidade máxima",
   "Até 40km/h"
  ],
  [
   "Bateria",
   "Lithium iron battery 51.2V105Ah(5.376kwh)"
  ],
  [
   "Capacidade",
   "105Ah"
  ],
  [
   "Autonomia",
   "Até 60km"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Comprimento total",
   "2886mm"
  ],
  [
   "Largura total",
   "1266mm"
  ],
  [
   "Altura total",
   "2070mm"
  ],
  [
   "Distância entre eixos",
   "1720mm"
  ],
  [
   "Distância mínima ao solo",
   "175mm"
  ],
  [
   "Suspensão dianteira",
   "Duplo A"
  ],
  [
   "Suspensão traseira",
   "Eixo rígido com amortecimento hidráulico por cilindro"
  ],
  [
   "Peso líquido",
   "550kg"
  ],
  [
   "Capacidade de passageiros",
   "4"
  ],
  [
   "Peso máximo de carga",
   "400kg"
  ],
  [
   "Roda dianteira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Roda traseira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Potência",
   "5kW (6,8CV)"
  ],
  [
   "Painel",
   "Tela LCD 4” com indicador de nível de bateria, velocidade e hodômetro"
  ],
  [
   "Rodas",
   "Pneus aro 14"
  ],
  [
   "Freios",
   "Disco com freio de estacionamento eletromagnético automático"
  ],
  [
   "Acessórios",
   "Iluminação FULL LED, dois modos de condução, pisca alerta, portas USB e USB-C, câmera de ré, porta copos e limpador de parabrisa"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-1.webp"
  },
  {
   "name": "Laranja-Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-2.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-3.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-4.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Laranja-Vermelho",
  "Branco",
  "Azul"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-4-Nomad.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Album-CGE-Nomad-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Album-CGE-Nomad-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Album-CGE-Nomad-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Album-CGE-Nomad-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Album-CGE-Nomad-6.webp"
 ],
 "officialName": "CGE4 Nomad"
},
{
 "name": "CGE4 Nomad Golf",
 "slug": "cge4-nomad-golf",
 "page": "https://www.shineray.com.br/produto/cge4-nomad-golf/",
 "youtubeId": "3Abdjbd64cU",
 "category": "Outros",
 "cc": null,
 "tagline": "um modelo que combina conforto, praticidade e desempenho para acompanhar diferentes momentos de lazer e mobilidade. Com capacidade para quatro passageiros e carga útil de até 380 kg, ele oferece espaço e versatilidade para aproveitar cada percurso.",
 "description": "Conheça o CGE4 Nomad Golf: um modelo que combina conforto, praticidade e desempenho para acompanhar diferentes momentos de lazer e mobilidade. Com capacidade para quatro passageiros e carga útil de até 380 kg, ele oferece espaço e versatilidade para aproveitar cada percurso.",
 "specs": [
  [
   "Tipo do motor",
   "48V AC 5KW Motor"
  ],
  [
   "Potência máxima",
   "5kW (6,8CV)"
  ],
  [
   "Velocidade máxima",
   "Até 40km/h"
  ],
  [
   "Bateria",
   "Lithium iron battery 51.2V105Ah(5.376kwh)"
  ],
  [
   "Capacidade",
   "105Ah"
  ],
  [
   "Autonomia",
   "Até 60km"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Comprimento total",
   "2884mm"
  ],
  [
   "Largura total",
   "1289mm"
  ],
  [
   "Altura total",
   "1910mm"
  ],
  [
   "Distância entre eixos",
   "1720mm"
  ],
  [
   "Distância mínima ao solo",
   "175mm"
  ],
  [
   "Suspensão dianteira",
   "Duplo A"
  ],
  [
   "Suspensão traseira",
   "Eixo rígido com amortecimento hidráulico por cilindro"
  ],
  [
   "Peso líquido",
   "470kg"
  ],
  [
   "Capacidade de passageiros",
   "4"
  ],
  [
   "Peso máximo de carga",
   "380kg"
  ],
  [
   "Roda dianteira / Aro",
   "225/35-12 (Aluminium wheel)"
  ],
  [
   "Roda traseira / Aro",
   "225/35-12 (Aluminium wheel)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Capacidade de inclinação",
   "Até 25°"
  ],
  [
   "Painel",
   "Tela LCD de 4″"
  ],
  [
   "Rodas",
   "Aro 12, pneus 225/35-12"
  ],
  [
   "Freios",
   "Disco, estacionamento eletromagnético automático"
  ],
  [
   "Iluminação",
   "LED dianteira e traseira"
  ],
  [
   "Acessórios",
   "Campainha de ré e buzina"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE4-Nomad-Golf.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE4-Nomad-Golf.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-8-scaled.webp"
 ],
 "officialName": "CGE4 Nomad Golf"
},
{
 "name": "CGE4 Rover",
 "slug": "cge4-rover",
 "page": "https://www.shineray.com.br/produto/cge4-rover/",
 "youtubeId": "fQI1Pma0HgQ",
 "category": "Outros",
 "cc": null,
 "tagline": "Alta tecnologia para te oferecer a melhor experiência de condução e lazer. Além do desempenho e design moderno, no CGE-4 Rover você encontra itens de série que vão tornar sua jornada ainda mais completa.",
 "description": "Conheça o CGE4 Rover: Alta tecnologia para te oferecer a melhor experiência de condução e lazer. Além do desempenho e design moderno, no CGE-4 Rover você encontra itens de série que vão tornar sua jornada ainda mais completa.",
 "specs": [
  [
   "Tipo do motor",
   "48V AC 5KW Motor"
  ],
  [
   "Velocidade máxima",
   "Até 40km/h"
  ],
  [
   "Bateria",
   "Lithium iron battery 51.2V105Ah(5.376kwh)"
  ],
  [
   "Capacidade",
   "105Ah"
  ],
  [
   "Autonomia",
   "Até 60km"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Comprimento total",
   "2995mm"
  ],
  [
   "Largura total",
   "1245mm"
  ],
  [
   "Altura total",
   "2040mm"
  ],
  [
   "Distância entre eixos",
   "2120mm"
  ],
  [
   "Distância mínima ao solo",
   "180mm"
  ],
  [
   "Suspensão dianteira",
   "Duplo A"
  ],
  [
   "Suspensão traseira",
   "Eixo rígido com amortecimento hidráulico por cilindro"
  ],
  [
   "Peso líquido",
   "545kg"
  ],
  [
   "Capacidade de passageiros",
   "4"
  ],
  [
   "Peso máximo de carga",
   "400kg"
  ],
  [
   "Roda dianteira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Roda traseira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Potência",
   "5kW (6,8CV)"
  ],
  [
   "Painel",
   "Tela LED 11” touchscreen com car play (IOS e Android)"
  ],
  [
   "Rodas",
   "Pneus aro 14"
  ],
  [
   "Freios",
   "Disco com freio de estacionamento eletromagnético automático"
  ],
  [
   "Acessórios",
   "FULL LED, dois modos de condução, pisca alerta, portas USB e USB-C, multimídia mp3/mp4, câmera de ré, alto falantes, porta copos e bagageiro traseiro"
  ]
 ],
 "colors": [
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-Rover-1.webp"
  }
 ],
 "colorNames": [
  "Azul"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-Rover-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Itens-de-Serie-CGE-Rover-01-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Itens-de-Serie-CGE-Rover-01-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Itens-de-Serie-CGE-Rover-01-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Itens-de-Serie-CGE-Rover-01-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/Itens-de-Serie-CGE-Rover-01-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-Rover-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-Rover-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-Rover-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/CGE-ROVER-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/10/CGE-ROVER-2-1.webp"
 ],
 "officialName": "CGE4 Rover"
},
{
 "name": "CGE6 Rover",
 "slug": "cge6-rover",
 "page": "https://www.shineray.com.br/produto/cge6-rover/",
 "youtubeId": "sn0Tsh9uSf4",
 "category": "Outros",
 "cc": null,
 "tagline": "O CGE6 Rover combina alta tecnologia, desempenho e design moderno para proporcionar a melhor experiência em condução e lazer.",
 "description": "Conheça o CGE6 Rover: O CGE6 Rover combina alta tecnologia, desempenho e design moderno para proporcionar a melhor experiência em condução e lazer.",
 "specs": [
  [
   "Tipo do motor",
   "48V AC 6.3KW Motor"
  ],
  [
   "Potência",
   "6.3KW"
  ],
  [
   "Velocidade máxima",
   "Até 40km/h"
  ],
  [
   "Bateria",
   "Lithium iron battery 51.2V105Ah(5.376kwh)"
  ],
  [
   "Capacidade",
   "105Ah"
  ],
  [
   "Autonomia",
   "Até 55km"
  ],
  [
   "Tempo de recarga",
   "4 a 6 horas"
  ],
  [
   "Comprimento total",
   "3820mm"
  ],
  [
   "Largura total",
   "1245mm"
  ],
  [
   "Altura total",
   "2045mm"
  ],
  [
   "Distância entre eixos",
   "2980mm"
  ],
  [
   "Distância mínima ao solo",
   "180mm"
  ],
  [
   "Suspensão dianteira",
   "Duplo A"
  ],
  [
   "Suspensão traseira",
   "Amortecimento hidráulico por cilindro e barra panhard"
  ],
  [
   "Peso líquido",
   "610kg"
  ],
  [
   "Capacidade de passageiros",
   "6"
  ],
  [
   "Peso máximo de carga",
   "600kg"
  ],
  [
   "Roda dianteira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Roda traseira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Painel",
   "Tela LED 11,5” touchscreen com car play (IOS e Android)"
  ],
  [
   "Rodas",
   "Pneus aro 14"
  ],
  [
   "Freios",
   "Disco com freio de estacionamento eletromagnético automático"
  ],
  [
   "Acessórios",
   "FULL LED, dois modos de condução, pisca alerta, portas USB e USB-C, multimídia mp3/mp4, rádio AM/FM, câmera de ré, alto falantes, porta copos, bagageiro traseiro e bag holder"
  ]
 ],
 "colors": [
  {
   "name": "Verde-água",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/06/CGE-6-Rover-Cor.webp"
  }
 ],
 "colorNames": [
  "Verde-água"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/06/CGE-6-Rover.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-10.webp"
 ],
 "officialName": "CGE6 Rover"
},
{
 "name": "CGE6s",
 "slug": "cge6s",
 "page": "https://www.shineray.com.br/produto/cge6s/",
 "youtubeId": "6xWC3dNG5C4",
 "category": "Outros",
 "cc": null,
 "tagline": "Com design moderno, conectividade e condução eficiente, o CGE6s une tecnologia, conforto e praticidade para otimizar a mobilidade em diferentes ambientes.",
 "description": "Com design moderno, conectividade e condução eficiente, o CGE6s une tecnologia, conforto e praticidade para otimizar a mobilidade em diferentes ambientes.",
 "specs": [
  [
   "Tipo do motor",
   "48V AC 6.3KW Motor"
  ],
  [
   "Potência máxima",
   "6.3kW"
  ],
  [
   "Velocidade máxima",
   "Até 40km/h"
  ],
  [
   "Bateria",
   "Lithium iron battery 51.2V105Ah(5.376kwh)"
  ],
  [
   "Capacidade",
   "105Ah"
  ],
  [
   "Autonomia",
   "Até 55km"
  ],
  [
   "Tempo de recarga",
   "4 a 6 horas"
  ],
  [
   "Comprimento total",
   "3760mm"
  ],
  [
   "Largura total",
   "1290mm"
  ],
  [
   "Altura total",
   "2080mm"
  ],
  [
   "Distância entre eixos",
   "2590mm"
  ],
  [
   "Distância mínima ao solo",
   "180mm"
  ],
  [
   "Suspensão dianteira",
   "Duplo A"
  ],
  [
   "Suspensão traseira",
   "Amortecimento hidráulico por cilindro e barra panhard"
  ],
  [
   "Peso líquido",
   "600kg"
  ],
  [
   "Capacidade de passageiros",
   "6"
  ],
  [
   "Peso máximo de carga",
   "600kg"
  ],
  [
   "Roda dianteira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Roda traseira / Aro",
   "23*10-14 (Aluminium wheel)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ]
 ],
 "colors": [
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE6s.webp"
  }
 ],
 "colorNames": [
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE6s.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Painel.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Rodas-e-freios.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Sistema-eletrico.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Motor.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/Acessorios.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/01.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/02.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/03.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/04.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/10/05.webp"
 ],
 "officialName": "CGE6s"
},
{
 "name": "CGE8",
 "slug": "cge8",
 "page": "https://www.shineray.com.br/produto/cge8/",
 "youtubeId": "8sPuYrb42wM",
 "category": "Outros",
 "cc": null,
 "tagline": "O maior carrinho elétrico do nosso portfólio, facilite a sua mobilidade e de mais 7 pessoas, com essa obra de arte da tecnologia.",
 "description": "Conheça o CGE8: O maior carrinho elétrico do nosso portfólio, facilite a sua mobilidade e de mais 7 pessoas, com essa obra de arte da tecnologia.",
 "specs": [
  [
   "Tipo do motor",
   "Motor de indução de baixa voltagem"
  ],
  [
   "Potência",
   "5000w"
  ],
  [
   "Velocidade máxima",
   "Até 35km/h"
  ],
  [
   "Bateria",
   "Lítio LiFePO4 51,2 V"
  ],
  [
   "Autonomia",
   "Até 70km"
  ],
  [
   "Tempo de recarga",
   "7 a 9 horas"
  ],
  [
   "Comprimento total",
   "4400mm"
  ],
  [
   "Largura total",
   "1200mm"
  ],
  [
   "Altura total",
   "1900mm"
  ],
  [
   "Entre eixo",
   "3190mm"
  ],
  [
   "Distância mínima ao solo",
   "120mm"
  ],
  [
   "Suspensão dianteira",
   "Independente tipo Mac Pherson com braço em alumínio"
  ],
  [
   "Suspensão traseira",
   "Eixo rígido com mola única e amortecimento hidráulico por cilindro"
  ],
  [
   "Peso bruto",
   "600kg"
  ],
  [
   "Carga máxima",
   "até 8 pessoas ou 700 kg"
  ],
  [
   "Roda dianteira / Aro",
   "205/50-10 66N (aro 10)"
  ],
  [
   "Roda traseira / Aro",
   "205/50-10 66N (aro 10)"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Capacidade",
   "Motorista e mais 7 pessoas"
  ],
  [
   "Painel",
   "100% digital com indicador de nível de bateria, velocidade e hodômetro"
  ],
  [
   "Rodas e freios",
   "Pneu aro 12 e freio a disco"
  ],
  [
   "Acessórios",
   "Dois modos de condução, pisca alerta, bancos revestidos de couro e iluminação Full LED"
  ]
 ],
 "colors": [
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/CGE8.webp"
  }
 ],
 "colorNames": [
  "Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/CGE8.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/04/Album-CGE-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/04/Album-CGE-8-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/04/Album-CGE-8-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/04/Album-CGE-8-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/04/Album-CGE-8-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/04/Album-CGE-8-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/05/CGE8-Branco-bco-Preto.webp"
 ],
 "officialName": "CGE8"
},
{
 "name": "DTRUCK",
 "slug": "dtruck",
 "page": "https://www.shineray.com.br/produto/dtruck/",
 "youtubeId": "ExuHe2nj8xQ",
 "category": "Outros",
 "cc": 1597,
 "tagline": "Potência e utilitário que te leva além!",
 "description": "Conheça o DTRUCK: Potência e utilitário que te leva além!",
 "specs": [
  [
   "Tipo do motor",
   "SWJ16"
  ],
  [
   "Cilindrada",
   "1597cm³"
  ],
  [
   "Potência máxima",
   "122,03cv"
  ],
  [
   "Farol alto e baixo",
   "Halôgeno"
  ],
  [
   "Luz de neblina",
   "Halôgeno"
  ],
  [
   "Sinaleiras dianteira e traseira",
   "Halôgeno, repetidor na lateral"
  ],
  [
   "Luz de freio",
   "Halôgeno"
  ],
  [
   "Luz de posição",
   "Halôgeno"
  ],
  [
   "Luz de placa",
   "Halôgeno"
  ],
  [
   "Comprimento total",
   "5425mm"
  ],
  [
   "Largura total",
   "1730mm"
  ],
  [
   "Altura total",
   "2040mm"
  ],
  [
   "Distância entre eixos",
   "3250mm"
  ],
  [
   "Distância do solo",
   "220mm"
  ],
  [
   "Suspensão dianteira",
   "MacPherson"
  ],
  [
   "Suspensão traseira",
   "Mola de laminas, 6 laminas, superposição"
  ],
  [
   "Peso em ordem de marcha",
   "1280kg"
  ],
  [
   "Peso bruto total “PBT” (kg)",
   "2685kg"
  ],
  [
   "Capacidade Máxima de tração “CMT” (kg)",
   "3276kg"
  ],
  [
   "Tanque de combustível",
   "54 litros"
  ],
  [
   "Dimensão da caçamba – CxLxA (mm)",
   "2510x1645x370"
  ],
  [
   "Roda dianteira / Aro",
   "175R14LT 8PR"
  ],
  [
   "Roda traseira / Aro",
   "175R14LT 8PR"
  ],
  [
   "Freio dianteiro ABS",
   "Disco."
  ],
  [
   "Freio traseiro ABS",
   "Tambor."
  ],
  [
   "Acessórios",
   "Rádio AM/FM, ar condicionado, vidros elétricos, carregador USB e direção elétrica"
  ]
 ],
 "colors": [
  {
   "name": "Prata",
   "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cor-DTRUCK.webp"
  }
 ],
 "colorNames": [
  "Prata"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cor-DTRUCK.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-1-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-2-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-3-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-4-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-5-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-6-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-7-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-8-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-9-scaled.webp",
  "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-10-scaled.webp"
 ],
 "officialName": "DTRUCK"
},
{
 "name": "PT3 TRICICLO",
 "slug": "pt3-triciclo",
 "page": "https://www.shineray.com.br/produto/pt3-triciclo/",
 "youtubeId": "u9e1P_GsX7Q",
 "category": "Outros",
 "cc": null,
 "tagline": "Um produto diferente do convencional, características semelhantes à uma scooter elétrica, porém, com as vantagens de três rodas.",
 "description": "Conheça o PT3 Triciclo: Um produto diferente do convencional, características semelhantes à uma scooter elétrica, porém, com as vantagens de três rodas.",
 "specs": [
  [
   "Tipo do motor",
   "Brushless"
  ],
  [
   "Potência",
   "2000w"
  ],
  [
   "Velocidade máxima",
   "Até 45km/h"
  ],
  [
   "Bateria",
   "Lítio removível"
  ],
  [
   "Capacidade",
   "60V 20AH"
  ],
  [
   "Tempo de recarga",
   "6 a 8 horas"
  ],
  [
   "Autonomia",
   "Até 40km por bateria"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (dois amortecedores)"
  ],
  [
   "Peso seco",
   "85kg"
  ],
  [
   "Carga máxima",
   "150kg"
  ],
  [
   "Freio dianteiro",
   "disco"
  ],
  [
   "Freio traseiro",
   "disco"
  ],
  [
   "Roda dianteira / Aro",
   "225/40-10″."
  ],
  [
   "Roda traseira / Aro",
   "225/40-10″."
  ],
  [
   "Painel",
   "100% digital (velocidade, modo de condução, nível de bateria e odômetro)"
  ],
  [
   "Iluminação",
   "FULL LED"
  ],
  [
   "Acessórios",
   "Cesto para transporte de carga, porta-objetos, sissy bar (encosto para passageiro) e espaço para 2ª bateria"
  ]
 ],
 "colors": [
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT3-Triciclo-Cores01.webp"
  },
  {
   "name": "Azul-turquesa",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-2.webp"
  },
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-3.webp"
  },
  {
   "name": "Amarelo",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-4.webp"
  },
  {
   "name": "Laranja",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-5.webp"
  },
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-6.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-7.webp"
  },
  {
   "name": "Azul",
   "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-1.webp"
  }
 ],
 "colorNames": [
  "Azul-turquesa",
  "Branco",
  "Amarelo",
  "Laranja",
  "Preto",
  "Vermelho",
  "Azul"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-2.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/pt3-triciclo-Rodas-e-Freios.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/pt3-triciclo-Bateria.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/pt3-triciclo-Motor.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/pt3-triciclo-Suspensao.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3-TRICICOLO1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3-TRICICOLO4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3-TRICICOLO6.webp"
 ],
 "officialName": "PT3 TRICICLO"
},
{
 "name": "SH3",
 "slug": "sh3",
 "page": "https://www.shineray.com.br/produto/sh3/",
 "youtubeId": "fEZpdOg6snM",
 "category": "Outros",
 "cc": null,
 "tagline": "Projetado para você conquistar sua liberdade e se locomover com facilidade em grandes ambientes, o SH3 combina conforto, estabilidade e design moderno, oferecendo mais liberdade no seu dia a dia.",
 "description": "Conheça o SH3: Projetado para você conquistar sua liberdade e se locomover com facilidade em grandes ambientes, o SH3 combina conforto, estabilidade e design moderno, oferecendo mais liberdade no seu dia a dia.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico Indutivo Brushless"
  ],
  [
   "Potência nominal",
   "800 W"
  ],
  [
   "Potência de pico",
   "1700 W"
  ],
  [
   "Velocidade máxima",
   "Até 25km/h"
  ],
  [
   "Bateria",
   "Chumbo-Ácido"
  ],
  [
   "Capacidade",
   "48V 20AH"
  ],
  [
   "Tempo de recarga",
   "4 a 8 horas"
  ],
  [
   "Autonomia",
   "Até 35km por bateria"
  ],
  [
   "Comprimento total",
   "1590mm"
  ],
  [
   "Largura total",
   "690mm"
  ],
  [
   "Altura total",
   "1045mm"
  ],
  [
   "Altura do assento",
   "660mm"
  ],
  [
   "Distância entre eixos",
   "1010mm"
  ],
  [
   "Distância do solo",
   "120mm"
  ],
  [
   "Suspensão dianteira",
   "Garfo telescópico"
  ],
  [
   "Suspensão traseira",
   "Convencional (Dois Amortecedores)"
  ],
  [
   "Peso bruto",
   "270,8kg"
  ],
  [
   "Peso líquido",
   "78,3kg"
  ],
  [
   "Carga máxima",
   "150 kg (piloto+bagagem+acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "3.0-10″"
  ],
  [
   "Roda traseira / Aro",
   "3.0-10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=180mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Tambor (Ø=117mm) com acionamento a cabo"
  ],
  [
   "Painel",
   "100% digital"
  ],
  [
   "Acessórios",
   "Bagageiro traseiro, porta-objetos (frontal, inferior, laterais e traseiro tipo baú), encosto de costas e braços"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3-Cor-1.webp"
  },
  {
   "name": "Vermelho",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3-Cor.webp"
  }
 ],
 "colorNames": [
  "Preto",
  "Vermelho"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3-Cor-1.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-10.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3.webp"
 ],
 "officialName": "SH3"
},
{
 "name": "SH4",
 "slug": "sh4",
 "page": "https://www.shineray.com.br/produto/sh4/",
 "youtubeId": "sRBPs4a0HFA",
 "category": "Outros",
 "cc": null,
 "tagline": "Esse é um modelo para proporcionar mais comodidade e independência na hora de se locomover. O SH4 possui elementos que tornam o passeio mais confortável, estável e prático.",
 "description": "Conheça o SH4: Esse é um modelo para proporcionar mais comodidade e independência na hora de se locomover. O SH4 possui elementos que tornam o passeio mais confortável, estável e prático.",
 "specs": [
  [
   "Tipo do motor",
   "Elétrico indutivo Brushless"
  ],
  [
   "Potência nominal",
   "800w"
  ],
  [
   "Potência de pico",
   "1760w"
  ],
  [
   "Velocidade máxima",
   "Até 25km/h"
  ],
  [
   "Bateria",
   "Chumbo-Ácido"
  ],
  [
   "Capacidade",
   "48V 20AH"
  ],
  [
   "Tempo de recarga",
   "4 a 8 horas"
  ],
  [
   "Autonomia",
   "Até 30km por bateria"
  ],
  [
   "Comprimento total",
   "1690mm"
  ],
  [
   "Largura total",
   "690mm"
  ],
  [
   "Altura total",
   "1680mm"
  ],
  [
   "Altura do assento",
   "660mm"
  ],
  [
   "Distância entre eixos",
   "1060mm"
  ],
  [
   "Distância do solo",
   "120mm"
  ],
  [
   "Suspensão dianteira",
   "Double Wishbone"
  ],
  [
   "Suspensão traseira",
   "Suspensão de Eixo Oscilante (Swingarm)"
  ],
  [
   "Peso bruto",
   "274,8kg"
  ],
  [
   "Peso líquido",
   "103,3kg"
  ],
  [
   "Carga máxima",
   "150kg (piloto+ bagagem + acessórios)"
  ],
  [
   "Roda dianteira / Aro",
   "3.0-8″"
  ],
  [
   "Roda traseira / Aro",
   "3.0-10″"
  ],
  [
   "Freio dianteiro",
   "Disco (Ø=130mm) com acionamento hidráulico"
  ],
  [
   "Freio traseiro",
   "Tambor (Ø=117mm) com acionamento a cabo"
  ]
 ],
 "colors": [
  {
   "name": "Preto",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cor-SH4.webp"
  }
 ],
 "colorNames": [
  "Preto"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cor-SH4.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-2.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-3.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-4.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-5.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-6.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-7.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-8.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-9.webp",
  "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-10.webp"
 ],
 "officialName": "SH4"
},
{
 "name": "TLUX",
 "slug": "tlux",
 "page": "https://www.shineray.com.br/produto/tlux/",
 "youtubeId": "L-h6D_mDj6w",
 "category": "Outros",
 "cc": 1597,
 "tagline": "Potência e utilitário que te leva além!",
 "description": "Conheça o TLux: Potência e utilitário que te leva além!",
 "specs": [
  [
   "Tipo do motor",
   "SWJ16"
  ],
  [
   "Cilindrada",
   "1597cm³"
  ],
  [
   "Potência máxima",
   "122,03cv"
  ],
  [
   "Farol alto e baixo",
   "Halôgeno"
  ],
  [
   "Luz de neblina",
   "Halôgeno"
  ],
  [
   "Sinaleiras dianteira e traseira",
   "Halôgeno, repetidor na lateral"
  ],
  [
   "Luz de freio",
   "Halôgeno"
  ],
  [
   "Luz de posição",
   "Halôgeno"
  ],
  [
   "Luz de placa",
   "Halôgeno"
  ],
  [
   "Comprimento total",
   "5115mm"
  ],
  [
   "Largura total",
   "1730mm"
  ],
  [
   "Altura total",
   "2020mm"
  ],
  [
   "Distância entre eixos",
   "3250mm"
  ],
  [
   "Distância do solo",
   "220mm"
  ],
  [
   "Suspensão dianteira",
   "MacPherson"
  ],
  [
   "Suspensão traseira",
   "Mola de laminas, 6 laminas, superposição"
  ],
  [
   "Peso líquido",
   "1190kg"
  ],
  [
   "Peso bruto total “PBT” (kg)",
   "2685kg"
  ],
  [
   "Capacidade Máxima de tração “CMT” (kg)",
   "3276kg"
  ],
  [
   "Tanque de combustível",
   "54 litros"
  ],
  [
   "Roda dianteira / Aro",
   "175/70R14"
  ],
  [
   "Roda traseira / Aro",
   "175R14LT 8PR"
  ],
  [
   "Freio dianteiro ABS",
   "Disco."
  ],
  [
   "Freio traseiro ABS",
   "Tambor."
  ],
  [
   "Acessórios",
   "Rádio AM/FM, ar condicionado, vidros elétricos, carregador USB e direção elétrica"
  ],
  [
   "Dimensão da caçamba – CxLxA (mm)",
   "3050x1645x370"
  ]
 ],
 "colors": [
  {
   "name": "Branco",
   "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/TLUX-COR.webp"
  }
 ],
 "colorNames": [
  "Branco"
 ],
 "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/TLUX-COR.webp",
 "gallery": [
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-1-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-2-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-3-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-4-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-5-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-6-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-7-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-8-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-9-1.webp",
  "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-10-1.webp"
 ],
 "officialName": "TLUX"
}
];

export const categories = [...new Set(catalog.map((m) => m.category))];
