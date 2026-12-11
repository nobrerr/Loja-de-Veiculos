import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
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
      <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold tracking-[0.14em] text-white uppercase">
              Vértice Motors
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Concessionária boutique especializada em automóveis esportivos, blindados e utilitários de alto padrão com procedência verificada.
            </p>
            <p className="mt-5 text-xs text-zinc-500">
              {DEALERSHIP_INFO.endereco}
              <br />
              {DEALERSHIP_INFO.horario}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Navegação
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
                  onClick={() => onNavigate({page: 'catalog', initialOffersOnly: true})}
                  className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Veículos em Oferta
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
                  Sobre a Empresa
                </button>
              </li>
              <li>
                <a
                  href={DEALERSHIP_INFO.googleFormsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 transition-colors hover:text-white"
                >
                  Busca Personalizada
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Atendimento Privado
            </p>
            <div className="mt-4 space-y-2 text-sm text-zinc-300">
              <p>Telefone: {DEALERSHIP_INFO.telefoneExibicao}</p>
              <p>WhatsApp: {DEALERSHIP_INFO.whatsappExibicao}</p>
              <p>E-mail: {DEALERSHIP_INFO.email}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
              >
                Conversar via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onNavigate({page: 'about', section: 'contato'})}
                className="inline-flex items-center justify-center bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-200 whitespace-nowrap cursor-pointer"
              >
                Enviar Mensagem
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Vértice Motors. Todos os direitos reservados.</p>
          <p>Valores e estoque fictícios para demonstração.</p>
        </div>
      </div>
    </footer>
  );
}
