import {Menu, X} from 'lucide-react';
import {useState} from 'react';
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

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isActive = (page: AppRoute['page']) => currentRoute.page === page;

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav({page: 'home'});
          }}
          className="font-display text-lg font-semibold tracking-[0.18em] text-zinc-950 uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
        >
          Vértice Motors
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'home'});
            }}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isActive('home')
                ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Início
          </a>
          <a
            href="/catalogo"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'catalog'});
            }}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isActive('catalog')
                ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Catálogo
          </a>
          <a
            href={DEALERSHIP_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_interest_form', {origin: 'menu_principal'})}
            className="relative py-1 text-[13px] font-medium text-zinc-500 transition-colors duration-200 hover:text-zinc-950 whitespace-nowrap shrink-0"
          >
            Busca personalizada
          </a>
          <a
            href="/consultor"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'consultant'});
            }}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isActive('consultant')
                ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Consultor automotivo
          </a>
          <a
            href="/venda-seu-veiculo"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'sell'});
            }}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isActive('sell')
                ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Venda seu veículo
          </a>
          <a
            href="/minha-garagem"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'garage'});
            }}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isActive('garage')
                ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Minha Garagem{favoriteCount > 0 ? ` (${favoriteCount})` : ''}
          </a>
          <a
            href="/sobre"
            onClick={(e) => {
              e.preventDefault();
              handleNav({page: 'about', section: 'sobre'});
            }}
            className={`relative py-1 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isActive('about') && currentRoute.page === 'about' && currentRoute.section !== 'contato'
                ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                : 'text-zinc-500 hover:text-zinc-950'
            }`}
          >
            Sobre nós
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA + responsive drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({page: 'about', section: 'contato'})}
            className="hidden sm:inline-flex items-center justify-center bg-zinc-950 px-5 py-2.5 text-xs font-medium tracking-wide text-white transition-colors duration-200 hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            Contato
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center text-zinc-950 xl:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-950"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 xl:hidden">
          <nav className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav({page: 'home'})}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => handleNav({page: 'catalog'})}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              Catálogo
            </button>
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMobileOpen(false);
                trackEvent('click_interest_form', {origin: 'menu_mobile'});
              }}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100"
            >
              Busca personalizada
            </a>
            <button
              type="button"
              onClick={() => handleNav({page: 'consultant'})}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              Consultor automotivo
            </button>
            <button
              type="button"
              onClick={() => handleNav({page: 'sell'})}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              Venda seu veículo
            </button>
            <button
              type="button"
              onClick={() => handleNav({page: 'garage'})}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              Minha Garagem{favoriteCount > 0 ? ` (${favoriteCount})` : ''}
            </button>
            <button
              type="button"
              onClick={() => handleNav({page: 'about', section: 'sobre'})}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              Sobre nós
            </button>
            <button
              type="button"
              onClick={() => handleNav({page: 'about', section: 'contato'})}
              className="mt-2 flex min-h-11 items-center justify-center bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
            >
              Contato
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
