import {ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw, Sparkles} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {VehicleCard} from '../components/VehicleCard';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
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

const BUDGET_OPTIONS: Array<{
  value: BudgetRange;
  code: string;
  label: string;
  desc: string;
  image: string;
}> = [
  {
    value: 'ate-1200',
    code: 'TIER 01',
    label: 'Até R$ 1.200.000',
    desc: 'Sedãs esportivos, coupés executivos e elétricos',
    image: EDITORIAL_ASSETS.bmwM3,
  },
  {
    value: '1200-2500',
    code: 'TIER 02',
    label: 'R$ 1.200.000 a R$ 2.500.000',
    desc: 'Esportivos V8, SUVs blindados e grand tourers',
    image: EDITORIAL_ASSETS.amgGt,
  },
  {
    value: '2500-4500',
    code: 'TIER 03',
    label: 'R$ 2.500.000 a R$ 4.500.000',
    desc: 'Superesportivos, Bentley, Aston Martin e Porsche GT',
    image: EDITORIAL_ASSETS.porscheGt3,
  },
  {
    value: 'acima-4500',
    code: 'TIER 04',
    label: 'Acima de R$ 4.500.000',
    desc: 'Ferrari V8/V12, Lamborghini Revuelto e Rolls-Royce',
    image: EDITORIAL_ASSETS.ferrariSf90,
  },
  {
    value: 'flexivel',
    code: 'BESPOKE',
    label: 'Faixa flexível',
    desc: 'Priorizo configuração, marca e procedência',
    image: EDITORIAL_ASSETS.showroom,
  },
];

const CATEGORY_OPTIONS: Array<{
  value: Exclude<VehicleCategorySlug, 'todas'>;
  label: string;
  tagline: string;
  image: string;
}> = [
  {
    value: 'superesportivos',
    label: 'Superesportivos',
    tagline: 'Arquitetura leve, motor central e foco visceral',
    image: EDITORIAL_ASSETS.ferrariSf90,
  },
  {
    value: 'esportivos',
    label: 'Esportivos',
    tagline: 'Grand tourers e coupés de precisão para estrada e pista',
    image: EDITORIAL_ASSETS.porscheGt3,
  },
  {
    value: 'suvs-de-luxo',
    label: 'SUVs de luxo',
    tagline: 'Presença executiva, conforto elevado e blindagem III-A',
    image: EDITORIAL_ASSETS.rangeRover,
  },
  {
    value: 'sedas-premium',
    label: 'Sedãs premium',
    tagline: 'Refinamento diplomático com desempenho reservado',
    image: EDITORIAL_ASSETS.rollsRoyceSpectre,
  },
  {
    value: 'eletricos',
    label: 'Elétricos',
    tagline: 'Torque instantâneo de alta voltagem e silêncio absoluto',
    image: EDITORIAL_ASSETS.audiEtron,
  },
  {
    value: 'hibridos',
    label: 'Híbridos',
    tagline: 'Propulsão combinada V8/V12 de última geração',
    image: EDITORIAL_ASSETS.lamborghiniRevuelto,
  },
];

const TRAIT_OPTIONS: Array<{
  value: ConsultantTrait;
  label: string;
  desc: string;
  image: string;
}> = [
  {
    value: 'luxo',
    label: 'Luxo',
    desc: 'Couro artesanal, metais escovados e sofisticação silenciosa',
    image: EDITORIAL_ASSETS.luxuryLeather,
  },
  {
    value: 'conforto',
    label: 'Conforto',
    desc: 'Suspensão adaptativa, isolamento acústico e suavidade urbana',
    image: EDITORIAL_ASSETS.rangeRover,
  },
  {
    value: 'desempenho',
    label: 'Desempenho',
    desc: 'Chassi rígido, aerodinâmica ativa e resposta imediata',
    image: EDITORIAL_ASSETS.trackSilhouette,
  },
  {
    value: 'exclusividade',
    label: 'Exclusividade',
    desc: 'Produção restrita, configurações raras e presença singular',
    image: EDITORIAL_ASSETS.rollsRoyceSpectre,
  },
  {
    value: 'tecnologia',
    label: 'Tecnologia',
    desc: 'Telemetria digital, assistência de ponta e propulsão híbrida/EV',
    image: EDITORIAL_ASSETS.cockpitCarbon,
  },
];

const USAGE_OPTIONS: Array<{
  value: ConsultantUsage;
  code: string;
  label: string;
  desc: string;
  image: string;
}> = [
  {
    value: 'diario',
    code: 'USO 01',
    label: 'Uso diário',
    desc: 'Versatilidade urbana, ergonomia executiva, conforto e segurança em trajetos frequentes',
    image: EDITORIAL_ASSETS.audiEtron,
  },
  {
    value: 'ocasional',
    code: 'USO 02',
    label: 'Uso ocasional / Coleção',
    desc: 'Fins de semana, viagens especiais, track days e preservação de valor em acervo',
    image: EDITORIAL_ASSETS.lamborghiniRevuelto,
  },
];

const STEP_LABELS = ['Investimento', 'Categoria', 'Marca', 'Prioridade', 'Uso'] as const;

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

  const selectedBudgetLabel =
    BUDGET_OPTIONS.find((b) => b.value === answers.budget)?.label || '';
  const selectedCategoryLabel =
    CATEGORY_OPTIONS.find((c) => c.value === answers.category)?.label || '';

  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Architectural Header & Progress */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-10 sm:px-8 lg:pt-16 lg:pb-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Consultor Automotivo Inteligente
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F5F5F5] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                Descubra o seu estilo automotivo
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B4BAC4]">
                Cinco perguntas visuais e objetivas para cruzar sua faixa de investimento, estilo de condução e preferência de marca com o acervo Vértice Motors.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="font-condensed text-xs tracking-[0.2em] text-[#B4BAC4] uppercase">
                Progresso da Análise
              </p>
              <p className="mt-1 font-condensed text-5xl font-semibold text-[#F5F5F5] tabular-nums">
                {completed ? '05 / 05' : `0${step + 1} / 05`}
              </p>
            </div>
          </div>

          {/* 5-Stage Progress Strip */}
          <div className="mt-10 border-t border-[#20232A] pt-6">
            <div className="grid grid-cols-5 gap-2">
              {STEP_LABELS.map((label, idx) => {
                const isDone = completed || idx < step;
                const isActive = !completed && idx === step;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={completed || idx > step}
                    onClick={() => {
                      if (!completed && idx <= step) setStep(idx);
                    }}
                    className={`group text-left transition-opacity ${
                      idx <= step && !completed ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div
                      className={`h-1 w-full transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#C5F542]'
                          : isDone
                            ? 'bg-[#F5F5F5]'
                            : 'bg-[#20232A]'
                      }`}
                    />
                    <div className="mt-2.5 flex items-center gap-2">
                      <span
                        className={`font-condensed text-xs font-semibold tracking-wider ${
                          isActive
                            ? 'text-[#C5F542]'
                            : isDone
                              ? 'text-[#F5F5F5]'
                              : 'text-[#B4BAC4]/50'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`hidden text-xs font-medium sm:inline ${
                          isActive || isDone ? 'text-[#F5F5F5]' : 'text-[#B4BAC4]/50'
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Stage */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
        {!completed ? (
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={`consultant-step-${step}`}
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              >
                {/* Step 1: Budget */}
                {step === 0 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B4BAC4]/40 pb-6">
                      <div>
                        <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                          Etapa 01 · Posicionamento
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
                          Qual sua faixa de investimento?
                        </h2>
                      </div>
                      <span className="font-condensed text-sm font-semibold tracking-wider text-[#20232A] tabular-nums">
                        {Math.round(progressPct)}% CONCLUÍDO
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {BUDGET_OPTIONS.map((opt) => {
                        const active = answers.budget === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => ({...prev, budget: opt.value}));
                              setStep(1);
                            }}
                            className={`group flex flex-col overflow-hidden border text-left transition-all duration-200 cursor-pointer ${
                              active
                                ? 'border-[#101114] bg-[#101114] text-[#F5F5F5]'
                                : 'border-[#B4BAC4]/45 bg-white text-[#101114] hover:border-[#101114]'
                            }`}
                          >
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#101114]">
                              <img
                                src={opt.image}
                                alt={opt.label}
                                className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/80 via-transparent to-transparent" />
                              <span
                                className={`absolute top-3 left-3 px-2 py-1 font-condensed text-[11px] font-semibold tracking-[0.16em] uppercase ${
                                  active
                                    ? 'bg-[#C5F542] text-[#101114]'
                                    : 'bg-[#101114]/85 text-[#F5F5F5]'
                                }`}
                              >
                                {opt.code}
                              </span>
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-5">
                              <div>
                                <p className="font-condensed text-2xl font-semibold tracking-tight">
                                  {opt.label}
                                </p>
                                <p
                                  className={`mt-1.5 text-xs leading-relaxed ${
                                    active ? 'text-[#B4BAC4]' : 'text-[#20232A]/75'
                                  }`}
                                >
                                  {opt.desc}
                                </p>
                              </div>
                              <div
                                className={`mt-4 flex items-center justify-between border-t pt-3 text-xs font-semibold tracking-wider uppercase ${
                                  active
                                    ? 'border-[#20232A] text-[#C5F542]'
                                    : 'border-[#F5F5F5] text-[#101114]'
                                }`}
                              >
                                <span>Selecionar faixa</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Category */}
                {step === 1 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B4BAC4]/40 pb-6">
                      <div>
                        <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                          Etapa 02 · Arquitetura
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
                          Qual categoria de veículo você procura?
                        </h2>
                      </div>
                      <span className="font-condensed text-sm font-semibold tracking-wider text-[#20232A] tabular-nums">
                        {selectedBudgetLabel}
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {CATEGORY_OPTIONS.map((opt) => {
                        const active = answers.category === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => ({...prev, category: opt.value}));
                              setStep(2);
                            }}
                            className={`group relative aspect-[4/3] overflow-hidden border text-left transition-all cursor-pointer ${
                              active ? 'border-[#C5F542]' : 'border-[#20232A] hover:border-[#101114]'
                            }`}
                          >
                            <img
                              src={opt.image}
                              alt={opt.label}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/35 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-6 text-[#F5F5F5]">
                              <div className="flex items-center justify-between gap-3">
                                <p className="font-display text-2xl font-semibold tracking-tight">
                                  {opt.label}
                                </p>
                                <span
                                  className={`flex h-8 w-8 items-center justify-center transition-colors ${
                                    active
                                      ? 'bg-[#C5F542] text-[#101114]'
                                      : 'bg-[#101114]/80 text-[#F5F5F5] group-hover:bg-[#C5F542] group-hover:text-[#101114]'
                                  }`}
                                >
                                  <ArrowRight className="h-4 w-4" />
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#B4BAC4]">
                                {opt.tagline}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 3: Brand */}
                {step === 2 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B4BAC4]/40 pb-6">
                      <div>
                        <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                          Etapa 03 · Fabricante
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
                          Possui alguma marca de preferência?
                        </h2>
                      </div>
                      <span className="font-condensed text-sm font-semibold tracking-wider text-[#20232A]">
                        {selectedCategoryLabel.toUpperCase()}
                      </span>
                    </div>

                    <div className="mt-8 space-y-4">
                      <button
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({...prev, brand: 'sem-preferencia'}));
                          setStep(3);
                        }}
                        className="flex w-full items-center justify-between border border-[#101114] bg-[#101114] px-6 py-5 text-left text-[#F5F5F5] transition-colors hover:bg-[#20232A] cursor-pointer"
                      >
                        <div>
                          <span className="font-condensed text-[11px] font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                            Recomendado
                          </span>
                          <p className="mt-1 font-display text-xl font-semibold">
                            Sem preferência — considerar todas as marcas do acervo
                          </p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-[#C5F542]" />
                      </button>

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {MARCAS_DISPONIVEIS.map((marca) => {
                          const active = answers.brand === marca;
                          const brandCount = VEHICLES.filter((v) => v.marca === marca).length;
                          return (
                            <button
                              key={marca}
                              type="button"
                              onClick={() => {
                                setAnswers((prev) => ({...prev, brand: marca}));
                                setStep(3);
                              }}
                              className={`flex items-center justify-between border px-5 py-4 text-left transition-all cursor-pointer ${
                                active
                                  ? 'border-[#101114] bg-[#101114] text-[#F5F5F5]'
                                  : 'border-[#B4BAC4]/45 bg-white text-[#101114] hover:border-[#101114]'
                              }`}
                            >
                              <div>
                                <p className="font-display text-base font-semibold">{marca}</p>
                                <p
                                  className={`font-condensed text-xs tracking-wider uppercase ${
                                    active ? 'text-[#C5F542]' : 'text-[#20232A]/60'
                                  }`}
                                >
                                  {brandCount} {brandCount === 1 ? 'exemplar' : 'exemplares'}
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 opacity-60" />
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({...prev, brand: 'outra'}));
                          setStep(3);
                        }}
                        className="flex w-full items-center justify-between border border-[#B4BAC4]/60 bg-white px-6 py-4 text-left text-sm font-semibold text-[#101114] transition-colors hover:border-[#101114] cursor-pointer"
                      >
                        <span>
                          Outra marca ou edição especial fora do catálogo (curadoria sob medida)
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#20232A]" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Principal Valor */}
                {step === 3 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B4BAC4]/40 pb-6">
                      <div>
                        <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                          Etapa 04 · Essência
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
                          O que você mais valoriza?
                        </h2>
                      </div>
                      <span className="font-condensed text-sm font-semibold tracking-wider text-[#20232A] uppercase">
                        {answers.brand === 'sem-preferencia' ? 'Todas as Marcas' : answers.brand}
                      </span>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                      {TRAIT_OPTIONS.map((opt) => {
                        const active = answers.trait === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => ({...prev, trait: opt.value}));
                              setStep(4);
                            }}
                            className={`group flex flex-col overflow-hidden border text-left transition-all cursor-pointer ${
                              active
                                ? 'border-[#101114] bg-[#101114] text-[#F5F5F5]'
                                : 'border-[#B4BAC4]/45 bg-white text-[#101114] hover:border-[#101114]'
                            }`}
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-[#101114]">
                              <img
                                src={opt.image}
                                alt={opt.label}
                                className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/70 via-transparent to-transparent" />
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-4">
                              <div>
                                <p className="font-display text-xl font-semibold">{opt.label}</p>
                                <p
                                  className={`mt-1.5 text-xs leading-relaxed ${
                                    active ? 'text-[#B4BAC4]' : 'text-[#20232A]/75'
                                  }`}
                                >
                                  {opt.desc}
                                </p>
                              </div>
                              <div
                                className={`mt-4 flex items-center justify-between pt-2 text-[11px] font-semibold tracking-wider uppercase ${
                                  active ? 'text-[#C5F542]' : 'text-[#101114]'
                                }`}
                              >
                                <span>Priorizar</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 5: Uso */}
                {step === 4 && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B4BAC4]/40 pb-6">
                      <div>
                        <p className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                          Etapa 05 · Rotina de Condução
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
                          Pretende utilizar o veículo diariamente ou ocasionalmente?
                        </h2>
                      </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                      {USAGE_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => finishConsultant({...answers, usage: opt.value})}
                          className="group relative aspect-[16/10] overflow-hidden border border-[#20232A] bg-[#101114] text-left transition-all hover:border-[#101114] cursor-pointer"
                        >
                          <img
                            src={opt.image}
                            alt={opt.label}
                            className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/45 to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 p-7 text-[#F5F5F5]">
                            <span className="inline-block bg-[#C5F542] px-2.5 py-0.5 font-condensed text-[11px] font-semibold tracking-[0.16em] text-[#101114] uppercase">
                              {opt.code}
                            </span>
                            <div className="mt-3 flex items-center justify-between gap-4">
                              <p className="font-display text-3xl font-semibold">{opt.label}</p>
                              <ArrowRight className="h-5 w-5 text-[#C5F542] transition-transform group-hover:translate-x-1" />
                            </div>
                            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#B4BAC4] sm:text-sm">
                              {opt.desc}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {step > 0 && (
              <div className="mt-8 border-t border-[#B4BAC4]/35 pt-6">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#20232A] uppercase transition-colors hover:text-[#101114] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Voltar para a etapa anterior
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            {/* Dark Result Summary Header */}
            <div className="border border-[#20232A] bg-[#101114] p-6 text-[#F5F5F5] sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                    <Sparkles className="h-4 w-4" />
                    Perfil Automotivo Definido
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                    Seleção alinhada à sua preferência por {answers.trait} e uso{' '}
                    {answers.usage === 'diario' ? 'diário' : 'ocasional / coleção'}.
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold tracking-wider uppercase">
                    <span className="border border-[#20232A] bg-[#20232A] px-3 py-1 text-[#F5F5F5]">
                      {selectedBudgetLabel}
                    </span>
                    <span className="border border-[#20232A] bg-[#20232A] px-3 py-1 text-[#F5F5F5]">
                      {selectedCategoryLabel}
                    </span>
                    <span className="border border-[#20232A] bg-[#20232A] px-3 py-1 text-[#F5F5F5]">
                      {answers.brand === 'sem-preferencia'
                        ? 'Todas as Marcas'
                        : answers.brand === 'outra'
                          ? 'Outra Marca'
                          : answers.brand}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetConsultant}
                  className="inline-flex items-center gap-2 border border-[#B4BAC4]/40 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#C5F542] hover:text-[#C5F542] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Refazer Consulta
                </button>
              </div>
            </div>

            {recommendations.length > 0 ? (
              <div className="mt-10">
                <div className="flex items-end justify-between border-b border-[#B4BAC4]/40 pb-4">
                  <h3 className="font-display text-2xl font-semibold text-[#101114] sm:text-3xl">
                    Veículos recomendados no acervo ({recommendations.length})
                  </h3>
                  <span className="font-condensed text-xs font-semibold tracking-[0.2em] text-[#20232A] uppercase">
                    Ordenados por aderência
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                  {recommendations.map(({vehicle, score, reasons}) => (
                    <div key={vehicle.id} className="flex flex-col">
                      <div className="flex items-center justify-between border border-b-0 border-[#20232A] bg-[#101114] px-4 py-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]">
                          <Check className="h-3.5 w-3.5 text-[#C5F542]" />
                          <span className="line-clamp-1">{reasons.join(' · ')}</span>
                        </span>
                        <span className="font-condensed text-sm font-semibold tracking-wider text-[#C5F542] tabular-nums shrink-0 pl-2">
                          {score}%
                        </span>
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

                <div className="mt-12 flex flex-col justify-between gap-6 border border-[#20232A] bg-[#101114] p-7 text-[#F5F5F5] sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display text-xl font-semibold">
                      Procura outra configuração ou modelo exclusivo?
                    </p>
                    <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#B4BAC4]">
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
                    className="inline-flex h-12 items-center gap-2 bg-[#C5F542] px-6 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap"
                  >
                    Solicitar busca personalizada
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="mt-10 border border-[#20232A] bg-[#101114] p-8 text-[#F5F5F5] sm:p-12">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C5F542] uppercase">
                  Curadoria Sob Medida
                </p>
                <h3 className="mt-3 max-w-3xl font-display text-3xl font-semibold sm:text-4xl">
                  Não há um exemplar exato disponível nessa combinação — e podemos localizá-lo para você.
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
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
                    className="inline-flex h-12 items-center gap-2 bg-[#C5F542] px-6 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap"
                  >
                    Solicitar busca personalizada
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate({page: 'catalog'})}
                    className="inline-flex h-12 items-center border border-[#B4BAC4]/40 px-6 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#F5F5F5] whitespace-nowrap cursor-pointer"
                  >
                    Explorar todo o catálogo
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
