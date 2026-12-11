import {ArrowRight, ArrowUpRight, Heart, Scale, Trash2} from 'lucide-react';
import {VehicleCard} from '../components/VehicleCard';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
import {DEALERSHIP_INFO, VEHICLES} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {formatBRL} from '../utils/format';

interface GaragePageProps {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onClearFavorites: () => void;
  isCompared: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  compareCount: number;
  onNavigate: (route: AppRoute) => void;
}

export function GaragePage({
  favoriteIds,
  isFavorite,
  onToggleFavorite,
  onClearFavorites,
  isCompared,
  onToggleCompare,
  compareCount,
  onNavigate,
}: GaragePageProps) {
  const savedVehicles = VEHICLES.filter((v) => favoriteIds.includes(v.id));
  const totalGarageValue = savedVehicles.reduce((acc, v) => acc + v.preco, 0);

  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Digital Garage Dashboard Header */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#C5F542] uppercase">
                Coleção Privada do Usuário
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Minha Garagem Digital
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B4BAC4]">
                Sua seleção particular salva automaticamente neste dispositivo para revisitar configurações, simular condições e comparar modelos lado a lado.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-px border border-[#20232A] bg-[#20232A] lg:col-span-5">
              <div className="bg-[#20232A] p-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#B4BAC4] uppercase">
                  Exemplares Salvos
                </p>
                <p className="mt-1 font-condensed text-4xl font-bold text-[#C5F542]">
                  {String(savedVehicles.length).padStart(2, '0')}
                </p>
              </div>
              <div className="bg-[#20232A] p-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#B4BAC4] uppercase">
                  Soma Estimada
                </p>
                <p className="mt-1 font-condensed text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                  {savedVehicles.length > 0 ? formatBRL(totalGarageValue) : 'R$ 0'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#20232A] pt-6">
            <div className="flex flex-wrap gap-3">
              {compareCount > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'compare'})}
                  className="inline-flex items-center gap-2 bg-[#C5F542] px-5 py-2.5 text-xs font-bold tracking-wider text-[#101114] uppercase cursor-pointer"
                >
                  <Scale className="h-3.5 w-3.5" />
                  Comparar Selecionados ({compareCount}/3)
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate({page: 'catalog'})}
                className="inline-flex items-center gap-2 border border-[#B4BAC4]/45 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase hover:border-[#F5F5F5] cursor-pointer"
              >
                Adicionar mais veículos
              </button>
            </div>

            {savedVehicles.length > 0 && (
              <button
                type="button"
                onClick={onClearFavorites}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B4BAC4] transition-colors hover:text-[#F5F5F5] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Esvaziar garagem
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
        {savedVehicles.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {savedVehicles.map((vehicle) => (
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

            <div className="mt-14 grid grid-cols-1 items-center gap-8 border border-[#20232A] bg-[#101114] p-8 text-[#F5F5F5] lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  Deseja dossiê técnico ou busca personalizada para outro modelo?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B4BAC4]">
                  Atendemos pedidos para unidades à pronta entrega e curadoria sob medida. No Google Forms, selecione outro modelo caso a opção desejada ainda não conste na lista.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_interest_form', {origin: 'minha_garagem'})}
                  className="inline-flex items-center gap-2 bg-[#C5F542] px-6 py-3.5 text-xs font-bold tracking-wider text-[#101114] uppercase hover:bg-[#d7fb6d] whitespace-nowrap"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 items-center border border-[#B4BAC4]/50 bg-white lg:grid-cols-12">
            <div className="aspect-[16/10] bg-[#101114] lg:col-span-6 lg:aspect-auto lg:h-full">
              <img
                src={EDITORIAL_ASSETS.cockpitCarbon}
                alt="Cockpit esportivo em Alcantara e carbono"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-8 sm:p-12 lg:col-span-6">
              <Heart className="h-7 w-7 text-[#101114]" />
              <h2 className="mt-4 font-display text-3xl font-bold text-[#101114]">
                Sua garagem está aguardando o primeiro exemplar.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#20232A]/80">
                Navegue pelo catálogo ou utilize a consulta interativa para salvar modelos favoritos, acompanhar valores e enviar combinações para o comparador visual.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="inline-flex items-center gap-2 bg-[#101114] px-6 py-3.5 text-xs font-bold tracking-wider text-[#C5F542] uppercase cursor-pointer"
                >
                  Explorar Catálogo
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'consultant'})}
                  className="inline-flex items-center gap-2 border border-[#101114] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#101114] uppercase hover:bg-[#101114] hover:text-[#F5F5F5] cursor-pointer"
                >
                  Descubra seu estilo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
