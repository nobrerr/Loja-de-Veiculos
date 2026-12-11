import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {buildWhatsAppUrl} from '../utils/format';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, gostaria de falar com um consultor da Vértice Motors.'
  );

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-lg font-semibold tracking-[0.18em] text-white uppercase">
              Vértice Motors
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Multimarcas de alto padrão com catálogo demonstrativo de luxo, consulta automotiva inteligente e curadoria personalizada.
            </p>
            <p className="mt-5 text-xs text-zinc-500">
              {DEALERSHIP_INFO.endereco}
              <br />
              {DEALERSHIP_INFO.horario}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Coleção
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'home'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Catálogo Completo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'garage'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Minha Garagem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'compare'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Comparador
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Serviços Exclusivos
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'curation'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Curadoria Personalizada
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'consultant'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Consultor Automotivo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'sell'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Venda seu Veículo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'financing'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Simulador de Financiamento
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'about', section: 'sobre'})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Sobre Nós
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Atendimento Privado
            </p>
            <div className="mt-4 space-y-2 text-sm text-zinc-300">
              <p>{DEALERSHIP_INFO.telefoneExibicao}</p>
              <p>{DEALERSHIP_INFO.whatsappExibicao}</p>
              <p className="text-xs text-zinc-400">{DEALERSHIP_INFO.email}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={DEALERSHIP_INFO.googleFormsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_interest_form', {origin: 'footer'})}
                className="inline-flex items-center justify-center bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap"
              >
                Busca Personalizada
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', {origin: 'footer'})}
                className="inline-flex items-center justify-center border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-zinc-400 whitespace-nowrap"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Vértice Motors. Projeto demonstrativo sem operações comerciais reais.</p>
          <p>Preparado para GitHub, Vercel e Google Analytics 4.</p>
        </div>
      </div>
    </footer>
  );
}
