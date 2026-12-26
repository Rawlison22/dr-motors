import { useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, MessageCircle } from 'lucide-react';
import type { CatalogModel } from '@/lib/catalog';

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
  return (
    <div className="color-dots" role="group" aria-label={`Cores de ${model.name}`}>
      {model.colors.map((c, i) => (
        <button key={c.image} type="button" title={c.name || `Cor ${i + 1}`}
          aria-label={`Ver ${model.name} na cor ${c.name || i + 1}`}
          aria-pressed={active === c.image}
          className={`color-dot${active === c.image ? ' is-active' : ''}`}
          style={dotStyle(c.name, c.image)}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPick(c.image, c.name); }} />
      ))}
    </div>
  );
}

export function ModelDetail({ model, onInquiry }: { model: CatalogModel; onInquiry: (name: string) => void }) {
  const images = useMemo(() => [...new Set([model.cover, ...model.colors.map((c) => c.image), ...model.gallery].filter(Boolean))], [model]);
  const [active, setActive] = useState(0);
  const [colorName, setColorName] = useState('');
  useEffect(() => { setActive(0); setColorName(''); window.scrollTo({ top: 0 }); }, [model.slug]);
  const go = (d: number) => setActive((active + d + images.length) % images.length);
  const pickColor = (image: string, name: string) => { const i = images.indexOf(image); if (i >= 0) setActive(i); setColorName(name); };

  return (
    <main className="detail">
      <Link href="/#catalogo" className="detail-back"><ArrowLeft size={16} /> Voltar ao catálogo</Link>
      <div className="detail-grid">
        <section className="detail-media" aria-label={`Fotos de ${model.name}`}>
          <div className="detail-stage">
            {images[active]
              ? <img src={images[active]} alt={`${model.name}${colorName ? ` — ${colorName}` : ''}`} referrerPolicy="no-referrer" />
              : <div className="detail-no-photo">{model.cc ? `${model.cc}cc` : model.category}</div>}
            {images.length > 1 && <>
              <button type="button" className="detail-nav prev" onClick={() => go(-1)} aria-label="Foto anterior"><ChevronLeft size={20} /></button>
              <button type="button" className="detail-nav next" onClick={() => go(1)} aria-label="Próxima foto"><ChevronRight size={20} /></button>
              <span className="detail-counter">{active + 1} / {images.length}</span>
            </>}
          </div>
          <ColorDots model={model} active={images[active]} onPick={pickColor} />
          {colorName && <p className="detail-color-name">Cor: <strong>{colorName}</strong></p>}
          {images.length > 1 && (
            <div className="media-thumbs">
              {images.map((src, i) => (
                <button key={src} type="button" className={`media-thumb${i === active ? ' is-active' : ''}`}
                  onClick={() => setActive(i)} aria-label={`Ver foto ${i + 1}`}>
                  <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
          {model.video && <video className="detail-video" src={model.video} poster={model.poster} controls preload="none" playsInline />}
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
          <a className="detail-official-link" href={model.page} target="_blank" rel="noreferrer">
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
