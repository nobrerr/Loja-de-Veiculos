import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  MessageCircle,
  Scale,
  Share2,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {FinancingSimulator} from '../components/FinancingSimulator';
import {VehicleBlueprint} from '../components/VehicleBlueprint';
import {VehicleCard} from '../components/VehicleCard';
import {VehicleVisualStage} from '../components/VehicleVisualStage';
import {DEALERSHIP_INFO, VEHICLES, Vehicle} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {
  buildWhatsAppUrl,
  calculateFinancing,
  formatBRL,
  formatBRLDetailed,
  formatKm,
} from '../utils/format';

interface VehicleDetailPageProps {
  slug: string;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  compareCount: number;
  onNavigate: (route: AppRoute) => void;
}

export function VehicleDetailPage({
  slug,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  compareCount,
  onNavigate,
}: VehicleDetailPageProps) {
  const vehicle = VEHICLES.find((v) => v.slug === slug) || VEHICLES[0];
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [visitFormOpen, setVisitFormOpen] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    setActiveSlide(0);
    setLightboxOpen(false);
    setVisitFormOpen(false);
    setVisitSubmitted(false);
    setShareFeedback(null);
    trackEvent('select_vehicle', {
      vehicle_id: vehicle.id,
      vehicle_name: `${vehicle.marca} ${vehicle.modelo}`,
      price: vehicle.preco,
    });
  }, [slug, vehicle.id, vehicle.marca, vehicle.modelo, vehicle.preco]);

  const currentFrame = vehicle.galeria[activeSlide] || vehicle.galeria[0];

  const similarVehicles = useMemo(() => {
    return VEHICLES.filter((v) => v.slug !== vehicle.slug)
      .sort((a, b) => {
        const aSameBrand = a.marca === vehicle.marca ? 1 : 0;
        const bSameBrand = b.marca === vehicle.marca ? 1 : 0;
        const aSharedCat = a.categoriasNavegacao.some((c) =>
          vehicle.categoriasNavegacao.includes(c)
        )
          ? 1
          : 0;
        const bSharedCat = b.categoriasNavegacao.some((c) =>
          vehicle.categoriasNavegacao.includes(c)
        )
          ? 1
          : 0;
        if (bSharedCat !== aSharedCat) return bSharedCat - aSharedCat;
        if (bSameBrand !== aSameBrand) return bSameBrand - aSameBrand;
        return Math.abs(a.preco - vehicle.preco) - Math.abs(b.preco - vehicle.preco);
      })
      .slice(0, 3);
  }, [vehicle]);

  const previewFinancing = calculateFinancing(vehicle.preco, vehicle.preco * 0.3, 48, 1.19);

  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Tenho interesse no ${vehicle.marca} ${vehicle.modelo} ${vehicle.versao} (${vehicle.anoModelo}) exibido por ${formatBRL(vehicle.preco)}. Gostaria de mais informações.`
  );

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? vehicle.galeria.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === vehicle.galeria.length - 1 ? 0 : prev + 1));
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = `${vehicle.marca} ${vehicle.modelo} — Vértice Motors`;
    trackEvent('share_vehicle', {vehicle_id: vehicle.id});

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({title, url});
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        setShareFeedback('Link copiado para a área de transferência.');
        window.setTimeout(() => setShareFeedback(null), 3000);
      } catch {
        setShareFeedback('Copie o endereço na barra do navegador.');
      }
    }
  };

  const scrollToSimulator = () => {
    const el = document.getElementById('simulador-veiculo');
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  const renderGalleryStage = (v: Vehicle, frameIndex: number, isLightbox = false) => {
    const frame = v.galeria[frameIndex] || v.galeria[0];

    if (frame.type === 'blueprint') {
      return <VehicleBlueprint vehicle={v} />;
    }

    return (
      <VehicleVisualStage
        vehicle={v}
        priority={frameIndex === 0}
        objectPosition={frame.objectPosition || '50% 50%'}
        scale={frame.scale && !isLightbox ? frame.scale : 1}
        monochrome={frame.type === 'monochrome'}
      />
    );
  };

  const specRows: Array<{label: string; value?: string}> = [
    {label: 'Motorização', value: vehicle.especificacoes.motor},
    {label: 'Potência Máxima', value: vehicle.especificacoes.potencia},
    {label: 'Torque Máximo', value: vehicle.especificacoes.torque},
    {label: 'Aceleração 0–100 km/h', value: vehicle.especificacoes.aceleracao},
    {label: 'Velocidade Máxima', value: vehicle.especificacoes.velocidadeMaxima},
    {label: 'Transmissão', value: vehicle.especificacoes.transmissao},
    {label: 'Tração', value: vehicle.especificacoes.tracao},
    {label: 'Combustível', value: vehicle.especificacoes.combustivel},
    {label: 'Consumo / Autonomia', value: vehicle.especificacoes.consumoMedio},
    {label: 'Quilometragem', value: formatKm(vehicle.quilometragem)},
    {label: 'Ano / Modelo', value: vehicle.anoModelo},
    {label: 'Cor Externa', value: vehicle.especificacoes.corExterna},
    {label: 'Acabamento Interno', value: vehicle.especificacoes.interior},
    {label: 'Final da Placa', value: vehicle.especificacoes.finalPlaca},
  ].filter((row) => Boolean(row.value));

  const favorited = isFavorite(vehicle.id);
  const compared = isCompared(vehicle.id);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Caminho de navegação"
        className="flex flex-wrap items-center gap-2 text-xs text-zinc-500"
      >
        <button
          type="button"
          onClick={() => onNavigate({page: 'home'})}
          className="transition-colors hover:text-zinc-950 cursor-pointer"
        >
          Início
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({page: 'catalog'})}
          className="transition-colors hover:text-zinc-950 cursor-pointer"
        >
          Catálogo
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({page: 'catalog', initialBrand: vehicle.marca})}
          className="transition-colors hover:text-zinc-950 cursor-pointer"
        >
          {vehicle.marca}
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-zinc-950">{vehicle.modelo}</span>
      </nav>

      <div className="mt-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate({page: 'catalog'})}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar ao Catálogo
        </button>

        {compareCount > 0 && (
          <button
            type="button"
            onClick={() => onNavigate({page: 'compare'})}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 cursor-pointer"
          >
            <Scale className="h-3.5 w-3.5" />
            Abrir Comparador ({compareCount}/3)
          </button>
        )}
      </div>

      {/* Main Two-Column PDP Layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-zinc-200 bg-zinc-950">
            {renderGalleryStage(vehicle, activeSlide)}

            {/* Gallery Navigation Arrows */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Imagem anterior"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-zinc-950/75 text-white backdrop-blur-sm transition-colors hover:bg-zinc-950 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Próxima imagem"
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-zinc-950/75 text-white backdrop-blur-sm transition-colors hover:bg-zinc-950 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {currentFrame.type !== 'blueprint' && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Ampliar imagem"
                className="absolute right-3 bottom-3 flex h-9 items-center gap-1.5 bg-zinc-950/80 px-3 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-zinc-950 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Ampliar
              </button>
            )}
          </div>

          {/* Caption */}
          <div className="mt-2.5 flex items-center justify-between gap-4 text-xs text-zinc-500">
            <span>{currentFrame.caption}</span>
            <span className="font-mono tabular-nums shrink-0">
              {activeSlide + 1} / {vehicle.galeria.length}
            </span>
          </div>

          {/* Thumbnail Selector Strip */}
          <div className="mt-4 grid grid-cols-4 gap-3">
            {vehicle.galeria.map((frame, index) => {
              const isSelected = index === activeSlide;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`group relative overflow-hidden border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-zinc-950 ring-1 ring-zinc-950'
                      : 'border-zinc-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                    {frame.type === 'blueprint' ? (
                      <div className="flex h-full w-full items-center justify-center bg-zinc-950 px-2 text-center font-mono text-[10px] tracking-wider text-zinc-300 uppercase">
                        Planta Técnica
                      </div>
                    ) : (
                      <VehicleVisualStage
                        vehicle={vehicle}
                        objectPosition={frame.objectPosition || '50% 50%'}
                        scale={frame.scale || 1}
                        monochrome={frame.type === 'monochrome'}
                      />
                    )}
                  </div>
                  <div className="bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-800 truncate">
                    {frame.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Purchase & Proposal Module */}
        <aside className="border border-zinc-200 bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span className="font-semibold tracking-wider text-zinc-950 uppercase">
              {vehicle.marca}
            </span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.anoModelo}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-zinc-800">
              {vehicle.prontaEntrega ? 'Pronta entrega' : 'Sob encomenda / Curadoria'}
            </span>
            {vehicle.blindagem && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-zinc-950">Blindado III-A</span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            {vehicle.modelo}
          </h1>
          <p className="mt-1 text-sm text-zinc-600">{vehicle.versao}</p>

          {vehicle.demonstrativo && (
            <p className="mt-3 border-l-2 border-zinc-400 bg-zinc-50 px-3 py-2 text-[11px] leading-relaxed text-zinc-600">
              Modelo demonstrativo: preço, quilometragem e disponibilidade exibidos para fins ilustrativos de catálogo e consulta sob curadoria.
            </p>
          )}

          <div className="mt-6 border-y border-zinc-100 py-5">
            {vehicle.emOferta && vehicle.precoAnterior && (
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-zinc-400 line-through tabular-nums">
                  {formatBRL(vehicle.precoAnterior)}
                </span>
                <span className="font-medium text-zinc-700">
                  Economia de {formatBRL(vehicle.precoAnterior - vehicle.preco)}
                </span>
              </div>
            )}
            <p className="mt-1 font-mono text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
              {formatBRL(vehicle.preco)}
            </p>
            <p className="mt-1.5 text-xs text-zinc-500">
              Estimativa demonstrativa a partir de{' '}
              <span className="font-mono font-medium text-zinc-900 tabular-nums">
                {formatBRLDetailed(previewFinancing.valorParcela)}
              </span>{' '}
              (30% entrada · 48x)
            </p>
          </div>

          {/* 4-Metric Quick Summary */}
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-zinc-500">Quilometragem</dt>
              <dd className="mt-0.5 font-mono font-medium text-zinc-950 tabular-nums">
                {formatKm(vehicle.quilometragem)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Potência</dt>
              <dd className="mt-0.5 font-mono font-medium text-zinc-950 tabular-nums">
                {vehicle.especificacoes.potencia.split(' a ')[0]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Desempenho (0–100)</dt>
              <dd className="mt-0.5 font-mono font-medium text-zinc-950 tabular-nums">
                {vehicle.especificacoes.aceleracao.split(' (')[0]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Motorização</dt>
              <dd className="mt-0.5 font-medium text-zinc-950 truncate">
                {vehicle.especificacoes.motor}
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-zinc-600">
            {vehicle.descricaoEditorial}
          </p>

          {/* Primary & Utility Actions */}
          <div className="mt-7 space-y-3">
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_interest_form', {
                  origin: 'detalhe_veiculo',
                  vehicle: `${vehicle.marca} ${vehicle.modelo}`,
                })
              }
              className="flex w-full items-center justify-center gap-2 bg-zinc-950 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
            >
              Tenho interesse neste veículo
              <ArrowUpRight className="h-4 w-4 text-zinc-300" />
            </a>

            <p className="text-[11px] leading-relaxed text-zinc-500">
              No Google Forms, é possível selecionar a opção de outro modelo caso o automóvel ainda não conste na lista suspensa (que deve ser atualizada manualmente conforme o catálogo).
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  origin: 'detalhe_veiculo',
                  vehicle: `${vehicle.marca} ${vehicle.modelo}`,
                })
              }
              className="flex w-full items-center justify-center gap-2 border border-zinc-950 bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              Negociar via WhatsApp
            </a>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(vehicle.id)}
                className={`flex items-center justify-center gap-1.5 border px-2 py-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  favorited
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950'
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${favorited ? 'fill-white text-white' : ''}`}
                />
                {favorited ? 'Salvo' : 'Favoritar'}
              </button>

              <button
                type="button"
                onClick={() => onToggleCompare(vehicle.id)}
                className={`flex items-center justify-center gap-1.5 border px-2 py-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  compared
                    ? 'border-zinc-950 bg-zinc-100 text-zinc-950'
                    : 'border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950'
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                {compared ? 'Comparando' : 'Comparar'}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center justify-center gap-1.5 border border-zinc-300 bg-white px-2 py-2.5 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                Compartilhar
              </button>
            </div>

            {shareFeedback && (
              <p className="text-xs font-medium text-zinc-700">{shareFeedback}</p>
            )}

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={scrollToSimulator}
                className="flex items-center justify-center border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap cursor-pointer"
              >
                Simular Financiamento
              </button>
              <button
                type="button"
                onClick={() => setVisitFormOpen((prev) => !prev)}
                className="flex items-center justify-center gap-1.5 border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" />
                Agendar Visita
              </button>
            </div>
          </div>

          {/* Inline Visit Scheduling Drawer */}
          {visitFormOpen && (
            <div className="mt-5 border-t border-zinc-200 pt-5">
              {!visitSubmitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setVisitSubmitted(true);
                  }}
                  className="space-y-3"
                >
                  <p className="text-xs font-semibold tracking-wider text-zinc-950 uppercase">
                    Solicitação de Visita no Showroom (Demonstração)
                  </p>
                  <input
                    type="text"
                    required
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      required
                      value={visitPhone}
                      onChange={(e) => setVisitPhone(e.target.value)}
                      placeholder="WhatsApp (11) 9..."
                      className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
                    />
                    <input
                      type="date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-zinc-900 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-950 cursor-pointer"
                  >
                    Registrar Solicitação de Visita
                  </button>
                </form>
              ) : (
                <div className="border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-800">
                  <div className="flex items-center gap-2 font-semibold text-zinc-950">
                    <Check className="h-4 w-4 text-zinc-950" />
                    Solicitação demonstrativa registrada para {visitName}
                  </div>
                  <p className="mt-1 text-zinc-600">
                    Preferência anotada para {visitDate} ({visitPhone}). Para atendimento imediato, utilize o botão de WhatsApp ou Google Forms.
                  </p>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* Technical Specifications & Equipment */}
      <section className="mt-16 border-t border-zinc-200 pt-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
              Ficha Técnica
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Especificações Organizadas
            </h2>

            <dl className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 bg-white">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium text-zinc-500 sm:col-span-5">{row.label}</dt>
                  <dd className="text-sm font-medium text-zinc-950 sm:col-span-7">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {vehicle.equipamentos.length > 0 && (
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
                Configuração
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
                Destaques e Opcionais
              </h2>

              <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 bg-white">
                {vehicle.equipamentos.map((item) => (
                  <li key={item} className="flex items-start gap-3 px-4 py-3.5 text-sm text-zinc-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Embedded Vehicle Financing Simulator */}
      <section id="simulador-veiculo" className="mt-16 scroll-mt-24 border-t border-zinc-200 pt-14">
        <div className="mb-6">
          <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
            Planejamento Financeiro
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
            Simule o financiamento deste {vehicle.modelo}
          </h2>
        </div>
        <FinancingSimulator preselectedVehicle={vehicle} />
      </section>

      {/* Similar Vehicles */}
      <section className="mt-16 border-t border-zinc-200 pt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
              Curadoria Relacionada
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Veículos Semelhantes no Catálogo
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({page: 'catalog'})}
            className="text-xs font-medium text-zinc-950 underline-offset-4 hover:underline cursor-pointer"
          >
            Ver catálogo completo
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {similarVehicles.map((item) => (
            <VehicleCard
              key={item.id}
              vehicle={item}
              onSelect={(nextSlug) => onNavigate({page: 'vehicle', slug: nextSlug})}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={onToggleFavorite}
              isCompared={isCompared(item.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria ampliada — ${vehicle.marca} ${vehicle.modelo}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar ampliação"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center bg-zinc-900 text-white hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="w-full max-w-5xl">
            <div className="aspect-[16/10] w-full overflow-hidden border border-zinc-800 bg-zinc-950">
              {renderGalleryStage(vehicle, activeSlide, true)}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-zinc-300">
              <span>
                {vehicle.marca} {vehicle.modelo} — {currentFrame.caption}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="border border-zinc-700 px-3 py-1.5 hover:bg-zinc-900 cursor-pointer"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="border border-zinc-700 px-3 py-1.5 hover:bg-zinc-900 cursor-pointer"
                >
                  Próxima
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
