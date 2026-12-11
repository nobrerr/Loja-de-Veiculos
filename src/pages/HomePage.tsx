import {ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Sparkles} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {VehicleCard} from '../components/VehicleCard';
import {VehicleVisualStage} from '../components/VehicleVisualStage';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
import {
  CATEGORY_SHOWCASE,
  DEALERSHIP_INFO,
  MARCAS_DISPONIVEIS,
  NEWS_UPDATES,
  VEHICLES,
} from '../data/vehicles';
import {AppRoute, VehicleCategorySlug} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {formatBRL, formatKm} from '../utils/format';

interface HomePageProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const CATEGORY_PHOTOS: Record<Exclude<VehicleCategorySlug, 'todas'>, string> = {
  superesportivos: EDITORIAL_ASSETS.ferrariSf90,
  esportivos: EDITORIAL_ASSETS.porscheGt3,
  'suvs-de-luxo': EDITORIAL_ASSETS.rangeRover,
  'sedas-premium': EDITORIAL_ASSETS.rollsRoyceSpectre,
  eletricos: EDITORIAL_ASSETS.audiEtron,
  hibridos: EDITORIAL_ASSETS.lamborghiniRevuelto,
};

const INTERACTIVE_STYLES = [
  {
    id: 'pista',
    label: 'Pista & Precisão',
    categoria: 'superesportivos' as Exclude<VehicleCategorySlug, 'todas'>,
    metric: '1.015 cv',
    metricLabel: 'Potência de pico no acervo',
    resumo:
      'Chassi leve em carbono, resposta imediata e aerodinâmica ativa para condução visceral.',
    vehicleSlug: 'porsche-911-gt3-2025',
  },
  {
    id: 'executivo',
    label: 'Presença Executiva',
    categoria: 'suvs-de-luxo' as Exclude<VehicleCategorySlug, 'todas'>,
    metric: 'III-A',
    metricLabel: 'Blindagem certificada disponível',
    resumo:
      'Isolamento acústico de primeira classe com proteção balística leve e acabamento artesanal.',
    vehicleSlug: 'land-rover-range-rover-autobiography-2025',
  },
  {
    id: 'gt',
    label: 'Grand Touring',
    categoria: 'esportivos' as Exclude<VehicleCategorySlug, 'todas'>,
    metric: '325 km/h',
    metricLabel: 'Velocidade máxima registrada',
    resumo:
      'Equilíbrio entre elegância britânica ou alemã e fôlego biturbo para longas travessias.',
    vehicleSlug: 'bentley-continental-gt-2025',
  },
  {
    id: 'eletrico',
    label: 'Propulsão Elétrica',
    categoria: 'eletricos' as Exclude<VehicleCategorySlug, 'todas'>,
    metric: '2,5 s',
    metricLabel: 'Aceleração 0–100 km/h instantânea',
    resumo:
      'Silêncio absoluto em alta voltagem com torque imediato e arquitetura regenerativa.',
    vehicleSlug: 'audi-rs-e-tron-gt-2025',
  },
] as const;

export function HomePage({
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onNavigate,
}: HomePageProps) {
  const carouselVehicles = VEHICLES.filter((v) => v.destaqueHero && v.imagemPrincipal);
  const slides = carouselVehicles.length > 0 ? carouselVehicles : VEHICLES.slice(0, 5);

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeStyleId, setActiveStyleId] = useState<string>(INTERACTIVE_STYLES[0].id);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const currentHero = slides[slideIndex] || slides[0];
  const activeStyle =
    INTERACTIVE_STYLES.find((s) => s.id === activeStyleId) || INTERACTIVE_STYLES[0];

  const featuredLead =
    VEHICLES.find((v) => v.slug === 'ferrari-sf90-stradale-2024') || VEHICLES[0];

  const featuredGrid = [
    VEHICLES.find((v) => v.slug === 'lamborghini-revuelto-2025') || VEHICLES[1],
    VEHICLES.find((v) => v.slug === 'rolls-royce-spectre-2025') || VEHICLES[2],
    VEHICLES.find((v) => v.slug === 'mclaren-750s-2025') || VEHICLES[3],
  ];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div>
      {/* 1. BANNER CINEMATOGRÁFICO TELA INTEIRA COM CARROSSEL */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#101114] pt-20 text-[#F5F5F5]"
      >
        {/* Full-bleed Hero Vehicle Photography */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHero.id}
              initial={{opacity: 0.35, scale: 1.03}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0.35}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="h-full w-full"
            >
              <VehicleVisualStage vehicle={currentHero} priority />
            </motion.div>
          </AnimatePresence>
          {/* Contrast scrim for crisp readability across bright/dark image frames */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/55 to-[#101114]/50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101114]/85 via-[#101114]/35 to-transparent"
          />
        </div>

        {/* Hero Asymmetric Overlay Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-10 sm:px-8 lg:pb-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* Left Expressive Headline */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Modern Performance · São Paulo
              </p>
              <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold tracking-tight text-[#F5F5F5] [text-wrap:balance] sm:text-6xl lg:text-7xl lg:leading-[0.98]">
                Extraordinário por natureza
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                Superesportivos, blindados executivos e séries de coleção com consultoria inteligente e busca personalizada.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="inline-flex items-center gap-2 bg-[#C5F542] px-7 py-4 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap cursor-pointer"
                >
                  Explore nossa coleção
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_interest_form', {origin: 'hero_home'})}
                  className="inline-flex items-center gap-2 border border-[#F5F5F5]/40 bg-[#101114]/70 px-7 py-4 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase backdrop-blur-sm transition-colors hover:border-[#C5F542] hover:text-[#C5F542] whitespace-nowrap"
                >
                  Encontre meu veículo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Active Carousel Vehicle Spotlight Panel */}
            <div className="border border-[#20232A] bg-[#101114]/90 p-6 backdrop-blur-md lg:col-span-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#20232A] pb-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C5F542] uppercase">
                    {currentHero.demonstrativo
                      ? 'Destaque Demonstrativo'
                      : 'Pronta Entrega'}
                  </span>
                  <p className="mt-0.5 text-xs text-[#B4BAC4]">
                    {currentHero.marca} · {currentHero.anoModelo}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Veículo anterior no carrossel"
                    className="flex h-9 w-9 items-center justify-center border border-[#20232A] bg-[#20232A]/60 text-[#F5F5F5] transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próximo veículo no carrossel"
                    className="flex h-9 w-9 items-center justify-center border border-[#20232A] bg-[#20232A]/60 text-[#F5F5F5] transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
                  {currentHero.modelo}
                </h2>
                <span className="font-condensed text-2xl font-bold text-[#F5F5F5] shrink-0">
                  {formatBRL(currentHero.preco)}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[#20232A] py-3">
                <div>
                  <span className="block text-[10px] tracking-wider text-[#B4BAC4] uppercase">
                    Ano
                  </span>
                  <span className="font-condensed text-lg font-semibold text-[#F5F5F5]">
                    {currentHero.ano}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-wider text-[#B4BAC4] uppercase">
                    Hodômetro
                  </span>
                  <span className="font-condensed text-lg font-semibold text-[#F5F5F5]">
                    {formatKm(currentHero.quilometragem)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-wider text-[#B4BAC4] uppercase">
                    Potência
                  </span>
                  <span className="font-condensed text-lg font-semibold text-[#C5F542]">
                    {currentHero.especificacoes.potencia.split(' a ')[0]}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex flex-1 gap-1.5">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIndex(index)}
                      aria-label={`Selecionar ${slide.marca} ${slide.modelo}`}
                      className={`h-1 flex-1 transition-colors cursor-pointer ${
                        index === slideIndex ? 'bg-[#C5F542]' : 'bg-[#20232A] hover:bg-[#B4BAC4]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'vehicle', slug: currentHero.slug})}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:text-[#C5F542] whitespace-nowrap cursor-pointer"
                >
                  Ver ficha
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO CLARA (#F5F5F5): COLEÇÕES POR ESTILO & NAVEGAÇÃO POR MARCAS */}
      <motion.section
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.08}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="bg-[#F5F5F5] text-[#101114]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Asymmetric Left Column: Editorial Intro + 12 Brands */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#20232A]/70 uppercase">
                Portfólio & Origem
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#101114] [text-wrap:balance] sm:text-5xl">
                Engenharia sem concessões em {MARCAS_DISPONIVEIS.length} casas automotivas.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#20232A]/80">
                Selecione diretamente um fabricante para explorar os exemplares disponíveis e demonstrativos no catálogo.
              </p>

              {/* Brand Selector Grid */}
              <div className="mt-8 grid grid-cols-2 gap-px border border-[#B4BAC4]/50 bg-[#B4BAC4]/50 sm:grid-cols-3 lg:grid-cols-2">
                {MARCAS_DISPONIVEIS.map((marca) => {
                  const count = VEHICLES.filter((v) => v.marca === marca).length;
                  return (
                    <button
                      key={marca}
                      type="button"
                      onClick={() => onNavigate({page: 'catalog', initialBrand: marca})}
                      className="group flex items-center justify-between bg-white px-4 py-3.5 text-left transition-colors hover:bg-[#101114] hover:text-[#F5F5F5] cursor-pointer"
                    >
                      <span className="font-display text-sm font-semibold tracking-tight">
                        {marca}
                      </span>
                      <span className="font-condensed text-base font-semibold text-[#20232A]/60 group-hover:text-[#C5F542]">
                        {String(count).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Right Column: Visual Collections by Category & Style */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-end justify-between border-b border-[#B4BAC4]/45 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#20232A]/65 uppercase">
                    Coleções por Estilo
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#101114]">
                    Escolha sua arquitetura
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="text-xs font-semibold tracking-wider text-[#101114] uppercase underline-offset-4 hover:underline cursor-pointer"
                >
                  Ver todas →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CATEGORY_SHOWCASE.map((cat, idx) => {
                  const count = VEHICLES.filter((v) =>
                    v.categoriasNavegacao.includes(cat.slug)
                  ).length;
                  const photoSrc = CATEGORY_PHOTOS[cat.slug];
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => {
                        trackEvent('filter_category', {category: cat.slug, origin: 'home'});
                        onNavigate({page: 'catalog', initialCategory: cat.slug});
                      }}
                      className={`group relative overflow-hidden border border-[#B4BAC4]/40 bg-[#101114] text-left cursor-pointer ${
                        idx === 0 || idx === 5 ? 'sm:col-span-2 aspect-[21/9]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={photoSrc}
                        alt={cat.titulo}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover opacity-80 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/35 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                        <div>
                          <p className="font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                            {cat.titulo}
                          </p>
                          <p className="mt-0.5 text-xs text-[#B4BAC4]">{cat.subtitulo}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 pl-4">
                          <span className="font-condensed text-2xl font-bold text-[#C5F542]">
                            {String(count).padStart(2, '0')}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#F5F5F5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. SEÇÃO ESCURA (#101114): COMPOSIÇÃO ASSIMÉTRICA & VITRINE DE DESTAQUES */}
      <motion.section
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.08}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="bg-[#101114] text-[#F5F5F5]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 border-b border-[#20232A] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                Vitrine Selecionada
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
                Ícones em evidência
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:text-[#C5F542] whitespace-nowrap cursor-pointer"
            >
              Ver todos os {VEHICLES.length} veículos
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Lead Asymmetric Spotlight */}
          <div className="mt-10 grid grid-cols-1 items-stretch border border-[#20232A] bg-[#20232A] lg:grid-cols-12">
            <div
              onClick={() => onNavigate({page: 'vehicle', slug: featuredLead.slug})}
              className="relative aspect-[16/10] overflow-hidden bg-[#101114] lg:col-span-7 lg:aspect-auto lg:min-h-[420px] cursor-pointer"
            >
              <VehicleVisualStage
                vehicle={featuredLead}
                className="transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C5F542] uppercase">
                  {featuredLead.marca} · Flagship Híbrido
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                  {featuredLead.modelo}
                </h3>
                <p className="mt-1 text-sm text-[#B4BAC4]">{featuredLead.versao}</p>
                <p className="mt-5 text-sm leading-relaxed text-[#B4BAC4]">
                  {featuredLead.resumo}
                </p>

                <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#101114] py-4">
                  <div>
                    <span className="block text-[10px] tracking-wider text-[#B4BAC4] uppercase">
                      Potência
                    </span>
                    <span className="font-condensed text-2xl font-bold text-[#F5F5F5]">
                      1.000 cv
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-wider text-[#B4BAC4] uppercase">
                      0–100 km/h
                    </span>
                    <span className="font-condensed text-2xl font-bold text-[#C5F542]">
                      2,5 s
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] tracking-wider text-[#B4BAC4] uppercase">
                      Máxima
                    </span>
                    <span className="font-condensed text-2xl font-bold text-[#F5F5F5]">
                      340 km/h
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] text-[#B4BAC4]">Valor demonstrativo</span>
                  <span className="font-condensed text-3xl font-bold text-[#F5F5F5]">
                    {formatBRL(featuredLead.preco)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'vehicle', slug: featuredLead.slug})}
                  className="inline-flex items-center gap-2 bg-[#C5F542] px-6 py-3 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] cursor-pointer"
                >
                  Explorar exemplar
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Supporting 3-Card Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredGrid.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={(slug) => onNavigate({page: 'vehicle', slug})}
                isFavorite={isFavorite(vehicle.id)}
                onToggleFavorite={onToggleFavorite}
                isCompared={isCompared(vehicle.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. SEÇÃO CLARA (#F5F5F5): DESTAQUE INTERATIVO PARA CONSULTA AUTOMOTIVA */}
      <motion.section
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.08}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="bg-[#F5F5F5] text-[#101114]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch border border-[#B4BAC4]/50 bg-white lg:grid-cols-12">
            {/* Left Interactive Style Selector */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#20232A]/75 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#101114]" />
                  Consulta Automotiva Inteligente
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#101114] [text-wrap:balance] sm:text-5xl">
                  Descubra o seu estilo automotivo
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#20232A]/80 sm:text-base">
                  Selecione um perfil de condução para explorar o DNA correspondente ou inicie nossa consulta em 5 etapas para recomendações precisas.
                </p>

                {/* Interactive Mood Tabs */}
                <div className="mt-7 grid grid-cols-2 gap-2">
                  {INTERACTIVE_STYLES.map((item) => {
                    const active = item.id === activeStyleId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveStyleId(item.id)}
                        className={`px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#101114] text-[#C5F542]'
                            : 'border border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Live Style Readout */}
                <div className="mt-6 border-t border-[#F5F5F5] pt-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-condensed text-5xl font-bold text-[#101114]">
                      {activeStyle.metric}
                    </span>
                    <span className="text-xs font-medium text-[#20232A]/70">
                      {activeStyle.metricLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#20232A]/85">
                    {activeStyle.resumo}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'consultant'})}
                  className="inline-flex items-center gap-2 bg-[#101114] px-6 py-3.5 text-xs font-bold tracking-wider text-[#C5F542] uppercase transition-colors hover:bg-[#20232A] cursor-pointer"
                >
                  Iniciar Consulta Completa
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({page: 'catalog', initialCategory: activeStyle.categoria})
                  }
                  className="inline-flex items-center gap-2 border border-[#101114] px-5 py-3.5 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#101114] hover:text-[#F5F5F5] cursor-pointer"
                >
                  Filtrar categoria
                </button>
              </div>
            </div>

            {/* Right Large Track Photography */}
            <div className="relative min-h-[340px] overflow-hidden bg-[#101114] lg:col-span-6 lg:min-h-[520px]">
              <img
                src={EDITORIAL_ASSETS.trackSilhouette}
                alt="Superesportivo em pista sob luz crepuscular"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101114]/85 via-transparent to-transparent"
              />
              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4 text-[#F5F5F5]">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#C5F542] uppercase">
                    Seleção Recomendada
                  </span>
                  <p className="mt-0.5 font-display text-xl font-bold">
                    {activeStyle.label}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'vehicle', slug: activeStyle.vehicleSlug})}
                  className="border border-[#F5F5F5]/40 bg-[#101114]/75 px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
                >
                  Ver referência →
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. SEÇÃO ESCURA (#20232A / #101114): CURADORIA PERSONALIZADA & NOVIDADES */}
      <motion.section
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.08}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="bg-[#20232A] text-[#F5F5F5]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
          {/* Asymmetric Showroom Curation Block */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="relative aspect-[16/9] overflow-hidden border border-[#101114] bg-[#101114] lg:col-span-7">
              <img
                src={EDITORIAL_ASSETS.showroom}
                alt="Galeria arquitetônica da Vértice Motors"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                Curadoria Privada
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] [text-wrap:balance] sm:text-5xl">
                Seu desejo. Nossa curadoria.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                Atendemos tanto clientes que desejam unidades disponíveis para entrega imediata quanto colecionadores em busca de configurações específicas fora do catálogo.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_interest_form', {origin: 'home_curadoria'})}
                  className="inline-flex items-center gap-2 bg-[#C5F542] px-6 py-3.5 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'curation'})}
                  className="inline-flex items-center gap-2 border border-[#B4BAC4]/45 px-5 py-3.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#F5F5F5] cursor-pointer"
                >
                  Como funciona
                </button>
              </div>
              <p className="mt-4 text-xs text-[#B4BAC4]/80">
                No formulário, selecione outro modelo caso a configuração procurada não conste na lista suspensa.
              </p>
            </div>
          </div>

          {/* Editorial News Preview Row */}
          <div className="mt-16 border-t border-[#101114] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#B4BAC4] uppercase">
                  Editorial & Mercado
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                  Novidades e Lançamentos
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({page: 'news'})}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#C5F542] uppercase hover:underline cursor-pointer"
              >
                Abrir revista digital completa
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-px border border-[#101114] bg-[#101114] md:grid-cols-3">
              {NEWS_UPDATES.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between bg-[#101114] p-7 transition-colors hover:bg-[#101114]/80"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[#B4BAC4]">
                      <span className="font-semibold text-[#C5F542]">{item.categoria}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.data}</span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-bold leading-snug text-[#F5F5F5]">
                      {item.titulo}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#B4BAC4]">{item.resumo}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-4 border-t border-[#20232A] pt-4 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => onNavigate({page: 'news'})}
                      className="text-[#F5F5F5] hover:text-[#C5F542] cursor-pointer"
                    >
                      Ler matéria →
                    </button>
                    {item.vehicleSlug && (
                      <button
                        type="button"
                        onClick={() => onNavigate({page: 'vehicle', slug: item.vehicleSlug!})}
                        className="text-[#B4BAC4] hover:text-[#F5F5F5] cursor-pointer"
                      >
                        Ver exemplar
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
