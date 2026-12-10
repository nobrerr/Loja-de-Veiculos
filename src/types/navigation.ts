export type AppRoute =
  | {page: 'home'}
  | {page: 'catalog'; initialOffersOnly?: boolean}
  | {page: 'vehicle'; slug: string}
  | {page: 'financing'; vehicleSlug?: string}
  | {page: 'about'; section?: 'sobre' | 'contato'};

export function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') {
    return {page: 'home'};
  }
  if (clean === '/catalogo') {
    return {page: 'catalog'};
  }
  if (clean === '/ofertas') {
    return {page: 'catalog', initialOffersOnly: true};
  }
  if (clean === '/financiamento') {
    return {page: 'financing'};
  }
  if (clean === '/sobre') {
    return {page: 'about', section: 'sobre'};
  }
  if (clean === '/contato') {
    return {page: 'about', section: 'contato'};
  }
  if (clean.startsWith('/veiculo/')) {
    const slug = clean.replace('/veiculo/', '').trim();
    if (slug) {
      return {page: 'vehicle', slug};
    }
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
    case 'financing':
      return '/financiamento';
    case 'about':
      return route.section === 'contato' ? '/contato' : '/sobre';
  }
}
