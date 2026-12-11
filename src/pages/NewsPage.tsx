import {ArrowRight, ArrowUpRight, ChevronDown, ChevronUp} from 'lucide-react';
import {useState} from 'react';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
import {DEALERSHIP_INFO, NEWS_UPDATES, VEHICLES} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {formatBRL} from '../utils/format';

interface NewsPageProps {
  onNavigate: (route: AppRoute) => void;
}

const DISPATCH_IMAGES: Record<string, string> = {
  'news-1': EDITORIAL_ASSETS.ferrariSf90,
  'news-2': EDITORIAL_ASSETS.showroom,
  'news-3': EDITORIAL_ASSETS.rollsRoyceSpectre,
};

const LAUNCH_SLUGS = [
  'ferrari-sf90-stradale-2024',
  'lamborghini-revuelto-2025',
  'porsche-911-gt3-2025',
  'rolls-royce-spectre-2025',
] as const;

export function NewsPage({onNavigate}: NewsPageProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(['news-1']);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const launchVehicles = LAUNCH_SLUGS.map((slug) =>
    VEHICLES.find((v) => v.slug === slug)
  ).filter((v): v is NonNullable<typeof v> => Boolean(v));

  const coverStory = NEWS_UPDATES[0];

  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Magazine Cover Masthead */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#20232A] pb-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Revista Digital & Notas de Acervo
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Novidades e Lançamentos
              </h1>
            </div>
            <p className="font-condensed text-sm tracking-[0.18em] text-[#B4BAC4] uppercase">
              Edição Demonstrativa · Dezembro 2026
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] overflow-hidden border border-[#20232A] bg-[#20232A]">
                <img
                  src={EDITORIAL_ASSETS.trackSilhouette}
                  alt="Superesportivos em destaque editorial"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 bg-[#C5F542] px-3 py-1 font-condensed text-[11px] font-bold tracking-[0.18em] text-[#101114] uppercase">
                  Capa · {coverStory.categoria}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#B4BAC4] uppercase">
                {coverStory.data}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F5F5F5] sm:text-4xl">
                {coverStory.titulo}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                {coverStory.resumo}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#B4BAC4]/85">
                {coverStory.detalhe}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-[#20232A] py-4">
                <div>
                  <p className="text-[11px] tracking-wider text-[#B4BAC4] uppercase">
                    Potência Combinada
                  </p>
                  <p className="mt-1 font-condensed text-3xl font-semibold text-[#C5F542] tabular-nums">
                    1.015 CV
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-wider text-[#B4BAC4] uppercase">
                    Unidades no Catálogo
                  </p>
                  <p className="mt-1 font-condensed text-3xl font-semibold text-[#F5F542] tabular-nums">
                    {VEHICLES.length} MODELOS
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {coverStory.vehicleSlug && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({page: 'vehicle', slug: coverStory.vehicleSlug!})
                    }
                    className="inline-flex h-12 items-center gap-2 bg-[#C5F542] px-6 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] cursor-pointer"
                  >
                    Ver Ferrari SF90 Stradale
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="inline-flex h-12 items-center border border-[#B4BAC4]/40 px-5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#F5F5F5] cursor-pointer"
                >
                  Abrir catálogo completo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Dispatches Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B4BAC4]/40 pb-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#20232A] uppercase">
              Boletim Automotivo
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
              Reportagens e Notas de Curadoria
            </h2>
          </div>
          <p className="text-xs text-[#20232A]/70">
            Notas ilustrativas alinhadas ao acervo demonstrativo Vértice Motors.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {NEWS_UPDATES.map((item, idx) => {
            const isExpanded = expandedIds.includes(item.id);
            const photo = DISPATCH_IMAGES[item.id] || EDITORIAL_ASSETS.showroom;
            return (
              <article
                key={item.id}
                className="flex flex-col border border-[#B4BAC4]/45 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#101114]">
                  <img
                    src={photo}
                    alt={item.titulo}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#101114] px-2.5 py-1 font-condensed text-[11px] font-semibold tracking-[0.16em] text-[#C5F542] uppercase">
                    0{idx + 1} · {item.categoria}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-condensed text-xs font-semibold tracking-wider text-[#20232A]/70 uppercase">
                      {item.data}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#101114]">
                      {item.titulo}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#20232A]/85">
                      {item.resumo}
                    </p>

                    {isExpanded && (
                      <div className="mt-4 border-t border-[#F5F5F5] pt-4 text-sm leading-relaxed text-[#20232A]">
                        {item.detalhe}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F5F5] pt-4">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#101114] uppercase hover:underline cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Recolher nota
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Ler nota completa
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>

                    {item.vehicleSlug ? (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({page: 'vehicle', slug: item.vehicleSlug!})
                        }
                        className="inline-flex items-center gap-1.5 bg-[#101114] px-3.5 py-2 text-[11px] font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:bg-[#20232A] cursor-pointer"
                      >
                        Ver exemplar
                        <ArrowRight className="h-3.5 w-3.5 text-[#C5F542]" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate({page: 'curation'})}
                        className="inline-flex items-center gap-1.5 bg-[#101114] px-3.5 py-2 text-[11px] font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:bg-[#20232A] cursor-pointer"
                      >
                        Curadoria
                        <ArrowRight className="h-3.5 w-3.5 text-[#C5F542]" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Launch Vehicles Strip */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-[#20232A] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C5F542] uppercase">
                Recém-Chegados à Vitrine
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Destaques de Lançamento no Acervo
              </h2>
            </div>
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_interest_form', {origin: 'novidades_lancamentos'})}
              className="inline-flex h-11 items-center gap-2 bg-[#C5F542] px-5 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap"
            >
              Solicitar busca personalizada
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {launchVehicles.map((vehicle) => (
              <button
                key={vehicle.id}
                type="button"
                onClick={() => onNavigate({page: 'vehicle', slug: vehicle.slug})}
                className="group flex flex-col overflow-hidden border border-[#20232A] bg-[#20232A]/45 text-left transition-colors hover:border-[#C5F542] cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#101114]">
                  {vehicle.imagemPrincipal && (
                    <img
                      src={vehicle.imagemPrincipal}
                      alt={`${vehicle.marca} ${vehicle.modelo}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4BAC4] uppercase">
                      {vehicle.marca} · {vehicle.ano}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-[#F5F5F5]">
                      {vehicle.modelo}
                    </p>
                    <p className="mt-1 text-xs text-[#B4BAC4]">{vehicle.especificacoes.motor}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#20232A] pt-3">
                    <span className="font-condensed text-xl font-semibold text-[#C5F542] tabular-nums">
                      {formatBRL(vehicle.preco)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#F5F5F5] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
