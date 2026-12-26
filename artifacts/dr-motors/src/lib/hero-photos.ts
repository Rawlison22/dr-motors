// Carrossel do hero: uma foto da moto INTEIRA por modelo (74), oficial da Shineray.
// Prioridade: foto inteira com cenário (fit cover); sem cenário inteiro no oficial,
// foto inteira sem fundo/transparente do catálogo (fit contain sobre o overlay).
// Nada de detalhe (roda, tanque etc). Jet 125C: foto própria da loja.
// Conferido visualmente em 2026-12-26 em shineray.com.br.
export type HeroPhoto = { name: string; src: string; fit: 'cover' | 'contain' };
const B = import.meta.env.BASE_URL;
export const heroPhotos: HeroPhoto[] = [
  { name: "DENVER 400", src: "https://www.shineray.com.br/wp-content/uploads/2026/08/04-1024x576.png", fit: "cover" }, // cenario-inteira
  { name: "STORM 200 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/08/02.webp", fit: "cover" }, // cenario-inteira
  { name: "Phoenix 50C", src: "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S1.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 400ss", src: "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-10.webp", fit: "cover" }, // cenario-inteira
  { name: "JET 50", src: "https://www.shineray.com.br/wp-content/uploads/2026/03/01-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "Jet 125C", src: `${B}motos/jet-125c/IMG_3718.jpg`, fit: "cover" }, // local-loja
  { name: "New Jet 125C", src: "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "JET 125 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2026/02/Cor-JET-125-5.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "Rio 125 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2023/12/Cor-RIO-125-EFI.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "New JEF 150", src: "https://www.shineray.com.br/wp-content/uploads/2023/08/Cor-JEF-150.png", fit: "contain" }, // inteira-sem-fundo
  { name: "New JEF 170", src: "https://www.shineray.com.br/wp-content/uploads/2026/06/01-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "New SHI 175 S", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/500x500-SHI-175.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SHI 175s EFI", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Cores-SHI-175-4.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SHI 175 SS EFI", src: "https://www.shineray.com.br/wp-content/uploads/2026/09/SHI-175ss-Cores-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "Flash 250 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/250F-COR-1-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PHOENIX 50 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2023/08/Phoenix-S-EFI.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "URBAN LITE 150", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/COR-URBAN-LITE-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "URBAN 150", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/URBAN-150-VERMELHA.png", fit: "contain" }, // inteira-sem-fundo
  { name: "FREE 150", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/COR-FREE-150-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "JEF 150s EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-1.webp", fit: "cover" }, // cenario-inteira
  { name: "SHI 170 CS", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SHI-170.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SHI 250", src: "https://www.shineray.com.br/wp-content/uploads/2025/04/SHI-250-COR-02.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "DENVER 250", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/Principal-Denver.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "IRON 250", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/Iron.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "TITANIUM 250", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/TITANIUM-COR-1-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SHI 400sc", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-SHI-400sc.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SBM 150s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-2.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 250s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-2.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 250t", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/01.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 400rr", src: "https://www.shineray.com.br/wp-content/uploads/2026/07/SBM-400rr-500x500-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SBM 400s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-2.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 600", src: "https://www.shineray.com.br/wp-content/uploads/2025/11/Cores-SBM-600C-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SBM 600t", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Cores-SBM-600-TRAIL-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SBM 600rc v2", src: "https://www.shineray.com.br/wp-content/uploads/2026/08/Cor-SBM-600rc-v2.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SBM 600v", src: "https://www.shineray.com.br/wp-content/uploads/2025/12/SBM-600v-Cores-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SBM 600rc", src: "https://www.shineray.com.br/wp-content/uploads/2026/01/Cores-SBM-600R-2.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT-STAND", src: "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__PT-STAND-CORES.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT1", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT1s", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-7-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "PT2", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT2-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT2N", src: "https://www.shineray.com.br/wp-content/uploads/2026/09/Cor-PT2N.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT2XS", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/COR-PT2XS-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT3", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT3 M1", src: "https://www.shineray.com.br/wp-content/uploads/2026/02/COR-PT3M1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT3S", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT3s-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT4-PRO", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PT4-PRO-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT4-PRO S", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-2.webp", fit: "cover" }, // cenario-inteira
  { name: "PTXR", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/COR-PTXR-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PTXS", src: "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-2-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "SE1", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/Cores-SE1-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SE2", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-3.webp", fit: "cover" }, // cenario-inteira
  { name: "SHE-S", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-5.webp", fit: "cover" }, // cenario-inteira
  { name: "ATV 125 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/Cores-ATV-125-EFI-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "ATV 125", src: "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-5.webp", fit: "cover" }, // cenario-inteira
  { name: "ATV 200", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-9.webp", fit: "cover" }, // cenario-inteira
  { name: "ATV 200 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2026/03/Cor-ATV-200-EFI.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "ATV 250", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-3-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "ATV 300", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-300-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "ATV 1000", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Cor-ATV-1000.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "KART 125", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-125.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "KART 200", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/KART-200-Cores.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "KART 200s", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-2.webp", fit: "cover" }, // cenario-inteira
  { name: "CGE2 Scout", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Home-CGE2-Scout.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "CGE4 Nomad", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-4-Nomad.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "CGE4 Nomad Golf", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-2-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "CGE4 Rover", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/CGE-Rover-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "CGE6 Rover", src: "https://www.shineray.com.br/wp-content/uploads/2025/06/CGE-6-Rover.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "CGE6s", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Cor-CGE6s.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "CGE8", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/CGE8.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "DTRUCK", src: "https://www.shineray.com.br/wp-content/uploads/2026/06/Cor-DTRUCK.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "PT3 TRICICLO", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-1.webp", fit: "cover" }, // cenario-inteira
  { name: "SH3", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/SH3-Cor-1.webp", fit: "contain" }, // inteira-sem-fundo
  { name: "SH4", src: "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-9.webp", fit: "cover" }, // cenario-inteira
  { name: "TLUX", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/TLUX-COR.webp", fit: "contain" }, // inteira-sem-fundo
];
