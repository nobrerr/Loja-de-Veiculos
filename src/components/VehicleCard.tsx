import {ArrowUpRight, CarFront} from 'lucide-react';
import {useState} from 'react';
import {Vehicle} from '../data/vehicles';
import {formatBRL, formatKm} from '../utils/format';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (slug: string) => void;
}

export function VehicleCard({vehicle, onSelect}: VehicleCardProps) {
  const [imgError, setImgError] = useState(false);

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
      className="group flex flex-col border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
    >
      {/* 4:3 Studio Photo Backdrop */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        {!imgError ? (
          <img
            src={vehicle.imagemPrincipal}
            alt={`${vehicle.marca} ${vehicle.modelo} ${vehicle.versao} ${vehicle.ano}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-6 text-center text-zinc-300">
            <CarFront className="mb-2 h-8 w-8 text-zinc-500" />
            <span className="font-display text-sm font-medium text-zinc-200">
              {vehicle.marca} {vehicle.modelo}
            </span>
          </div>
        )}
      </div>

      {/* Card Body - Clean metadata without pill spam */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="font-medium tracking-wider uppercase">{vehicle.marca}</span>
            {vehicle.emOferta ? (
              <span className="font-medium text-zinc-950">Oferta Especial</span>
            ) : vehicle.blindagem ? (
              <span className="font-medium text-zinc-700">Blindado III-A</span>
            ) : (
              <span>{vehicle.categoria}</span>
            )}
          </div>

          <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-zinc-950">
            {vehicle.modelo}
          </h3>
          <p className="mt-0.5 text-sm text-zinc-500">{vehicle.versao}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-600 tabular-nums">
            <span>{vehicle.anoModelo}</span>
            <span aria-hidden="true">·</span>
            <span>{formatKm(vehicle.quilometragem)}</span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.especificacoes.combustivel}</span>
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-zinc-100 pt-4">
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
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
