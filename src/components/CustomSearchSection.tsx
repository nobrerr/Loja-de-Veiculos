import {ArrowUpRight} from 'lucide-react';
import {DEALERSHIP_INFO} from '../data/vehicles';

export function CustomSearchSection() {
  return (
    <section
      aria-labelledby="custom-search-heading"
      className="mt-16 border border-zinc-800 bg-zinc-950 p-8 text-white sm:p-12"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase">
            Curadoria Automotiva Sob Demanda
          </p>
          <h2
            id="custom-search-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-3xl"
          >
            Não encontrou o veículo que procura?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Oferecemos um serviço de curadoria automotiva dedicada para localizar veículos exclusivos que não estão disponíveis em nosso estoque atual. Atendemos tanto clientes que buscam unidades à pronta entrega quanto compradores à procura de outros modelos, configurações específicas ou marcas sob encomenda.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
          <a
            href={DEALERSHIP_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white px-6 py-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap"
          >
            Solicitar busca personalizada
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="text-xs text-zinc-400 lg:text-right">
            Formulário rápido com retorno da nossa mesa de curadoria.
          </p>
        </div>
      </div>
    </section>
  );
}
