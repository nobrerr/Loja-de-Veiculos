import {ArrowUpRight} from 'lucide-react';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';

interface CustomSearchSectionProps {
  onNavigate?: (route: AppRoute) => void;
}

export function CustomSearchSection({onNavigate}: CustomSearchSectionProps) {
  return (
    <section
      aria-labelledby="custom-search-heading"
      className="mt-16 border border-zinc-800 bg-zinc-950 p-8 text-white sm:p-12"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
            Seu desejo. Nossa curadoria.
          </p>
          <h2
            id="custom-search-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl"
          >
            Não encontrou o veículo que procura?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Oferecemos um serviço de curadoria automotiva para encontrar veículos exclusivos que não estão disponíveis em nosso estoque. Atendemos tanto clientes interessados em unidades à pronta entrega quanto quem procura outros modelos e marcas sob encomenda.
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
            No formulário, utilize a opção para informar outros modelos caso o veículo desejado ainda não conste na lista suspensa (atualizada manualmente conforme novas entradas no catálogo).
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
          <a
            href={DEALERSHIP_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_interest_form', {origin: 'secao_curadoria'})}
            className="inline-flex items-center justify-center gap-2 bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap"
          >
            Solicitar busca personalizada
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate({page: 'curation'})}
              className="text-xs font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
            >
              Conhecer serviço de curadoria →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
