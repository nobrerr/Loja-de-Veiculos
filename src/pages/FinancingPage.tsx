import {FinancingSimulator} from '../components/FinancingSimulator';
import {AppRoute} from '../types/navigation';

interface FinancingPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function FinancingPage({onNavigate}: FinancingPageProps) {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-8 lg:py-16">
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
          Crédito & Leasing
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Simulador de Financiamento
          </h1>
          <button
            type="button"
            onClick={() => onNavigate({page: 'catalog'})}
            className="text-sm font-medium text-zinc-950 underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
          >
            Explorar veículos do catálogo
          </button>
        </div>
        <p className="mt-3 max-w-2xl text-base text-zinc-600">
          Selecione qualquer modelo do nosso estoque ou informe um valor personalizado para simular parcelas estimadas com entrada flexível de 20% a 80%.
        </p>
      </div>

      <div className="mt-10">
        <FinancingSimulator />
      </div>

      {/* 3-Step Credit Process */}
      <section className="mt-16 border-t border-zinc-200 pt-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950">
          Como funciona a aprovação privada
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border border-zinc-200 bg-white p-6">
            <p className="font-mono text-xs text-zinc-400">01</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
              Análise em até 2 horas
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Mesa dedicada junto aos principais bancos private do país para aprovação ágil de pessoa física ou jurídica.
            </p>
          </div>
          <div className="border border-zinc-200 bg-white p-6">
            <p className="font-mono text-xs text-zinc-400">02</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
              Veículo na troca como entrada
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Utilize seu automóvel atual como parte da entrada após avaliação técnica presencial ou digital.
            </p>
          </div>
          <div className="border border-zinc-200 bg-white p-6">
            <p className="font-mono text-xs text-zinc-400">03</p>
            <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950">
              Assinatura e liberação digital
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Formalização contratual eletrônica com transferência documental acompanhada por nossa equipe despachante.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
