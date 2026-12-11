import {ArrowRight} from 'lucide-react';
import {FinancingSimulator} from '../components/FinancingSimulator';
import {AppRoute} from '../types/navigation';

interface FinancingPageProps {
  onNavigate: (route: AppRoute) => void;
}

const CREDIT_STEPS = [
  {
    code: '01',
    title: 'Análise em até 2 horas',
    desc: 'Mesa dedicada junto aos principais bancos private do país para aprovação ágil de pessoa física ou jurídica.',
  },
  {
    code: '02',
    title: 'Veículo na troca como entrada',
    desc: 'Utilize seu automóvel atual como parte da entrada após avaliação técnica presencial nos Jardins ou digital.',
  },
  {
    code: '03',
    title: 'Assinatura e liberação digital',
    desc: 'Formalização contratual eletrônica com transferência documental acompanhada por nossa equipe despachante.',
  },
] as const;

export function FinancingPage({onNavigate}: FinancingPageProps) {
  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Financial Benchmark Masthead */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-6 border-b border-[#20232A] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Crédito & Leasing Privado
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                Simulador de Financiamento
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                Selecione qualquer exemplar do catálogo ou configure um valor personalizado para simular parcelas estimadas em Reais (R$) com entrada flexível.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({page: 'catalog'})}
              className="inline-flex h-11 items-center gap-2 border border-[#B4BAC4]/40 px-5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#C5F542] hover:text-[#C5F542] whitespace-nowrap cursor-pointer"
            >
              Explorar veículos do catálogo
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="border border-[#20232A] bg-[#20232A]/45 p-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B4BAC4] uppercase">
                Taxa Referência Prime
              </p>
              <p className="mt-1 font-condensed text-3xl font-semibold text-[#C5F542] tabular-nums">
                1,19% A.M.
              </p>
            </div>
            <div className="border border-[#20232A] bg-[#20232A]/45 p-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B4BAC4] uppercase">
                Faixa de Entrada
              </p>
              <p className="mt-1 font-condensed text-3xl font-semibold text-[#F5F5F5] tabular-nums">
                20% A 80%
              </p>
            </div>
            <div className="border border-[#20232A] bg-[#20232A]/45 p-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B4BAC4] uppercase">
                Prazos Disponíveis
              </p>
              <p className="mt-1 font-condensed text-3xl font-semibold text-[#F5F542] tabular-nums">
                12X A 60X
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simulator Workbench */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
        <FinancingSimulator />

        {/* 3-Step Credit Process */}
        <div className="mt-16 border-t border-[#B4BAC4]/45 pt-14">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#20232A] uppercase">
            Fluxo Bancário
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114]">
            Como funciona a aprovação privada
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-px border border-[#B4BAC4]/45 bg-[#B4BAC4]/45 md:grid-cols-3">
            {CREDIT_STEPS.map((item) => (
              <div key={item.code} className="bg-white p-7">
                <p className="font-condensed text-3xl font-semibold text-[#101114] tabular-nums">
                  {item.code}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#101114]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#20232A]/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
