import {ArrowRight, ArrowUpRight, Check, RotateCcw, Sparkles} from 'lucide-react';
import {useMemo, useState} from 'react';
import {VehicleCard} from '../components/VehicleCard';
import {
  ConsultantTrait,
  ConsultantUsage,
  DEALERSHIP_INFO,
  MARCAS_DISPONIVEIS,
  VEHICLES,
  Vehicle,
} from '../data/vehicles';
import {AppRoute, VehicleCategorySlug} from '../types/navigation';
import {trackEvent} from '../utils/analytics';

interface ConsultantPageProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

type BudgetRange = 'ate-1200' | '1200-2500' | '2500-4500' | 'acima-4500' | 'flexivel';

interface ConsultantAnswers {
  budget: BudgetRange | '';
  category: Exclude<VehicleCategorySlug, 'todas'> | '';
  brand: string;
  trait: ConsultantTrait | '';
  usage: ConsultantUsage | '';
}

const BUDGET_OPTIONS: Array<{value: BudgetRange; label: string; desc: string}> = [
  {
    value: 'ate-1200',
    label: 'Até R$ 1.200.000',
    desc: 'Sedãs esportivos, coupés executivos e elétricos',
  },
  {
    value: '1200-2500',
    label: 'R$ 1.200.000 a R$ 2.500.000',
    desc: 'Esportivos V8, SUVs blindados e grand tourers',
  },
  {
    value: '2500-4500',
    label: 'R$ 2.500.000 a R$ 4.500.000',
    desc: 'Superesportivos, Bentley, Aston Martin e Porsche GT',
  },
  {
    value: 'acima-4500',
    label: 'Acima de R$ 4.500.000',
    desc: 'Ferrari V8/V12, Lamborghini Revuelto e Rolls-Royce',
  },
  {
    value: 'flexivel',
    label: 'Faixa flexível',
    desc: 'Priorizo configuração, marca e procedência',
  },
];

const CATEGORY_OPTIONS: Array<{value: Exclude<VehicleCategorySlug, 'todas'>; label: string}> = [
  {value: 'superesportivos', label: 'Superesportivos'},
  {value: 'esportivos', label: 'Esportivos'},
  {value: 'suvs-de-luxo', label: 'SUVs de luxo'},
  {value: 'sedas-premium', label: 'Sedãs premium'},
  {value: 'eletricos', label: 'Elétricos'},
  {value: 'hibridos', label: 'Híbridos'},
];

const TRAIT_OPTIONS: Array<{value: ConsultantTrait; label: string}> = [
  {value: 'luxo', label: 'Luxo'},
  {value: 'conforto', label: 'Conforto'},
  {value: 'desempenho', label: 'Desempenho'},
  {value: 'exclusividade', label: 'Exclusividade'},
  {value: 'tecnologia', label: 'Tecnologia'},
];

const USAGE_OPTIONS: Array<{value: ConsultantUsage; label: string; desc: string}> = [
  {value: 'diario', label: 'Uso diário', desc: 'Versatilidade urbana, conforto e segurança'},
  {
    value: 'ocasional',
    label: 'Uso ocasional / Coleção',
    desc: 'Fins de semana, viagens e preservação de valor',
  },
];

function matchesBudget(price: number, budget: BudgetRange): boolean {
  switch (budget) {
    case 'ate-1200':
      return price <= 1200000;
    case '1200-2500':
      return price > 1200000 && price <= 2500000;
    case '2500-4500':
      return price > 2500000 && price <= 4500000;
    case 'acima-4500':
      return price > 4500000;
    case 'flexivel':
      return true;
  }
}

export function ConsultantPage({
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onNavigate,
}: ConsultantPageProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<ConsultantAnswers>({
    budget: '',
    category: '',
    brand: '',
    trait: '',
    usage: '',
  });
  const [completed, setCompleted] = useState(false);

  const recommendations = useMemo(() => {
    if (!completed || !answers.budget || !answers.category || !answers.trait || !answers.usage) {
      return [];
    }

    if (answers.brand === 'outra') {
      return [];
    }

    const scored: Array<{vehicle: Vehicle; score: number; reasons: string[]}> = [];

    for (const vehicle of VEHICLES) {
      const budgetMatch = matchesBudget(vehicle.preco, answers.budget);
      const categoryMatch = vehicle.categoriasNavegacao.includes(answers.category);
      const brandMatch =
        answers.brand === 'sem-preferencia' || answers.brand === vehicle.marca;

      if (!brandMatch || !categoryMatch || !budgetMatch) {
        continue;
      }

      let score = 60;
      const reasons: string[] = ['Compatível com investimento e categoria'];

      if (vehicle.perfilConsultor.valores.includes(answers.trait)) {
        score += 25;
        reasons.push(`Destaca-se em ${answers.trait}`);
      }
      if (vehicle.perfilConsultor.usos.includes(answers.usage)) {
        score += 15;
        reasons.push(
          answers.usage === 'diario' ? 'Indicado para uso diário' : 'Perfil colecionador / ocasional'
        );
      }

      scored.push({vehicle, score, reasons});
    }

    return scored.sort((a, b) => b.score - a.score);
  }, [answers, completed]);

  const finishConsultant = (finalAnswers: ConsultantAnswers) => {
    setAnswers(finalAnswers);
    setCompleted(true);
    trackEvent('complete_consultant', {
      budget: finalAnswers.budget,
      category: finalAnswers.category,
      brand: finalAnswers.brand,
      trait: finalAnswers.trait,
      usage: finalAnswers.usage,
    });
  };

  const resetConsultant = () => {
    setStep(0);
    setCompleted(false);
    setAnswers({
      budget: '',
      category: '',
      brand: '',
      trait: '',
      usage: '',
    });
  };

  const progressPct = completed ? 100 : ((step + 1) / 5) * 100;

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-8 lg:py-16">
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
          Consultor Automotivo Inteligente
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          Descubra seu próximo veículo
        </h1>
        <p className="mt-3 max-w-2xl text-base text-zinc-600">
          Responda a cinco perguntas objetivas para identificarmos os modelos do catálogo mais aderentes ao seu perfil ou iniciarmos uma curadoria personalizada.
        </p>
      </div>

      {!completed ? (
        <div className="mx-auto mt-10 max-w-3xl border border-zinc-200 bg-white p-6 sm:p-10">
          {/* Progress Bar */}
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="font-mono uppercase">Etapa 0{step + 1} de 05</span>
            <span className="font-mono tabular-nums">{Math.round(progressPct)}%</span>
          </div>
          <div className="mt-2.5 h-1 w-full bg-zinc-100">
            <div
              style={{width: `${progressPct}%`}}
              className="h-full bg-zinc-950 transition-all duration-300"
            />
          </div>

          {/* Step 1: Faixa de investimento */}
          {step === 0 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-zinc-950 sm:text-3xl">
                1. Qual sua faixa de investimento?
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BUDGET_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({...prev, budget: opt.value}));
                      setStep(1);
                    }}
                    className={`flex flex-col items-start border p-5 text-left transition-all cursor-pointer ${
                      answers.budget === opt.value
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-zinc-50/50 text-zinc-950 hover:border-zinc-950'
                    }`}
                  >
                    <span className="text-sm font-semibold">{opt.label}</span>
                    <span
                      className={`mt-1 text-xs ${
                        answers.budget === opt.value ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Categoria */}
          {step === 1 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-zinc-950 sm:text-3xl">
                2. Qual categoria de veículo você procura?
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CATEGORY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({...prev, category: opt.value}));
                      setStep(2);
                    }}
                    className={`flex items-center justify-between border p-4 text-left text-sm font-medium transition-all cursor-pointer ${
                      answers.category === opt.value
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-zinc-50/50 text-zinc-950 hover:border-zinc-950'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Marca */}
          {step === 2 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-zinc-950 sm:text-3xl">
                3. Possui alguma marca de preferência?
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({...prev, brand: 'sem-preferencia'}));
                    setStep(3);
                  }}
                  className="flex items-center justify-between border border-zinc-950 bg-zinc-950 p-4 text-left text-sm font-medium text-white transition-all hover:bg-zinc-800 cursor-pointer sm:col-span-2"
                >
                  <span>Sem preferência — considerar todas as marcas do acervo</span>
                  <ArrowRight className="h-4 w-4 text-zinc-300" />
                </button>
                {MARCAS_DISPONIVEIS.map((marca) => (
                  <button
                    key={marca}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({...prev, brand: marca}));
                      setStep(3);
                    }}
                    className={`flex items-center justify-between border p-4 text-left text-sm font-medium transition-all cursor-pointer ${
                      answers.brand === marca
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-zinc-50/50 text-zinc-950 hover:border-zinc-950'
                    }`}
                  >
                    <span>{marca}</span>
                    <ArrowRight className="h-4 w-4 opacity-60" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({...prev, brand: 'outra'}));
                    setStep(3);
                  }}
                  className="flex items-center justify-between border border-zinc-400 bg-zinc-100 p-4 text-left text-sm font-medium text-zinc-950 transition-all hover:border-zinc-950 cursor-pointer sm:col-span-2"
                >
                  <span>Outra marca ou edição especial fora do catálogo (curadoria sob medida)</span>
                  <ArrowRight className="h-4 w-4 text-zinc-700" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Principal Valor */}
          {step === 3 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-zinc-950 sm:text-3xl">
                4. O que você mais valoriza?
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TRAIT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => ({...prev, trait: opt.value}));
                      setStep(4);
                    }}
                    className={`flex items-center justify-between border p-4 text-left text-sm font-medium transition-all cursor-pointer ${
                      answers.trait === opt.value
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-zinc-50/50 text-zinc-950 hover:border-zinc-950'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Uso */}
          {step === 4 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-zinc-950 sm:text-3xl">
                5. Pretende utilizar o veículo diariamente ou ocasionalmente?
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {USAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => finishConsultant({...answers, usage: opt.value})}
                    className="flex flex-col items-start border border-zinc-200 bg-zinc-50/50 p-5 text-left transition-all hover:border-zinc-950 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-zinc-950">{opt.label}</span>
                    <span className="mt-1 text-xs text-zinc-500">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step > 0 && (
            <div className="mt-8 border-t border-zinc-100 pt-5">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 cursor-pointer"
              >
                ← Voltar para a etapa anterior
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10">
          {/* Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border border-zinc-200 bg-white p-5">
            <div className="flex items-center gap-2.5 text-sm text-zinc-800">
              <Sparkles className="h-4 w-4 text-zinc-700" />
              <span>
                Análise concluída com base nas suas preferências de{' '}
                <strong className="font-semibold text-zinc-950">{answers.trait}</strong> e uso{' '}
                <strong className="font-semibold text-zinc-950">
                  {answers.usage === 'diario' ? 'diário' : 'ocasional'}
                </strong>
                .
              </span>
            </div>
            <button
              type="button"
              onClick={resetConsultant}
              className="inline-flex items-center gap-1.5 border border-zinc-300 px-3.5 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-950 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Refazer Consulta
            </button>
          </div>

          {recommendations.length > 0 ? (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-zinc-950 sm:text-3xl">
                Veículos recomendados no acervo ({recommendations.length})
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {recommendations.map(({vehicle, reasons}) => (
                  <div key={vehicle.id} className="flex flex-col">
                    <div className="mb-2 flex flex-wrap items-center gap-x-2 text-xs text-zinc-600">
                      <Check className="h-3.5 w-3.5 text-zinc-950" />
                      <span>{reasons.join(' · ')}</span>
                    </div>
                    <VehicleCard
                      vehicle={vehicle}
                      onSelect={(slug) => onNavigate({page: 'vehicle', slug})}
                      isFavorite={isFavorite(vehicle.id)}
                      onToggleFavorite={onToggleFavorite}
                      isCompared={isCompared(vehicle.id)}
                      onToggleCompare={onToggleCompare}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-10 border border-zinc-200 bg-white p-6 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    Procura outra configuração ou modelo exclusivo?
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Nossa curadoria automotiva localiza configurações específicas sob demanda. No formulário, escolha a opção para informar outro modelo caso necessário.
                  </p>
                </div>
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_interest_form', {origin: 'consultor_complementar'})
                  }
                  className="mt-4 inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap sm:mt-0"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4 text-zinc-300" />
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-8 border border-zinc-800 bg-zinc-950 p-8 text-white sm:p-12">
              <p className="text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
                Curadoria Sob Medida
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                Não há um exemplar exato disponível nessa combinação — e podemos localizá-lo para você.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                A Vértice Motors atende tanto clientes interessados nas unidades expostas em estoque quanto quem busca configurações e séries especiais sob encomenda. No Google Forms, é possível selecionar outro modelo caso ainda não conste na lista suspensa.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_interest_form', {origin: 'consultor_sem_match'})
                  }
                  className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="border border-zinc-600 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white whitespace-nowrap cursor-pointer"
                >
                  Explorar todo o catálogo
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
