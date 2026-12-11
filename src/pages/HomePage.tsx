import {ArrowRight, ArrowUpRight, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {VehicleCard} from '../components/VehicleCard';
import {DEALERSHIP_INFO, VEHICLES} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {buildWhatsAppUrl, formatBRL, formatKm} from '../utils/format';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  const heroVehicle = VEHICLES.find((v) => v.destaqueHero) || VEHICLES[0];
  const offerVehicles = VEHICLES.filter((v) => v.emOferta).slice(0, 3);

  return (
    <div>
      {/* 1. Storefront Hero Banner */}
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-between px-4 py-12 sm:px-8 lg:col-span-5 lg:py-20">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
                  Jardins · São Paulo
                </p>
                <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                  Automóveis de coleção com curadoria rigorosa.
                </h1>
                <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300">
                  Atendemos clientes interessados em veículos exclusivos à pronta entrega ou na busca personalizada de outros modelos e marcas sob demanda.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'catalog'})}
                    className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap cursor-pointer"
                  >
                    Explorar Catálogo
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={DEALERSHIP_INFO.googleFormsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-zinc-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-zinc-900 whitespace-nowrap"
                  >
                    Encontre meu veículo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'financing'})}
                    className="text-xs font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
                  >
                    Simular Financiamento
                  </button>
                </div>
              </div>

              {/* Featured Hero Vehicle Quick Callout */}
              <div className="mt-10 border-t border-zinc-800 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-wider text-zinc-400 uppercase">
                      Destaque do Acervo · {heroVehicle.anoModelo}
                    </p>
                    <p className="mt-1 font-display text-lg font-medium text-white">
                      {heroVehicle.marca} {heroVehicle.modelo}
                    </p>
                    <p className="mt-0.5 font-mono text-sm text-zinc-300 tabular-nums">
                      {formatBRL(heroVehicle.preco)} · {formatKm(heroVehicle.quilometragem)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'vehicle', slug: heroVehicle.slug})}
                    className="border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white hover:text-white whitespace-nowrap cursor-pointer"
                  >
                    Ver Veículo
                  </button>
                </div>
              </div>
            </div>

            {/* Hero 16:9 Architectural Photography Column */}
            <div className="relative min-h-[280px] bg-zinc-900 sm:min-h-[380px] lg:col-span-7 lg:min-h-[540px]">
              {!heroImgError ? (
                <img
                  src={heroVehicle.imagemPrincipal}
                  alt={`${heroVehicle.marca} ${heroVehicle.modelo} em exposição na Vértice Motors`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 p-10 text-zinc-400">
                  <span className="font-display text-xl tracking-widest uppercase">
                    {heroVehicle.marca} {heroVehicle.modelo}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950/60 via-transparent to-transparent lg:from-zinc-950/75 lg:via-zinc-950/15"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Pillars Strip Below Hero Split */}
        <div className="border-t border-zinc-800 bg-zinc-950">
          <div className="mx-auto grid max-w-[1360px] grid-cols-2 divide-y divide-zinc-800 px-4 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="py-5 pr-4">
              <p className="font-mono text-base font-medium text-white tabular-nums">180 Pontos</p>
              <p className="mt-1 text-xs text-zinc-400">Inspeção técnica e laudo cautelar integral</p>
            </div>
            <div className="py-5 pl-4 lg:px-6">
              <p className="font-mono text-base font-medium text-white tabular-nums">100% Procedência</p>
              <p className="mt-1 text-xs text-zinc-400">Histórico documental e revisões verificadas</p>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <p className="font-mono text-base font-medium text-white tabular-nums">Pronta Entrega & Busca</p>
              <p className="mt-1 text-xs text-zinc-400">Acervo disponível e captação de outras marcas</p>
            </div>
            <div className="py-5 pl-4">
              <p className="font-mono text-base font-medium text-white tabular-nums">Todo o Brasil</p>
              <p className="mt-1 text-xs text-zinc-400">Transporte fechado segurado porta a porta</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Veículos em Oferta / Seleção em Destaque */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
              Condições Especiais
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950">
              Veículos em Oferta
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {offerVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelect={(slug) => onNavigate({page: 'vehicle', slug})}
            />
          ))}
        </div>
      </section>

      {/* 3. Story / Curadoria & Atendimento */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
                Curadoria Vértice
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance]">
                Transparência técnica em cada negociação.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Seja na escolha de um automóvel à pronta entrega em nosso showroom ou na busca personalizada de modelos e marcas fora do acervo atual, cada veículo passa por perícia estrutural e validação documental antes da entrega.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'about', section: 'sobre'})}
                  className="bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
                >
                  Conhecer a Empresa
                </button>
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl('Olá! Gostaria de agendar uma visita privativa na Vértice Motors.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  Agendar via WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:col-span-6">
              <div className="bg-zinc-50 p-6 sm:p-8">
                <p className="font-mono text-xs text-zinc-500">01</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
                  Avaliação de Seminovos
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Aceitamos seu veículo premium na troca mediante perícia presencial ou envio de dossiê técnico.
                </p>
              </div>
              <div className="bg-zinc-50 p-6 sm:p-8">
                <p className="font-mono text-xs text-zinc-500">02</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
                  Simulação Sob Medida
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Compare cenários de entrada e prazo com taxas diferenciadas para clientes Private.
                </p>
              </div>
              <div className="bg-zinc-50 p-6 sm:p-8">
                <p className="font-mono text-xs text-zinc-500">03</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
                  Blindados Certificados
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Unidades III-A com vidros sem delaminação e registro atualizado junto aos órgãos competentes.
                </p>
              </div>
              <div className="bg-zinc-50 p-6 sm:p-8">
                <p className="font-mono text-xs text-zinc-500">04</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
                  Entrega Privativa
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Logística em caminhão-baú fechado para qualquer capital do Brasil com seguro total.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
