import {ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck} from 'lucide-react';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl} from '../utils/format';

interface CurationPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function CurationPage({onNavigate}: CurationPageProps) {
  return (
    <div>
      {/* Dark Architectural Hero */}
      <section className="bg-zinc-950 text-white">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.22em] text-zinc-400 uppercase">
              Curadoria Automotiva Personalizada
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-6xl">
              Seu desejo. Nossa curadoria.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              A Vértice Motors não trabalha exclusivamente com os veículos disponíveis em catálogo. Nossa equipe atua de forma dedicada para localizar automóveis raros, séries especiais e configurações exatas — de Porsche e Mercedes-AMG a Ferrari, Lamborghini, Bentley, McLaren, Aston Martin e Rolls-Royce.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'pagina_curadoria_hero'})}
                className="inline-flex items-center gap-2 bg-white px-7 py-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap"
              >
                Solicitar busca personalizada
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate({page: 'catalog'})}
                className="inline-flex items-center gap-2 border border-zinc-700 px-6 py-4 text-sm font-medium text-white transition-colors hover:border-white whitespace-nowrap cursor-pointer"
              >
                Ver catálogo completo
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-zinc-400">
              Observação sobre o formulário: no Google Forms, é possível selecionar a opção de outro modelo caso o automóvel desejado ainda não conste na lista suspensa (atualizada manualmente de acordo com as novas entradas do catálogo).
            </p>
          </div>
        </div>
      </section>

      {/* 3-Step Methodology */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
            Metodologia Privada
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-zinc-950 sm:text-4xl">
            Como encontramos o veículo ideal fora do estoque
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border border-zinc-200 bg-zinc-200 md:grid-cols-3">
          <div className="bg-white p-8">
            <p className="font-mono text-xs text-zinc-500">01</p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-zinc-950">
              Briefing sob medida
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Você informa marca, modelo, combinação externa e interna, quilometragem máxima e faixa de investimento desejada diretamente no nosso formulário de curadoria.
            </p>
          </div>
          <div className="bg-white p-8">
            <p className="font-mono text-xs text-zinc-500">02</p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-zinc-950">
              Captação e perícia técnica
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Ativamos nossa rede de colecionadores e parceiros nacionais para mapear exemplares com histórico documentado, realizando inspeção de 180 pontos antes de qualquer apresentação.
            </p>
          </div>
          <div className="bg-white p-8">
            <p className="font-mono text-xs text-zinc-500">03</p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-zinc-950">
              Apresentação e entrega fechada
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Apresentamos o dossiê completo com transparência e coordenamos toda a documentação e logística em caminhão-baú fechado até sua residência.
            </p>
          </div>
        </div>

        {/* Dual Audience Clarification */}
        <div className="mt-12 grid grid-cols-1 gap-8 border border-zinc-200 bg-white p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-950 uppercase">
              <ShieldCheck className="h-4 w-4 text-zinc-700" />
              Pronta Entrega ou Sob Demanda
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Seja para adquirir imediatamente uma das unidades expostas em nosso showroom dos Jardins ou para encomendar a busca de um modelo específico não listado no site, oferecemos o mesmo rigor documental e discrição.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_interest_form', {origin: 'pagina_curadoria_rodape'})}
              className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
            >
              Solicitar busca personalizada
              <ArrowUpRight className="h-4 w-4 text-zinc-300" />
            </a>
            <a
              href={buildWhatsAppUrl('Olá! Gostaria de conversar sobre o serviço de curadoria personalizada.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', {origin: 'pagina_curadoria'})}
              className="inline-flex items-center gap-2 border border-zinc-300 px-5 py-3 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-950 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com Especialista
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
