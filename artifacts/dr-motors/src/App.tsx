import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { InquiryDialog } from '@/components/inquiry-dialog';
import { LocationPopover } from '@/components/location-popover';
import NotFound from '@/pages/not-found';
import { ArrowDown, ArrowUpRight, MessageCircle, MoveRight, Search } from 'lucide-react';
import { HeroShowcase } from '@/components/hero-showcase';
import { ColorDots, ModelDetail } from '@/components/model-detail';
import { catalog, categories, type CatalogModel } from '@/lib/catalog';
import drMotorsLogo from '@assets/dr-motors-logo-transparente_1794323280971.png';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const ccRanges = [
  { id: 'all', label: 'Todas' }, { id: '50', label: 'Até 50cc' }, { id: '125', label: '125cc' },
  { id: '150', label: '150–200cc' }, { id: '250', label: '250cc' }, { id: '400', label: '400cc+' },
  { id: 'eletrica', label: 'Elétricas' },
];
const inRange = (m: CatalogModel, r: string) =>
  r === 'all' ? true : r === 'eletrica' ? m.category === 'Elétrica'
  : m.cc != null && (r === '50' ? m.cc <= 60 : r === '125' ? m.cc > 60 && m.cc <= 130
    : r === '150' ? m.cc > 130 && m.cc <= 210 : r === '250' ? m.cc > 210 && m.cc <= 320 : m.cc > 320);
const highlights = (m: CatalogModel) => {
  const pick = ['Potência', 'Câmbio', 'Alimentação', 'Freios', 'Tanque', 'Motor', 'Bateria', 'Autonomia'];
  const found = pick.map((k) => m.specs.find(([a]) => norm(a).includes(norm(k)))).filter(Boolean) as [string, string][];
  return (found.length ? found : m.specs).slice(0, 5);
};

function Card({ m, index, total, onInquiry }: { m: CatalogModel; index: number; total: number; onInquiry: (n: string) => void }) {
  const [photo, setPhoto] = useState(m.cover);
  const [colorName, setColorName] = useState('');
  const [hoverIdx, setHoverIdx] = useState(-1);
  const timer = useRef<number | null>(null);
  const slides = useMemo(() => m.gallery.filter((g) => g !== photo), [photo, m.gallery]);
  const stopHover = () => { if (timer.current) window.clearInterval(timer.current); timer.current = null; setHoverIdx(-1); };
  const startHover = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || slides.length < 2) return;
    stopHover(); let i = 0; setHoverIdx(0);
    timer.current = window.setInterval(() => { i = (i + 1) % slides.length; setHoverIdx(i); }, 1600);
  };
  useEffect(() => stopHover, []);
  return (
    <article className="motorcycle-card" data-testid={`card-model-${m.slug}`}>
      <div className={`card-visual${photo ? ' has-photo' : ''}`}>
        <div className="visual-head"><span>{m.category}</span><span className="visual-index">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
        {photo ? (
          <Link href={`/moto/${m.slug}`} className="visual-photo" aria-label={`Ver detalhes de ${m.name}`} onMouseEnter={startHover} onMouseLeave={stopHover}>
            <img key={hoverIdx >= 0 ? slides[hoverIdx] : photo} src={hoverIdx >= 0 ? slides[hoverIdx] : photo} alt={m.name} loading="lazy" referrerPolicy="no-referrer" draggable={false} className={`photo-layer ${hoverIdx >= 0 ? 'is-fill' : 'is-contain'} is-in`} />
          </Link>
        ) : (
          <div className="visual-graphic" aria-hidden="true">
            <span className="graphic-ring ring-large" /><span className="graphic-ring ring-small" />
            <span className="graphic-axis" /><span className="graphic-label">{m.cc ?? (m.category === 'Elétrica' ? '⚡' : '—')}{m.cc ? <i>cc</i> : null}</span>
            <span className="graphic-micro">SHINERAY · DR MOTORS</span>
          </div>
        )}
        <span className="card-category-tag">{m.category}{m.cc ? ` · ${m.cc}cc` : ''}</span>
      </div>
      <div className="card-content">
        <div className="card-title-row">
          <div><p className="card-overline">SHINERAY / {m.category.toUpperCase()}</p>
            <h3><Link href={`/moto/${m.slug}`}>{m.name}</Link></h3></div>
          <Link href={`/moto/${m.slug}`} className="card-arrow" aria-label={`Abrir ${m.name}`}><ArrowUpRight size={18} /></Link>
        </div>
        <ColorDots model={m} active={photo} onPick={(img, name) => { setPhoto(img); setColorName(name); }} />
        {colorName && <p className="card-color-name">{colorName}</p>}
        <dl className="spec-list">
          {highlights(m).map(([k, v]) => <div className="spec-row" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <Link href={`/moto/${m.slug}`} className="gallery-link">Ver ficha técnica completa e fotos</Link>
        <button className="inquiry-link" type="button" onClick={() => onInquiry(m.name)}>
          <MessageCircle size={17} /><span>Consultar este modelo</span><MoveRight size={17} />
        </button>
      </div>
    </article>
  );
}

function Shell({ children, onInquiry }: { children: ReactNode; onInquiry: (n?: string) => void }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="DR Motors, início">
            <img className="brand-logo" src={drMotorsLogo} alt="DR Motors — A sua melhor escolha" />
          </Link>
          <LocationPopover variant="header" />
          <button className="header-contact" type="button" onClick={() => onInquiry()}>
            <MessageCircle size={17} /> <span>Fale com a loja</span><ArrowUpRight size={15} />
          </button>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand"><img className="footer-brand-logo" src={drMotorsLogo} alt="DR Motors — A sua melhor escolha" /></div>
          <div className="footer-message"><p className="eyebrow"><span className="eyebrow-line" /> Atendimento Local e Online</p><h2>Vamos conversar<br />sobre sua próxima moto?</h2></div>
          <button className="footer-contact" type="button" onClick={() => onInquiry()}><MessageCircle size={18} /><span>Falar no WhatsApp</span><ArrowUpRight size={16} /></button>
        </div>
        <div className="footer-details">
          <p><strong>DR Motors — A sua melhor escolha</strong><span>Concessionária autorizada Shineray • João Pessoa / PB</span></p>
          <LocationPopover variant="footer" />
          <span className="footer-legal">© DR Motors · Shineray</span>
        </div>
      </footer>
    </div>
  );
}

function Home({ onInquiry }: { onInquiry: (n?: string) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [range, setRange] = useState('all');
  const visible = useMemo(() => catalog.filter((m) =>
    (category === 'all' || m.category === category) && inRange(m, range) &&
    (!query || norm(`${m.name} ${m.officialName} ${m.category} ${m.cc ?? ''}`).includes(norm(query)))),
  [query, category, range]);
  const clear = () => { setQuery(''); setCategory('all'); setRange('all'); };

  return (
    <main id="inicio">
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Concessionária autorizada Shineray</p>
            <h1>Seu próximo<br /><span>caminho começa</span><br />aqui.</h1>
            <p className="hero-description">Linha completa Shineray e SBM: {catalog.length} modelos, do ciclomotor à 600, elétricas e quadriciclos. Toque num modelo e veja fotos, cores e a ficha técnica completa.</p>
            <a className="hero-cta" href="#catalogo">Explorar modelos <ArrowDown size={17} /></a>
          </div>
          <div className="hero-art" aria-label="Motos Shineray em destaque" role="img">
            <div className="hero-art-top"><span>DR MOTORS / SHINERAY</span><span>PB · BRASIL</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <HeroShowcase />
            <div className="hero-art-vertical">CATÁLOGO 2026</div>
            <div className="hero-art-bottom"><span>{catalog.length} MODELOS</span><span>LINHA COMPLETA</span></div>
            <span className="art-cross cross-a" /><span className="art-cross cross-b" />
          </div>
        </div>
        <div className="hero-bottom"><span>CATÁLOGO SHINERAY</span><span>Da cidade à estrada, no seu tempo.</span><span>ROLE PARA DESCOBRIR <ArrowDown size={13} /></span></div>
      </section>

      <section className="catalog-section" id="catalogo">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> Linha Shineray completa</p>
            <h2>Encontre seu<br /><span>próximo destino.</span></h2>
          </div>
          <p className="catalog-intro">Busque pelo nome, filtre por categoria ou cilindrada, troque a cor nas bolinhas e toque no card para a ficha técnica completa.</p>
        </div>

        <div className="catalog-tools">
          <label className="catalog-search">
            <Search size={16} />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar modelo… ex.: SHI 175, Jet, SBM, elétrica" aria-label="Buscar modelo" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Limpar busca">✕</button>}
          </label>
          <p className="results-count" aria-live="polite"><strong>{visible.length}</strong> modelos</p>
        </div>
        <div className="filter-row">
          <div className="filter-label"><span>Categoria</span><span className="filter-label-mark">↘</span></div>
          <div className="filters" role="group" aria-label="Filtrar por categoria">
            {['all', ...categories].map((c) => (
              <button key={c} type="button" className={`filter-button${category === c ? ' is-active' : ''}`}
                onClick={() => setCategory(c)} aria-pressed={category === c}>{c === 'all' ? 'Todas' : c}</button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <div className="filter-label"><span>Cilindrada</span><span className="filter-label-mark">↘</span></div>
          <div className="filters" role="group" aria-label="Filtrar por cilindrada">
            {ccRanges.map((r) => (
              <button key={r.id} type="button" className={`filter-button${range === r.id ? ' is-active' : ''}`}
                onClick={() => setRange(r.id)} aria-pressed={range === r.id}>{r.label}</button>
            ))}
          </div>
        </div>

        <div className="motorcycle-grid" aria-live="polite">
          {visible.map((m, i) => <Card key={m.slug} m={m} index={i} total={visible.length} onInquiry={onInquiry} />)}
          {visible.length === 0 && (
            <div className="empty-results"><p>Nenhum modelo encontrado com esses filtros.</p>
              <button type="button" onClick={clear}>Limpar filtros e ver todos</button></div>
          )}
        </div>
        <p className="catalog-note">Fotos e especificações do site oficial da Shineray do Brasil, como referência. Consulte a equipe DR Motors para condições e disponibilidade.</p>
      </section>
    </main>
  );
}

function DetailPage({ onInquiry }: { onInquiry: (n?: string) => void }) {
  const { slug } = useParams<{ slug: string }>();
  const model = catalog.find((m) => m.slug === slug);
  if (!model) return <NotFound />;
  return <ModelDetail model={model} onInquiry={onInquiry} />;
}

function Router() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryModel, setInquiryModel] = useState<string | undefined>();
  const openInquiry = (model?: string) => { setInquiryModel(model); setInquiryOpen(true); };
  return (
    <RoutedErrorBoundary>
      <Shell onInquiry={openInquiry}>
        <Switch>
          <Route path="/">{() => <Home onInquiry={openInquiry} />}</Route>
          <Route path="/moto/:slug">{() => <DetailPage onInquiry={openInquiry} />}</Route>
          <Route component={NotFound} />
        </Switch>
      </Shell>
      <InquiryDialog open={inquiryOpen} initialModel={inquiryModel}
        models={catalog.map((m) => m.name)} onOpenChange={setInquiryOpen} />
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
