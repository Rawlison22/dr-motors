import { useEffect, useRef, useState } from 'react';
import { heroPhotos } from '@/lib/hero-photos';

// Fundo do hero: carrossel com uma foto da moto inteira de cada um dos 74 modelos (cenário quando o oficial tem; senão sem fundo),
// atrás do texto inicial, em ordem ALEATÓRIA e rodando sem parar — mesmo com
// a aba oculta ou o hero fora da tela. Ao voltar, já está em outra foto:
// o avanço é calculado pelo tempo decorrido, então mesmo que o navegador
// limite os timers em aba oculta, na volta ele pula direto pra foto da vez.
// Leve: só a foto atual e a anterior ficam no DOM e só a próxima é pré-carregada.
const SHOW_MS = 5000;

// Embaralha os índices das fotos. Se `avoidFirst` for passado, a primeira da
// nova ordem nunca é essa foto — assim a mesma foto não repete em seguida,
// nem na virada de um ciclo pro outro.
function shuffledOrder(avoidFirst?: number): number[] {
  const order = heroPhotos.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (avoidFirst !== undefined && order.length > 1 && order[0] === avoidFirst) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return order;
}

export function HeroBackground() {
  // Fila aleatória: consome foto a foto; quando esvazia, embaralha de novo.
  const queue = useRef<number[]>([]);
  const lastShown = useRef<number | null>(null);
  const lastAdvance = useRef(Date.now());

  const takeNext = (): number => {
    if (queue.current.length === 0) {
      queue.current = shuffledOrder(lastShown.current ?? undefined);
    }
    const next = queue.current.shift() as number;
    lastShown.current = next;
    return next;
  };

  const [idx, setIdx] = useState<number>(() => takeNext());
  const [prev, setPrev] = useState<number | null>(null);
  const idxRef = useRef(idx);
  idxRef.current = idx;

  useEffect(() => {
    // Avança quantas fotos o tempo decorrido mandar (1 no uso normal;
    // várias de uma vez se a aba ficou oculta e o timer foi limitado).
    const sync = () => {
      const steps = Math.floor((Date.now() - lastAdvance.current) / SHOW_MS);
      if (steps < 1) return;
      lastAdvance.current += steps * SHOW_MS;
      let next = idxRef.current;
      for (let s = 0; s < steps; s++) next = takeNext();
      setPrev(idxRef.current);
      setIdx(next);
    };
    const timer = window.setInterval(sync, 1000);
    // Voltou pra aba/janela: sincroniza na hora, já em outra foto.
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('focus', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('focus', sync);
      window.removeEventListener('pageshow', sync);
    };
    // takeNext só mexe em refs; roda uma vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pré-carrega só a próxima foto da fila aleatória.
  useEffect(() => {
    if (queue.current.length === 0) {
      queue.current = shuffledOrder(lastShown.current ?? undefined);
    }
    const upcoming = queue.current[0];
    const next = new Image();
    next.referrerPolicy = 'no-referrer';
    next.src = heroPhotos[upcoming].src;
  }, [idx]);

  const current = heroPhotos[idx];
  return (
    <div className="hero-bg" aria-hidden="true">
      {prev !== null && prev !== idx && (
        <img key={`prev-${prev}`} className={`hero-bg-photo is-active ${heroPhotos[prev].fit === 'contain' ? 'is-contain' : ''}`}
          src={heroPhotos[prev].src} alt="" referrerPolicy="no-referrer" draggable={false} />
      )}
      <img key={`cur-${idx}`} className={`hero-bg-photo is-active hero-bg-photo-in ${current.fit === 'contain' ? 'is-contain' : ''}`}
        src={current.src} alt="" referrerPolicy="no-referrer" draggable={false}
        loading="eager" />
      <div className="hero-bg-overlay" />
      <span className="hero-bg-name">{current.name}</span>
    </div>
  );
}
