import {Scale, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {WhatsAppFloatingButton} from './components/WhatsAppFloatingButton';
import {VEHICLES} from './data/vehicles';
import {useGarageAndCompare} from './hooks/useGarageAndCompare';
import {AboutContactPage} from './pages/AboutContactPage';
import {CatalogPage} from './pages/CatalogPage';
import {ComparePage} from './pages/ComparePage';
import {ConsultantPage} from './pages/ConsultantPage';
import {CurationPage} from './pages/CurationPage';
import {FinancingPage} from './pages/FinancingPage';
import {GaragePage} from './pages/GaragePage';
import {HomePage} from './pages/HomePage';
import {NewsPage} from './pages/NewsPage';
import {SellVehiclePage} from './pages/SellVehiclePage';
import {VehicleDetailPage} from './pages/VehicleDetailPage';
import {AppRoute, parseRouteFromPath, routeTitle, routeToPath} from './types/navigation';
import {initAnalytics, trackPageView} from './utils/analytics';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromPath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const {
    favoriteIds,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    compareIds,
    isCompared,
    toggleCompare,
    setCompareSlot,
    clearCompare,
    compareNotice,
    dismissCompareNotice,
  } = useGarageAndCompare();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    trackPageView(routeToPath(route), routeTitle(route));
  }, [route]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const activeVehicle =
    route.page === 'vehicle'
      ? VEHICLES.find((v) => v.slug === route.slug)
      : undefined;

  const routeKey =
    route.page === 'vehicle'
      ? `vehicle-${route.slug}`
      : route.page === 'catalog'
        ? `catalog-${route.initialCategory || 'todas'}-${route.initialBrand || 'todas'}-${route.initialOffersOnly ? 'offers' : 'all'}`
        : route.page === 'about'
          ? `about-${route.section || 'sobre'}`
          : route.page;

  return (
    <div className="flex min-h-screen flex-col bg-[#101114] text-[#F5F5F5]">
      <Header
        currentRoute={route}
        favoriteCount={favoriteIds.length}
        onNavigate={navigate}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          >
            {route.page === 'home' && (
              <HomePage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                isCompared={isCompared}
                onToggleCompare={toggleCompare}
                onNavigate={navigate}
              />
            )}
            {route.page === 'catalog' && (
              <CatalogPage
                initialOffersOnly={route.initialOffersOnly}
                initialCategory={route.initialCategory}
                initialBrand={route.initialBrand}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                isCompared={isCompared}
                onToggleCompare={toggleCompare}
                compareCount={compareIds.length}
                onNavigate={navigate}
              />
            )}
            {route.page === 'vehicle' && (
              <VehicleDetailPage
                slug={route.slug}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                isCompared={isCompared}
                onToggleCompare={toggleCompare}
                compareCount={compareIds.length}
                onNavigate={navigate}
              />
            )}
            {route.page === 'curation' && <CurationPage onNavigate={navigate} />}
            {route.page === 'consultant' && (
              <ConsultantPage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                isCompared={isCompared}
                onToggleCompare={toggleCompare}
                onNavigate={navigate}
              />
            )}
            {route.page === 'news' && <NewsPage onNavigate={navigate} />}
            {route.page === 'sell' && <SellVehiclePage />}
            {route.page === 'garage' && (
              <GaragePage
                favoriteIds={favoriteIds}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onClearFavorites={clearFavorites}
                isCompared={isCompared}
                onToggleCompare={toggleCompare}
                compareCount={compareIds.length}
                onNavigate={navigate}
              />
            )}
            {route.page === 'compare' && (
              <ComparePage
                compareIds={compareIds}
                onSetCompareSlot={setCompareSlot}
                onToggleCompare={toggleCompare}
                onClearCompare={clearCompare}
                onNavigate={navigate}
              />
            )}
            {route.page === 'financing' && <FinancingPage onNavigate={navigate} />}
            {route.page === 'about' && (
              <AboutContactPage initialSection={route.section} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Compare Limit Notice */}
      {compareNotice && (
        <div
          role="status"
          className="fixed bottom-18 left-4 z-40 flex items-center gap-3 border border-[#20232A] bg-[#101114] px-4 py-2.5 text-xs text-[#F5F5F5] shadow-lg sm:left-6"
        >
          <span className="h-1.5 w-1.5 bg-[#C5F542]" />
          <span>{compareNotice}</span>
          <button
            type="button"
            onClick={dismissCompareNotice}
            aria-label="Fechar aviso"
            className="text-[#B4BAC4] hover:text-[#F5F5F5] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Subtle Floating Compare Drawer Button */}
      {compareIds.length > 0 && route.page !== 'compare' && (
        <div className="fixed bottom-4 left-4 z-30 sm:bottom-6 sm:left-6">
          <button
            type="button"
            onClick={() => navigate({page: 'compare'})}
            className="inline-flex h-11 items-center gap-2.5 border border-[#20232A] bg-[#101114] px-4 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5F542] whitespace-nowrap cursor-pointer"
          >
            <Scale className="h-4 w-4 text-[#C5F542]" />
            <span>Comparar</span>
            <span className="font-condensed text-sm text-[#C5F542] tabular-nums">
              ({compareIds.length}/3)
            </span>
          </button>
        </div>
      )}

      <Footer onNavigate={navigate} />
      <WhatsAppFloatingButton activeVehicle={activeVehicle} />
    </div>
  );
}
