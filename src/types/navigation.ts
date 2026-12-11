export type VehicleCategorySlug =
  | 'todas'
  | 'superesportivos'
  | 'esportivos'
  | 'suvs-de-luxo'
  | 'sedas-premium'
  | 'eletricos'
  | 'hibridos';

export type AppRoute =
  | {page: 'home'}
  | {
      page: 'catalog';
      initialOffersOnly?: boolean;
      initialCategory?: VehicleCategorySlug;
      initialBrand?: string;
    }
  | {page: 'vehicle'; slug: string}
  | {page: 'curation'}
  | {page: 'consultant'}
  | {page: 'sell'}
  | {page: 'garage'}
  | {page: 'compare'}
  | {page: 'financing'}
  | {page: 'news'}
  | {page: 'about'; section?: 'sobre' | 'contato'};

export function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return {page: 'home'};
  if (clean === '/catalogo') return {page: 'catalog'};
  if (clean === '/ofertas') return {page: 'catalog', initialOffersOnly: true};
  if (clean === '/curadoria' || clean === '/busca-personalizada') return {page: 'curation'};
  if (clean === '/consultor') return {page: 'consultant'};
  if (clean === '/venda-seu-veiculo') return {page: 'sell'};
  if (clean === '/minha-garagem') return {page: 'garage'};
  if (clean === '/comparador') return {page: 'compare'};
  if (clean === '/financiamento') return {page: 'financing'};
  if (clean === '/novidades') return {page: 'news'};
  if (clean === '/sobre') return {page: 'about', section: 'sobre'};
  if (clean === '/contato') return {page: 'about', section: 'contato'};
  if (clean.startsWith('/veiculo/')) {
    const slug = clean.replace('/veiculo/', '').trim();
    if (slug) return {page: 'vehicle', slug};
  }
  return {page: 'home'};
}

export function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'catalog':
      return route.initialOffersOnly ? '/ofertas' : '/catalogo';
    case 'vehicle':
      return `/veiculo/${route.slug}`;
    case 'curation':
      return '/curadoria';
    case 'consultant':
      return '/consultor';
    case 'sell':
      return '/venda-seu-veiculo';
    case 'garage':
      return '/minha-garagem';
    case 'compare':
      return '/comparador';
    case 'financing':
      return '/financiamento';
    case 'news':
      return '/novidades';
    case 'about':
      return route.section === 'contato' ? '/contato' : '/sobre';
  }
}

export function routeTitle(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return 'Vértice Motors — Modern Performance & Curadoria Automotiva';
    case 'catalog':
      return 'Catálogo de Veículos — Vértice Motors';
    case 'vehicle':
      return 'Detalhes do Veículo — Vértice Motors';
    case 'curation':
      return 'Busca Personalizada & Curadoria — Vértice Motors';
    case 'consultant':
      return 'Descubra o seu estilo automotivo — Vértice Motors';
    case 'sell':
      return 'Venda seu Veículo — Vértice Motors';
    case 'garage':
      return 'Minha Garagem — Vértice Motors';
    case 'compare':
      return 'Comparador de Veículos — Vértice Motors';
    case 'financing':
      return 'Simulador de Financiamento — Vértice Motors';
    case 'news':
      return 'Novidades e Lançamentos — Vértice Motors';
    case 'about':
      return route.section === 'contato'
        ? 'Contato & Atendimento Exclusivo — Vértice Motors'
        : 'Sobre Nós — Vértice Motors';
  }
}
