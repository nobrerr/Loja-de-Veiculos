import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {trackEvent} from '../utils/analytics';

interface HeaderProps {
  currentRoute: AppRoute;
  favoriteCount: number;
  onNavigate: (route: AppRoute) => void;
}

export function Header({currentRoute, favoriteCount, onNavigate}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isHome = currentRoute.page === 'home';
  const isTransparent = isHome && !scrolled && !mobileOpen;

  const isActive = (page: AppRoute['page']) => currentRoute.page === page;

  const linkClass = (active: boolean) =>
    `relative py-1 text-[13px] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${
      active
        ? 'text-[#F5F5F5] after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:bg-[#C5F542]'
        : 'text-[#B4BAC4] hover:text-[#F5F5F5]'
    }`;

  return (
    <header
      className={`${isHome ? 'fixed' : 'sticky'} top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#101114]/85 via-[#101114]/45 to-transparent'
          : 'border-b border-[#20232A] bg-[#101114]/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav({page: 'home'});
          }}
          className="font-display text-base font-bold tracking-[0.2em] text-[#F5F5F5] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5F542]"
        >
          Vértice Motors
        </a>

        {/* Zone 2: Minimalist single-line links */}
        <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-6">
          <a
            href="/catalogo"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'catalog'});
            }}
            className={linkClass(isActive('catalog'))}
          >
            Catálogo
          </a>
          <a
            href={DEALERSHIP_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_interest_form', {origin: 'menu_principal'})}
            className={linkClass(false)}
          >
            Busca personalizada
          </a>
          <a
            href="/consultor"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'consultant'});
            }}
            className={linkClass(isActive('consultant'))}
          >
            Consultor
          </a>
          <a
            href="/novidades"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'news'});
            }}
            className={linkClass(isActive('news'))}
          >
            Novidades
          </a>
          <a
            href="/venda-seu-veiculo"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'sell'});
            }}
            className={linkClass(isActive('sell'))}
          >
            Venda
          </a>
          <a
            href="/minha-garagem"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'garage'});
            }}
            className={linkClass(isActive('garage'))}
          >
            Garagem{favoriteCount > 0 ? ` (${favoriteCount})` : ''}
          </a>
          <a
            href="/sobre"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'about', section: 'sobre'});
            }}
            className={linkClass(
              isActive('about') &&
                currentRoute.page === 'about' &&
                currentRoute.section !== 'contato'
            )}
          >
            Sobre
          </a>
        </nav>

        {/* Zone 3: 1 primary action + responsive drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({page: 'about', section: 'contato'})}
            className="hidden sm:inline-flex items-center justify-center bg-[#C5F542] px-5 py-2 text-xs font-bold tracking-wide text-[#101114] uppercase transition-colors duration-150 hover:bg-[#d7fb6d] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F542]"
          >
            Contato
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#20232A] bg-[#101114]/80 text-[#F5F5F5] xl:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5F542]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Architectural Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#20232A] bg-[#101114] px-4 py-6 xl:hidden">
          <nav className="grid grid-cols-1 divide-y divide-[#20232A]">
            {[
              {num: '01', label: 'Início', route: {page: 'home'} as AppRoute},
              {num: '02', label: 'Catálogo', route: {page: 'catalog'} as AppRoute},
              {num: '03', label: 'Consultor Automotivo', route: {page: 'consultant'} as AppRoute},
              {
                num: '04',
                label: `Minha Garagem${favoriteCount > 0 ? ` (${favoriteCount})` : ''}`,
                route: {page: 'garage'} as AppRoute,
              },
              {num: '05', label: 'Comparador', route: {page: 'compare'} as AppRoute},
              {num: '06', label: 'Simulador Financeiro', route: {page: 'financing'} as AppRoute},
              {num: '07', label: 'Novidades e Lançamentos', route: {page: 'news'} as AppRoute},
              {num: '08', label: 'Curadoria Sob Medida', route: {page: 'curation'} as AppRoute},
              {num: '09', label: 'Venda seu Veículo', route: {page: 'sell'} as AppRoute},
              {num: '10', label: 'Sobre Nós', route: {page: 'about', section: 'sobre'} as AppRoute},
            ].map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => handleNav(item.route)}
                className="flex min-h-12 items-center justify-between py-3 text-left text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#C5F542] cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-condensed text-sm text-[#B4BAC4]">{item.num}</span>
              </button>
            ))}

            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMobileOpen(false);
                trackEvent('click_interest_form', {origin: 'menu_mobile'});
              }}
              className="flex min-h-12 items-center justify-between py-3 text-left text-sm font-semibold text-[#C5F542]"
            >
              <span>Busca Personalizada (Google Forms)</span>
              <span className="font-condensed text-sm">↗</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleNav({page: 'about', section: 'contato'})}
            className="mt-5 flex min-h-12 w-full items-center justify-center bg-[#C5F542] px-4 py-3 text-xs font-bold tracking-wider text-[#101114] uppercase cursor-pointer"
          >
            Agendar Contato & Visita
          </button>
        </div>
      )}
    </header>
  );
}
