import {ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck} from 'lucide-react';
import {EDITORIAL_ASSETS} from '../data/editorialAssets';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl} from '../utils/format';

interface CurationPageProps {
  onNavigate: (route: AppRoute) => void;
}

const PROCESS_STEPS = [
  {
    code: '01',
    title: 'Briefing sob medida',
    desc: 'Você informa marca, modelo, combinação externa e interna, quilometragem máxima e faixa de investimento diretamente no formulário oficial de curadoria.',
  },
  {
    code: '02',
    title: 'Rastreamento privado',
    desc: 'Ativamos nossa rede de colecionadores e parceiros no Brasil para mapear unidades raras com procedência e histórico documentado.',
  },
  {
    code: '03',
    title: 'Inspeção 180+ pontos',
    desc: 'Realizamos leitura eletrônica de módulos, medição de pintura por micrômetro e análise mecânica completa antes de apresentar qualquer exemplar.',
  },
  {
    code: '04',
    title: 'Entrega em baú fechado',
    desc: 'Coordenamos toda a formalização documental e logística segurada em caminhão-baú fechado até sua residência ou hangar.',
  },
] as const;

export function CurationPage({onNavigate}: CurationPageProps) {
  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Asymmetric Split Hero */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C5F542] uppercase">
                Busca Personalizada · Vértice Motors
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#F5F5F5] [text-wrap:balance] sm:text-6xl">
                Seu desejo. Nossa curadoria.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#B4BAC4] sm:text-lg">
                Atendemos tanto clientes interessados em veículos disponíveis à pronta entrega no catálogo quanto colecionadores que procuram modelos, cores e séries exclusivas fora do estoque — de Porsche e Mercedes-AMG a Ferrari, Lamborghini, Bentley, McLaren, Aston Martin e Rolls-Royce.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('click_interest_form', {origin: 'pagina_curadoria_hero'})}
                  className="inline-flex h-12 items-center gap-2 bg-[#C5F542] px-7 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap"
                >
                  Solicitar busca personalizada
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="inline-flex h-12 items-center gap-2 border border-[#B4BAC4]/40 px-6 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#F5F5F5] whitespace-nowrap cursor-pointer"
                >
                  Ver catálogo completo
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 border-l-2 border-[#C5F542] pl-4">
                <p className="text-xs leading-relaxed text-[#B4BAC4]">
                  Observação sobre o Google Forms: caso o automóvel desejado ainda não conste na lista suspensa do formulário (atualizada manualmente conforme as entradas do catálogo), utilize a opção específica para informar outro modelo.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#20232A] bg-[#20232A]">
                <img
                  src={EDITORIAL_ASSETS.showroom}
                  alt="Galeria privada Vértice Motors"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/75 via-transparent to-transparent" />
                <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                      Showroom Privado · Jardins
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#F5F5F5]">
                      Pronta entrega & encomendas sob medida
                    </p>
                  </div>
                  <span className="font-condensed text-3xl font-semibold text-[#F5F5F5] tabular-nums">
                    180+ PTS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Methodology */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="border-b border-[#B4BAC4]/40 pb-6">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#20232A] uppercase">
            Metodologia Privada
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#101114] sm:text-4xl">
            Como localizamos o veículo ideal fora do estoque
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border border-[#B4BAC4]/45 bg-[#B4BAC4]/45 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div key={item.code} className="bg-white p-7">
              <p className="font-condensed text-3xl font-semibold text-[#101114] tabular-nums">
                {item.code}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#101114]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#20232A]/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dual Audience Matrix (Dark Band) */}
      <section className="bg-[#20232A] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
                <ShieldCheck className="h-4 w-4" />
                Duas Frentes de Atendimento
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Pronta entrega imediata ou captação exclusiva sob encomenda
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
                Seja para adquirir hoje uma das unidades expostas em nosso showroom dos Jardins ou para comissionar a busca de uma configuração específica ainda ausente do estoque, você conta com o mesmo padrão de perícia, sigilo contratual e entrega nacional.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'pagina_curadoria_rodape'})}
                className="inline-flex h-12 items-center gap-2 bg-[#C5F542] px-6 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d4fa6b] whitespace-nowrap"
              >
                Solicitar busca personalizada
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de conversar sobre o serviço de curadoria personalizada da Vértice Motors.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'pagina_curadoria'})}
                className="inline-flex h-12 items-center gap-2 border border-[#B4BAC4]/45 px-5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#F5F5F5] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#C5F542]" />
                Falar com Especialista
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
