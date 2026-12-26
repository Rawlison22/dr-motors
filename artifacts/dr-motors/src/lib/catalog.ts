// Catálogo completo DR Motors — dados e fotos do site oficial da Shineray do Brasil
// (shineray.com.br/produto/<slug>/), coletados em 2026-12-26. Sem preços.
// Fotos são hotlink do site oficial: se a Shineray trocar a foto lá, troca aqui.
// Exceção: Jet 125C, com fotos/vídeo próprios da loja (modelo fora de linha).
export type CatalogColor = { name: string; image: string };
export type CatalogModel = {
  name: string; officialName: string; slug: string; page: string;
  category: string; cc: number | null; tagline?: string; description?: string;
  specs: [string, string][]; colors: CatalogColor[]; colorNames: string[];
  cover: string; gallery: string[]; video?: string; poster?: string; local?: boolean;
};
const B = import.meta.env.BASE_URL;
export const catalog: CatalogModel[] = [
 {
  "name": "Phoenix 50C",
  "slug": "phoenix-50",
  "page": "https://www.shineray.com.br/produto/phoenix-50/",
  "category": "Ciclomotor",
  "cc": 50,
  "tagline": "Um ciclomotor que entrega alta economia e um visual arrojado.",
  "description": "Ciclomotor econômico e de visual arrojado, com iluminação Full LED, garfo telescópico na dianteira e suspensão bi-shock na traseira. Partida elétrica e pedal.",
  "specs": [
   [
    "Motor",
    "49,4 cc"
   ],
   [
    "Potência",
    "2,7 – 3,6 cv"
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
    "3,5 L"
   ],
   [
    "Freios",
    "Disco / Tambor"
   ],
   [
    "Partida",
    "Elétrica e pedal"
   ],
   [
    "Iluminação",
    "Full LED"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Bi-shock"
   ]
  ],
  "colors": [],
  "colorNames": [],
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
    "Potência",
    "8,15 cv"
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
    "3 L"
   ],
   [
    "Freios",
    "Disco / Tambor"
   ]
  ],
  "colors": [],
  "colorNames": [],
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
  "category": "Cub",
  "cc": 125,
  "tagline": "NEW JET 125: equilíbrio entre desempenho arrebatador e economia inteligente.",
  "description": "Cub com painel digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco, farol full LED, setas em LED e guarda-volumes. Acessórios: porta USB 5V, gancho para bolsa, protetor de escapamento, cavalete central e descanso lateral.",
  "specs": [
   [
    "Motor",
    "123,67 cc"
   ],
   [
    "Potência",
    "8,15 cv"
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
    "3 L"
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
    "Freio dianteiro",
    "Disco"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-7.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/02/NEW-JET-1.webp",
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
  "category": "Cub",
  "cc": 125,
  "tagline": "Equilíbrio entre desempenho e economia inteligente, graças à injeção eletrônica.",
  "description": "Cub com injeção eletrônica, painel digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco e guarda-volumes. Acessórios: porta USB 5V, gancho para bolsa e protetor de escapamento.",
  "specs": [
   [
    "Cilindrada",
    "125 cc (nominal)"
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
    "Freio dianteiro",
    "Disco"
   ],
   [
    "Acessórios",
    "Porta USB 5V, gancho para bolsa e protetor de escapamento"
   ],
   [
    "Guarda-volumes",
    "Espaço para itens essenciais e capacete"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-7.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/08/360-JET-125-EFI-1.webp",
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
    "Alimentação",
    "Injeção eletrônica (EFI)"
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
    "Freio dianteiro",
    "Hidráulico Disco (Ø = 220mm)"
   ],
   [
    "Freio traseiro",
    "Tambor (Ø = 111mm)"
   ],
   [
    "Painel",
    "100% digital"
   ],
   [
    "Iluminação",
    "Full LED com luz DRL"
   ]
  ],
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/12/Home-RIO-125-EFI.webp",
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
  "category": "Street",
  "cc": 150,
  "tagline": "A atualização que eleva sua experiência de pilotagem.",
  "description": "Street com design moderno, painel digital, farol em LED, rodas de liga leve aro 17, freio dianteiro a disco, garfo telescópico na dianteira e balança monoamortecedora (monoshock) na traseira. Acessórios: protetor de escapamento, porta USB, cavalete central e descanso lateral.",
  "specs": [
   [
    "Cilindrada",
    "150 cc (nominal)"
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
    "Freio dianteiro",
    "Disco"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150.png"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150-05.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/360-JEF-150-1-scaled.webp",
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
    "Freio dianteiro",
    "Disco (Ø=235mm) com acionamento hidráulico"
   ],
   [
    "Freio traseiro",
    "Tambor (Ø=128mm) com acionamento mecânico"
   ]
  ],
  "colors": [],
  "colorNames": [],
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
  "category": "Trail",
  "cc": 175,
  "tagline": "A SHI 175 evolui para acompanhar o seu ritmo com ainda mais estilo. Um modelo trail que combina versatilidade e desempenho para encarar a cidade e diferentes trajetos com confiança.",
  "description": "Conheça a SHI 175: A SHI 175 evolui para acompanhar o seu ritmo com ainda mais estilo. Um modelo trail que combina versatilidade e desempenho para encarar a cidade e diferentes trajetos com confiança. O painel digital da SHI 175 chega com visual atualizado, oferecendo uma leitura ainda mais clara e intuitiva das informações. O modelo segue com rodas raiadas; roda dianteira aro 19 e traseira aro 17. Os freios a disco nas duas rodas oferecem frenagens mais precisas e seguras. Na dianteira, o garfo telescópico contribui para melhor absorção de impactos, enquanto a suspensão traseira monoshock garante mais estabilidade e conforto. Iluminação full LED com DRL. Acessórios: Protetor de escapamento, porta USB e USB C, descanso lateral, controlador de mídia no punho, alarme anti furto e partida remota.",
  "specs": [
   [
    "Motor",
    "175 cc"
   ],
   [
    "Câmbio",
    "5 marchas"
   ],
   [
    "Alimentação",
    "Carburador"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
   ],
   [
    "Freios",
    "Disco / Disco"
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
    "Suspensão dianteira",
    "Garfo telescópico"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-4.webp"
   }
  ],
  "colorNames": [],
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
  "category": "Trail",
  "cc": 175,
  "tagline": "Um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica.",
  "description": "Conheça a SHI 175s EFI: um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica. O painel é 100% digital e exibe indicador de combustível, velocidade, marcha, neutro, conta giros, pisca alerta e lampejador de farol. Rodas raiadas, aro 19'' na dianteira e 17'' na traseira; freios dianteiro e traseiro à disco. Suspensão dianteira com garfo telescópico e traseira monoshock. Iluminação Full LED combinada com luz DRL. Acessórios: Protetor de escapamento, porta USB e USB C, descanso lateral, controlador de mídia no punho, alarme anti furto e partida remota.",
  "specs": [
   [
    "Cilindrada",
    "175 cc (nominal)"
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
    "Freios",
    "Disco dianteiro e traseiro"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/Cores-SHI-175s-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/Cores-SHI-175s-2.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/SHI-175s-EFI-500x500-1.webp",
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
  "category": "Trail",
  "cc": 175,
  "tagline": "Um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica.",
  "description": "Conheça a SHI 175ss: um modelo Trail projetado para levá-lo tanto pelas ruas urbanas quanto pelas estradas rurais. Potência e elegância combinadas, agora acessíveis com injeção eletrônica. O painel da SHI 175ss é 100% digital, oferecendo uma visão clara das informações essenciais. Ele exibe o indicador de combustível, velocidade, marcha, neutro, conta giros, pisca alerta e lampejador de farol. A SHI 175ss possui rodas raiadas, que garantem maior resistência a impactos. A roda dianteira conta com aro 19'', proporcionando um desempenho ideal para uso off-road, já a traseira conta com aro 17''. Os freios dianteiro e traseiro são à disco. Na parte dianteira conta com garfo telescópico; na traseira, a suspensão é monoshock. Iluminação Full LED combinada com luz DRL. Acessórios: Protetor de escapamento, porta USB e USB C, descanso lateral, controlador de mídia no punho, alarme anti furto e partida remota.",
  "specs": [
   [
    "Motor",
    "175,11 cc"
   ],
   [
    "Potência",
    "15,63 cv"
   ],
   [
    "Torque",
    "14 Nm"
   ],
   [
    "Câmbio",
    "5 marchas"
   ],
   [
    "Alimentação",
    "Injeção eletrônica EFI"
   ],
   [
    "Tanque",
    "14,5 L"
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
    "Freios",
    "Disco dianteiro e traseiro"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-6.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Home.webp",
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
  "category": "Street",
  "cc": 250,
  "tagline": "A 250F é para quem busca desempenho e agilidade em um modelo street de 250cc. O modelo possui painel digital, freios a disco ABS de dois canais e injeção eletrônica.",
  "description": "Conheça a 250F: A 250F é para quem busca desempenho e agilidade em um modelo street de 250cc. O modelo possui painel digital, freios a disco ABS de dois canais e injeção eletrônica. O painel é 100% digital e exibe indicador de combustível, velocidade, marcha, neutro, conta giros e odômetro. Rodas de liga leve com ABS de dois canais; freios dianteiro e traseiro à disco. Suspensão dianteira com garfo telescópico invertido e traseira com balança monoamortecedora (monoshock). Iluminação Full LED combinada com luz DRL. Acessórios: Protetor de escapamento, porta USB, banco bi partido e descanso lateral com sensor.",
  "specs": [
   [
    "Motor",
    "248,92 cc DOHC"
   ],
   [
    "Potência",
    "27,9 cv"
   ],
   [
    "Torque",
    "22,5 Nm"
   ],
   [
    "Câmbio",
    "6 marchas"
   ],
   [
    "Refrigeração",
    "Líquida"
   ],
   [
    "Freios",
    "ABS 2 canais"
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
    "Suspensão dianteira",
    "Garfo telescópico invertido"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-1-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-2-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-3-1.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/250F.webp",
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
  "category": "Ciclomotor",
  "cc": 50,
  "tagline": "Equilíbrio entre desempenho arrebatador e economia inteligente.",
  "description": "Ciclomotor com painel digital, rodas de liga leve aro 17 na dianteira e 14 na traseira, freio dianteiro a disco, farol full LED, setas em LED e guarda-volumes. Acessórios: porta USB 5V, gancho para bolsa, protetor de escapamento, cavalete central e descanso lateral.",
  "specs": [
   [
    "Cilindrada",
    "50 cc (nominal)"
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
    "Freio dianteiro",
    "Disco"
   ],
   [
    "Iluminação",
    "Farol full LED e setas em LED"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-JET-50.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/COR-JET-50-7.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/JET-50-01-1.png",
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
  "category": "Ciclomotor",
  "cc": 50,
  "tagline": "O revolucionário ciclomotor que inaugura a era da injeção eletrônica.",
  "description": "Ciclomotor com injeção eletrônica, desempenho e eficiência econômica, iluminação Full LED, garfo telescópico na dianteira e suspensão bi-shock na traseira. Partida elétrica.",
  "specs": [
   [
    "Cilindrada",
    "50 cc (nominal)"
   ],
   [
    "Alimentação",
    "Injeção eletrônica (EFI)"
   ],
   [
    "Partida",
    "Elétrica"
   ],
   [
    "Iluminação",
    "Full LED"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Bi-shock"
   ]
  ],
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/08/Phoenix-S-EFI.webp",
  "gallery": [],
  "officialName": "PHOENIX 50 EFI"
 },
 {
  "name": "URBAN LITE",
  "slug": "urban-lite",
  "page": "https://www.shineray.com.br/produto/urban-lite/",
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
    "Peso liquido",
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
    "Freio dianteiro",
    "Disco (Ø=230mm) com acionamento hidráulico"
   ],
   [
    "Freio traseiro",
    "Tambor (Ø=130mm) com acionamento mecânico"
   ],
   [
    "Tipo de freio",
    "CBS com acionamento mecânico"
   ]
  ],
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/URBAN-LITE-MENU.webp",
  "gallery": [],
  "officialName": "URBAN LITE"
 },
 {
  "name": "URBAN 150",
  "slug": "urban-150",
  "page": "https://www.shineray.com.br/produto/urban-150/",
  "category": "Scooter",
  "cc": 150,
  "tagline": "Tecnologia, potência e conforto na medida certa.",
  "description": "Scooter com painel reformulado com espelhamento de celular, sistema Start/Stop, rodas 14 na frente e 13 atrás com pneus de uso misto, freio ABS de dois canais, iluminação Full LED com DRL e para-brisa ajustável.",
  "specs": [
   [
    "Cilindrada",
    "150 cc (nominal)"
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
    "name": "Azul",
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
   "Azul",
   "Roxa"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/URBAN-150_01.webp",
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
    "Alimentação",
    "Injeção eletrônica"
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
    "Freio dianteiro",
    "Disco (Ø=210mm) com acionamento hidráulico"
   ],
   [
    "Freio traseiro",
    "Tambor (Ø=130mm)"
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
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/FREE-150-EFI.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-3-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-2-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-1-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-4-1024x682.webp"
  ],
  "officialName": "FREE 150"
 },
 {
  "name": "JEF 150s EFI",
  "slug": "jef-150s-efi",
  "page": "https://www.shineray.com.br/produto/jef-150s-efi/",
  "category": "Street",
  "cc": 150,
  "tagline": "Design agressivo com injeção eletrônica e painel digital.",
  "description": "Street com injeção eletrônica, painel digital, rodas de liga leve aro 17, freio dianteiro a disco, garfo telescópico na dianteira e balança monoamortecedora (monoshock) na traseira. Lanternas full led e farol halógeno.",
  "specs": [
   [
    "Cilindrada",
    "150 cc (nominal)"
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
    "Freio dianteiro",
    "Disco"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Iluminação",
    "Lanternas full led e farol halógeno"
   ],
   [
    "Acessórios",
    "Protetor de escapamento, porta USB, cavalete central e descanso lateral"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/02/JEF-150s-EFI-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/02/JEF-150s-EFI-2.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/02/JEF-150.webp",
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
    "Freio dianteiro",
    "Disco (Ø=240mm) com acionamento hidráulico"
   ],
   [
    "Freio traseiro",
    "Tambor (Ø=130mm) com acionamento mecânico"
   ]
  ],
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/500x500-Menu-SHI-170.webp",
  "gallery": [],
  "officialName": "SHI 170 CS"
 },
 {
  "name": "STORM 200 EFI",
  "slug": "storm-200",
  "page": "https://www.shineray.com.br/produto/storm-200/",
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
    "Manual, multidiscos, banhado a óleo"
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
    "Peso bruto total",
    "194kg"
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-7.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/08/Storm-200-Cor-5.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/05/360-Storm-01.webp",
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
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/04/Miniatura-SHI-250.webp",
  "gallery": [],
  "officialName": "SHI 250"
 },
 {
  "name": "DENVER",
  "slug": "denver",
  "page": "https://www.shineray.com.br/produto/denver/",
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
  "colors": [],
  "colorNames": [
   "Prata",
   "Preto"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/Principal-Denver.webp",
  "gallery": [],
  "officialName": "DENVER"
 },
 {
  "name": "IRON",
  "slug": "iron",
  "page": "https://www.shineray.com.br/produto/iron/",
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
  "colors": [],
  "colorNames": [
   "Vermelho",
   "Preto",
   "Branco"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/Iron.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2026/07/360-Iron-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-3-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-1-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-2-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-4-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-05-1-1024x682.webp"
  ],
  "officialName": "IRON"
 },
 {
  "name": "TITANIUM",
  "slug": "titanium",
  "page": "https://www.shineray.com.br/produto/titanium/",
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
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/Titanium-500x500-1.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2026/08/360-SBM-Titanium-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-01-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-02-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-03-2-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-04-3-1024x682.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-05-1-1024x682.webp"
  ],
  "officialName": "TITANIUM"
 },
 {
  "name": "DENVER 400",
  "slug": "denver-400-2",
  "page": "https://www.shineray.com.br/produto/denver-400-2/",
  "category": "Custom",
  "cc": 400,
  "tagline": "Uma nova opção para quem busca mais potência sem abrir mão do estilo clássico das custom. A Denver 400 chega para quem busca a liberdade de viver a estrada do seu jeito.",
  "description": "Uma nova opção para quem busca mais potência sem abrir mão do estilo clássico das custom. A Denver 400 chega para quem busca a liberdade de viver a estrada do seu jeito. O modelo possui motor de dois cilindros em V, câmbio de seis marchas e transmissão por correia. O painel LCD em LED traz leitura clara com visual que conversa com a proposta clássica da moto. Roda dianteira 18'' e traseira 15'', freios a disco nas duas rodas, ABS de duplo canal e controle de tração com função ON/OFF pelo comando no guidão. Suspensão dianteira com garfo telescópico convencional e traseira com dois amortecedores. Iluminação Full LED.",
  "specs": [
   [
    "Câmbio",
    "6 marchas"
   ],
   [
    "Diâmetro x Curso",
    "61 x 68 mm"
   ],
   [
    "Refrigeração",
    "Líquida"
   ],
   [
    "Tipo do motor",
    "Dois cilindros em V, 4T, 8 Válvulas, DOHC"
   ],
   [
    "Cilindrada",
    "397 cm³"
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
    "Altura do assento",
    "690 mm"
   ],
   [
    "Distância entre eixos",
    "1557 mm"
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
    "Roda dianteira",
    "120/80 a 18″"
   ],
   [
    "Roda traseira",
    "180/70 a 15″"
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
    "Garantia",
    "3 anos de garantia e revisão com preço fixo"
   ]
  ],
  "colors": [
   {
    "name": "Preto/dourado",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/preto-dourado.png"
   },
   {
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/preto.png"
   },
   {
    "name": "Preto/prata",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/08/preto-prata.png"
   }
  ],
  "colorNames": [
   "Preto/dourado",
   "Preto",
   "Preto/prata"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/08/preto-dourado.png",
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
   "https://www.shineray.com.br/wp-content/uploads/2026/08/10.webp",
   "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-Denver-400.webp",
   "https://www.shineray.com.br/wp-content/uploads/2026/08/Cromado-Denver-400.webp",
   "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-Denver-400@1x_1.png"
  ],
  "officialName": "DENVER 400"
 },
 {
  "name": "SHI 400sc",
  "slug": "shi-400sc",
  "page": "https://www.shineray.com.br/produto/shi-400sc/",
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
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/Foto-Principal-SHI-400sc.webp",
  "gallery": [],
  "officialName": "SHI 400sc"
 },
 {
  "name": "SBM 150s",
  "slug": "sbm-150",
  "page": "https://www.shineray.com.br/produto/sbm-150/",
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
    "Curso da suspensão dianteira (suspensão)",
    "107 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "31 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "90/90 – 17”"
   ],
   [
    "Roda traseira/ARO",
    "120/80 – 17”"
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
   ]
  ],
  "colors": [
   {
    "name": "Vermelho",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-150-Vermelho.webp"
   },
   {
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-150-Preto.webp"
   }
  ],
  "colorNames": [
   "Vermelho",
   "Preto"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-150-360-01-1.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-2.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-3.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-4.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-5.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-6.webp",
   "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-7.webp"
  ],
  "officialName": "SBM 150s"
 },
 {
  "name": "SBM 250s",
  "slug": "sbm-250s",
  "page": "https://www.shineray.com.br/produto/sbm-250s/",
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
    "Curso da suspensão dianteira (suspensão)",
    "110 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "110 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "44 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "name": "Vermelho e Cinza",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Vermelho-e-Cinza.webp"
   },
   {
    "name": "Vermelho",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Vermelho.webp"
   },
   {
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Preto.webp"
   },
   {
    "name": "Amarelo",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-250s-Amarelo.webp"
   }
  ],
  "colorNames": [
   "Vermelho e Cinza",
   "Vermelho",
   "Preto",
   "Amarelo"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/SBM-250s-Novo-360-1.webp",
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
    "Aço, berço semi-duplo"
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
    "Curso da suspensão dianteira (suspensão)",
    "152 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "152 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "40 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-Azul.webp"
   },
   {
    "name": "Vermelha",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-Vermelha.webp"
   },
   {
    "name": "Cinza-Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-Cinza-Preto.webp"
   }
  ],
  "colorNames": [
   "Azul",
   "Vermelha",
   "Cinza-Preto"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/05/360-SBM-250T-1.webp",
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
    "Curso da suspensão dianteira (suspensão)",
    "75 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "75 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "30 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "110/70 a 17”"
   ],
   [
    "Roda traseira/ARO",
    "160/60 a 17”"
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
    "name": "Branco com Verde",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/SBM-400ss-Branco-com-Verde.webp"
   },
   {
    "name": "Preto com Vermelho",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/SBM-400ssPreto-com-Vermelho.webp"
   }
  ],
  "colorNames": [
   "Branco com Verde",
   "Preto com Vermelho"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/360-SBM-400ss-01-1.webp",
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
    "400cc"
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
    "Aço, quadro perimentral com estrutura treliça"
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
    "Distância do solo",
    "130mm"
   ],
   [
    "Suspensão dianteira",
    "Garfo Telescópico (Invertido)"
   ],
   [
    "Curso da suspensão dianteira (Suspensão)",
    "126mm"
   ],
   [
    "Curso da suspensão dianteira (Roda)",
    "126mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (Suspensão)",
    "29mm"
   ],
   [
    "Curso da suspensão traseira (Roda)",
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
    "120/70, R17”"
   ],
   [
    "Roda traseira/ARO",
    "160/60, R17”"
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
   ]
  ],
  "colors": [],
  "colorNames": [
   "Vermelha",
   "Preta"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/07/SBM-400rr-500x500-1.webp",
  "gallery": [],
  "officialName": "SBM 400rr"
 },
 {
  "name": "SBM 400s",
  "slug": "sbm-400",
  "page": "https://www.shineray.com.br/produto/sbm-400/",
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
    "Curso da suspensão dianteira (suspensão)",
    "100 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "100 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "45 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "110/70, R17”"
   ],
   [
    "Roda traseira/ARO",
    "150/60, R17”"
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
    "name": "Vermelho",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/SBM-400-Vermelho.webp"
   },
   {
    "name": "Preto-Vermelho",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Preto-Vermelho-SBM-400s.webp"
   },
   {
    "name": "Cinza-Verde",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cinza-Verde-SBM-400s.webp"
   }
  ],
  "colorNames": [
   "Vermelho",
   "Preto-Vermelho",
   "Cinza-Verde"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/360-SBM-400s-01-1.webp",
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
    "Curso da suspensão dianteira (suspensão)",
    "86 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "86 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "32 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "130/90 a 16”"
   ],
   [
    "Roda traseira/ARO",
    "150/80 a 16”"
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
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Preto.webp"
   },
   {
    "name": "Laranja",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Laranja.webp"
   },
   {
    "name": "Cinza",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cinza.webp"
   },
   {
    "name": "Branca",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Branca.webp"
   }
  ],
  "colorNames": [
   "Preto",
   "Laranja",
   "Cinza",
   "Branca"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/11/360-SBM-600C-01.webp",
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
    "Suspensão dianteira",
    "Garfo Telescópico (Invertido)"
   ],
   [
    "Curso da suspensão dianteira (suspensão)",
    "150 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "125 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "60 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "110/80, R19”"
   ],
   [
    "Roda traseira/ARO",
    "150/70, R17”"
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
   ]
  ],
  "colors": [
   {
    "name": "Cor 1",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-Trail-1.webp"
   },
   {
    "name": "Cor 2",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-Trail-2.webp"
   },
   {
    "name": "Cor 3",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-Trail-3.webp"
   },
   {
    "name": "Cor 4",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-Trail-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/11/SBM-600-360-TRAIL-01.webp",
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
  "category": "SBM",
  "cc": 561,
  "tagline": "Esportiva",
  "description": "Foi desenvolvida para quem busca desempenho, tecnologia e um visual marcante. Com novo conjunto mecânico e carenagem redesenhada, ela entrega uma pilotagem esportiva e precisa pronta para transformar cada trajeto em uma experiência única.",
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
    "4 Cilindros em linha, 4T, 16 Válvulas, DOHC"
   ],
   [
    "Cilindrada",
    "561,11cc"
   ],
   [
    "Potência máxima",
    "96,53 CV / 11.500 RPM"
   ],
   [
    "Torque máximo",
    "6,53 kgf.m / 9.000 RPM"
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
    "Aço, quadro perimentral com estrutura treliça"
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
    "1445mm"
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
    "Suspensão traseira (Marzocchi)",
    "Monoamortecedor regulável (Monoshock)"
   ],
   [
    "Peso em ordem de marcha",
    "216kg"
   ],
   [
    "Capacidade do tanque de combustível (incluindo reserva)",
    "15L"
   ],
   [
    "Roda dianteira/ARO",
    "120/70, ZR17”"
   ],
   [
    "Roda traseira/ARO",
    "180/55, ZR17”"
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
   ]
  ],
  "colors": [
   {
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/SBM-600R-Preto.webp"
   },
   {
    "name": "Vermelha",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-Vermelha.webp"
   }
  ],
  "colorNames": [
   "Preto",
   "Vermelha"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/08/360-SBM-600rc_01.webp",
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
    "Curso da suspensão dianteira (suspensão)",
    "115 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "115 mm"
   ],
   [
    "Suspensão traseira",
    "Convencional (dois Amortecedores)"
   ],
   [
    "Curso da suspensão traseira (suspensão)",
    "38 mm"
   ],
   [
    "Curso da suspensão traseira (roda)",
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
    "180/65 a 16”"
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
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Cinza.webp"
   },
   {
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/11/Preto.webp"
   }
  ],
  "colorNames": [
   "Cinza",
   "Preto"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/12/360-SBM-600v-1.webp",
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
    "88,4 CV / 10.500 RPM"
   ],
   [
    "Torque máximo",
    "56 N.M / 5.500 RPM"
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
    "Aço, quadro perimentral com estrutura treliça"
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
    "Curso da suspensão dianteira (suspensão)",
    "100 mm"
   ],
   [
    "Curso da suspensão dianteira (roda)",
    "100 mm"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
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
    "120/70, ZR17”"
   ],
   [
    "Roda traseira/ARO",
    "180/55, ZR17”"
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
   ]
  ],
  "colors": [
   {
    "name": "Preto",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/SBM-600R-Preto.webp"
   },
   {
    "name": "Vermelho e Cinza",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/01/SBM-600R-Vermelho-e-Cinza.webp"
   }
  ],
  "colorNames": [
   "Preto",
   "Vermelho e Cinza"
  ],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/01/360-SBM-600R-1.webp",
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
  "category": "Elétrica",
  "cc": null,
  "tagline": "Sinta a liberdade de se locomover de forma sustentável e eficiente, com um companheiro confiável que combina inovação, segurança e comodidade em um design elegante e funcional.",
  "description": "Conheça o PT-STAND: Sinta a liberdade de se locomover de forma sustentável e eficiente, com um companheiro confiável que combina inovação, segurança e comodidade em um design elegante e funcional.",
  "specs": [
   [
    "Potência",
    "350W"
   ],
   [
    "Motor",
    "Livre de manutenção"
   ],
   [
    "Bateria",
    "Lítio 36v 10Ah"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__PT-STAND-CORES.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/10/PT-STAND.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Galeria-PT-STAND-5-scaled.webp"
  ],
  "officialName": "PT-STAND"
 },
 {
  "name": "PT1",
  "slug": "pt1",
  "page": "https://www.shineray.com.br/produto/pt1/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Painel 100% digital, rodas de liga leve aro 10 e cesta dianteira para carregar itens diversos.",
  "description": "Painel 100% digital, rodas de liga leve aro 10 e cesta dianteira para carregar itens diversos.",
  "specs": [
   [
    "Potência",
    "350W"
   ],
   [
    "Motor",
    "Livre de manutenção"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT1-Cores01.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT1-Cores02.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT1-Cores03.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1-Cores-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1.webp",
  "gallery": [],
  "officialName": "PT1"
 },
 {
  "name": "PT1s",
  "slug": "pt1s",
  "page": "https://www.shineray.com.br/produto/pt1s/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Esse é um modelo pensado para levar mais praticidade para seus passeios. A PT1 S oferece agilidade e conforto em uma scooter estilosa e compacta.",
  "description": "Conheça o PT1s: Esse é um modelo pensado para levar mais praticidade para seus passeios. A PT1 S oferece agilidade e conforto em uma scooter estilosa e compacta.",
  "specs": [
   [
    "Potência",
    "800W"
   ],
   [
    "Motor",
    "Livre de manutenção"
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
    "Acessórios",
    "Cesta dianteira"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/COR-PT1s.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/500x500-PT1s.webp",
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
   "https://www.shineray.com.br/wp-content/uploads/2025/01/Galeria-PT1s-10-scaled.webp"
  ],
  "officialName": "PT1s"
 },
 {
  "name": "PT2",
  "slug": "pt2",
  "page": "https://www.shineray.com.br/produto/pt2/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Motor livre de manutenção com 2000W de potência. Suporte para os pés e sissy bar (encosto para passageiro).",
  "description": "Motor livre de manutenção com 2000W de potência. Suporte para os pés e sissy bar (encosto para passageiro).",
  "specs": [
   [
    "Potência",
    "2000W"
   ],
   [
    "Motor",
    "Livre de manutenção"
   ],
   [
    "Acessórios",
    "Suporte para os pés e sissy bar (encosto para passageiro)"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-7.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT2.webp",
  "gallery": [],
  "officialName": "PT2"
 },
 {
  "name": "PT2N",
  "slug": "pt2n",
  "page": "https://www.shineray.com.br/produto/pt2n/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Uma scooter elétrica que reúne tecnologia, conforto e praticidade em um modelo pensado para acompanhar diferentes momentos do seu dia. Com visual moderno e uma proposta versátil, ela oferece uma nova forma de se locomover pela cidade.",
  "description": "Conheça a PT2N: Uma scooter elétrica que reúne tecnologia, conforto e praticidade em um modelo pensado para acompanhar diferentes momentos do seu dia. Com visual moderno e uma proposta versátil, ela oferece uma nova forma de se locomover pela cidade.",
  "specs": [
   [
    "Potência",
    "1000W"
   ],
   [
    "Torque nominal",
    "32,1 N.m"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Dois amortecedores convencionais"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/09/Cor-PT2N.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/09/PT2N-Home.webp",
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
  "category": "Elétrica",
  "cc": null,
  "tagline": "A scooter elétrica para quem busca praticidade e estilo. Compacta e ágil na medida certa para proporcionar momentos de lazer.",
  "description": "Conheça a PT2XS: A scooter elétrica para quem busca praticidade e estilo. Compacta e ágil na medida certa para proporcionar momentos de lazer.",
  "specs": [
   [
    "Bateria",
    "Removível 48v 15Ah"
   ],
   [
    "Autonomia",
    "Até 30km por bateria"
   ],
   [
    "Tempo de carga",
    "6 horas em média"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/500x500-PT2XS.webp",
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
    "2000W"
   ],
   [
    "Bateria",
    "Removível 60v 20Ah, capacidade para uma segunda bateria"
   ],
   [
    "Autonomia",
    "Até 50km por bateria"
   ],
   [
    "Tempo de carga",
    "6-8 horas em média"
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-6.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3.webp",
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
  "category": "Elétrica",
  "cc": null,
  "tagline": "Uma scooter elétrica que combina praticidade, tecnologia e conforto para proporcionar uma experiência de mobilidade mais simples e eficiente. Com capacidade para duas pessoas e um conjunto pensado para facilitar os deslocamentos do dia a dia, o modelo une funcionalidade e inovação em uma proposta moderna.",
  "description": "Conheça a PT3 M1: Uma scooter elétrica que combina praticidade, tecnologia e conforto para proporcionar uma experiência de mobilidade mais simples e eficiente. Com capacidade para duas pessoas e um conjunto pensado para facilitar os deslocamentos do dia a dia, o modelo une funcionalidade e inovação em uma proposta moderna.",
  "specs": [
   [
    "Potência",
    "1000W"
   ],
   [
    "Torque nominal",
    "32,1 N.m"
   ],
   [
    "Bateria",
    "Íon-lítio 60V 20Ah"
   ],
   [
    "Autonomia",
    "Até 40 km"
   ],
   [
    "Tempo de carga",
    "4 a 6 horas"
   ],
   [
    "Capacidade",
    "Duas pessoas"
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
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Dois amortecedores convencionais"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/02/COR-PT3M1.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/09/PT3-M1-Home.webp",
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-7.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3S.webp",
  "gallery": [],
  "officialName": "PT3S"
 },
 {
  "name": "PT4-PRO",
  "slug": "pt4-pro",
  "page": "https://www.shineray.com.br/produto/pt4-pro/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Uma scooter que entrega um acabamento premium e um comportamento para pessoas exigentes.",
  "description": "Conheça o PT4-PRO: Uma scooter que entrega um acabamento premium e um comportamento para pessoas exigentes.",
  "specs": [
   [
    "Potência",
    "3000W"
   ],
   [
    "Motor",
    "Livre de manutenção"
   ],
   [
    "Acessórios",
    "Sistema de alarme e acionamento a distância"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-5.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/500x500-Vers2.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-2.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-3.webp"
  ],
  "officialName": "PT4-PRO"
 },
 {
  "name": "PT4-PRO S",
  "slug": "pt4-pro-s",
  "page": "https://www.shineray.com.br/produto/pt4-pro-s/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Uma scooter elétrica elegante, ágil e prática para tornar completa sua experiência de pilotagem.",
  "description": "Conheça o PT4-PRO S: Uma scooter elétrica elegante, ágil e prática para tornar completa sua experiência de pilotagem.",
  "specs": [
   [
    "Potência nominal",
    "3000 W"
   ],
   [
    "Potência de pico",
    "4800 W"
   ],
   [
    "Motor",
    "Livre de manutenção"
   ],
   [
    "Acessórios",
    "FULL LED, sistema de alarme com partida remota, sensor de cavalete lateral e porta objetos"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT4-PRO-S-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/PT4-PRO-S.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-2.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-3.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-4.webp"
  ],
  "officialName": "PT4-PRO S"
 },
 {
  "name": "PTXR",
  "slug": "ptxr",
  "page": "https://www.shineray.com.br/produto/ptxr/",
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PTXR.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-1-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-2-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-3-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-4-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/GALERIA-PTXR-5-scaled.webp"
  ],
  "officialName": "PTXR"
 },
 {
  "name": "PTXS",
  "slug": "ptxs",
  "page": "https://www.shineray.com.br/produto/ptxs/",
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/03/PTXS-Cores.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/03/PTXS-1.webp",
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
  "category": "Elétrica",
  "cc": null,
  "tagline": "Conheça a SE1, uma scooter compacta e elegante, com linhas modernas e acabamento premium.",
  "description": "Conheça a SE1, uma scooter compacta e elegante, com linhas modernas e acabamento premium.",
  "specs": [
   [
    "Potência",
    "2000W"
   ],
   [
    "Motor",
    "Livre de manutenção, resistente à água com certificado IP67"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Convencional (dois amortecedores)"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/SE1.webp",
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
  "category": "Elétrica",
  "cc": null,
  "tagline": "um modelo de scooter para quem se importa com sustentabilidade e exige qualidade.",
  "description": "Conheça a SE2: um modelo de scooter para quem se importa com sustentabilidade e exige qualidade.",
  "specs": [
   [
    "Potência",
    "2000W"
   ],
   [
    "Motor",
    "Livre de manutenção"
   ],
   [
    "Suspensão dianteira",
    "Garfo telescópico"
   ],
   [
    "Suspensão traseira",
    "Convencional (dois amortecedores)"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/Cores-SE2-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/Principal-SE2.webp",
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
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-10-scaled.webp"
  ],
  "officialName": "SE2"
 },
 {
  "name": "SHE-S",
  "slug": "she-s",
  "page": "https://www.shineray.com.br/produto/she-s/",
  "category": "Elétrica",
  "cc": null,
  "tagline": "Motor livre de manutenção com 3000W de potência e resistente à água com certificado IP67.",
  "description": "Motor livre de manutenção com 3000W de potência e resistente à água com certificado IP67.",
  "specs": [
   [
    "Potência",
    "3000W"
   ],
   [
    "Motor",
    "Livre de manutenção, resistente à água com certificado IP67"
   ],
   [
    "Suspensão dianteira",
    "Amortecedor invertido"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-7.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SHE-S-8.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/SHE-S.webp",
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
  "category": "ATV",
  "cc": 120,
  "tagline": "Além de praticidade e desempenho que você já conhece, o ATV 125 EFI chega para trazer ainda mais economia com o sistema de injeção eletrônica.",
  "description": "Conheça o ATV 125 EFI: Além de praticidade e desempenho que você já conhece, o ATV 125 EFI chega para trazer ainda mais economia com o sistema de injeção eletrônica.",
  "specs": [
   [
    "Cilindrada",
    "120cc"
   ],
   [
    "Tipo do motor",
    "Monocilindrico, 4T, 2 Válvulas, OHC"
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
    "Suspensão dianteira",
    "Double Wishbone"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
   ],
   [
    "Acessórios",
    "Duas portas USB com carregamento de 5v"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/12/ATV-125-EFI-1.webp",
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
  "category": "ATV",
  "cc": 124,
  "tagline": "Compacto, prático e econômico, a sua melhor alternativa para iniciar no universo de 4 rodas.",
  "description": "Conheça o ATV 125: Compacto, prático e econômico, a sua melhor alternativa para iniciar no universo de 4 rodas.",
  "specs": [
   [
    "Cilindrada",
    "124cc"
   ],
   [
    "Tipo do motor",
    "Monocilindrico, 4T, 2 Válvulas, OHC"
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
    "Freio traseiro",
    "Disco"
   ],
   [
    "Suspensão dianteira",
    "Double Wishbone"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
   ],
   [
    "Acessórios",
    "Duas portas USB com carregamento de 5v"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/07/ATV-125-COR.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/07/ATV-125.webp",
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
  "category": "ATV",
  "cc": 199,
  "tagline": "design arrojado e potência na medida certa, o quadriciclo acessível para pessoas exigentes.",
  "description": "Conheça o ATV 200: design arrojado e potência na medida certa, o quadriciclo acessível para pessoas exigentes.",
  "specs": [
   [
    "Cilindrada",
    "199cc"
   ],
   [
    "Tipo do motor",
    "Monocilindrico, 4T, 2 Válvulas, OHC"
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
    "Suspensão dianteira",
    "Double Wishbone"
   ],
   [
    "Suspensão traseira",
    "Monoshock"
   ],
   [
    "Acessórios",
    "Duas portas USB com carregamento de 5v"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200-COR-1-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200-COR-2.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/ATV-200.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-1-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-2-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-3-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-4-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-5-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-6-scaled.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-7.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-8.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-9.webp"
  ],
  "officialName": "ATV 200"
 },
 {
  "name": "ATV 200 EFI",
  "slug": "atv-200-efi",
  "page": "https://www.shineray.com.br/produto/atv-200-efi/",
  "category": "ATV",
  "cc": 199,
  "tagline": "Design robusto e potência na medida certa, o quadriciclo acessível para quem não abre mão de emoção e desempenho.",
  "description": "Conheça o ATV 200 EFI: Design robusto e potência na medida certa, o quadriciclo acessível para quem não abre mão de emoção e desempenho.",
  "specs": [
   [
    "Cilindrada",
    "199cc"
   ],
   [
    "Tipo do motor",
    "Monocilindrico, 4T, 2 Válvulas, OHC"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-ATV-200-EFI.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/03/ATV-200-EFI-500x500-Principal.webp",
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
  "category": "ATV",
  "cc": 249,
  "tagline": "um quadriciclo que une um design audacioso com a potência ideal, perfeito para aqueles que buscam qualidade sem abrir mão da segurança.",
  "description": "Conheça o ATV 250: um quadriciclo que une um design audacioso com a potência ideal, perfeito para aqueles que buscam qualidade sem abrir mão da segurança.",
  "specs": [
   [
    "Cilindrada",
    "249cc"
   ],
   [
    "Tipo do motor",
    "Monocilindrico, 4T, 2 Válvulas, OHC"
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
    "Suspensão dianteira",
    "Double Wishbone"
   ],
   [
    "Suspensão traseira",
    "Balança monoamortecedora (monoshock)"
   ],
   [
    "Acessórios",
    "Duas portas USB com carregamento de 5v"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/05/ATV-250-COR.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/ATV-250.webp",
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
   "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-ATV-250-10.webp"
  ],
  "officialName": "ATV 250"
 },
 {
  "name": "ATV 300",
  "slug": "atv-300",
  "page": "https://www.shineray.com.br/produto/atv-300/",
  "category": "ATV",
  "cc": 300,
  "tagline": "O ATV 300 combina potência, tecnologia e estilo. Um modelo pensado para quem busca desempenho e controle em cada trajeto.",
  "description": "Conheça o ATV 300: O ATV 300 combina potência, tecnologia e estilo. Um modelo pensado para quem busca desempenho e controle em cada trajeto.",
  "specs": [
   [
    "Cilindrada",
    "300cc"
   ],
   [
    "Tipo do motor",
    "Monocilíndrico 4T, 4 válvulas, comando SOHC"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-300-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-300-2.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/500x500-ATV-300.webp",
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
  "category": "ATV",
  "cc": 1000,
  "tagline": "Design robusto com foco em desempenho, o ATV 1000 reúne potência, tecnologia e tração 4×4. Um modelo preparado para quem busca encarar trilhas com mais controle, estabilidade e confiança.",
  "description": "Conheça o ATV 1000: Design robusto com foco em desempenho, o ATV 1000 reúne potência, tecnologia e tração 4×4. Um modelo preparado para quem busca encarar trilhas com mais controle, estabilidade e confiança.",
  "specs": [
   [
    "Cilindrada",
    "1000cc"
   ],
   [
    "Tipo do motor",
    "Bicilíndrico em V, 4T, 8 válvulas, comando SOHC"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-1000.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/04/500x500-ATV-1000.webp",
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-125-Cores.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-125.webp",
  "gallery": [],
  "officialName": "KART 125"
 },
 {
  "name": "KART 200",
  "slug": "kart-200",
  "page": "https://www.shineray.com.br/produto/kart-200/",
  "category": "Outros",
  "cc": 196,
  "tagline": "Compacto, potente e econômico. O Kart 200 possui um design aerodinâmico e é ideal para levar mais diversão para seu dia.",
  "description": "Conheça o KART 200: Compacto, potente e econômico. O Kart 200 possui um design aerodinâmico e é ideal para levar mais diversão para seu dia.",
  "specs": [
   [
    "Cilindrada",
    "196cc"
   ],
   [
    "Tipo do motor",
    "Monocilíndrico, 4T, 2 Válvulas, estacionário"
   ],
   [
    "Acessórios",
    "Bagageiro traseiro com tela, cinto de segurança 4 pontos"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200-Cores-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200-Cores.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200.webp",
  "gallery": [],
  "officialName": "KART 200"
 },
 {
  "name": "KART 200s",
  "slug": "kart-200s",
  "page": "https://www.shineray.com.br/produto/kart-200s/",
  "category": "Outros",
  "cc": 199,
  "tagline": "Mais aventura em cada curva! O Kart 200s tem design robusto, conforto e qualidade para você aproveitar ainda mais as suas aventuras.",
  "description": "Conheça o KART 200s: Mais aventura em cada curva! O Kart 200s tem design robusto, conforto e qualidade para você aproveitar ainda mais as suas aventuras.",
  "specs": [
   [
    "Cilindrada",
    "199cc"
   ],
   [
    "Tipo do motor",
    "Monocilíndrico, 4 T, 2 Válvulas, OHC"
   ],
   [
    "Suspensão dianteira",
    "Double Wishbone"
   ],
   [
    "Suspensão traseira",
    "Eixo Oscilante (Swingarm)"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200s-Cores.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200s.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-1-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-2.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-3.webp",
   "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-4.webp"
  ],
  "officialName": "KART 200s"
 },
 {
  "name": "TLUX CARGO",
  "slug": "tlux-cargo",
  "page": "https://www.shineray.com.br/produto/tlux-cargo/",
  "category": "Outros",
  "cc": 1597,
  "tagline": "Potência e utilitário que te leva além!",
  "description": "Conheça o TLUX CARGO: Potência e utilitário que te leva além!",
  "specs": [
   [
    "Tipo do motor",
    "SWJ16"
   ],
   [
    "Cilindradas",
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
    "1735mm"
   ],
   [
    "Altura total",
    "2550mm"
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
    "1440kg"
   ],
   [
    "Peso bruto total “PBT” (kg)",
    "2900kg"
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
    "Dimensão interna do baú – CxLxA (mm)",
    "3040x1650x1700"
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cor-TLUX-CARGO.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/06/TLUX-CARGO-Principal.webp",
  "gallery": [],
  "officialName": "TLUX CARGO"
 },
 {
  "name": "CGE2 Scout",
  "slug": "cge2-scout",
  "page": "https://www.shineray.com.br/produto/cge2-scout/",
  "category": "Outros",
  "cc": null,
  "tagline": "um modelo funcional para quem busca praticidade e conforto na mobilidade. Com capacidade para dois passageiros e carga útil de até 250 kg, ele combina desempenho e autonomia para diferentes momentos de lazer.",
  "description": "Conheça o CGE2 Scout: um modelo funcional para quem busca praticidade e conforto na mobilidade. Com capacidade para dois passageiros e carga útil de até 250 kg, ele combina desempenho e autonomia para diferentes momentos de lazer.",
  "specs": [
   [
    "Motor",
    "AC de 5 kW"
   ],
   [
    "Potência máxima",
    "6,8 cv"
   ],
   [
    "Velocidade máxima",
    "40 km/h"
   ],
   [
    "Capacidade de inclinação",
    "Até 25°"
   ],
   [
    "Capacidade",
    "Dois passageiros"
   ],
   [
    "Carga útil",
    "Até 250 kg"
   ],
   [
    "Suspensão dianteira",
    "Duplo A"
   ],
   [
    "Suspensão traseira",
    "Eixo rígido com amortecedor hidráulico por cilindro"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE2-Scout.webp"
   }
  ],
  "colorNames": [],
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
  "category": "Outros",
  "cc": null,
  "tagline": "O desempenho e acabamento premium que você já conhece, agora com mais tecnologia para tornar seu passeio mais confortável e prático.",
  "description": "Conheça o CGE4 Nomad: O desempenho e acabamento premium que você já conhece, agora com mais tecnologia para tornar seu passeio mais confortável e prático.",
  "specs": [
   [
    "Potência",
    "5kW (6,8CV)"
   ],
   [
    "Motor",
    "Livre de manutenção"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/Cores-CGE-Nomad-4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-4-Nomad.webp",
  "gallery": [],
  "officialName": "CGE4 Nomad"
 },
 {
  "name": "CGE4 Nomad Golf",
  "slug": "cge4-nomad-golf",
  "page": "https://www.shineray.com.br/produto/cge4-nomad-golf/",
  "category": "Outros",
  "cc": null,
  "tagline": "um modelo que combina conforto, praticidade e desempenho para acompanhar diferentes momentos de lazer e mobilidade. Com capacidade para quatro passageiros e carga útil de até 380 kg, ele oferece espaço e versatilidade para aproveitar cada percurso.",
  "description": "Conheça o CGE4 Nomad Golf: um modelo que combina conforto, praticidade e desempenho para acompanhar diferentes momentos de lazer e mobilidade. Com capacidade para quatro passageiros e carga útil de até 380 kg, ele oferece espaço e versatilidade para aproveitar cada percurso.",
  "specs": [
   [
    "Motor",
    "Trifásico assíncrono de 5 kW"
   ],
   [
    "Potência máxima",
    "6,8 cv"
   ],
   [
    "Velocidade máxima",
    "Até 40 km/h"
   ],
   [
    "Capacidade de inclinação",
    "Até 25°"
   ],
   [
    "Bateria",
    "Lítio 51,2V 105Ah"
   ],
   [
    "Autonomia",
    "Até 60 km"
   ],
   [
    "Tempo de carga",
    "6 a 8 horas"
   ],
   [
    "Capacidade",
    "Quatro passageiros"
   ],
   [
    "Carga útil",
    "Até 380 kg"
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
    "Suspensão dianteira",
    "Duplo A"
   ],
   [
    "Suspensão traseira",
    "Eixo rígido com amortecimento hidráulico por cilindro"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE4-Nomad-Golf.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/10/Home-CGE4-Nomad-Golf.webp",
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
  "category": "Outros",
  "cc": null,
  "tagline": "Alta tecnologia para te oferecer a melhor experiência de condução e lazer. Além do desempenho e design moderno, no CGE-4 Rover você encontra itens de série que vão tornar sua jornada ainda mais completa.",
  "description": "Conheça o CGE4 Rover: Alta tecnologia para te oferecer a melhor experiência de condução e lazer. Além do desempenho e design moderno, no CGE-4 Rover você encontra itens de série que vão tornar sua jornada ainda mais completa.",
  "specs": [
   [
    "Potência",
    "5kW (6,8CV)"
   ],
   [
    "Motor",
    "Livre de manutenção"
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
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-4-Rover.webp",
  "gallery": [],
  "officialName": "CGE4 Rover"
 },
 {
  "name": "CGE6 Rover",
  "slug": "cge6-rover",
  "page": "https://www.shineray.com.br/produto/cge6-rover/",
  "category": "Outros",
  "cc": null,
  "tagline": "O CGE6 Rover combina alta tecnologia, desempenho e design moderno para proporcionar a melhor experiência em condução e lazer.",
  "description": "Conheça o CGE6 Rover: O CGE6 Rover combina alta tecnologia, desempenho e design moderno para proporcionar a melhor experiência em condução e lazer.",
  "specs": [
   [
    "Potência",
    "6.3KW"
   ],
   [
    "Motor",
    "Livre de manutenção"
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/06/CGE-6-Rover-Cor.webp"
   }
  ],
  "colorNames": [],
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE6s.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/10/Home-CGE6s.webp",
  "gallery": [],
  "officialName": "CGE6s"
 },
 {
  "name": "CGE8",
  "slug": "cge8",
  "page": "https://www.shineray.com.br/produto/cge8/",
  "category": "Outros",
  "cc": null,
  "tagline": "O maior carrinho elétrico do nosso portfólio, facilite a sua mobilidade e de mais 7 pessoas, com essa obra de arte da tecnologia.",
  "description": "Conheça o CGE8: O maior carrinho elétrico do nosso portfólio, facilite a sua mobilidade e de mais 7 pessoas, com essa obra de arte da tecnologia.",
  "specs": [
   [
    "Potência",
    "5000W"
   ],
   [
    "Motor",
    "Livre de manutenção"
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
  "colors": [],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2024/05/CGE8.webp",
  "gallery": [],
  "officialName": "CGE8"
 },
 {
  "name": "DTRUCK",
  "slug": "dtruck",
  "page": "https://www.shineray.com.br/produto/dtruck/",
  "category": "Outros",
  "cc": null,
  "tagline": "Potência e utilitário que te leva além!",
  "description": "Conheça o DTRUCK: Potência e utilitário que te leva além!",
  "specs": [
   [
    "Suspensão dianteira",
    "MacPherson"
   ],
   [
    "Suspensão traseira",
    "Mola de laminas, 6 laminas, superposição no eixo traseiro"
   ],
   [
    "Acessórios",
    "Rádio AM/FM, ar condicionado, vidros elétricos, carregador USB e direção elétrica"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2026/06/Cor-DTRUCK.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2026/06/500x500-DTRUCK-Principal.webp",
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
    "225/40-10″"
   ],
   [
    "Roda traseira / Aro",
    "225/40-10″"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/AnyConv.com__PT3-Triciclo-Cores01.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-2.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-3.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-4.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-5.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-6.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-TRICICLO-7.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2023/06/PT3-Triciclo.webp",
  "gallery": [
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-1.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-2.webp",
   "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-3.webp"
  ],
  "officialName": "PT3 TRICICLO"
 },
 {
  "name": "SH3",
  "slug": "sh3",
  "page": "https://www.shineray.com.br/produto/sh3/",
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
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3-Cor-1.webp"
   },
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3-Cor.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3.webp",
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
   "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-10.webp"
  ],
  "officialName": "SH3"
 },
 {
  "name": "SH4",
  "slug": "sh4",
  "page": "https://www.shineray.com.br/produto/sh4/",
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
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/02/Cor-SH4.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/03/SH4.webp",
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
  "category": "Outros",
  "cc": null,
  "tagline": "Potência e utilitário que te leva além!",
  "description": "Conheça o TLux: Potência e utilitário que te leva além!",
  "specs": [
   [
    "Suspensão dianteira",
    "MacPherson"
   ],
   [
    "Suspensão traseira",
    "Mola de laminas, 6 laminas, superposição no eixo traseiro"
   ],
   [
    "Acessórios",
    "Rádio AM/FM, ar condicionado, vidros elétricos, carregador USB e direção elétrica"
   ]
  ],
  "colors": [
   {
    "name": "",
    "image": "https://www.shineray.com.br/wp-content/uploads/2025/01/TLUX-COR.webp"
   }
  ],
  "colorNames": [],
  "cover": "https://www.shineray.com.br/wp-content/uploads/2025/01/TLUX-Novo.webp",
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
