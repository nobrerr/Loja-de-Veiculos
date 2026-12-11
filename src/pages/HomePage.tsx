import {ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {VehicleCard} from '../components/VehicleCard';
import {VehicleVisualStage} from '../components/VehicleVisualStage';
import {
  CATEGORY_SHOWCASE,
  DEALERSHIP_INFO,
  MARCAS_DISPONIVEIS,
  NEWS_UPDATES,
  NewsEditorialItem,
  VEHICLES,
} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl, formatBRL, formatKm} from '../utils/format';

interface HomePageProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onNavigate,
}: HomePageProps) {
  const carouselVehicles = VEHICLES.filter((v) => v.destaqueHero && v.imagemPrincipal);
  const slides = carouselVehicles.length > 0 ? carouselVehicles : VEHICLES.slice(0, 4);

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeNews, setActiveNews] = useState<NewsEditorialItem | null>(null);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const currentHero = slides[slideIndex] || slides[0];
  const featuredVehicles = [
    VEHICLES.find((v) => v.slug === 'porsche-911-gt3-2025') || VEHICLES[0],
    VEHICLES.find((v) => v.slug === 'ferrari-sf90-stradale-2024') || VEHICLES[6],
    VEHICLES.find((v) => v.slug === 'lamborghini-revuelto-2025') || VEHICLES[11],
    VEHICLES.find((v) => v.slug === 'rolls-royce-spectre-2025') || VEHICLES[20],
    VEHICLES.find((v) => v.slug === 'bentley-continental-gt-2025') || VEHICLES[24],
    VEHICLES.find((v) => v.slug === 'mclaren-750s-2025') || VEHICLES[27],
  ];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div>
      {/* 1. Banner Cinematográfico com Carrossel de Veículos em Destaque */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden bg-zinc-950 text-white"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Editorial Copy + Active Carousel Metadata */}
            <div className="flex flex-col justify-between px-4 py-12 sm:px-8 lg:col-span-5 lg:py-16">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-zinc-400 uppercase">
                  Vértice Motors · Multimarcas de Luxo
                </p>
                <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  Extraordinário por natureza
                </h1>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Coleção multimarcas de alto padrão com consulta automotiva inteligente, catálogo demonstrativo ampliado e curadoria personalizada sob medida.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'catalog'})}
                    className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap cursor-pointer"
                  >
                    Explore nossa coleção
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={DEALERSHIP_INFO.googleFormsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('click_interest_form', {origin: 'hero_home'})}
                    className="inline-flex items-center gap-2 border border-zinc-500 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-zinc-900 whitespace-nowrap"
                  >
                    Encontre meu veículo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'consultant'})}
                    className="underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
                  >
                    Consulta automotiva inteligente
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'financing'})}
                    className="underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
                  >
                    Simulador de financiamento
                  </button>
                </div>
              </div>

              {/* Active Carousel Vehicle Metadata Card */}
              <div className="mt-10 border-t border-zinc-800 pt-6">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="tracking-wider uppercase">
                    {currentHero.demonstrativo
                      ? 'Destaque Demonstrativo'
                      : 'Destaque à Pronta Entrega'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Veículo anterior no carrossel"
                      className="flex h-8 w-8 items-center justify-center border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próximo veículo no carrossel"
                      className="flex h-8 w-8 items-center justify-center border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
                      {currentHero.marca} · {currentHero.anoModelo} ·{' '}
                      {formatKm(currentHero.quilometragem)}
                    </p>
                    <p className="mt-1 font-display text-2xl font-medium text-white">
                      {currentHero.modelo}
                    </p>
                    <p className="mt-0.5 font-mono text-base text-zinc-200 tabular-nums">
                      {formatBRL(currentHero.preco)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'vehicle', slug: currentHero.slug})}
                    className="border border-zinc-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-zinc-900 whitespace-nowrap cursor-pointer"
                  >
                    Ver Detalhes
                  </button>
                </div>

                {/* Progress Indicator Bars */}
                <div className="mt-4 flex gap-1.5">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIndex(index)}
                      aria-label={`Selecionar ${slide.marca} ${slide.modelo}`}
                      className={`h-1 flex-1 transition-colors cursor-pointer ${
                        index === slideIndex ? 'bg-white' : 'bg-zinc-800 hover:bg-zinc-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Carousel Photography Column */}
            <div className="relative min-h-[300px] overflow-hidden bg-zinc-900 sm:min-h-[420px] lg:col-span-7 lg:min-h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHero.id}
                  initial={{opacity: 0.4, scale: 1.02}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0.4}}
                  transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                  className="h-full w-full cursor-pointer"
                  onClick={() => onNavigate({page: 'vehicle', slug: currentHero.slug})}
                >
                  <VehicleVisualStage vehicle={currentHero} priority />
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950/70 via-transparent to-transparent lg:from-zinc-950/80 lg:via-zinc-950/15"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Pillars Strip */}
        <div className="border-t border-zinc-800 bg-zinc-950">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-zinc-800 px-4 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="py-5 pr-4">
              <p className="font-mono text-sm font-medium text-white tabular-nums">
                {VEHICLES.length} Veículos
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Catálogo multimarcas entre pronta entrega e demonstração
              </p>
            </div>
            <div className="py-5 pl-4 lg:px-6">
              <p className="font-mono text-sm font-medium text-white tabular-nums">
                {MARCAS_DISPONIVEIS.length} Marcas
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Ferrari, Lamborghini, Porsche, Rolls-Royce, Bentley e mais
              </p>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <p className="font-mono text-sm font-medium text-white tabular-nums">
                Consultor & Comparador
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Recomendação inteligente e análise técnica lado a lado
              </p>
            </div>
            <div className="py-5 pl-4">
              <p className="font-mono text-sm font-medium text-white tabular-nums">
                Busca Personalizada
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Captação sob encomenda para configurações exclusivas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Navegação Visual por Marcas */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.1}}
        transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
        className="border-b border-zinc-200 bg-white"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Portfólio Multimarcas
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-zinc-950">
                Navegue por marca
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="text-xs font-medium text-zinc-700 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline whitespace-nowrap cursor-pointer"
            >
              Ver todas as marcas ({MARCAS_DISPONIVEIS.length})
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-px border border-zinc-200 bg-zinc-200 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {MARCAS_DISPONIVEIS.map((marca) => {
              const count = VEHICLES.filter((v) => v.marca === marca).length;
              return (
                <button
                  key={marca}
                  type="button"
                  onClick={() => onNavigate({page: 'catalog', initialBrand: marca})}
                  className="group flex flex-col justify-between bg-zinc-50 p-5 text-left transition-colors duration-200 hover:bg-zinc-950 hover:text-white cursor-pointer"
                >
                  <span className="font-display text-base font-semibold tracking-tight">
                    {marca}
                  </span>
                  <span className="mt-3 flex items-center justify-between font-mono text-[11px] text-zinc-500 tabular-nums group-hover:text-zinc-300">
                    <span>
                      {count} {count === 1 ? 'modelo' : 'modelos'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 3. Navegação por Categorias */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.1}}
        transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
        className="border-b border-zinc-200 bg-zinc-50"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Segmentos
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-zinc-950">
                Navegue por categoria
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="text-xs font-medium text-zinc-700 underline-offset-4 transition-colors hover:text-zinc-950 hover:underline whitespace-nowrap cursor-pointer"
            >
              Ver todo o catálogo
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-px border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_SHOWCASE.map((cat) => {
              const count = VEHICLES.filter((v) =>
                v.categoriasNavegacao.includes(cat.slug)
              ).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    trackEvent('filter_category', {category: cat.slug, origin: 'home'});
                    onNavigate({page: 'catalog', initialCategory: cat.slug});
                  }}
                  className="group flex items-center justify-between bg-white p-6 text-left transition-colors duration-200 hover:bg-zinc-950 hover:text-white cursor-pointer"
                >
                  <div>
                    <p className="font-display text-xl font-semibold">{cat.titulo}</p>
                    <p className="mt-1 text-xs text-zinc-500 transition-colors group-hover:text-zinc-300">
                      {cat.subtitulo}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 pl-4">
                    <span className="font-mono text-xs text-zinc-400 tabular-nums group-hover:text-zinc-200">
                      {String(count).padStart(2, '0')}
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 4. Veículos em Destaque */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.08}}
        transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
        className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
              Seleção do Acervo
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Destaques da Coleção
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({page: 'catalog'})}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 transition-colors hover:text-zinc-600 whitespace-nowrap cursor-pointer"
          >
            Ver todos os {VEHICLES.length} veículos
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredVehicles.map((vehicle) => (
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
      </motion.section>

      {/* 5. Destaque para Consulta Automotiva Inteligente & Busca Personalizada */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.1}}
        transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
        className="bg-zinc-950 text-white"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
                Inteligência & Curadoria
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Seu desejo. Nossa curadoria.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                Utilize nossa consulta automotiva inteligente para descobrir o modelo mais compatível com seu perfil no catálogo de {VEHICLES.length} veículos, ou solicite nossa busca personalizada para localizar configurações específicas fora do estoque atual.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'consultant'})}
                  className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap cursor-pointer"
                >
                  Descubra seu próximo veículo
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_interest_form', {origin: 'home_curadoria'})}
                  className="inline-flex items-center gap-2 border border-zinc-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white whitespace-nowrap"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:col-span-6">
              <button
                type="button"
                onClick={() => onNavigate({page: 'curation'})}
                className="flex flex-col justify-between bg-zinc-950 p-7 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-400">01 · Curadoria Sob Medida</p>
                  <h3 className="mt-3 font-display text-xl font-medium text-white">
                    Captação Exclusiva
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Localização de Ferrari, Rolls-Royce, Bentley, McLaren e séries especiais fora do acervo.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  Conhecer curadoria <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({page: 'sell'})}
                className="flex flex-col justify-between bg-zinc-950 p-7 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-400">02 · Venda & Consignação</p>
                  <h3 className="mt-3 font-display text-xl font-medium text-white">
                    Venda seu veículo
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Atendimento personalizado e avaliação presencial para automóveis de alto padrão.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  Solicitar atendimento <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({page: 'compare'})}
                className="flex flex-col justify-between bg-zinc-950 p-7 text-left transition-colors hover:bg-zinc-900 cursor-pointer"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-400">03 · Análise Técnica</p>
                  <h3 className="mt-3 font-display text-xl font-medium text-white">
                    Comparador de Veículos
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Compare até 3 modelos simultaneamente em ficha técnica, desempenho e dimensões.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  Abrir comparador <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <a
                href={buildWhatsAppUrl('Olá! Gostaria de agendar um atendimento exclusivo na Vértice Motors.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'home_bento'})}
                className="flex flex-col justify-between bg-zinc-950 p-7 text-left transition-colors hover:bg-zinc-900"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-400">04 · Atendimento Exclusivo</p>
                  <h3 className="mt-3 font-display text-xl font-medium text-white">
                    Concierge WhatsApp
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Converse diretamente com um especialista para visita privada nos Jardins.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Conversar agora
                </span>
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 6. Novidades e Lançamentos */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.1}}
        transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
        className="border-t border-zinc-200 bg-white"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Jornal & Atualizações
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-zinc-950">
                Novidades e Lançamentos
              </h2>
            </div>
            <p className="text-xs text-zinc-500">
              Conteúdo demonstrativo de mercado e futuras atualizações do catálogo
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS_UPDATES.map((item) => {
              const isExpanded = activeNews?.id === item.id;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border border-zinc-200 bg-zinc-50 p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="font-semibold text-zinc-800">{item.categoria}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.data}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-zinc-950">
                      {item.titulo}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{item.resumo}</p>
                    {isExpanded && (
                      <p className="mt-3 border-t border-zinc-200 pt-3 text-xs leading-relaxed text-zinc-700">
                        {item.detalhe}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-zinc-200 pt-4 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setActiveNews(isExpanded ? null : item)}
                      className="text-zinc-950 underline-offset-4 hover:underline cursor-pointer"
                    >
                      {isExpanded ? 'Recolher nota' : 'Ler nota completa'}
                    </button>
                    {item.vehicleSlug && (
                      <button
                        type="button"
                        onClick={() => onNavigate({page: 'vehicle', slug: item.vehicleSlug!})}
                        className="inline-flex items-center gap-1 text-zinc-700 hover:text-zinc-950 cursor-pointer"
                      >
                        Ver veículo <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
