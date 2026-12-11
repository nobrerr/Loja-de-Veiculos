import {ArrowUpRight, Heart, Scale} from 'lucide-react';
import {Vehicle} from '../data/vehicles';
import {formatBRL, formatKm} from '../utils/format';
import {VehicleVisualStage} from './VehicleVisualStage';

interface VehicleCardProps {
  vehicle: Vehicle;
  layout?: 'grid' | 'list';
  onSelect: (slug: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  isCompared?: boolean;
  onToggleCompare?: (id: string) => void;
}

export function VehicleCard({
  vehicle,
  layout = 'grid',
  onSelect,
  isFavorite = false,
  onToggleFavorite,
  isCompared = false,
  onToggleCompare,
}: VehicleCardProps) {
  const powerShort = vehicle.especificacoes.potencia.split(' a ')[0];
  const accelShort = vehicle.especificacoes.aceleracao.split(' (')[0];

  if (layout === 'list') {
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
        className="group grid grid-cols-1 border border-[#B4BAC4]/45 bg-white transition-colors duration-200 hover:border-[#101114] md:grid-cols-12 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5F542]"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#101114] md:col-span-4 md:aspect-auto md:min-h-[210px]">
          <VehicleVisualStage
            vehicle={vehicle}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-col justify-between p-6 md:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#20232A]/70">
              <span className="font-semibold tracking-wider text-[#101114] uppercase">
                {vehicle.marca}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {vehicle.demonstrativo
                  ? 'Demonstrativo'
                  : vehicle.prontaEntrega
                    ? 'Pronta entrega'
                    : vehicle.categoria}
              </span>
              {vehicle.blindagem && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#101114]">Blindado III-A</span>
                </>
              )}
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#101114]">
              {vehicle.modelo}
            </h3>
            <p className="mt-1 text-xs text-[#20232A]/80">{vehicle.versao}</p>
            <p className="mt-3 line-clamp-2 text-sm text-[#20232A]/75">{vehicle.resumo}</p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4 border-t border-[#F5F5F5] pt-4">
            <div>
              <span className="block text-[10px] tracking-wider text-[#20232A]/60 uppercase">
                Potência
              </span>
              <span className="font-condensed text-lg font-semibold text-[#101114]">
                {powerShort}
              </span>
            </div>
            <div>
              <span className="block text-[10px] tracking-wider text-[#20232A]/60 uppercase">
                0–100 km/h
              </span>
              <span className="font-condensed text-lg font-semibold text-[#101114]">
                {accelShort}
              </span>
            </div>
            <div>
              <span className="block text-[10px] tracking-wider text-[#20232A]/60 uppercase">
                Hodômetro
              </span>
              <span className="font-condensed text-lg font-semibold text-[#101114]">
                {formatKm(vehicle.quilometragem)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between border-t border-[#F5F5F5] bg-[#F5F5F5]/60 p-6 md:col-span-3 md:border-t-0 md:border-l">
          <div>
            <p className="text-[11px] font-medium tracking-wider text-[#20232A]/70 uppercase">
              {vehicle.anoModelo}
            </p>
            {vehicle.emOferta && vehicle.precoAnterior && (
              <p className="mt-1 font-condensed text-sm text-[#20232A]/50 line-through">
                {formatBRL(vehicle.precoAnterior)}
              </p>
            )}
            <p className="mt-1 font-condensed text-3xl font-bold text-[#101114]">
              {formatBRL(vehicle.preco)}
            </p>
          </div>

          <div className="mt-6 space-y-2">
            <span className="flex w-full items-center justify-between bg-[#101114] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors group-hover:bg-[#C5F542] group-hover:text-[#101114]">
              Explorar veículo
              <ArrowUpRight className="h-4 w-4" />
            </span>

            {(onToggleFavorite || onToggleCompare) && (
              <div className="grid grid-cols-2 gap-2">
                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(vehicle.id);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 border py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                      isFavorite
                        ? 'border-[#101114] bg-[#101114] text-[#C5F542]'
                        : 'border-[#B4BAC4]/60 bg-white text-[#101114] hover:border-[#101114]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-[#C5F542]' : ''}`} />
                    {isFavorite ? 'Salvo' : 'Favoritar'}
                  </button>
                )}
                {onToggleCompare && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleCompare(vehicle.id);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 border py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                      isCompared
                        ? 'border-[#101114] bg-[#C5F542] text-[#101114]'
                        : 'border-[#B4BAC4]/60 bg-white text-[#101114] hover:border-[#101114]'
                    }`}
                  >
                    <Scale className="h-3.5 w-3.5" />
                    {isCompared ? 'Na Lista' : 'Comparar'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    );
  }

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
      className="group flex flex-col border border-[#B4BAC4]/45 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#101114] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F542]"
    >
      {/* Large 16:10 Photography Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101114]">
        <VehicleVisualStage
          vehicle={vehicle}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Card Body - Minimalist typography + condensed specs */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#20232A]/70">
            <span className="font-semibold tracking-wider text-[#101114] uppercase">
              {vehicle.marca}
            </span>
            <span>
              {vehicle.demonstrativo
                ? 'Catálogo demonstrativo'
                : vehicle.prontaEntrega
                  ? 'Pronta entrega'
                  : vehicle.categoria}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#101114]">
            {vehicle.modelo}
          </h3>
          <p className="mt-0.5 text-xs text-[#20232A]/75 truncate">
            {vehicle.versao}
            {vehicle.emOferta ? ' · Condição especial' : ''}
            {vehicle.blindagem ? ' · Blindado III-A' : ''}
          </p>

          {/* Clean Condensed Performance Trio */}
          <div className="mt-5 flex items-center gap-4 border-y border-[#F5F5F5] py-3 text-xs text-[#20232A]">
            <span className="font-condensed text-base font-semibold text-[#101114]">
              {vehicle.anoModelo}
            </span>
            <span aria-hidden="true" className="text-[#B4BAC4]">
              /
            </span>
            <span className="font-condensed text-base font-semibold text-[#101114]">
              {formatKm(vehicle.quilometragem)}
            </span>
            <span aria-hidden="true" className="text-[#B4BAC4]">
              /
            </span>
            <span className="font-condensed text-base font-semibold text-[#101114]">
              {powerShort}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-end justify-between gap-2">
            <div>
              {vehicle.emOferta && vehicle.precoAnterior && (
                <p className="font-condensed text-sm text-[#20232A]/50 line-through">
                  {formatBRL(vehicle.precoAnterior)}
                </p>
              )}
              <p className="font-condensed text-2xl font-bold tracking-tight text-[#101114]">
                {formatBRL(vehicle.preco)}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors group-hover:text-[#20232A] whitespace-nowrap">
              Ver mais
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {(onToggleFavorite || onToggleCompare) && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(vehicle.id);
                  }}
                  className={`inline-flex min-h-10 items-center justify-center gap-1.5 border text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isFavorite
                      ? 'border-[#101114] bg-[#101114] text-[#C5F542]'
                      : 'border-[#B4BAC4]/50 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-[#C5F542]' : ''}`} />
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
                  className={`inline-flex min-h-10 items-center justify-center gap-1.5 border text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isCompared
                      ? 'border-[#101114] bg-[#C5F542] text-[#101114]'
                      : 'border-[#B4BAC4]/50 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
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
