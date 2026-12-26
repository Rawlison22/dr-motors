// Carrossel do hero: uma foto com fundo/cenário por modelo (74), oficial da Shineray.
// Moto inteira em cenário quando o oficial tem; senão a melhor foto com fundo da galeria/banner.
// Jet 125C: foto própria da loja. Coletado em 2026-12-26 de shineray.com.br.
export type HeroPhoto = { name: string; src: string };
const B = import.meta.env.BASE_URL;
export const heroPhotos: HeroPhoto[] = [
  { name: "DENVER 400", src: "https://www.shineray.com.br/wp-content/uploads/2026/08/04-1024x576.png" }, // cenario-inteira
  { name: "STORM 200 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/08/02.webp" }, // cenario-inteira
  { name: "Phoenix 50C", src: "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S1.webp" }, // cenario-inteira
  { name: "SBM 400ss", src: "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-10.webp" }, // cenario-inteira
  { name: "JET 50", src: "https://www.shineray.com.br/wp-content/uploads/2026/03/01-scaled.webp" }, // cenario-inteira
  { name: "Jet 125C", src: `${B}motos/jet-125c/IMG_3718.jpg` }, // local-loja
  { name: "New Jet 125C", src: "https://www.shineray.com.br/wp-content/uploads/2026/02/05-scaled.webp" }, // cenario-detalhe
  { name: "JET 125 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JET-125-EFI-8-scaled.webp" }, // cenario-detalhe
  { name: "Rio 125 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2023/12/Galeria-RIO-125-EFI-2-2.webp" }, // cenario-detalhe
  { name: "New JEF 150", src: "https://www.shineray.com.br/wp-content/uploads/2023/08/Galeria-JEF-150-5-1-scaled.webp" }, // cenario-detalhe
  { name: "New JEF 170", src: "https://www.shineray.com.br/wp-content/uploads/2026/06/01-scaled.webp" }, // cenario-inteira
  { name: "New SHI 175 S", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-SHI-175-1.webp" }, // cenario-detalhe
  { name: "SHI 175s EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/Galeria-SHI-175s-7.webp" }, // cenario-detalhe
  { name: "SHI 175 SS EFI", src: "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-SHI-175ss-4.webp" }, // cenario-detalhe
  { name: "Flash 250 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/GALERIA-250F-1-1.webp" }, // cenario-detalhe
  { name: "PHOENIX 50 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2023/08/Banner-Destaque-Phoenix-S-EFI.webp" }, // banner-oficial
  { name: "URBAN LITE", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Banner-Destaque-URBAN-LITE-Ok.webp" }, // banner-oficial
  { name: "URBAN 150", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-URBAN-10.webp" }, // cenario-detalhe
  { name: "FREE 150", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/Itens-de-Serie-FREE-150-2-1024x682.webp" }, // cenario-detalhe
  { name: "JEF 150s EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/02/Galeria-JEF-150s-EFI-1.webp" }, // cenario-inteira
  { name: "SHI 170 CS", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Banner-Destaque-SHI-170-CS.webp" }, // banner-oficial
  { name: "SHI 250", src: "https://www.shineray.com.br/wp-content/uploads/2025/04/Banner-Destaque-SHI-250.webp" }, // banner-oficial
  { name: "DENVER", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/Banner-Destaque-Denver-2.webp" }, // banner-oficial
  { name: "IRON", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/Itens-de-Serie-Iron-3-1024x682.webp" }, // cenario-detalhe
  { name: "TITANIUM", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/Itens-de-Serie-Titanium-04-3-1024x682.webp" }, // cenario-detalhe
  { name: "SHI 400sc", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Banner-Destaque-SHI-400sc-1.webp" }, // banner-oficial
  { name: "SBM 150s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-2.webp" }, // cenario-inteira
  { name: "SBM 250s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-2.webp" }, // cenario-inteira
  { name: "SBM 250t", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/01.webp" }, // cenario-inteira
  { name: "SBM 400rr", src: "https://www.shineray.com.br/wp-content/uploads/2026/07/Banner-SBM-400rr.webp" }, // banner-oficial
  { name: "SBM 400s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-2.webp" }, // cenario-inteira
  { name: "SBM 600", src: "https://www.shineray.com.br/wp-content/uploads/2025/11/08.webp" }, // cenario-detalhe
  { name: "SBM 600t", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-600-Trail-8.webp" }, // cenario-detalhe
  { name: "SBM 600rc v2", src: "https://www.shineray.com.br/wp-content/uploads/2026/08/Galeria-SBM-600rc-v2-4.webp" }, // cenario-detalhe
  { name: "SBM 600v", src: "https://www.shineray.com.br/wp-content/uploads/2025/12/08.webp" }, // cenario-detalhe
  { name: "SBM 600rc", src: "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-600R-4-scaled.webp" }, // cenario-detalhe
  { name: "PT-STAND", src: "https://www.shineray.com.br/wp-content/uploads/2023/10/AnyConv.com__Galeria-PT-STAND-5-scaled.webp" }, // galeria
  { name: "PT1", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/PT1.webp" }, // capa
  { name: "PT1s", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-4-scaled.webp" }, // cenario-detalhe
  { name: "PT2", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Banner-Destaque-PT2.webp" }, // banner-oficial
  { name: "PT2N", src: "https://www.shineray.com.br/wp-content/uploads/2026/09/Galeria-PT2N-6-scaled.webp" }, // cenario-detalhe
  { name: "PT2XS", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT2XS-7-scaled.webp" }, // cenario-detalhe
  { name: "PT3", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT3-1-1.webp" }, // cenario-detalhe
  { name: "PT3 M1", src: "https://www.shineray.com.br/wp-content/uploads/2026/02/Galeria-PT3-M1-2-scaled.webp" }, // cenario-detalhe
  { name: "PT3S", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Banner-Destaque-PT3S.webp" }, // banner-oficial
  { name: "PT4-PRO", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-PT4-PRO-1.webp" }, // cenario-detalhe
  { name: "PT4-PRO S", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-2.webp" }, // cenario-inteira
  { name: "PTXR", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Banner-Destaque-PTXR.webp" }, // banner-oficial
  { name: "PTXS", src: "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-3-scaled.webp" }, // cenario-detalhe
  { name: "SE1", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SE1-1.webp" }, // cenario-inteira
  { name: "SE2", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-3.webp" }, // cenario-inteira
  { name: "SHE-S", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-5.webp" }, // cenario-inteira
  { name: "ATV 125 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/12/Galeria-ATV-125-EFI-4.webp" }, // cenario-inteira
  { name: "ATV 125", src: "https://www.shineray.com.br/wp-content/uploads/2024/07/Galeria-ATV-125-2.webp" }, // cenario-detalhe
  { name: "ATV 200", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-ATV-200-1-1.webp" }, // cenario-detalhe
  { name: "ATV 200 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-ATV-200-EFI-6.webp" }, // cenario-detalhe
  { name: "ATV 250", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-3-scaled.webp" }, // cenario-inteira
  { name: "ATV 300", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-300-8.webp" }, // cenario-detalhe
  { name: "ATV 1000", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/Galeria-ATV-1000-4.webp" }, // cenario-detalhe
  { name: "KART 125", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Banner-kart-125-1.webp" }, // banner-oficial
  { name: "KART 200", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/banner-kart-200.webp" }, // banner-oficial
  { name: "KART 200s", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-2.webp" }, // cenario-inteira
  { name: "CGE2 Scout", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE2-Scout-1-scaled.webp" }, // cenario-detalhe
  { name: "CGE4 Nomad", src: "https://www.shineray.com.br/wp-content/uploads/2024/10/Banner-Destaque-CGE-Nomad-scaled.webp" }, // banner-oficial
  { name: "CGE4 Nomad Golf", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-2-scaled.webp" }, // cenario-inteira
  { name: "CGE4 Rover", src: "https://www.shineray.com.br/wp-content/uploads/2024/10/Banner-Destaque-CGE-Rover-scaled.webp" }, // banner-oficial
  { name: "CGE6 Rover", src: "https://www.shineray.com.br/wp-content/uploads/2025/06/Galeria-CGE-6-Rover-6.webp" }, // cenario-detalhe
  { name: "CGE6s", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Banner-Destaque.webp" }, // banner-oficial
  { name: "CGE8", src: "https://www.shineray.com.br/wp-content/uploads/2024/04/Banner-Destaque-CGE-8-scaled.webp" }, // banner-oficial
  { name: "DTRUCK", src: "https://www.shineray.com.br/wp-content/uploads/2026/06/Galeria-de-Foto-DTRUCK-8-scaled.webp" }, // cenario-detalhe
  { name: "PT3 TRICICLO", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-1.webp" }, // cenario-inteira
  { name: "SH3", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SH3-10.webp" }, // cenario-detalhe
  { name: "SH4", src: "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-3.webp" }, // cenario-detalhe
  { name: "TLUX", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-TLUX-2-1.webp" }, // cenario-detalhe
];
