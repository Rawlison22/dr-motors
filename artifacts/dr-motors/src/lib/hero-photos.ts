// Carrossel do hero: SOMENTE foto da moto INTEIRA com cenário de verdade (20),
// oficial da Shineray. Sem fundo, fundo branco/estúdio/banner e recorte saíram
// (modelo continua no catálogo, só fora do carrossel inicial).
// Conferido visualmente foto a foto em 2026-12-26 em shineray.com.br.
export type HeroPhoto = { name: string; src: string; fit: 'cover' | 'contain' };
export const heroPhotos: HeroPhoto[] = [
  { name: "DENVER 400", src: "https://www.shineray.com.br/wp-content/uploads/2026/08/04-1024x576.png", fit: "cover" }, // cenario-inteira
  { name: "STORM 200 EFI", src: "https://www.shineray.com.br/wp-content/uploads/2024/08/02.webp", fit: "cover" }, // cenario-inteira
  { name: "Phoenix 50C", src: "https://www.shineray.com.br/wp-content/uploads/2023/07/Phoenix-S1.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 400ss", src: "https://www.shineray.com.br/wp-content/uploads/2026/01/Galeria-SBM-400ss-10.webp", fit: "cover" }, // cenario-inteira
  { name: "JET 50", src: "https://www.shineray.com.br/wp-content/uploads/2026/03/01-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "New JEF 170", src: "https://www.shineray.com.br/wp-content/uploads/2026/06/01-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 150s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-150-2.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 250s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-250s-2.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 250t", src: "https://www.shineray.com.br/wp-content/uploads/2026/04/01.webp", fit: "cover" }, // cenario-inteira
  { name: "SBM 400s", src: "https://www.shineray.com.br/wp-content/uploads/2025/10/Galeria-SBM-400-2.webp", fit: "cover" }, // cenario-inteira
  { name: "PT1s", src: "https://www.shineray.com.br/wp-content/uploads/2025/01/GALERIA-PT1S-7-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "PT4-PRO S", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-PT4-PRO-S-2.webp", fit: "cover" }, // cenario-inteira
  { name: "PTXS", src: "https://www.shineray.com.br/wp-content/uploads/2024/03/Galeria-PTXS-2-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "SE2", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-SE2-3.webp", fit: "cover" }, // cenario-inteira
  { name: "SHE-S", src: "https://www.shineray.com.br/wp-content/uploads/2025/02/Galeria-SHE-S-5.webp", fit: "cover" }, // cenario-inteira
  { name: "ATV 250", src: "https://www.shineray.com.br/wp-content/uploads/2024/05/AnyConv.com__galeria-atv-250-3-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "KART 200s", src: "https://www.shineray.com.br/wp-content/uploads/2024/09/Galeria-KART-200s-2.webp", fit: "cover" }, // cenario-inteira
  { name: "CGE4 Nomad Golf", src: "https://www.shineray.com.br/wp-content/uploads/2026/10/Galeria-CGE4-Nomad-Golf-2-scaled.webp", fit: "cover" }, // cenario-inteira
  { name: "PT3 TRICICLO", src: "https://www.shineray.com.br/wp-content/uploads/2023/06/Galeria-pt3-triciclo-1.webp", fit: "cover" }, // cenario-inteira
  { name: "SH4", src: "https://www.shineray.com.br/wp-content/uploads/2025/03/Galeria-SH4-9.webp", fit: "cover" }, // cenario-inteira
];
