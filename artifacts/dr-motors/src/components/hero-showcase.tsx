import { useEffect, useRef, useState } from 'react';
import { heroPhotos } from '@/lib/hero-photos';

// Fundo do hero: carrossel com uma foto com cenário de cada um dos 74 modelos,
// atrás do texto inicial. Leve: só a foto atual e a anterior ficam no DOM,
// a próxima é pré-carregada, e pausa com a aba oculta.
const SHOW_MS = 5000;

export function HeroBackground() {
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const tick = () => {
      if (document.hidden) return;
      setIdx((i) => {
        setPrev(i);
        return (i + 1) % heroPhotos.length;
      });
    };
    timer.current = window.setInterval(tick, SHOW_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  // Pré-carrega só a próxima foto do carrossel.
  useEffect(() => {
    const next = new Image();
    next.referrerPolicy = 'no-referrer';
    next.src = heroPhotos[(idx + 1) % heroPhotos.length].src;
  }, [idx]);

  const current = heroPhotos[idx];
  return (
    <div className="hero-bg" aria-hidden="true">
      {prev !== null && prev !== idx && (
        <img key={`prev-${prev}`} className="hero-bg-photo is-active"
          src={heroPhotos[prev].src} alt="" referrerPolicy="no-referrer" draggable={false} />
      )}
      <img key={`cur-${idx}`} className="hero-bg-photo is-active hero-bg-photo-in"
        src={current.src} alt="" referrerPolicy="no-referrer" draggable={false}
        loading={idx === 0 ? 'eager' : undefined} />
      <div className="hero-bg-overlay" />
      <span className="hero-bg-name">{current.name}</span>
    </div>
  );
}
