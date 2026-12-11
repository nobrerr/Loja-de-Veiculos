import {ArrowUpRight, Heart, Scale} from 'lucide-react';
import {Vehicle} from '../data/vehicles';
import {formatBRL, formatKm} from '../utils/format';
import {VehicleVisualStage} from './VehicleVisualStage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (slug: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  isCompared?: boolean;
  onToggleCompare?: (id: string) => void;
}

export function VehicleCard({
  vehicle,
  onSelect,
  isFavorite = false,
  onToggleFavorite,
  isCompared = false,
  onToggleCompare,
}: VehicleCardProps) {
  return (
    <article
      onClick={() => onSelect(vehicle.slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(vehicle.slug);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalhes de ${vehicle.marca} ${vehicle.modelo} ${vehicle.ano}`}
      className="group flex flex-col border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-950 hover:shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
    >
      {/* 4:3 Studio Visual Backdrop */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
        <VehicleVisualStage
          vehicle={vehicle}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Body - Clean unboxed metadata */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="font-semibold tracking-wider text-zinc-800 uppercase">
              {vehicle.marca}
            </span>
            <span className="font-medium text-zinc-600">
              {vehicle.demonstrativo
                ? 'Catálogo demonstrativo'
                : vehicle.prontaEntrega
                  ? 'Pronta entrega'
                  : vehicle.categoria}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-zinc-950">
            {vehicle.modelo}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500">
            {vehicle.versao}
            {vehicle.emOferta ? ' · Condição especial' : ''}
            {vehicle.blindagem ? ' · Blindado III-A' : ''}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-600 tabular-nums">
            <span>{vehicle.anoModelo}</span>
            <span aria-hidden="true">·</span>
            <span>{formatKm(vehicle.quilometragem)}</span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.especificacoes.potencia.split(' a ')[0]}</span>
          </div>
        </div>

        <div className="mt-5 border-t border-zinc-100 pt-4">
          <div className="flex items-end justify-between gap-2">
            <div>
              {vehicle.emOferta && vehicle.precoAnterior && (
                <p className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                  {formatBRL(vehicle.precoAnterior)}
                </p>
              )}
              <p className="font-mono text-lg font-medium text-zinc-950 tabular-nums">
                {formatBRL(vehicle.preco)}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 transition-colors group-hover:text-zinc-950 whitespace-nowrap">
              Detalhes
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950" />
            </span>
          </div>

          {(onToggleFavorite || onToggleCompare) && (
            <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 pt-3">
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(vehicle.id);
                  }}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 border py-2 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isFavorite
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-950'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-white text-white' : ''}`} />
                  {isFavorite ? 'Na Garagem' : 'Favoritar'}
                </button>
              )}

              {onToggleCompare && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleCompare(vehicle.id);
                  }}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 border py-2 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isCompared
                      ? 'border-zinc-950 bg-zinc-200 text-zinc-950'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-950'
                  }`}
                >
                  <Scale className="h-3.5 w-3.5" />
                  {isCompared ? 'Comparando' : 'Comparar'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
