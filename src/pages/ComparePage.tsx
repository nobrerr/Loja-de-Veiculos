import {ArrowRight, ArrowUpRight, Scale, Trash2, X} from 'lucide-react';
import {VehicleVisualStage} from '../components/VehicleVisualStage';
import {DEALERSHIP_INFO, VEHICLES, Vehicle} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {formatBRL, formatKm} from '../utils/format';

interface ComparePageProps {
  compareIds: string[];
  onSetCompareSlot: (slotIndex: number, id: string) => void;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function ComparePage({
  compareIds,
  onSetCompareSlot,
  onToggleCompare,
  onClearCompare,
  onNavigate,
}: ComparePageProps) {
  const slots: Array<Vehicle | null> = [0, 1, 2].map((index) => {
    const id = compareIds[index];
    return id ? VEHICLES.find((v) => v.id === id) || null : null;
  });

  const activeVehicles = slots.filter((v): v is Vehicle => v !== null);

  const specRows: Array<{
    label: string;
    render: (v: Vehicle) => string;
  }> = [
    {label: 'Preço', render: (v) => formatBRL(v.preco)},
    {
      label: 'Disponibilidade',
      render: (v) =>
        `${v.prontaEntrega ? 'Pronta entrega' : 'Sob encomenda'}${v.demonstrativo ? ' (Demonstrativo)' : ''}`,
    },
    {label: 'Categoria', render: (v) => v.categoria || 'Não informado'},
    {label: 'Ano / Modelo', render: (v) => v.anoModelo || String(v.ano)},
    {label: 'Quilometragem', render: (v) => formatKm(v.quilometragem)},
    {label: 'Motorização', render: (v) => v.especificacoes.motor || 'Não informado'},
    {label: 'Potência', render: (v) => v.especificacoes.potencia || 'Não informado'},
    {label: 'Torque', render: (v) => v.especificacoes.torque || 'Não informado'},
    {label: '0 a 100 km/h', render: (v) => v.especificacoes.aceleracao || 'Não informado'},
    {label: 'Velocidade Máxima', render: (v) => v.especificacoes.velocidadeMaxima || 'Não informado'},
    {label: 'Transmissão', render: (v) => v.especificacoes.transmissao || 'Não informado'},
    {label: 'Tração', render: (v) => v.especificacoes.tracao || 'Não informado'},
    {label: 'Combustível', render: (v) => v.especificacoes.combustivel || 'Não informado'},
    {label: 'Cor Externa', render: (v) => v.especificacoes.corExterna || 'Não informado'},
    {label: 'Acabamento Interno', render: (v) => v.especificacoes.interior || 'Não informado'},
    {label: 'Blindagem', render: (v) => (v.blindagem ? 'Nível III-A certificada' : 'Sem blindagem')},
    {
      label: 'Dimensões (C × L × A)',
      render: (v) =>
        v.dimensoes
          ? `${v.dimensoes.comprimentoMm} × ${v.dimensoes.larguraMm} × ${v.dimensoes.alturaMm} mm`
          : 'Não informado',
    },
    {
      label: 'Peso em Ordem de Marcha',
      render: (v) =>
        v.dimensoes?.pesoKg ? `${v.dimensoes.pesoKg.toLocaleString('pt-BR')} kg` : 'Não informado',
    },
  ];

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-8 lg:py-16">
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
          Análise Técnica Lado a Lado
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Comparador de Veículos
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              Compare até 3 automóveis do acervo simultaneamente com especificações organizadas.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {activeVehicles.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Limpar Seleção
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
            >
              Ver Catálogo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3 Slot Selector Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {slots.map((vehicle, index) => (
          <div
            key={index}
            className="flex flex-col justify-between border border-zinc-200 bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  Posição 0{index + 1}
                </span>
                {vehicle && (
                  <button
                    type="button"
                    onClick={() => onToggleCompare(vehicle.id)}
                    aria-label={`Remover ${vehicle.marca} ${vehicle.modelo} da comparação`}
                    className="inline-flex h-7 w-7 items-center justify-center text-zinc-400 transition-colors hover:text-zinc-950 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <label htmlFor={`compare-slot-${index}`} className="sr-only">
                Selecionar veículo {index + 1}
              </label>
              <select
                id={`compare-slot-${index}`}
                value={vehicle?.id || ''}
                onChange={(e) => onSetCompareSlot(index, e.target.value)}
                className="mt-2 w-full border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-950 focus:border-zinc-950 focus:outline-none"
              >
                <option value="">Selecionar veículo do catálogo...</option>
                {VEHICLES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.marca} {item.modelo} ({item.ano})
                  </option>
                ))}
              </select>
            </div>

            {vehicle ? (
              <div className="mt-4">
                <div
                  onClick={() => onNavigate({page: 'vehicle', slug: vehicle.slug})}
                  className="aspect-[4/3] w-full overflow-hidden bg-zinc-950 cursor-pointer"
                >
                  <VehicleVisualStage
                    vehicle={vehicle}
                    className="transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[11px] tracking-wider text-zinc-500 uppercase">
                      {vehicle.marca}
                    </p>
                    <p className="font-display text-lg font-semibold text-zinc-950">
                      {vehicle.modelo}
                    </p>
                  </div>
                  <p className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                    {formatBRL(vehicle.preco)}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-3 border-t border-zinc-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'vehicle', slug: vehicle.slug})}
                    className="text-xs font-medium text-zinc-950 underline-offset-4 hover:underline cursor-pointer"
                  >
                    Ver ficha
                  </button>
                  <span aria-hidden="true" className="text-zinc-300">
                    ·
                  </span>
                  <a
                    href={DEALERSHIP_INFO.googleFormsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('click_interest_form', {
                        origin: 'comparador',
                        vehicle: `${vehicle.marca} ${vehicle.modelo}`,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 hover:text-zinc-950"
                  >
                    Tenho interesse
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex aspect-[4/3] items-center justify-center border border-dashed border-zinc-200 bg-zinc-50 p-6 text-center">
                <div>
                  <Scale className="mx-auto h-6 w-6 text-zinc-300" />
                  <p className="mt-2 text-xs text-zinc-500">
                    Escolha um automóvel acima para comparar especificações
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Side-by-Side Technical Comparison Table */}
      {activeVehicles.length > 0 && (
        <div className="mt-10 overflow-x-auto border border-zinc-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-950 text-white">
                <th className="w-52 px-5 py-4 text-xs font-medium tracking-wider text-zinc-400 uppercase">
                  Especificação
                </th>
                {slots.map((vehicle, idx) => (
                  <th key={idx} className="px-5 py-4 font-display text-lg font-medium">
                    {vehicle ? `${vehicle.marca} ${vehicle.modelo}` : `Posição 0${idx + 1}`}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {specRows.map((row) => (
                <tr key={row.label} className="transition-colors hover:bg-zinc-50">
                  <th className="bg-zinc-50/70 px-5 py-3.5 text-xs font-medium text-zinc-600">
                    {row.label}
                  </th>
                  {slots.map((vehicle, idx) => (
                    <td
                      key={idx}
                      className={`px-5 py-3.5 text-sm text-zinc-900 ${
                        row.label === 'Preço' ||
                        row.label === 'Quilometragem' ||
                        row.label === 'Dimensões (C × L × A)' ||
                        row.label === 'Peso em Ordem de Marcha'
                          ? 'font-mono tabular-nums font-medium'
                          : ''
                      }`}
                    >
                      {vehicle ? row.render(vehicle) : '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
