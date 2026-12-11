import {ArrowUpRight} from 'lucide-react';
import {DEALERSHIP_INFO, VEHICLES} from '../data/vehicles';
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
    <footer className="border-t border-[#20232A] bg-[#101114] text-[#B4BAC4]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Top Architectural Statement Row */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#20232A] py-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Extraordinário por natureza.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B4BAC4]">
              Plataforma demonstrativa de alta performance dedicada a superesportivos, SUVs blindados, engenharia elétrica e curadoria automotiva privada em São Paulo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_interest_form', {origin: 'footer'})}
              className="inline-flex items-center gap-2 bg-[#C5F542] px-6 py-3.5 text-xs font-bold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#d7fb6d] whitespace-nowrap"
            >
              Solicitar busca personalizada
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', {origin: 'footer'})}
              className="inline-flex items-center gap-2 border border-[#B4BAC4]/40 bg-[#20232A] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase transition-colors hover:border-[#F5F5F5] whitespace-nowrap"
            >
              WhatsApp Concierge
            </a>
          </div>
        </div>

        {/* Structured Links Matrix */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-bold tracking-[0.18em] text-[#F5F5F5] uppercase">
              Vértice Motors
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B4BAC4]">
              {DEALERSHIP_INFO.endereco}
              <br />
              CEP {DEALERSHIP_INFO.cep}
            </p>
            <p className="mt-3 text-xs text-[#B4BAC4]/80">{DEALERSHIP_INFO.horario}</p>
            <div className="mt-6 flex items-baseline gap-6 border-t border-[#20232A] pt-5">
              <div>
                <span className="font-condensed text-2xl font-bold text-[#F5F5F5]">
                  {VEHICLES.length}
                </span>
                <p className="text-[11px] tracking-wider text-[#B4BAC4] uppercase">Modelos</p>
              </div>
              <div>
                <span className="font-condensed text-2xl font-bold text-[#C5F542]">180+</span>
                <p className="text-[11px] tracking-wider text-[#B4BAC4] uppercase">Pontos técnicos</p>
              </div>
              <div>
                <span className="font-condensed text-2xl font-bold text-[#F5F5F5]">27</span>
                <p className="text-[11px] tracking-wider text-[#B4BAC4] uppercase">Estados entrega</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
              Acervo
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'home'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'catalog'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Catálogo Completo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'garage'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Minha Garagem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'compare'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Comparador Visual
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
              Experiências
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'consultant'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Descubra seu estilo automotivo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'curation'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Curadoria e Busca Personalizada
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'financing'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Simulador de Financiamento
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'news'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Novidades e Lançamentos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'sell'})}
                  className="text-[#B4BAC4] transition-colors hover:text-[#C5F542] cursor-pointer"
                >
                  Venda seu Veículo
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
              Showroom & Contato
            </p>
            <div className="mt-4 space-y-2 text-sm text-[#F5F5F5]">
              <p className="font-condensed text-lg">{DEALERSHIP_INFO.telefoneExibicao}</p>
              <p className="font-condensed text-lg text-[#C5F542]">
                {DEALERSHIP_INFO.whatsappExibicao}
              </p>
              <p className="text-xs text-[#B4BAC4]">{DEALERSHIP_INFO.email}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => onNavigate({page: 'about', section: 'sobre'})}
                className="text-[#F5F5F5] underline-offset-4 hover:text-[#C5F542] hover:underline cursor-pointer"
              >
                Sobre nós
              </button>
              <button
                type="button"
                onClick={() => onNavigate({page: 'about', section: 'contato'})}
                className="text-[#F5F5F5] underline-offset-4 hover:text-[#C5F542] hover:underline cursor-pointer"
              >
                Agendar visita
              </button>
            </div>
          </div>
        </div>

        {/* Legal Quiet Line */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#20232A] py-6 text-xs text-[#B4BAC4]/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Vértice Motors. Projeto demonstrativo sem operações comerciais reais.
          </p>
          <p>Compatível com GitHub, Vercel e Google Analytics 4.</p>
        </div>
      </div>
    </footer>
  );
}
