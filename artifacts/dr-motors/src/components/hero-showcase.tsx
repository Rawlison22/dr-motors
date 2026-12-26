import { useEffect, useState } from 'react';

// Fundo do hero: fotos oficiais COM cenário (lifestyle) da Shineray,
// rotacionando com crossfade suave atrás do texto inicial.
const PHOTOS = [
  { src: 'https://www.shineray.com.br/wp-content/uploads/2026/08/04-1024x576.png', name: 'DENVER 400' },
  { src: 'https://www.shineray.com.br/wp-content/uploads/2024/08/02-1024x576.webp', name: 'STORM 200 EFI' },
  { src: 'https://www.shineray.com.br/wp-content/uploads/2024/08/06.webp', name: 'STORM 200 EFI' },
];
const SHOW_MS = 6000;

export function HeroBackground() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setIdx((i) => (i + 1) % PHOTOS.length), SHOW_MS);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="hero-bg" aria-hidden="true">
      {PHOTOS.map((p, i) => (
        <img key={p.src} className={`hero-bg-photo${i === idx ? ' is-active' : ''}`}
          src={p.src} alt="" referrerPolicy="no-referrer" draggable={false}
          loading={i === 0 ? 'eager' : 'lazy'} />
      ))}
      <div className="hero-bg-overlay" />
      <span className="hero-bg-name">{PHOTOS[idx].name}</span>
    </div>
  );
}
