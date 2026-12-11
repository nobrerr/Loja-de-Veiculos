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
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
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

  // Show only actual existing specifications — never invent absent telemetry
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

  // Pick domain-matched interior atmospheric photograph (sport cockpit vs luxury craftsmanship)
  const isPerformanceInterior =
    vehicle.categoriasNavegacao.includes('superesportivos') ||
    vehicle.categoriasNavegacao.includes('esportivos');
  const interiorAtmospherePhoto = isPerformanceInterior
    ? EDITORIAL_ASSETS.cockpitCarbon
    : EDITORIAL_ASSETS.luxuryLeather;

  const powerHeadline = vehicle.especificacoes.potencia.split(' a ')[0];
  const accelHeadline = vehicle.especificacoes.aceleracao.split(' (')[0];

  return (
    <div>
      {/* 1. MANUFACTURER FULL-WIDTH HERO GALLERY STAGE */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-8 sm:px-8">
          {/* Top Breadcrumb + Utility Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#20232A] pb-4 text-xs text-[#B4BAC4]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate({page: 'catalog'})}
                className="inline-flex items-center gap-1.5 font-semibold text-[#F5F5F5] hover:text-[#C5F542] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Catálogo
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate({page: 'catalog', initialBrand: vehicle.marca})}
                className="hover:text-[#F5F5F5] cursor-pointer"
              >
                {vehicle.marca}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#C5F542]">{vehicle.modelo}</span>
            </div>

            {compareCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate({page: 'compare'})}
                className="inline-flex items-center gap-1.5 font-semibold text-[#C5F542] hover:underline cursor-pointer"
              >
                <Scale className="h-3.5 w-3.5" />
                Abrir Comparador ({compareCount}/3)
              </button>
            )}
          </div>

          {/* Expressive Manufacturer Model Title & Price Strip */}
          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B4BAC4]">
                <span className="font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                  {vehicle.marca}
                </span>
                <span aria-hidden="true">·</span>
                <span>{vehicle.anoModelo}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {vehicle.demonstrativo
                    ? 'Modelo demonstrativo'
                    : vehicle.prontaEntrega
                      ? 'Pronta entrega'
                      : vehicle.categoria}
                </span>
                {vehicle.blindagem && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#F5F5F5]">Blindagem III-A</span>
                  </>
                )}
              </div>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                {vehicle.modelo}
              </h1>
              <p className="mt-1 text-sm text-[#B4BAC4] sm:text-base">{vehicle.versao}</p>
            </div>

            <div className="flex flex-wrap items-end gap-6">
              <div>
                {vehicle.emOferta && vehicle.precoAnterior && (
                  <p className="font-condensed text-base text-[#B4BAC4]/70 line-through">
                    {formatBRL(vehicle.precoAnterior)}
                  </p>
                )}
                <p className="font-condensed text-4xl font-bold text-[#F5F5F5] sm:text-5xl">
                  {formatBRL(vehicle.preco)}
                </p>
              </div>
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('click_interest_form', {
                    origin: 'detalhe_hero',
                    vehicle: `${vehicle.marca} ${vehicle.modelo}`,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#C5F542] px-6 py-4 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap"
              >
                Tenho interesse neste veículo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Full-Span Interactive Gallery Frame */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-[#20232A] bg-[#101114]">
            {renderGalleryStage(vehicle, activeSlide)}

            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Imagem anterior"
              className="absolute top-1/2 left-4 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#20232A] bg-[#101114]/80 text-[#F5F5F5] transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Próxima imagem"
              className="absolute top-1/2 right-4 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#20232A] bg-[#101114]/80 text-[#F5F5F5] transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {currentFrame.type !== 'blueprint' && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Ampliar imagem"
                className="absolute right-4 bottom-4 flex h-10 items-center gap-2 border border-[#20232A] bg-[#101114]/85 px-4 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Tela cheia
              </button>
            )}
          </div>

          {/* Interactive Gallery Strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {vehicle.galeria.map((frame, index) => {
              const isSelected = index === activeSlide;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`flex items-center gap-3 border p-2.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#C5F542] bg-[#20232A]'
                      : 'border-[#20232A] bg-[#101114] opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="h-12 w-16 shrink-0 overflow-hidden bg-[#101114]">
                    {frame.type === 'blueprint' ? (
                      <div className="flex h-full w-full items-center justify-center font-condensed text-xs font-semibold text-[#C5F542]">
                        PLANTA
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
                  <div className="min-w-0">
                    <span className="block font-condensed text-xs text-[#C5F542]">
                      0{index + 1}
                    </span>
                    <span className="block text-xs font-semibold text-[#F5F5F5] truncate">
                      {frame.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 4-Metric Performance Indicator Bar */}
          <div className="mt-8 grid grid-cols-2 gap-px border border-[#20232A] bg-[#20232A] lg:grid-cols-4">
            <div className="bg-[#101114] p-5">
              <p className="text-[11px] font-semibold tracking-wider text-[#B4BAC4] uppercase">
                Potência Máxima
              </p>
              <p className="mt-1 font-condensed text-3xl font-bold text-[#C5F542]">
                {powerHeadline}
              </p>
              <div className="mt-3 h-1 w-full bg-[#20232A]">
                <div className="h-full w-4/5 bg-[#C5F542]" />
              </div>
            </div>
            <div className="bg-[#101114] p-5">
              <p className="text-[11px] font-semibold tracking-wider text-[#B4BAC4] uppercase">
                Aceleração 0–100 km/h
              </p>
              <p className="mt-1 font-condensed text-3xl font-bold text-[#F5F5F5]">
                {accelHeadline}
              </p>
              <div className="mt-3 h-1 w-full bg-[#20232A]">
                <div className="h-full w-3/4 bg-[#F5F5F5]" />
              </div>
            </div>
            <div className="bg-[#101114] p-5">
              <p className="text-[11px] font-semibold tracking-wider text-[#B4BAC4] uppercase">
                Motorização
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#F5F5F5] truncate">
                {vehicle.especificacoes.motor}
              </p>
              <p className="mt-2 text-xs text-[#B4BAC4] truncate">
                {vehicle.especificacoes.transmissao}
              </p>
            </div>
            <div className="bg-[#101114] p-5">
              <p className="text-[11px] font-semibold tracking-wider text-[#B4BAC4] uppercase">
                Quilometragem
              </p>
              <p className="mt-1 font-condensed text-3xl font-bold text-[#F5F5F5]">
                {formatKm(vehicle.quilometragem)}
              </p>
              <p className="mt-2 text-xs text-[#B4BAC4]">
                Velocidade máx. {vehicle.especificacoes.velocidadeMaxima}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO CLARA (#F5F5F5): EXTERIOR & MÓDULO ESTRATÉGICO DE INTERESSE */}
      <section className="bg-[#F5F5F5] text-[#101114]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Exterior & Architectural Proportions */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#20232A]/70 uppercase">
                  01 · Exterior & Presença
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101114] sm:text-4xl">
                  Design e proporções estruturais
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#20232A]/85 sm:text-base">
                  {vehicle.descricaoEditorial}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#B4BAC4]/50 bg-white p-5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#20232A]/65 uppercase">
                    Acabamento Externo
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#101114]">
                    {vehicle.especificacoes.corExterna}
                  </p>
                </div>
                <div className="border border-[#B4BAC4]/50 bg-white p-5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#20232A]/65 uppercase">
                    Arquitetura de Tração
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#101114]">
                    {vehicle.especificacoes.tracao}
                  </p>
                </div>
              </div>

              {/* Structural Blueprint Visual */}
              <div className="border border-[#20232A]">
                <VehicleBlueprint vehicle={vehicle} />
              </div>
            </div>

            {/* Sticky Strategic Acquisition & Interest Module */}
            <aside className="border border-[#101114] bg-white p-6 sm:p-8 lg:sticky lg:top-20 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#F5F5F5] pb-4">
                <span className="text-xs font-bold tracking-[0.16em] text-[#101114] uppercase">
                  {vehicle.prontaEntrega ? 'Disponível em Showroom' : 'Acervo Demonstrativo'}
                </span>
                <span className="font-condensed text-base font-bold text-[#20232A]/70">
                  {vehicle.anoModelo}
                </span>
              </div>

              <div className="mt-5">
                <p className="font-condensed text-4xl font-bold text-[#101114]">
                  {formatBRL(vehicle.preco)}
                </p>
                <p className="mt-1 text-xs text-[#20232A]/75">
                  Estimativa demonstrativa a partir de{' '}
                  <strong className="font-condensed text-base text-[#101114]">
                    {formatBRLDetailed(previewFinancing.valorParcela)}
                  </strong>{' '}
                  (30% entrada · 48x)
                </p>
              </div>

              {vehicle.demonstrativo && (
                <div className="mt-4 border border-[#B4BAC4]/55 bg-[#F5F5F5] p-3.5 text-xs leading-relaxed text-[#20232A]/85">
                  Projeto demonstrativo: preço, quilometragem e disponibilidade exibidos para referência ilustrativa.
                </div>
              )}

              <div className="mt-6 space-y-3">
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
                  className="flex w-full items-center justify-center gap-2 bg-[#C5F542] px-5 py-4 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap"
                >
                  Tenho interesse neste veículo
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <p className="text-[11px] leading-relaxed text-[#20232A]/70">
                  No Google Forms, você pode selecionar a opção de outro modelo caso este exemplar ainda não conste na lista suspensa (atualizada manualmente conforme o catálogo).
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
                  className="flex w-full items-center justify-center gap-2 bg-[#101114] px-5 py-3.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:bg-[#20232A] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#C5F542]" />
                  Negociar via WhatsApp
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(vehicle.id)}
                    className={`flex min-h-10 items-center justify-center gap-1.5 border px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      favorited
                        ? 'border-[#101114] bg-[#101114] text-[#C5F542]'
                        : 'border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${favorited ? 'fill-[#C5F542]' : ''}`} />
                    {favorited ? 'Salvo' : 'Favoritar'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleCompare(vehicle.id)}
                    className={`flex min-h-10 items-center justify-center gap-1.5 border px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      compared
                        ? 'border-[#101114] bg-[#C5F542] text-[#101114]'
                        : 'border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                    }`}
                  >
                    <Scale className="h-3.5 w-3.5" />
                    {compared ? 'Comparando' : 'Comparar'}
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex min-h-10 items-center justify-center gap-1.5 border border-[#B4BAC4]/60 bg-[#F5F5F5] px-2 text-xs font-semibold text-[#101114] transition-colors hover:border-[#101114] whitespace-nowrap cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    Compartilhar
                  </button>
                </div>

                {shareFeedback && (
                  <p className="text-xs font-semibold text-[#101114]">{shareFeedback}</p>
                )}

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={scrollToSimulator}
                    className="flex min-h-10 items-center justify-center border border-[#101114] bg-white px-4 text-xs font-semibold text-[#101114] transition-colors hover:bg-[#101114] hover:text-[#F5F5F5] whitespace-nowrap cursor-pointer"
                  >
                    Simular Financiamento
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitFormOpen((prev) => !prev)}
                    className="flex min-h-10 items-center justify-center gap-1.5 border border-[#101114] bg-white px-4 text-xs font-semibold text-[#101114] transition-colors hover:bg-[#101114] hover:text-[#F5F5F5] whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Agendar Visita
                  </button>
                </div>
              </div>

              {visitFormOpen && (
                <div className="mt-5 border-t border-[#B4BAC4]/45 pt-5">
                  {!visitSubmitted ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setVisitSubmitted(true);
                      }}
                      className="space-y-3"
                    >
                      <p className="text-xs font-bold tracking-wider text-[#101114] uppercase">
                        Agendamento Demonstrativo
                      </p>
                      <input
                        type="text"
                        required
                        value={visitName}
                        onChange={(e) => setVisitName(e.target.value)}
                        placeholder="Seu nome completo"
                        className="w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3 py-2.5 text-sm text-[#101114] focus:border-[#101114] focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="tel"
                          required
                          value={visitPhone}
                          onChange={(e) => setVisitPhone(e.target.value)}
                          placeholder="WhatsApp (11) 9..."
                          className="w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3 py-2.5 text-sm text-[#101114] focus:border-[#101114] focus:outline-none"
                        />
                        <input
                          type="date"
                          required
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3 py-2.5 text-sm text-[#101114] focus:border-[#101114] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#101114] py-3 text-xs font-bold tracking-wider text-[#C5F542] uppercase cursor-pointer"
                      >
                        Registrar Solicitação
                      </button>
                    </form>
                  ) : (
                    <div className="border border-[#101114] bg-[#F5F5F5] p-4 text-xs text-[#101114]">
                      <div className="flex items-center gap-2 font-bold">
                        <Check className="h-4 w-4" />
                        Solicitação demonstrativa registrada para {visitName}
                      </div>
                      <p className="mt-1 text-[#20232A]/75">
                        Preferência: {visitDate} ({visitPhone}). Para atendimento oficial, utilize WhatsApp ou Google Forms.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO ESCURA (#20232A): INTERIOR, COCKPIT & EQUIPAMENTOS */}
      <section className="bg-[#20232A] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden border border-[#101114] bg-[#101114] lg:col-span-6">
              <img
                src={interiorAtmospherePhoto}
                alt={`Ambiente interno representativo — ${vehicle.especificacoes.interior}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                02 · Interior & Cockpit
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                {vehicle.especificacoes.interior}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B4BAC4]">
                Interface centrada no condutor com materiais selecionados e assistência eletrônica configurada para esta versão.
              </p>

              {vehicle.equipamentos.length > 0 && (
                <ul className="mt-7 grid grid-cols-1 gap-px border border-[#101114] bg-[#101114] sm:grid-cols-2">
                  {vehicle.equipamentos.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 bg-[#101114] p-4 text-xs leading-relaxed text-[#F5F5F5]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5F542]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO CLARA (#F5F5F5): ESPECIFICAÇÕES TÉCNICAS ORGANIZADAS */}
      <section className="bg-[#F5F5F5] text-[#101114]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="border-b border-[#B4BAC4]/45 pb-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#20232A]/70 uppercase">
              03 · Ficha Técnica Completa
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#101114] sm:text-4xl">
              Especificações técnicas verificadas
            </h2>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-px border border-[#B4BAC4]/50 bg-[#B4BAC4]/50 md:grid-cols-2">
            {specRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col justify-between gap-1 bg-white px-6 py-4 sm:flex-row sm:items-center"
              >
                <dt className="text-xs font-semibold tracking-wider text-[#20232A]/65 uppercase">
                  {row.label}
                </dt>
                <dd className="font-display text-sm font-bold text-[#101114] sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 5. SIMULADOR & RECOMENDAÇÕES SEMELHANTES */}
      <section id="simulador-veiculo" className="scroll-mt-20 bg-[#F5F5F5] pb-16 text-[#101114]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <FinancingSimulator preselectedVehicle={vehicle} />
        </div>
      </section>

      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-[#20232A] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                Curadoria Relacionada
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F5F5]">
                Veículos semelhantes no acervo
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="text-xs font-semibold tracking-wider text-[#C5F542] uppercase hover:underline cursor-pointer"
            >
              Ver catálogo completo →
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
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria ampliada — ${vehicle.marca} ${vehicle.modelo}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101114]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar ampliação"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center border border-[#20232A] bg-[#101114] text-[#F5F5F5] hover:border-[#C5F542] hover:text-[#C5F542] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="w-full max-w-5xl">
            <div className="aspect-[16/9] w-full overflow-hidden border border-[#20232A] bg-[#101114]">
              {renderGalleryStage(vehicle, activeSlide, true)}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#B4BAC4]">
              <span>
                {vehicle.marca} {vehicle.modelo} — {currentFrame.caption}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="border border-[#20232A] px-4 py-2 text-[#F5F5F5] hover:border-[#C5F542] cursor-pointer"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="border border-[#20232A] px-4 py-2 text-[#F5F5F5] hover:border-[#C5F542] cursor-pointer"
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
