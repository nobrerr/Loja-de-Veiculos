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

function parseLeadingNumber(text: string): number | null {
  const match = text.replace(/\./g, '').match(/(\d+(?:,\d+)?)/);
  if (!match) return null;
  const num = Number(match[1].replace(',', '.'));
  return Number.isFinite(num) ? num : null;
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

  // Extract numeric scale ceilings strictly from real selected vehicles
  const maxPower = Math.max(
    1,
    ...activeVehicles.map((v) => parseLeadingNumber(v.especificacoes.potencia) || 0)
  );
  const maxSpeed = Math.max(
    1,
    ...activeVehicles.map((v) => parseLeadingNumber(v.especificacoes.velocidadeMaxima) || 0)
  );
  const maxPrice = Math.max(1, ...activeVehicles.map((v) => v.preco));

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
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Header Band */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#C5F542] uppercase">
                Telemetria Lado a Lado
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Comparador Visual
              </h1>
              <p className="mt-3 max-w-xl text-sm text-[#B4BAC4]">
                Selecione até 3 modelos do acervo para confrontar desempenho, medidas estruturais e posicionamento de valor em tempo real.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {activeVehicles.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCompare}
                  className="inline-flex items-center gap-1.5 border border-[#20232A] bg-[#20232A] px-4 py-2.5 text-xs font-semibold text-[#F5F5F5] hover:border-[#B4BAC4] whitespace-nowrap cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Limpar Seleção
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate({page: 'catalog'})}
                className="inline-flex items-center gap-2 bg-[#C5F542] px-5 py-2.5 text-xs font-bold tracking-wider text-[#101114] uppercase hover:bg-[#d7fb6d] whitespace-nowrap cursor-pointer"
              >
                Ver Catálogo
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
        {/* 3 Visual Slot Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {slots.map((vehicle, index) => (
            <div
              key={index}
              className="flex flex-col justify-between border border-[#B4BAC4]/50 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-condensed text-sm font-bold tracking-wider text-[#20232A]/70 uppercase">
                    Posição 0{index + 1}
                  </span>
                  {vehicle && (
                    <button
                      type="button"
                      onClick={() => onToggleCompare(vehicle.id)}
                      aria-label={`Remover ${vehicle.marca} ${vehicle.modelo} da comparação`}
                      className="inline-flex h-8 w-8 items-center justify-center text-[#20232A]/50 transition-colors hover:text-[#101114] cursor-pointer"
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
                  className="mt-2 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3 py-2.5 text-xs font-semibold text-[#101114] focus:border-[#101114] focus:outline-none"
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
                    className="aspect-[16/10] w-full overflow-hidden bg-[#101114] cursor-pointer"
                  >
                    <VehicleVisualStage
                      vehicle={vehicle}
                      className="transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#20232A]/65 uppercase">
                        {vehicle.marca}
                      </p>
                      <p className="font-display text-xl font-bold text-[#101114]">
                        {vehicle.modelo}
                      </p>
                    </div>
                    <p className="font-condensed text-xl font-bold text-[#101114]">
                      {formatBRL(vehicle.preco)}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-3 border-t border-[#F5F5F5] pt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate({page: 'vehicle', slug: vehicle.slug})}
                      className="text-xs font-bold text-[#101114] underline-offset-4 hover:underline cursor-pointer"
                    >
                      Ver ficha
                    </button>
                    <span aria-hidden="true" className="text-[#B4BAC4]">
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
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#101114] hover:text-[#20232A]"
                    >
                      Tenho interesse
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex aspect-[16/10] items-center justify-center border border-dashed border-[#B4BAC4] bg-[#F5F5F5] p-6 text-center">
                  <div>
                    <Scale className="mx-auto h-6 w-6 text-[#20232A]/40" />
                    <p className="mt-2 text-xs text-[#20232A]/65">
                      Escolha um automóvel acima para comparar
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Graphical Performance Comparison Bars */}
        {activeVehicles.length > 0 && (
          <section className="mt-10 border border-[#20232A] bg-[#101114] p-6 text-[#F5F5F5] sm:p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
              Indicadores Gráficos de Desempenho
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">
              Diferenças proporcionais entre os selecionados
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Potência Visual Bars */}
              <div>
                <p className="mb-3 text-xs font-semibold tracking-wider text-[#B4BAC4] uppercase">
                  Potência (cv)
                </p>
                <div className="space-y-3">
                  {activeVehicles.map((v) => {
                    const p = parseLeadingNumber(v.especificacoes.potencia) || 0;
                    const pct = Math.min(100, Math.round((p / maxPower) * 100));
                    return (
                      <div key={v.id}>
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-[#F5F5F5] truncate pr-2">
                            {v.marca} {v.modelo}
                          </span>
                          <span className="font-condensed text-base font-bold text-[#C5F542]">
                            {v.especificacoes.potencia.split(' a ')[0]}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full bg-[#20232A]">
                          <div style={{width: `${pct}%`}} className="h-full bg-[#C5F542]" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Velocidade Máxima Visual Bars */}
              <div>
                <p className="mb-3 text-xs font-semibold tracking-wider text-[#B4BAC4] uppercase">
                  Velocidade Máxima
                </p>
                <div className="space-y-3">
                  {activeVehicles.map((v) => {
                    const s = parseLeadingNumber(v.especificacoes.velocidadeMaxima) || 0;
                    const pct = Math.min(100, Math.round((s / maxSpeed) * 100));
                    return (
                      <div key={v.id}>
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-[#F5F5F5] truncate pr-2">
                            {v.marca} {v.modelo}
                          </span>
                          <span className="font-condensed text-base font-bold text-[#F5F5F5]">
                            {v.especificacoes.velocidadeMaxima}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full bg-[#20232A]">
                          <div style={{width: `${pct}%`}} className="h-full bg-[#F5F5F5]" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Posicionamento de Preço */}
              <div>
                <p className="mb-3 text-xs font-semibold tracking-wider text-[#B4BAC4] uppercase">
                  Investimento Relativo
                </p>
                <div className="space-y-3">
                  {activeVehicles.map((v) => {
                    const pct = Math.min(100, Math.round((v.preco / maxPrice) * 100));
                    return (
                      <div key={v.id}>
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-[#F5F5F5] truncate pr-2">
                            {v.marca} {v.modelo}
                          </span>
                          <span className="font-condensed text-base font-bold text-[#B4BAC4]">
                            {formatBRL(v.preco)}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full bg-[#20232A]">
                          <div style={{width: `${pct}%`}} className="h-full bg-[#B4BAC4]" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Side-by-Side Technical Matrix */}
        {activeVehicles.length > 0 && (
          <div className="mt-8 overflow-x-auto border border-[#B4BAC4]/50 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#20232A] bg-[#101114] text-[#F5F5F5]">
                  <th className="w-52 px-5 py-4 text-xs font-semibold tracking-wider text-[#B4BAC4] uppercase">
                    Especificação
                  </th>
                  {slots.map((vehicle, idx) => (
                    <th key={idx} className="px-5 py-4 font-display text-lg font-bold">
                      {vehicle ? `${vehicle.marca} ${vehicle.modelo}` : `Posição 0${idx + 1}`}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F5F5]">
                {specRows.map((row) => (
                  <tr key={row.label} className="transition-colors hover:bg-[#F5F5F5]/70">
                    <th className="bg-[#F5F5F5] px-5 py-3.5 text-xs font-semibold text-[#20232A]">
                      {row.label}
                    </th>
                    {slots.map((vehicle, idx) => (
                      <td
                        key={idx}
                        className={`px-5 py-3.5 text-sm text-[#101114] ${
                          row.label === 'Preço' ||
                          row.label === 'Quilometragem' ||
                          row.label === 'Dimensões (C × L × A)' ||
                          row.label === 'Peso em Ordem de Marcha'
                            ? 'font-condensed text-base font-bold'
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
    </div>
  );
}
