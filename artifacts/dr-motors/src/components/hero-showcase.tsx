import { useEffect, useRef, useState } from 'react';
import { heroPhotos } from '@/lib/hero-photos';

// Fundo do hero: carrossel com uma foto da moto inteira de cada um dos 74 modelos (cenário quando o oficial tem; senão sem fundo),
// atrás do texto inicial, em ordem ALEATÓRIA e rodando sem parar — mesmo com
// a aba oculta ou o hero fora da tela. Ao voltar, já está em outra foto:
// o avanço é calculado pelo tempo decorrido, então mesmo que o navegador
// limite os timers em aba oculta, na volta ele pula direto pra foto da vez.
// Leve: só UMA foto fica no DOM e só a próxima é pré-carregada.
//
// Crossfade rápido entre cenários: a foto anterior fica visível embaixo e a
// nova entra desvanecendo por cima — sem momento de tela preta. Como o hero
// só tem foto inteira com cenário, não há sobreposição de moto sem fundo.
const SHOW_MS = 5000;
const FADE_MS = 600;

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
  const shownSince = useRef(Date.now());
  const transitioning = useRef(false);

  const takeNext = (): number => {
    if (queue.current.length === 0) {
      queue.current = shuffledOrder(lastShown.current ?? undefined);
    }
    const next = queue.current.shift() as number;
    lastShown.current = next;
    return next;
  };

  const [idx, setIdx] = useState<number>(() => takeNext());
  // Foto anterior, mantida visível embaixo durante o crossfade.
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const idxRef = useRef(idx);
  idxRef.current = idx;

  const errorCount = useRef(0);
  useEffect(() => {
    // Quem pediu menos movimento fica numa foto só.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let fadeTimer: number | undefined;
    // Quando o tempo da foto vence: escurece por completo e só então troca.
    // Se a aba ficou oculta e várias fotos venceram, pula direto pra da vez
    // numa troca só — sem piscar foto por foto na volta.
    const sync = () => {
      if (transitioning.current) return;
      const steps = Math.floor((Date.now() - shownSince.current) / SHOW_MS);
      if (steps < 1) return;
      transitioning.current = true;
      let next = idxRef.current;
      for (let s = 0; s < steps; s++) next = takeNext();
      setPrevIdx(idxRef.current);
      setIdx(next);
      shownSince.current = Date.now();
      fadeTimer = window.setTimeout(() => {
        setPrevIdx(null);
        transitioning.current = false;
      }, FADE_MS);
    };
    const timer = window.setInterval(sync, 500);
    // Voltou pra aba/janela: sincroniza na hora, já em outra foto.
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('focus', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      window.clearInterval(timer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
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
  const previous = prevIdx !== null ? heroPhotos[prevIdx] : null;
  return (
    <div className="hero-bg" aria-hidden="true">
      {previous && (
        <img key={`prev-${prevIdx}`}
          className={`hero-bg-photo is-visible is-under ${previous.fit === 'contain' ? 'is-contain' : ''}`}
          src={previous.src} alt="" referrerPolicy="no-referrer" draggable={false} />
      )}
      <img key={`cur-${idx}`}
        className={`hero-bg-photo is-visible ${current.fit === 'contain' ? 'is-contain' : ''}`}
        src={current.src} alt="" referrerPolicy="no-referrer" draggable={false}
        loading="eager" fetchPriority="high" decoding="async"
        onError={() => {
          // Foto fora do ar: pula para a próxima em vez de mostrar fundo vazio.
          if (errorCount.current >= heroPhotos.length) return;
          errorCount.current += 1;
          shownSince.current = Date.now();
          setPrevIdx(null);
          setIdx(takeNext());
        }} />
      <div className="hero-bg-overlay" />
      <span className="hero-bg-name is-visible">{current.name}</span>
    </div>
  );
}
