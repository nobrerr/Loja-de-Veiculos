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
      className="mt-16 border border-[#20232A] bg-[#101114] p-8 text-[#F5F5F5] sm:p-12"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C5F542] uppercase">
            Seu desejo. Nossa curadoria.
          </p>
          <h2
            id="custom-search-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] [text-wrap:balance] sm:text-4xl"
          >
            Não encontrou o veículo que procura?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B4BAC4] sm:text-base">
            Oferecemos um serviço de curadoria automotiva para encontrar veículos exclusivos que não estão disponíveis em nosso estoque. Atendemos tanto clientes interessados em unidades à pronta entrega quanto quem procura outros modelos e marcas sob encomenda.
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-[#B4BAC4]/80">
            No Google Forms, utilize a opção de outro modelo caso o automóvel desejado ainda não conste na lista suspensa (que deve ser atualizada manualmente conforme o catálogo).
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
          <a
            href={DEALERSHIP_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_interest_form', {origin: 'secao_curadoria'})}
            className="inline-flex items-center justify-center gap-2 bg-[#C5F542] px-6 py-3.5 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap"
          >
            Solicitar busca personalizada
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate({page: 'curation'})}
              className="text-xs font-medium text-[#B4BAC4] underline-offset-4 transition-colors hover:text-[#F5F5F5] hover:underline cursor-pointer"
            >
              Conhecer serviço de curadoria →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
