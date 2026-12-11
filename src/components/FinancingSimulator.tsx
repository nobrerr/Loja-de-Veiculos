import {Calculator, MessageCircle} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {VEHICLES, Vehicle} from '../data/vehicles';
import {
  buildWhatsAppUrl,
  calculateFinancing,
  formatBRL,
  formatBRLDetailed,
} from '../utils/format';

interface FinancingSimulatorProps {
  preselectedVehicle?: Vehicle;
  compact?: boolean;
}

const PRAZOS = [12, 24, 36, 48, 60] as const;
const PERFIS_TAXA = [
  {id: 'prime', label: 'Prime Private', taxaMensal: 1.19, detalhe: '1,19% a.m.'},
  {id: 'executivo', label: 'Executivo', taxaMensal: 1.39, detalhe: '1,39% a.m.'},
  {id: 'padrao', label: 'Padrão', taxaMensal: 1.59, detalhe: '1,59% a.m.'},
] as const;

export function FinancingSimulator({preselectedVehicle, compact = false}: FinancingSimulatorProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    preselectedVehicle ? preselectedVehicle.slug : VEHICLES[0].slug
  );
  const [customValue, setCustomValue] = useState<number>(
    preselectedVehicle ? preselectedVehicle.preco : VEHICLES[0].preco
  );
  const [entradaPercent, setEntradaPercent] = useState<number>(30);
  const [prazo, setPrazo] = useState<number>(48);
  const [perfilId, setPerfilId] = useState<string>('prime');

  useEffect(() => {
    if (preselectedVehicle) {
      setSelectedSlug(preselectedVehicle.slug);
      setCustomValue(preselectedVehicle.preco);
    }
  }, [preselectedVehicle]);

  const activeVehicle = useMemo(
    () => VEHICLES.find((v) => v.slug === selectedSlug),
    [selectedSlug]
  );

  const valorVeiculo =
    selectedSlug === 'custom'
      ? customValue
      : activeVehicle
        ? activeVehicle.preco
        : customValue;

  const valorEntrada = Math.round((valorVeiculo * entradaPercent) / 100);
  const perfil = PERFIS_TAXA.find((p) => p.id === perfilId) || PERFIS_TAXA[0];

  const resultado = useMemo(
    () => calculateFinancing(valorVeiculo, valorEntrada, prazo, perfil.taxaMensal),
    [valorVeiculo, valorEntrada, prazo, perfil.taxaMensal]
  );

  const totalParaBarra = Math.max(1, resultado.totalPago);
  const pctEntrada = (valorEntrada / totalParaBarra) * 100;
  const pctPrincipal = (resultado.valorFinanciado / totalParaBarra) * 100;
  const pctJuros = (resultado.totalJuros / totalParaBarra) * 100;

  const vehicleName =
    selectedSlug === 'custom'
      ? `Veículo de ${formatBRL(valorVeiculo)}`
      : activeVehicle
        ? `${activeVehicle.marca} ${activeVehicle.modelo} (${activeVehicle.ano})`
        : 'Veículo selecionado';

  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Realizei uma simulação no site da Vértice Motors para ${vehicleName}: Valor ${formatBRL(valorVeiculo)}, Entrada de ${formatBRL(valorEntrada)} (${entradaPercent}%), em ${prazo}x com parcela estimada de ${formatBRLDetailed(resultado.valorParcela)}. Gostaria de uma proposta personalizada.`
  );

  return (
    <div className="border border-[#B4BAC4]/50 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="p-6 sm:p-10 lg:col-span-7">
          <div className="flex items-center gap-2.5 text-[#101114]">
            <Calculator className="h-4 w-4 text-[#20232A]" />
            <h3 className="font-display text-2xl font-bold tracking-tight">
              Simulador de Financiamento
            </h3>
          </div>
          <p className="mt-1.5 text-sm text-[#20232A]/75">
            Ajuste entrada, prazo e perfil de crédito para estimar parcelas mensais em tempo real.
          </p>

          <div className="mt-7 space-y-6">
            {!preselectedVehicle ? (
              <div>
                <label
                  htmlFor="sim-vehicle"
                  className="block text-xs font-semibold tracking-wider text-[#20232A]/80 uppercase"
                >
                  Veículo de referência
                </label>
                <select
                  id="sim-vehicle"
                  value={selectedSlug}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedSlug(val);
                    const found = VEHICLES.find((v) => v.slug === val);
                    if (found) setCustomValue(found.preco);
                  }}
                  className="mt-2 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3.5 py-3 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={v.slug}>
                      {v.marca} {v.modelo} ({v.ano}) — {formatBRL(v.preco)}
                    </option>
                  ))}
                  <option value="custom">Outro valor personalizado</option>
                </select>
              </div>
            ) : (
              <div className="flex items-center justify-between border-b border-[#F5F5F5] pb-4">
                <span className="text-xs font-semibold tracking-wider text-[#20232A]/65 uppercase">
                  Veículo selecionado
                </span>
                <span className="text-sm font-bold text-[#101114]">
                  {preselectedVehicle.marca} {preselectedVehicle.modelo} ·{' '}
                  <span className="font-condensed text-lg">
                    {formatBRL(preselectedVehicle.preco)}
                  </span>
                </span>
              </div>
            )}

            {selectedSlug === 'custom' && !preselectedVehicle && (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="sim-custom-value"
                    className="font-semibold tracking-wider text-[#20232A]/80 uppercase"
                  >
                    Valor do veículo
                  </label>
                  <span className="font-condensed text-xl font-bold text-[#101114]">
                    {formatBRL(customValue)}
                  </span>
                </div>
                <input
                  id="sim-custom-value"
                  type="range"
                  min={250000}
                  max={8500000}
                  step={50000}
                  value={customValue}
                  onChange={(e) => setCustomValue(Number(e.target.value))}
                  className="perf-range mt-3 w-full"
                />
                <div className="mt-1.5 flex justify-between font-condensed text-xs text-[#20232A]/60">
                  <span>R$ 250 mil</span>
                  <span>R$ 8,5 mi</span>
                </div>
              </div>
            )}

            {/* Down Payment */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="sim-entrada"
                  className="text-xs font-semibold tracking-wider text-[#20232A]/80 uppercase"
                >
                  Valor de entrada ({entradaPercent}%)
                </label>
                <span className="font-condensed text-2xl font-bold text-[#101114]">
                  {formatBRL(valorEntrada)}
                </span>
              </div>
              <input
                id="sim-entrada"
                type="range"
                min={20}
                max={80}
                step={5}
                value={entradaPercent}
                onChange={(e) => setEntradaPercent(Number(e.target.value))}
                className="perf-range mt-3 w-full"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {[20, 30, 40, 50, 60].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setEntradaPercent(pct)}
                    className={`px-3.5 py-2 font-condensed text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      entradaPercent === pct
                        ? 'bg-[#101114] text-[#C5F542]'
                        : 'border border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            {/* Term */}
            <div>
              <span className="block text-xs font-semibold tracking-wider text-[#20232A]/80 uppercase">
                Prazo de pagamento
              </span>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {PRAZOS.map((meses) => (
                  <button
                    key={meses}
                    type="button"
                    onClick={() => setPrazo(meses)}
                    className={`py-2.5 font-condensed text-base font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      prazo === meses
                        ? 'bg-[#101114] text-[#C5F542]'
                        : 'border border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                    }`}
                  >
                    {meses}x
                  </button>
                ))}
              </div>
            </div>

            {/* Rate Profile */}
            {!compact && (
              <div>
                <span className="block text-xs font-semibold tracking-wider text-[#20232A]/80 uppercase">
                  Perfil de taxa estimada
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {PERFIS_TAXA.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPerfilId(item.id)}
                      className={`flex flex-col items-start border p-3.5 text-left transition-colors cursor-pointer ${
                        perfilId === item.id
                          ? 'border-[#101114] bg-[#101114] text-[#F5F5F5]'
                          : 'border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114] hover:border-[#101114]'
                      }`}
                    >
                      <span className="text-xs font-semibold">{item.label}</span>
                      <span
                        className={`mt-0.5 font-condensed text-base font-semibold ${
                          perfilId === item.id ? 'text-[#C5F542]' : 'text-[#20232A]/70'
                        }`}
                      >
                        {item.detalhe}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Output Summary */}
        <div className="flex flex-col justify-between bg-[#101114] p-6 text-[#F5F5F5] sm:p-10 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C5F542] uppercase">
              Parcela Mensal Estimada ({prazo}x)
            </p>
            <p className="mt-2 font-condensed text-5xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
              {formatBRLDetailed(resultado.valorParcela)}
            </p>
            <p className="mt-1.5 text-xs text-[#B4BAC4]">
              Taxa nominal de {perfil.taxaMensal.toFixed(2).replace('.', ',')}% a.m. · Tabela Price
            </p>

            {/* Proportional Breakdown Bar */}
            <div className="mt-7">
              <div className="flex h-2 w-full overflow-hidden bg-[#20232A]">
                <div
                  style={{width: `${pctEntrada}%`}}
                  className="bg-[#C5F542] transition-all duration-300"
                  title="Entrada"
                />
                <div
                  style={{width: `${pctPrincipal}%`}}
                  className="bg-[#F5F5F5] transition-all duration-300"
                  title="Valor financiado"
                />
                <div
                  style={{width: `${pctJuros}%`}}
                  className="bg-[#B4BAC4]/45 transition-all duration-300"
                  title="Juros estimados"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-[#B4BAC4]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-[#C5F542]" />
                  Entrada
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-[#F5F5F5]" />
                  Financiado
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-[#B4BAC4]/45" />
                  Juros estimados
                </span>
              </div>
            </div>

            <dl className="mt-7 space-y-3 border-t border-[#20232A] pt-6 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#B4BAC4]">Valor do veículo</dt>
                <dd className="font-condensed text-lg font-semibold text-[#F5F5F5]">
                  {formatBRL(valorVeiculo)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#B4BAC4]">Entrada ({entradaPercent}%)</dt>
                <dd className="font-condensed text-lg font-semibold text-[#C5F542]">
                  {formatBRL(valorEntrada)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#B4BAC4]">Saldo a financiar</dt>
                <dd className="font-condensed text-lg font-semibold text-[#F5F5F5]">
                  {formatBRL(resultado.valorFinanciado)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#B4BAC4]">CET anual aproximado</dt>
                <dd className="font-condensed text-lg font-semibold text-[#F5F5F5]">
                  {resultado.cetAnualEstimado.toFixed(2).replace('.', ',')}% a.a.
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#20232A] pt-3">
                <dt className="font-semibold text-[#F5F5F5]">Total estimado a prazo</dt>
                <dd className="font-condensed text-2xl font-bold text-[#F5F5F5]">
                  {formatBRL(resultado.totalPago)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-[#C5F542] px-5 py-3.5 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar Simulação no WhatsApp
            </a>
            <p className="mt-3 text-[11px] leading-relaxed text-[#B4BAC4]/80">
              Valores meramente estimativos para demonstração. Sujeito à análise cadastral e aprovação bancária.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
