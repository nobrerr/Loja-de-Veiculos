import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {DEALERSHIP_INFO} from '../data/vehicles';
import {AppRoute} from '../types/navigation';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Header({currentRoute, onNavigate}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isActive = (page: AppRoute['page']) => currentRoute.page === page;

  const navItems: Array<{label: string; route: AppRoute; page: AppRoute['page']}> = [
    {label: 'Início', route: {page: 'home'}, page: 'home'},
    {label: 'Catálogo', route: {page: 'catalog'}, page: 'catalog'},
    {label: 'Financiamento', route: {page: 'financing'}, page: 'financing'},
    {label: 'Sobre', route: {page: 'about', section: 'sobre'}, page: 'about'},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav({page: 'home'});
          }}
          className="font-display text-lg font-semibold tracking-[0.14em] text-zinc-950 uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
        >
          Vértice Motors
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active =
              isActive(item.page) &&
              !(
                item.page === 'about' &&
                currentRoute.page === 'about' &&
                currentRoute.section === 'contato'
              );
            return (
              <a
                key={item.label}
                href={item.page === 'home' ? '/' : `/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 ${
                  active
                    ? 'text-zinc-950 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={DEALERSHIP_INFO.googleFormsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative py-1 text-sm font-medium text-zinc-600 transition-colors duration-200 hover:text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
          >
            Busca personalizada
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA */}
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
            className="inline-flex h-11 w-11 items-center justify-center text-zinc-950 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-950"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 cursor-pointer"
              >
                <span>{item.label}</span>
              </button>
            ))}
            <a
              href={DEALERSHIP_INFO.googleFormsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center justify-between px-2 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100"
            >
              <span>Busca personalizada</span>
            </a>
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
