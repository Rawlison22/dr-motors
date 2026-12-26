import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, MessageCircle } from 'lucide-react';
import type { CatalogModel } from '@/lib/catalog';
import { VideoPlayer } from '@/components/video-player';

const colorHex: Record<string, string> = {
  preto: '#1c1c1e', preta: '#1c1c1e', branco: '#f4f4f2', branca: '#f4f4f2',
  vermelho: '#c0272d', vermelha: '#c0272d', azul: '#2456a6', verde: '#2e7d4f',
  cinza: '#8a8d91', prata: '#c9ccd1', dourado: '#c9a227', amarelo: '#e6c619',
  laranja: '#e07b24', roxa: '#6d3fa0', roxo: '#6d3fa0',
  rosa: '#e75480', marrom: '#8a5a3b', bege: '#d9c49a',
  turquesa: '#17a9bd', azulado: '#7f97a8', violeta: '#5b3fa8',
  'água': '#4fae9b', agua: '#4fae9b', camuflado: '#4a6b5d',
};
export function dotStyle(name: string, image: string): React.CSSProperties {
  // Bolinha é cor sólida (ou meio a meio nas bicolores, ex.: Cinza-Verde);
  // a foto da moto na cor só aparece no card/detalhe, nunca na bolinha.
  const parts = name.toLowerCase().split(/[/\-]|\s+e\s+|\s+com\s+/).map((p) => p.trim());
  const hexes = [...new Set(parts.map((p) => colorHex[p]).filter(Boolean))];
  if (hexes.length >= 2) return { background: `linear-gradient(180deg, ${hexes[0]} 50%, ${hexes[1]} 50%)` };
  if (hexes.length === 1) return { background: hexes[0] };
  const key = Object.keys(colorHex).find((k) => name.toLowerCase().includes(k));
  return key
    ? { background: colorHex[key] }
    : { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' };
}

export function ColorDots({ model, active, onPick }: {
  model: CatalogModel; active: string; onPick: (image: string, name: string) => void;
}) {
  if (model.colors.length === 0) return null;
  // Duas fotos podem ter o mesmo nome de cor; o rótulo diferencia as opções.
  const seen = new Map<string, number>();
  return (
    <div className="color-dots" role="group" aria-label={`Cores de ${model.name}`}>
      {model.colors.map((c, i) => {
        const occurrence = (seen.get(c.name) ?? 0) + 1;
        seen.set(c.name, occurrence);
        const repeated = model.colors.filter((other) => other.name === c.name).length > 1;
        const label = c.name
          ? `${c.name}${repeated ? ` (opção ${occurrence})` : ''}`
          : `Cor ${i + 1}`;
        return (
          <button key={`${c.image}-${i}`} type="button" title={label}
            aria-label={`Ver ${model.name} na cor ${label}`}
            aria-pressed={active === c.image}
            className={`color-dot${active === c.image ? ' is-active' : ''}`}
            style={dotStyle(c.name, c.image)}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPick(c.image, c.name); }} />
        );
      })}
    </div>
  );
}

export function ModelDetail({ model, onInquiry }: { model: CatalogModel; onInquiry: (name: string) => void }) {
  const [broken, setBroken] = useState<ReadonlySet<string>>(new Set());
  const images = useMemo(
    () => [...new Set([model.cover, ...model.colors.map((c) => c.image), ...model.gallery].filter(Boolean))]
      .filter((src) => !broken.has(src)),
    [model, broken],
  );
  const [active, setActive] = useState(0);
  const current = Math.min(active, Math.max(images.length - 1, 0));
  // O nome da cor acompanha a foto exibida, não a última bolinha clicada.
  const colorName = model.colors.find((c) => c.image === images[current])?.name ?? '';

  useEffect(() => { setActive(0); setBroken(new Set()); }, [model.slug]);
  useLayoutEffect(() => {
    // Detalhe abre no início da página; só o link "Assistir ao vídeo"
    // (#video) rola até o player.
    if (window.location.hash === '#video')
      document.getElementById('video')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    else
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [model.slug]);
  useEffect(() => {
    const previous = document.title;
    document.title = `${model.name} | DR Motors`;
    return () => { document.title = previous; };
  }, [model.name]);
  // Deixa a foto anterior/próxima pronta para a seta não piscar.
  useEffect(() => {
    if (images.length < 2) return;
    [images[(current + 1) % images.length], images[(current - 1 + images.length) % images.length]]
      .forEach((src) => { const img = new Image(); img.referrerPolicy = 'no-referrer'; img.src = src; });
  }, [images, current]);

  const go = (d: number) => {
    if (images.length < 2) return;
    setActive((prev) => (Math.min(prev, images.length - 1) + d + images.length) % images.length);
  };
  // Deslizar pra direita/esquerda troca de foto (toque e arrastar com o mouse), sem zoom.
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const onSwipeStart = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onSwipeEnd = (e: React.PointerEvent) => {
    const s = swipe.current; swipe.current = null;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  };
  const pickColor = (image: string) => {
    const i = images.indexOf(image);
    if (i >= 0) setActive(i);
  };

  return (
    <main className="detail" id="conteudo">
      <Link href="/#catalogo" className="detail-back"><ArrowLeft size={16} /> Voltar ao catálogo</Link>
      <div className="detail-grid">
        <section className="detail-media" aria-label={`Fotos de ${model.name}`}>
          <div className="detail-stage" tabIndex={images.length > 1 ? 0 : undefined}
            role={images.length > 1 ? 'group' : undefined}
            aria-label={images.length > 1 ? `Galeria de ${model.name}. Deslize ou use as setas para trocar de foto.` : undefined}
            onPointerDown={onSwipeStart} onPointerUp={onSwipeEnd} onPointerCancel={() => { swipe.current = null; }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
              if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
            }}>
            {images[current]
              ? <img key={images[current]} src={images[current]}
                  alt={`${model.name}${colorName ? ` — ${colorName}` : ''}`}
                  decoding="async" referrerPolicy="no-referrer"
                  onError={() => setBroken((prev) => new Set(prev).add(images[current]))} />
              : <div className="detail-no-photo">{model.cc ? `${model.cc}cc` : model.category}</div>}
            {images.length > 1 && <>
              <button type="button" className="detail-nav prev" onClick={() => go(-1)} aria-label="Foto anterior"><ChevronLeft size={20} /></button>
              <button type="button" className="detail-nav next" onClick={() => go(1)} aria-label="Próxima foto"><ChevronRight size={20} /></button>
              <span className="detail-counter" aria-live="polite">{current + 1} / {images.length}</span>
            </>}
          </div>
          <ColorDots model={model} active={images[current] ?? ''} onPick={pickColor} />
          {colorName && <p className="detail-color-name">Cor: <strong>{colorName}</strong></p>}
          {images.length > 1 && (
            <div className="media-thumbs">
              {images.map((src, i) => {
                const thumbColor = model.colors.find((c) => c.image === src)?.name;
                return (
                  <button key={src} type="button" className={`media-thumb${i === current ? ' is-active' : ''}`}
                    onClick={() => setActive(i)} aria-pressed={i === current}
                    aria-label={`Ver foto ${i + 1}${thumbColor ? ` (${thumbColor})` : ''}`}>
                    <img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"
                      onError={() => setBroken((prev) => new Set(prev).add(src))} />
                  </button>
                );
              })}
            </div>
          )}
          <VideoPlayer model={model} />
        </section>

        <section className="detail-info">
          <p className="card-overline">SHINERAY / {model.category.toUpperCase()}{model.cc ? ` / ${model.cc}CC` : ''}</p>
          <h1>{model.name}</h1>
          {model.officialName !== model.name && <p className="detail-official">Nome no site oficial: {model.officialName}</p>}
          {model.tagline && <p className="detail-tagline">{model.tagline}</p>}
          {model.description && <p className="detail-desc">{model.description}</p>}
          {model.colorNames.length > 0 && <p className="detail-desc"><strong>Cores:</strong> {model.colorNames.join(' · ')}</p>}
          <button type="button" className="inquiry-link detail-cta" onClick={() => onInquiry(model.name)}>
            <MessageCircle size={17} /><span>Consultar este modelo no WhatsApp</span>
          </button>
          <a className="detail-official-link" href={model.page} target="_blank" rel="noopener noreferrer">
            Ver no site oficial da Shineray <ExternalLink size={14} />
          </a>

          <h2>Ficha técnica completa</h2>
          {model.specs.length > 0 ? (
            <dl className="detail-specs">
              {model.specs.map(([k, v]) => <div className="spec-row" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          ) : (
            <p className="detail-desc">A ficha técnica detalhada deste modelo está na página oficial da Shineray (link acima). Fale com a equipe DR Motors para todas as informações.</p>
          )}
          <p className="catalog-note">Especificações e fotos do site oficial da Shineray do Brasil, como referência. Consulte a equipe DR Motors para condições e disponibilidade.</p>
        </section>
      </div>
    </main>
  );
}
