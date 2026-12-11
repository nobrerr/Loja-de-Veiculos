import {ArrowRight, ArrowUpRight, Heart, Scale, Trash2} from 'lucide-react';
import {VehicleCard} from '../components/VehicleCard';
import {DEALERSHIP_INFO, VEHICLES} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';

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

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-8 lg:py-16">
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
          Seleção Pessoal
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Minha Garagem
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              Seus automóveis favoritos ficam salvos localmente neste navegador, sem necessidade de cadastro.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {compareCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate({page: 'compare'})}
                className="inline-flex items-center gap-2 border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
              >
                <Scale className="h-3.5 w-3.5 text-zinc-300" />
                Abrir Comparador ({compareCount}/3)
              </button>
            )}
            {savedVehicles.length > 0 && (
              <button
                type="button"
                onClick={onClearFavorites}
                className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Limpar Garagem
              </button>
            )}
          </div>
        </div>
      </div>

      {savedVehicles.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-zinc-950">
                Deseja receber dossiê ou buscar outra configuração?
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                Nossa equipe atende pedidos para unidades à pronta entrega ou busca personalizada de outros modelos e marcas. Caso o modelo não conste na lista do formulário, selecione a opção de outro modelo.
              </p>
            </div>
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_interest_form', {origin: 'minha_garagem'})}
              className="inline-flex items-center gap-2 bg-zinc-950 px-6 py-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
            >
              Solicitar busca personalizada
              <ArrowUpRight className="h-4 w-4 text-zinc-300" />
            </a>
          </div>
        </>
      ) : (
        <div className="mt-12 border border-zinc-200 bg-white px-6 py-16 text-center sm:py-20">
          <Heart className="mx-auto h-8 w-8 text-zinc-400" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-zinc-950">
            Sua garagem está vazia no momento.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
            Explore nosso catálogo ou utilize o Consultor Automotivo para salvar seus modelos preferidos e compará-los lado a lado.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="inline-flex items-center gap-2 bg-zinc-950 px-6 py-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
            >
              Explorar Catálogo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({page: 'consultant'})}
              className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-6 py-3 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap cursor-pointer"
            >
              Consultar Recomendações
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
