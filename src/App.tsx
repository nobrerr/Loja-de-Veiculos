import {AnimatePresence, motion} from 'motion/react';
import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {WhatsAppFloatingButton} from './components/WhatsAppFloatingButton';
import {VEHICLES} from './data/vehicles';
import {AboutContactPage} from './pages/AboutContactPage';
import {CatalogPage} from './pages/CatalogPage';
import {FinancingPage} from './pages/FinancingPage';
import {HomePage} from './pages/HomePage';
import {VehicleDetailPage} from './pages/VehicleDetailPage';
import {AppRoute, parseRouteFromPath, routeToPath} from './types/navigation';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRouteFromPath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    if (!(nextRoute.page === 'about' && nextRoute.section === 'contato')) {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const activeVehicle =
    route.page === 'vehicle'
      ? VEHICLES.find((v) => v.slug === route.slug)
      : undefined;

  const routeKey =
    route.page === 'vehicle'
      ? `vehicle-${route.slug}`
      : route.page === 'catalog'
        ? `catalog-${route.initialOffersOnly ? 'offers' : 'all'}`
        : route.page === 'about'
          ? `about-${route.section || 'sobre'}`
          : route.page;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950">
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          >
            {route.page === 'home' && <HomePage onNavigate={navigate} />}
            {route.page === 'catalog' && (
              <CatalogPage
                initialOffersOnly={route.initialOffersOnly}
                onNavigate={navigate}
              />
            )}
            {route.page === 'vehicle' && (
              <VehicleDetailPage slug={route.slug} onNavigate={navigate} />
            )}
            {route.page === 'financing' && <FinancingPage onNavigate={navigate} />}
            {route.page === 'about' && (
              <AboutContactPage initialSection={route.section} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
      <WhatsAppFloatingButton activeVehicle={activeVehicle} />
    </div>
  );
}
