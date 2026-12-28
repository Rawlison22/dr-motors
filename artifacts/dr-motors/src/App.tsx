import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import { LocationPopover } from '@/components/location-popover';
import NotFound from '@/pages/not-found';
import { ArrowDown, ArrowUp, ArrowUpRight, MessageCircle, Play, MoveRight, Search } from 'lucide-react';
import { HeroBackground } from '@/components/hero-showcase';
import { ColorDots, ModelDetail } from '@/components/model-detail';
import { InstallApp } from '@/components/install-app';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { catalog, categories, type CatalogModel } from '@/lib/catalog';
import drMotorsLogo from '@assets/dr-motors-logo-transparente_1794323280971.png';
import { Link, Route, Switch, useLocation, useParams, Router as WouterRouter } from 'wouter';

// O diálogo de consulta (form + validação) só carrega no primeiro clique.
const InquiryDialog = lazy(() =>
  import('@/components/inquiry-dialog').then((m) => ({ default: m.InquiryDialog })),
);

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const compact = (s: string) => norm(s).replace(/[^a-z0-9]/g, '');
// Termos que o cliente usa e que não estão no nome/categoria do modelo.
const categoryAliases: Record<string, string> = {
  ATV: 'quadriciclo quadri',
  Ciclomotor: 'cinquentinha 50cc',
  'Elétrica': 'eletrica bike bicicleta eletrica scooter eletrica',
  Cub: 'cub biz',
};
const matchesQuery = (m: CatalogModel, query: string) => {
  const haystack = norm(
    `${m.name} ${m.officialName} ${m.category} ${m.cc ?? ''} ${m.colorNames.join(' ')} ${categoryAliases[m.category] ?? ''}`,
  );
  const compactHaystack = compact(haystack);
  // Cada palavra precisa casar (em qualquer ordem); sem espaço também casa
  // ("shi175", "jet125"), comparando a forma compacta.
  return norm(query).trim().split(/\s+/).filter(Boolean).every((token) => {
    // Sem a última letra casa plural/gênero: "vermelha" acha "Vermelho",
    // "elétricas" acha "Elétrica", "quadriciclos" acha "quadriciclo".
    const stem = token.length >= 5 ? token.slice(0, -1) : token;
    return haystack.includes(token) || haystack.includes(stem)
      || compactHaystack.includes(compact(token));
  });
};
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
  // Uma mesma ficha pode casar com duas palavras-chave; não repetir a linha.
  const unique = [...new Map(found.map((spec) => [spec[0], spec])).values()];
  return (unique.length ? unique : m.specs).slice(0, 5);
};

// Carrossel automático no celular (pedido do dono, 2026-12-28): sem hover,
// quem reproduz as fotos é o card mais visível na tela — só um por vez.
// Cada card touch registra seu .card-visual aqui com a razão de visibilidade;
// o coordenador elege o vencedor, para o anterior (que volta à capa/cor) e
// agenda o novo. Limiar sozinho não basta: dois visuais podem estar 100%
// visíveis ao mesmo tempo numa viewport alta.
type CarouselEntry = {
  ratio: number;
  centerDist: number;
  setActive: (active: boolean) => void;
};
const carouselRegistry = new Map<string, CarouselEntry>();
let activeCarouselId: string | null = null;
let pendingCarouselId: string | null = null;
let pendingCarouselTimer: number | null = null;
const CAROUSEL_START_RATIO = 0.65; // foto ≥65% visível para começar
const CAROUSEL_KEEP_RATIO = 0.5;   // quem roda só para abaixo de 50%…
const CAROUSEL_SWITCH_MARGIN = 0.08; // …ou se outro passar dele por >8%
const CAROUSEL_START_DELAY_MS = 300; // estabilidade antes de começar (rolagem rápida não dispara)

function cancelPendingCarousel() {
  if (pendingCarouselTimer) window.clearTimeout(pendingCarouselTimer);
  pendingCarouselTimer = null;
  pendingCarouselId = null;
}

function recomputeActiveCarousel() {
  let bestId: string | null = null;
  let best: CarouselEntry | null = null;
  for (const [id, entry] of carouselRegistry) {
    if (entry.ratio < CAROUSEL_START_RATIO) continue;
    if (!best || entry.ratio > best.ratio + 0.001
      || (Math.abs(entry.ratio - best.ratio) <= 0.001 && entry.centerDist < best.centerDist)) {
      best = entry;
      bestId = id;
    }
  }
  // Histerese: quem já está rodando mantém o posto enquanto estiver ≥50%
  // visível e nenhum outro estiver claramente mais visível que ele.
  if (activeCarouselId && bestId !== activeCarouselId) {
    const current = carouselRegistry.get(activeCarouselId);
    if (current && current.ratio >= CAROUSEL_KEEP_RATIO
      && (!best || best.ratio - current.ratio < CAROUSEL_SWITCH_MARGIN)) {
      bestId = activeCarouselId;
    }
  }
  if (bestId === activeCarouselId) {
    if (pendingCarouselId && pendingCarouselId !== bestId) cancelPendingCarousel();
    return;
  }
  // O anterior para na hora (volta à capa/cor); o novo espera estabilizar.
  if (activeCarouselId) {
    carouselRegistry.get(activeCarouselId)?.setActive(false);
    activeCarouselId = null;
  }
  if (pendingCarouselId === bestId) return;
  cancelPendingCarousel();
  if (!bestId) return;
  pendingCarouselId = bestId;
  pendingCarouselTimer = window.setTimeout(() => {
    pendingCarouselTimer = null;
    const id = pendingCarouselId;
    pendingCarouselId = null;
    if (id && carouselRegistry.has(id)) {
      activeCarouselId = id;
      carouselRegistry.get(id)?.setActive(true);
    }
  }, CAROUSEL_START_DELAY_MS);
}

function Card({ m, index, total, onInquiry }: { m: CatalogModel; index: number; total: number; onInquiry: (n: string) => void }) {
  const [photo, setPhoto] = useState(m.cover);
  const [slideIdx, setSlideIdx] = useState(-1);
  const [broken, setBroken] = useState<ReadonlySet<string>>(new Set());
  // Carrossel mobile: `mobileActive` = este card é o eleito do coordenador;
  // `colorPinned` = a pessoa escolheu uma cor e ela fica até o card sair de cena.
  const [mobileActive, setMobileActive] = useState(false);
  const [colorPinned, setColorPinned] = useState(false);
  const [autoplayOk, setAutoplayOk] = useState(() =>
    window.matchMedia('(hover: none) and (pointer: coarse)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const timer = useRef<number | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);
  // O nome da cor sai da foto exibida: capa que é foto de cor já mostra o
  // nome, e trocar a foto nunca deixa nome de outra cor na tela.
  const colorName = m.colors.find((c) => c.image === photo)?.name ?? '';
  const slides = useMemo(
    () => m.gallery.filter((g) => g !== photo && !broken.has(g)),
    [photo, m.gallery, broken],
  );
  const stopSlideshow = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    setSlideIdx(-1);
  }, []);
  const startSlideshow = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || slides.length < 2) return;
    stopSlideshow();
    let i = 0;
    const preload = (n: number) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = slides[n % slides.length];
    };
    preload(0); preload(1);
    setSlideIdx(0);
    timer.current = window.setInterval(() => {
      i = (i + 1) % slides.length;
      setSlideIdx(i);
      preload(i + 1);
    }, 1600);
  }, [slides, stopSlideshow]);
  // PC: hover/foco como sempre foi. Celular: quem manda é o coordenador.
  const startHover = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    startSlideshow();
  };
  const stopHover = () => {
    // Toque gera mouseleave sintético; não pode matar o carrossel mobile.
    if (mobileActive) return;
    stopSlideshow();
  };
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);

  // Liga/desliga o modo touch se o aparelho mudar (mouse conectado, girar,
  // "reduzir movimento" ligado no meio da sessão).
  useEffect(() => {
    const coarse = window.matchMedia('(hover: none) and (pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAutoplayOk(coarse.matches && !reduced.matches);
    update();
    coarse.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      coarse.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  // Registra o visual no coordenador e reporta a visibilidade. Sem listener
  // de scroll: IntersectionObserver não briga com a rolagem.
  useEffect(() => {
    if (!autoplayOk || !visualRef.current) {
      setMobileActive(false);
      return;
    }
    const entry: CarouselEntry = {
      ratio: 0,
      centerDist: Number.POSITIVE_INFINITY,
      setActive: setMobileActive,
    };
    carouselRegistry.set(m.slug, entry);
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        entry.ratio = e.intersectionRatio;
        const r = e.boundingClientRect;
        entry.centerDist = Math.hypot(
          r.left + r.width / 2 - window.innerWidth / 2,
          r.top + r.height / 2 - window.innerHeight / 2,
        );
      }
      recomputeActiveCarousel();
    }, { threshold: [0, 0.25, 0.5, 0.65, 0.8, 0.9, 1] });
    observer.observe(visualRef.current);
    return () => {
      observer.disconnect();
      carouselRegistry.delete(m.slug);
      if (activeCarouselId === m.slug) activeCarouselId = null;
      if (pendingCarouselId === m.slug) cancelPendingCarousel();
      setMobileActive(false);
      recomputeActiveCarousel();
    };
  }, [autoplayOk, m.slug]);

  // Eleito (e sem cor fixada pela pessoa) = reproduz; perdeu o posto = para
  // e volta à capa/cor, e a cor fixada é liberada para a próxima vez.
  useEffect(() => {
    if (!mobileActive) setColorPinned(false);
  }, [mobileActive]);
  useEffect(() => {
    if (mobileActive && photo && !colorPinned) startSlideshow();
    else stopSlideshow();
    return () => stopSlideshow();
  }, [mobileActive, photo, colorPinned, startSlideshow, stopSlideshow]);

  // Aba/app em segundo plano: para; ao voltar, retoma se ainda for o eleito.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stopSlideshow();
      else if (mobileActive && photo && !colorPinned) startSlideshow();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [mobileActive, photo, colorPinned, startSlideshow, stopSlideshow]);

  const shown = slideIdx >= 0 && slides[slideIdx] ? slides[slideIdx] : photo;
  const onImgError = () => {
    // Foto fora do ar (hotlink trocado): sai do carrossel; se era a foto
    // principal, volta para a capa e, sem capa, para o gráfico.
    setBroken((prev) => new Set(prev).add(shown));
    if (shown === photo) setPhoto(photo !== m.cover && !broken.has(m.cover) ? m.cover : '');
    else stopSlideshow();
  };
  return (
    <article className="motorcycle-card" data-testid={`card-model-${m.slug}`}>
      <div ref={visualRef} className={`card-visual${photo ? ' has-photo' : ''}`}>
        <div className="visual-head"><span>{m.category}</span><span className="visual-index">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
        {photo ? (
          <Link href={`/moto/${m.slug}`} className="visual-photo" aria-label={`Ver detalhes de ${m.name}`}
            onMouseEnter={startHover} onMouseLeave={stopHover} onFocus={startHover} onBlur={stopHover}>
            <img key={shown} src={shown} alt={`${m.name}${colorName && shown === photo ? ` — ${colorName}` : ''}`}
              loading="lazy" decoding="async" referrerPolicy="no-referrer" draggable={false} onError={onImgError}
              className={`photo-layer ${slideIdx >= 0 && slides[slideIdx] ? 'is-fill' : 'is-contain'} is-in`} />
          </Link>
        ) : (
          <Link href={`/moto/${m.slug}`} className="visual-graphic" aria-label={`Ver detalhes de ${m.name}`}>
            <span className="graphic-ring ring-large" /><span className="graphic-ring ring-small" />
            <span className="graphic-axis" /><span className="graphic-label">{m.cc ?? (m.category === 'Elétrica' ? '⚡' : '—')}{m.cc ? <i>cc</i> : null}</span>
            <span className="graphic-micro">SHINERAY · DR MOTORS</span>
          </Link>
        )}
        <span className="card-category-tag">{m.category}{m.cc ? ` · ${m.cc}cc` : ''}</span>
      </div>
      <div className="card-content">
        <div className="card-title-row">
          <div><p className="card-overline">SHINERAY / {m.category.toUpperCase()}</p>
            <h3><Link href={`/moto/${m.slug}`}>{m.name}</Link></h3></div>
          <Link href={`/moto/${m.slug}`} className="card-arrow" aria-label={`Abrir ${m.name}`}><ArrowUpRight size={18} /></Link>
        </div>
        <ColorDots model={m} active={photo} onPick={(img) => { stopSlideshow(); setPhoto(img); setColorPinned(true); }} />
        {colorName && <p className="card-color-name">{colorName}</p>}
        <dl className="spec-list">
          {highlights(m).map(([k, v]) => <div className="spec-row" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <Link href={`/moto/${m.slug}`} className="gallery-link">Ver ficha técnica completa e fotos</Link>
        {(m.youtubeId || m.video) && (
          <Link href={`/moto/${m.slug}#video`} className="gallery-link video-link"><Play size={15} /> Assistir ao vídeo</Link>
        )}
        <button className="inquiry-link" type="button" onClick={() => onInquiry(m.name)}
          aria-label={`Quero esse! Consultar ${m.name} no WhatsApp`}>
          <WhatsAppIcon size={17} /><span>Quero esse!</span><MoveRight size={17} />
        </button>
      </div>
    </article>
  );
}

function Shell({ children, onInquiry }: { children: ReactNode; onInquiry: (n?: string) => void }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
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
          <InstallApp /><span className="footer-legal">© DR Motors · Shineray</span>
        </div>
      </footer>
    </div>
  );
}

const FILTERS_KEY = 'dr-motors:catalog-filters';
function loadFilters(): { query: string; category: string; range: string } {
  try {
    const saved = JSON.parse(sessionStorage.getItem(FILTERS_KEY) ?? 'null');
    if (saved && typeof saved === 'object') {
      return {
        query: typeof saved.query === 'string' ? saved.query : '',
        category: categories.includes(saved.category) ? saved.category : 'all',
        range: ccRanges.some((r) => r.id === saved.range) ? saved.range : 'all',
      };
    }
  } catch { /* sessionStorage indisponível: começa sem filtro */ }
  return { query: '', category: 'all', range: 'all' };
}

function Home({ onInquiry }: { onInquiry: (n?: string) => void }) {
  // Voltar do detalhe mantém busca/filtros que a pessoa tinha escolhido.
  const [initial] = useState(loadFilters);
  const [query, setQuery] = useState(initial.query);
  const [category, setCategory] = useState(initial.category);
  const [range, setRange] = useState(initial.range);
  useEffect(() => {
    try { sessionStorage.setItem(FILTERS_KEY, JSON.stringify({ query, category, range })); } catch { /* ignora */ }
  }, [query, category, range]);
  const visible = useMemo(() => catalog.filter((m) =>
    (category === 'all' || m.category === category) && inRange(m, range) &&
    (!query.trim() || matchesQuery(m, query))),
  [query, category, range]);
  const clear = () => { setQuery(''); setCategory('all'); setRange('all'); };
  // Categoria e cilindrada não podem se anular (ex.: Elétrica + 125cc = vazio):
  // escolher um lado incompatível limpa o outro.
  const pickCategory = (c: string) => {
    setCategory(c);
    if (c === 'Elétrica' && range !== 'all' && range !== 'eletrica') setRange('all');
    if (c !== 'all' && c !== 'Elétrica' && range === 'eletrica') setRange('all');
  };
  const pickRange = (r: string) => {
    setRange(r);
    if (r === 'eletrica' && category !== 'all' && category !== 'Elétrica') setCategory('all');
    if (r !== 'all' && r !== 'eletrica' && category === 'Elétrica') setCategory('all');
  };

  return (
    <main id="conteudo">
      <section className="hero">
        <HeroBackground />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Concessionária autorizada Shineray</p>
            <h1>Seu próximo<br /><span>caminho começa</span><br />aqui.</h1>
            <p className="hero-description">Linha completa Shineray e SBM: {catalog.length} modelos, do ciclomotor à 600, elétricas e quadriciclos. Toque num modelo e veja fotos, cores e a ficha técnica completa.</p>
            <a className="hero-cta" href="#catalogo">Explorar modelos <ArrowDown size={17} /></a>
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
            <Search size={16} aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar modelo… ex.: SHI 175, Jet, SBM, elétrica" aria-label="Buscar modelo"
              autoComplete="off" enterKeyHint="search" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Limpar busca">✕</button>}
          </label>
          <p className="results-count" aria-live="polite"><strong>{visible.length}</strong> {visible.length === 1 ? 'modelo' : 'modelos'}</p>
        </div>
        <div className="filter-row">
          <div className="filter-label"><span>Categoria</span><span className="filter-label-mark">↘</span></div>
          <div className="filters" role="group" aria-label="Filtrar por categoria">
            {['all', ...categories].map((c) => (
              <button key={c} type="button" className={`filter-button${category === c ? ' is-active' : ''}`}
                onClick={() => pickCategory(c)} aria-pressed={category === c}>{c === 'all' ? 'Todas' : c}</button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <div className="filter-label"><span>Cilindrada</span><span className="filter-label-mark">↘</span></div>
          <div className="filters" role="group" aria-label="Filtrar por cilindrada">
            {ccRanges.map((r) => (
              <button key={r.id} type="button" className={`filter-button${range === r.id ? ' is-active' : ''}`}
                onClick={() => pickRange(r.id)} aria-pressed={range === r.id}>{r.label}</button>
            ))}
          </div>
        </div>

        <div className="motorcycle-grid">
          {visible.map((m, i) => <Card key={m.slug} m={m} index={i} total={visible.length} onInquiry={onInquiry} />)}
          {visible.length === 0 && (
            <div className="empty-results"><p>Nenhum modelo encontrado com esses filtros.</p>
              <button type="button" onClick={clear}>Limpar filtros e ver todos</button></div>
          )}
        </div>
        <p className="catalog-note">Fotos e especificações como referência. Consulte a equipe DR Motors para condições e disponibilidade.</p>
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

// Botão "voltar ao topo" (pedido do dono, 2026-12-27): fixo no canto
// inferior direito em todas as páginas, preto com setinha para cima.
// Aparece ao rolar para baixo e some ao voltar ao topo; só serve para
// levar ao topo da página.
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setVisible(window.scrollY > 400);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      aria-label="Voltar ao topo"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, left: 0, behavior: reduced ? 'auto' : 'smooth' });
      }}
    >
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  );
}

function Router() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryLoaded, setInquiryLoaded] = useState(false);
  const [inquiryModel, setInquiryModel] = useState<string | undefined>();
  const openInquiry = (model?: string) => {
    setInquiryModel(model);
    setInquiryLoaded(true);
    setInquiryOpen(true);
  };
  return (
    <RoutedErrorBoundary>
      <Shell onInquiry={openInquiry}>
        <Switch>
          <Route path="/">{() => <Home onInquiry={openInquiry} />}</Route>
          <Route path="/moto/:slug">{() => <DetailPage onInquiry={openInquiry} />}</Route>
          <Route component={NotFound} />
        </Switch>
      </Shell>
      <BackToTop />
      {inquiryLoaded && (
        <Suspense fallback={null}>
          <InquiryDialog open={inquiryOpen} initialModel={inquiryModel}
            models={catalog.map((m) => m.name)} onOpenChange={setInquiryOpen} />
        </Suspense>
      )}
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const firstRender = useRef(true);
  const fromPopState = useRef(false);
  useEffect(() => {
    const onPop = () => { fromPopState.current = true; };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useLayoutEffect(() => {
    // Navegação por clique: âncora rola até a seção (ex.: voltar ao catálogo,
    // assistir ao vídeo), senão a página nova começa do topo — na hora, antes
    // da pintura e sem animação, senão a rolagem suave + o crescimento da
    // página ao carregar as fotos jogava o detalhe pro final. Botão voltar
    // do navegador mantém a restauração de rolagem dele; o 1º carregamento
    // também.
    const hash = window.location.hash;
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else if (!firstRender.current && !fromPopState.current) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      // Reforço no quadro seguinte, caso o layout ainda esteja assentando.
      requestAnimationFrame(() =>
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }));
    }
    firstRender.current = false;
    fromPopState.current = false;
  }, [location]);
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}

export default App;
