import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {FinancingSimulator} from '../components/FinancingSimulator';
import {VehicleBlueprint} from '../components/VehicleBlueprint';
import {VehicleCard} from '../components/VehicleCard';
import {DEALERSHIP_INFO, VEHICLES, Vehicle} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {
  buildWhatsAppUrl,
  calculateFinancing,
  formatBRL,
  formatBRLDetailed,
  formatKm,
} from '../utils/format';

interface VehicleDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export function VehicleDetailPage({slug, onNavigate}: VehicleDetailPageProps) {
  const vehicle = VEHICLES.find((v) => v.slug === slug) || VEHICLES[0];
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [visitFormOpen, setVisitFormOpen] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');

  useEffect(() => {
    setActiveSlide(0);
    setImgError(false);
    setLightboxOpen(false);
    setVisitFormOpen(false);
    setVisitSubmitted(false);
  }, [slug]);

  const currentFrame = vehicle.galeria[activeSlide] || vehicle.galeria[0];
  const relatedVehicles = VEHICLES.filter((v) => v.slug !== vehicle.slug).slice(0, 3);

  const previewFinancing = calculateFinancing(vehicle.preco, vehicle.preco * 0.3, 48, 1.19);

  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Tenho interesse no ${vehicle.marca} ${vehicle.modelo} ${vehicle.versao} (${vehicle.anoModelo}) anunciado por ${formatBRL(vehicle.preco)}. Gostaria de mais informações.`
  );

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? vehicle.galeria.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === vehicle.galeria.length - 1 ? 0 : prev + 1));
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

    if (imgError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900 p-8 text-zinc-300">
          <CarFront className="mb-3 h-10 w-10 text-zinc-500" />
          <p className="font-display text-base font-medium">
            {v.marca} {v.modelo}
          </p>
        </div>
      );
    }

    return (
      <img
        src={v.imagemPrincipal}
        alt={`${v.marca} ${v.modelo} — ${frame.label}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        style={{
          objectPosition: frame.objectPosition || '50% 50%',
          transform: frame.scale && !isLightbox ? `scale(${frame.scale})` : 'scale(1)',
        }}
        className={`h-full w-full object-cover transition-all duration-500 ${
          frame.type === 'monochrome' ? 'grayscale contrast-125' : ''
        }`}
      />
    );
  };

  const specRows: Array<{label: string; value: string}> = [
    {label: 'Motorização', value: vehicle.especificacoes.motor},
    {label: 'Potência Máxima', value: vehicle.especificacoes.potencia},
    {label: 'Torque Máximo', value: vehicle.especificacoes.torque},
    {label: 'Transmissão', value: vehicle.especificacoes.transmissao},
    {label: 'Tração', value: vehicle.especificacoes.tracao},
    {label: 'Aceleração 0–100 km/h', value: vehicle.especificacoes.aceleracao},
    {label: 'Velocidade Máxima', value: vehicle.especificacoes.velocidadeMaxima},
    {label: 'Combustível', value: vehicle.especificacoes.combustivel},
    {label: 'Consumo / Autonomia', value: vehicle.especificacoes.consumoMedio},
    {label: 'Cor Externa', value: vehicle.especificacoes.corExterna},
    {label: 'Acabamento Interno', value: vehicle.especificacoes.interior},
    {label: 'Final da Placa', value: vehicle.especificacoes.finalPlaca},
  ];

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Caminho de navegação" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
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
        <span className="font-medium text-zinc-950">
          {vehicle.marca} {vehicle.modelo}
        </span>
      </nav>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => onNavigate({page: 'catalog'})}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar ao Catálogo
        </button>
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
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    {frame.type === 'blueprint' ? (
                      <div className="flex h-full w-full items-center justify-center bg-zinc-950 px-2 text-center font-mono text-[10px] tracking-wider text-zinc-300 uppercase">
                        Planta Técnica
                      </div>
                    ) : (
                      <img
                        src={vehicle.imagemPrincipal}
                        alt={frame.label}
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: frame.objectPosition || '50% 50%',
                          transform: frame.scale ? `scale(${frame.scale})` : 'scale(1)',
                        }}
                        className={`h-full w-full object-cover ${
                          frame.type === 'monochrome' ? 'grayscale contrast-125' : ''
                        }`}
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
            <span>{vehicle.categoria}</span>
            {vehicle.blindagem && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-zinc-950">Blindado III-A</span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            {vehicle.modelo}
          </h1>
          <p className="mt-1 text-sm text-zinc-600">{vehicle.versao}</p>

          <div className="mt-6 border-y border-zinc-100 py-5">
            {vehicle.emOferta && vehicle.precoAnterior && (
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-zinc-400 line-through tabular-nums">
                  {formatBRL(vehicle.precoAnterior)}
                </span>
                <span className="font-medium text-zinc-950">
                  Economia de {formatBRL(vehicle.precoAnterior - vehicle.preco)}
                </span>
              </div>
            )}
            <p className="mt-1 font-mono text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
              {formatBRL(vehicle.preco)}
            </p>
            <p className="mt-1.5 text-xs text-zinc-500">
              Parcelas estimadas a partir de{' '}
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
              <dt className="text-xs text-zinc-500">0 a 100 km/h</dt>
              <dd className="mt-0.5 font-mono font-medium text-zinc-950 tabular-nums">
                {vehicle.especificacoes.aceleracao.split(' (')[0]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">Cor Externa</dt>
              <dd className="mt-0.5 font-medium text-zinc-950 truncate">
                {vehicle.especificacoes.corExterna}
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-zinc-600">
            {vehicle.descricaoEditorial}
          </p>

          {/* Actions */}
          <div className="mt-7 space-y-3">
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-zinc-950 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
            >
              Tenho interesse neste veículo
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-zinc-950 bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              Negociar via WhatsApp
            </a>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={scrollToSimulator}
                className="flex items-center justify-center border border-zinc-300 bg-white px-4 py-3 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap cursor-pointer"
              >
                Simular Financiamento
              </button>
              <button
                type="button"
                onClick={() => setVisitFormOpen((prev) => !prev)}
                className="flex items-center justify-center gap-1.5 border border-zinc-300 bg-white px-4 py-3 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" />
                Agendar Visita
              </button>
            </div>

            <p className="pt-1 text-xs leading-relaxed text-zinc-500">
              Unidade disponível para pronta entrega ou avaliação de outras marcas e modelos sob curadoria.
            </p>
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
                    Agendamento Privado no Showroom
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
                    Confirmar Solicitação de Visita
                  </button>
                </form>
              ) : (
                <div className="border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-800">
                  <div className="flex items-center gap-2 font-semibold text-zinc-950">
                    <Check className="h-4 w-4" />
                    Solicitação registrada para {visitName}
                  </div>
                  <p className="mt-1 text-zinc-600">
                    Nosso concierge entrará em contato pelo número {visitPhone} para confirmar o horário em {visitDate}.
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
            <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
              Ficha Técnica
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950">
              Especificações Completas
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

          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
              Configuração
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950">
              Destaques e Opcionais
            </h2>

            <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 bg-white">
              {vehicle.equipamentos.map((item) => (
                <li key={item} className="flex items-start gap-3 px-4 py-3.5 text-sm text-zinc-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Embedded Vehicle Financing Simulator */}
      <section id="simulador-veiculo" className="mt-16 scroll-mt-24 border-t border-zinc-200 pt-14">
        <div className="mb-6">
          <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
            Planejamento Financeiro
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950">
            Simule o financiamento deste {vehicle.modelo}
          </h2>
        </div>
        <FinancingSimulator preselectedVehicle={vehicle} />
      </section>

      {/* Related Vehicles */}
      <section className="mt-16 border-t border-zinc-200 pt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
              Sugestões do Acervo
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950">
              Outros Veículos Disponíveis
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
          {relatedVehicles.map((item) => (
            <VehicleCard
              key={item.id}
              vehicle={item}
              onSelect={(nextSlug) => onNavigate({page: 'vehicle', slug: nextSlug})}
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
            <div className="aspect-[16/10] w-full overflow-hidden border border-zinc-800 bg-zinc-900">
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
