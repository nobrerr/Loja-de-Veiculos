import {LayoutGrid, List, RotateCcw, Scale, Search, SlidersHorizontal, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {CustomSearchSection} from '../components/CustomSearchSection';
import {VehicleCard} from '../components/VehicleCard';
import {
  ANOS_DISPONIVEIS,
  CATEGORY_SHOWCASE,
  FuelFilterType,
  MARCAS_DISPONIVEIS,
  VEHICLES,
} from '../data/vehicles';
import {AppRoute, VehicleCategorySlug} from '../types/navigation';
import {trackEvent} from '../utils/analytics';
import {formatBRL} from '../utils/format';

interface CatalogPageProps {
  initialOffersOnly?: boolean;
  initialCategory?: VehicleCategorySlug;
  initialBrand?: string;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  compareCount: number;
  onNavigate: (route: AppRoute) => void;
}

type SortOption =
  | 'destaque'
  | 'menor-preco'
  | 'maior-preco'
  | 'mais-novo'
  | 'mais-antigo'
  | 'menor-km';

type ArmorFilter = 'todos' | 'blindado' | 'sem-blindagem';

const MAX_PRICE_CEILING = 8500000;
const PAGE_BATCH_SIZE = 12;

export function CatalogPage({
  initialOffersOnly = false,
  initialCategory = 'todas',
  initialBrand = 'todas',
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  compareCount,
  onNavigate,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMarca, setSelectedMarca] = useState<string>(initialBrand);
  const [selectedModelo, setSelectedModelo] = useState<string>('todos');
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategorySlug>(initialCategory);
  const [selectedAno, setSelectedAno] = useState<string>('todos');
  const [maxKm, setMaxKm] = useState<string>('todas');
  const [selectedFuel, setSelectedFuel] = useState<'todos' | FuelFilterType>('todos');
  const [selectedArmor, setSelectedArmor] = useState<ArmorFilter>('todos');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_CEILING);
  const [offersOnly, setOffersOnly] = useState<boolean>(initialOffersOnly);
  const [sortBy, setSortBy] = useState<SortOption>('destaque');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_BATCH_SIZE);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSelectedMarca(initialBrand);
    setSelectedModelo('todos');
  }, [initialBrand]);

  useEffect(() => {
    setOffersOnly(initialOffersOnly);
  }, [initialOffersOnly]);

  const modelosDisponiveis = useMemo(() => {
    const base =
      selectedMarca === 'todas'
        ? VEHICLES
        : VEHICLES.filter((v) => v.marca === selectedMarca);
    return Array.from(new Set(base.map((v) => v.modelo))).sort();
  }, [selectedMarca]);

  const handleMarcaChange = (marca: string) => {
    setSelectedMarca(marca);
    setSelectedModelo('todos');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedMarca('todas');
    setSelectedModelo('todos');
    setSelectedCategory('todas');
    setSelectedAno('todos');
    setMaxKm('todas');
    setSelectedFuel('todos');
    setSelectedArmor('todos');
    setMaxPrice(MAX_PRICE_CEILING);
    setOffersOnly(false);
    setSortBy('destaque');
  };

  const filteredVehicles = useMemo(() => {
    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const list = VEHICLES.filter((v) => {
      if (selectedMarca !== 'todas' && v.marca !== selectedMarca) return false;
      if (selectedModelo !== 'todos' && v.modelo !== selectedModelo) return false;
      if (
        selectedCategory !== 'todas' &&
        !v.categoriasNavegacao.includes(selectedCategory)
      ) {
        return false;
      }
      if (selectedAno !== 'todos' && v.ano !== Number(selectedAno)) return false;
      if (maxKm !== 'todas' && v.quilometragem > Number(maxKm)) return false;
      if (selectedFuel !== 'todos' && v.combustivelTipo !== selectedFuel) return false;
      if (selectedArmor === 'blindado' && !v.blindagem) return false;
      if (selectedArmor === 'sem-blindagem' && v.blindagem) return false;
      if (maxPrice < MAX_PRICE_CEILING && v.preco > maxPrice) return false;
      if (offersOnly && !v.emOferta) return false;

      if (tokens.length > 0) {
        const searchable = [
          v.marca,
          v.modelo,
          v.versao,
          v.categoria,
          v.anoModelo,
          v.combustivelTipo,
          v.especificacoes.corExterna,
          v.especificacoes.combustivel,
          v.especificacoes.motor,
          v.blindagem ? 'blindado blindagem iii-a' : '',
          v.demonstrativo ? 'demonstrativo' : '',
          ...v.equipamentos,
        ]
          .join(' ')
          .toLowerCase();

        const matchesAllTokens = tokens.every((token) => searchable.includes(token));
        if (!matchesAllTokens) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'menor-preco':
          return a.preco - b.preco;
        case 'maior-preco':
          return b.preco - a.preco;
        case 'mais-novo':
          return b.ano - a.ano || a.preco - b.preco;
        case 'mais-antigo':
          return a.ano - b.ano || a.preco - b.preco;
        case 'menor-km':
          return a.quilometragem - b.quilometragem;
        default:
          return (
            Number(b.emOferta) - Number(a.emOferta) ||
            Number(b.prontaEntrega) - Number(a.prontaEntrega) ||
            b.ano - a.ano
          );
      }
    });
  }, [
    searchQuery,
    selectedMarca,
    selectedModelo,
    selectedCategory,
    selectedAno,
    maxKm,
    selectedFuel,
    selectedArmor,
    maxPrice,
    offersOnly,
    sortBy,
  ]);

  useEffect(() => {
    setVisibleCount(PAGE_BATCH_SIZE);
  }, [
    searchQuery,
    selectedMarca,
    selectedModelo,
    selectedCategory,
    selectedAno,
    maxKm,
    selectedFuel,
    selectedArmor,
    maxPrice,
    offersOnly,
    sortBy,
  ]);

  const visibleVehicles = useMemo(
    () => filteredVehicles.slice(0, visibleCount),
    [filteredVehicles, visibleCount]
  );

  const hasMoreVehicles = visibleCount < filteredVehicles.length;

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedMarca !== 'todas' ||
    selectedModelo !== 'todos' ||
    selectedCategory !== 'todas' ||
    selectedAno !== 'todos' ||
    maxKm !== 'todas' ||
    selectedFuel !== 'todos' ||
    selectedArmor !== 'todos' ||
    maxPrice < MAX_PRICE_CEILING ||
    offersOnly;

  const filterSidebarContent = (
    <div className="space-y-5">
      {/* Smart Search */}
      <div>
        <label
          htmlFor="filter-search"
          className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
        >
          Pesquisa inteligente
        </label>
        <div className="relative mt-1.5">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#20232A]/45" />
          <input
            id="filter-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              setSearchQuery(val);
              if (val.trim().length >= 3) {
                trackEvent('search_catalog', {search_term: val.trim()});
              }
            }}
            placeholder="V12, blindado, SF90, Porsche..."
            className="w-full border border-[#B4BAC4] bg-[#F5F5F5] py-2.5 pr-3 pl-9 text-sm text-[#101114] placeholder:text-[#20232A]/45 focus:border-[#101114] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <span className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase">
          Categoria
        </span>
        <div className="mt-2 grid grid-cols-1 gap-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('todas')}
            className={`flex items-center justify-between px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'todas'
                ? 'bg-[#101114] text-[#C5F542]'
                : 'bg-[#F5F5F5] text-[#101114] hover:bg-[#20232A]/10'
            }`}
          >
            <span>Todas as categorias</span>
            <span className="font-condensed text-sm">{VEHICLES.length}</span>
          </button>
          {CATEGORY_SHOWCASE.map((cat) => {
            const count = VEHICLES.filter((v) =>
              v.categoriasNavegacao.includes(cat.slug)
            ).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  trackEvent('filter_category', {category: cat.slug, origin: 'catalogo'});
                }}
                className={`flex items-center justify-between px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#101114] text-[#C5F542]'
                    : 'bg-[#F5F5F5] text-[#101114] hover:bg-[#20232A]/10'
                }`}
              >
                <span>{cat.titulo}</span>
                <span className="font-condensed text-sm">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Marca */}
      <div>
        <label
          htmlFor="filter-marca"
          className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
        >
          Marca
        </label>
        <select
          id="filter-marca"
          value={selectedMarca}
          onChange={(e) => handleMarcaChange(e.target.value)}
          className="mt-1.5 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3 py-2.5 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
        >
          <option value="todas">Todas ({MARCAS_DISPONIVEIS.length})</option>
          {MARCAS_DISPONIVEIS.map((marca) => (
            <option key={marca} value={marca}>
              {marca}
            </option>
          ))}
        </select>
      </div>

      {/* Modelo */}
      <div>
        <label
          htmlFor="filter-modelo"
          className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
        >
          Modelo
        </label>
        <select
          id="filter-modelo"
          value={selectedModelo}
          onChange={(e) => setSelectedModelo(e.target.value)}
          className="mt-1.5 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-3 py-2.5 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
        >
          <option value="todos">Todos os modelos</option>
          {modelosDisponiveis.map((modelo) => (
            <option key={modelo} value={modelo}>
              {modelo}
            </option>
          ))}
        </select>
      </div>

      {/* Ano & Km */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="filter-ano"
            className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
          >
            Ano
          </label>
          <select
            id="filter-ano"
            value={selectedAno}
            onChange={(e) => setSelectedAno(e.target.value)}
            className="mt-1.5 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-2.5 py-2.5 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
          >
            <option value="todos">Todos</option>
            {ANOS_DISPONIVEIS.map((ano) => (
              <option key={ano} value={String(ano)}>
                {ano}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-km"
            className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
          >
            Quilometragem
          </label>
          <select
            id="filter-km"
            value={maxKm}
            onChange={(e) => setMaxKm(e.target.value)}
            className="mt-1.5 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-2.5 py-2.5 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
          >
            <option value="todas">Todas</option>
            <option value="0">0 km</option>
            <option value="2000">Até 2 mil km</option>
            <option value="5000">Até 5 mil km</option>
            <option value="10000">Até 10 mil km</option>
          </select>
        </div>
      </div>

      {/* Propulsão & Blindagem */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="filter-fuel"
            className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
          >
            Propulsão
          </label>
          <select
            id="filter-fuel"
            value={selectedFuel}
            onChange={(e) => setSelectedFuel(e.target.value as 'todos' | FuelFilterType)}
            className="mt-1.5 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-2.5 py-2.5 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
          >
            <option value="todos">Todas</option>
            <option value="Gasolina">Gasolina</option>
            <option value="Híbrido">Híbrido</option>
            <option value="Elétrico">Elétrico</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-armor"
            className="block text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
          >
            Blindagem
          </label>
          <select
            id="filter-armor"
            value={selectedArmor}
            onChange={(e) => setSelectedArmor(e.target.value as ArmorFilter)}
            className="mt-1.5 w-full border border-[#B4BAC4] bg-[#F5F5F5] px-2.5 py-2.5 text-sm font-medium text-[#101114] focus:border-[#101114] focus:outline-none"
          >
            <option value="todos">Indiferente</option>
            <option value="blindado">Blindado III-A</option>
            <option value="sem-blindagem">Sem blindagem</option>
          </select>
        </div>
      </div>

      {/* Price Slider */}
      <div>
        <div className="flex items-baseline justify-between text-xs">
          <label
            htmlFor="filter-preco"
            className="text-[11px] font-semibold tracking-wider text-[#20232A]/75 uppercase"
          >
            Preço máximo
          </label>
          <span className="font-condensed text-base font-bold text-[#101114]">
            {maxPrice >= MAX_PRICE_CEILING ? 'Sem limite' : formatBRL(maxPrice)}
          </span>
        </div>
        <input
          id="filter-preco"
          type="range"
          min={800000}
          max={MAX_PRICE_CEILING}
          step={250000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="perf-range mt-3 w-full"
        />
      </div>

      {/* Offers Toggle */}
      <div className="grid grid-cols-2 gap-2 border-t border-[#F5F5F5] pt-4">
        <button
          type="button"
          onClick={() => setOffersOnly(false)}
          className={`py-2 text-xs font-semibold transition-colors cursor-pointer ${
            !offersOnly
              ? 'bg-[#101114] text-[#C5F542]'
              : 'border border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114]'
          }`}
        >
          Todo Acervo
        </button>
        <button
          type="button"
          onClick={() => setOffersOnly(true)}
          className={`py-2 text-xs font-semibold transition-colors cursor-pointer ${
            offersOnly
              ? 'bg-[#101114] text-[#C5F542]'
              : 'border border-[#B4BAC4]/60 bg-[#F5F5F5] text-[#101114]'
          }`}
        >
          Em Oferta
        </button>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 border border-[#101114] py-2.5 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-[#101114] hover:text-[#C5F542] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Limpar todos os filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#F5F5F5] text-[#101114]">
      {/* Dark Architectural Header Strip */}
      <section className="bg-[#101114] text-[#F5F5F5]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C5F542] uppercase">
            Vitrine Automotiva · Pronta Entrega & Curadoria
          </p>
          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Catálogo de Veículos
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B4BAC4]">
                Explore os {VEHICLES.length} modelos do acervo entre exemplares à pronta entrega e unidades demonstrativas de vitrine (valores, quilometragem e disponibilidade exibidos para fins ilustrativos).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {compareCount > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate({page: 'compare'})}
                  className="inline-flex items-center gap-2 bg-[#C5F542] px-4 py-2.5 text-xs font-bold tracking-wider text-[#101114] uppercase cursor-pointer"
                >
                  <Scale className="h-3.5 w-3.5" />
                  Comparar ({compareCount}/3)
                </button>
              )}
              <div className="border-l border-[#20232A] pl-4">
                <span className="font-condensed text-3xl font-bold text-[#F5F5F5]">
                  {filteredVehicles.length}
                </span>
                <span className="ml-1.5 text-xs text-[#B4BAC4]">
                  de {VEHICLES.length} veículos
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Vitrine: Sidebar + Grid/List */}
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:py-14">
        {/* Top Mobile Filter Trigger + Sort & View Switcher Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#B4BAC4]/45 pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex items-center gap-2 border border-[#101114] bg-white px-4 py-2.5 text-xs font-bold tracking-wider text-[#101114] uppercase lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {mobileFiltersOpen ? 'Ocultar Filtros' : 'Expandir Filtros'}
            </button>
            <p className="hidden text-xs font-medium text-[#20232A]/75 sm:block">
              Exibindo <strong className="text-[#101114]">{visibleVehicles.length}</strong> de{' '}
              <strong className="text-[#101114]">{filteredVehicles.length}</strong> resultados
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Toggle: Grade vs Lista */}
            <div className="flex items-center border border-[#B4BAC4]/60 bg-white">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Visualização em grade"
                className={`flex h-9 w-10 items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#101114] text-[#C5F542]'
                    : 'text-[#20232A] hover:bg-[#F5F5F5]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Visualização em lista"
                className={`flex h-9 w-10 items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#101114] text-[#C5F542]'
                    : 'text-[#20232A] hover:bg-[#F5F5F5]'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="filter-sort" className="hidden text-xs font-medium text-[#20232A]/70 sm:inline">
                Ordenar
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border border-[#B4BAC4]/60 bg-white px-3 py-2 text-xs font-semibold text-[#101114] focus:border-[#101114] focus:outline-none"
              >
                <option value="destaque">Destaques</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
                <option value="mais-novo">Ano mais recente</option>
                <option value="mais-antigo">Ano mais antigo</option>
                <option value="menor-km">Menor quilometragem</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expandable Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="mb-8 border border-[#101114] bg-white p-5 lg:hidden">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5F5F5] pb-3">
              <span className="font-display text-sm font-bold text-[#101114] uppercase">
                Refinar Vitrine
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Fechar filtros"
                className="p-1 text-[#101114]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {filterSidebarContent}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar */}
          <aside
            aria-label="Filtros laterais do catálogo"
            className="hidden border border-[#B4BAC4]/50 bg-white p-6 lg:sticky lg:top-20 lg:col-span-3 lg:block"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[#F5F5F5] pb-3">
              <h2 className="font-display text-sm font-bold tracking-wider text-[#101114] uppercase">
                Filtros Técnicos
              </h2>
              <span className="font-condensed text-base font-bold text-[#20232A]/70">
                {filteredVehicles.length}
              </span>
            </div>
            {filterSidebarContent}
          </aside>

          {/* Right Vehicle Showcase */}
          <div className="lg:col-span-9">
            {filteredVehicles.length > 0 ? (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
                      : 'flex flex-col gap-5'
                  }
                >
                  {visibleVehicles.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      layout={viewMode}
                      onSelect={(slug) => onNavigate({page: 'vehicle', slug})}
                      isFavorite={isFavorite(vehicle.id)}
                      onToggleFavorite={onToggleFavorite}
                      isCompared={isCompared(vehicle.id)}
                      onToggleCompare={onToggleCompare}
                    />
                  ))}
                </div>

                {hasMoreVehicles && (
                  <div className="mt-10 flex flex-col items-center gap-3 border-t border-[#B4BAC4]/45 pt-8">
                    <p className="text-xs font-medium text-[#20232A]/75">
                      Exibindo {visibleVehicles.length} de {filteredVehicles.length} veículos correspondentes
                    </p>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_BATCH_SIZE)}
                      className="bg-[#101114] px-8 py-3.5 text-xs font-bold tracking-wider text-[#C5F542] uppercase transition-colors hover:bg-[#20232A] cursor-pointer"
                    >
                      Carregar mais veículos ({Math.min(PAGE_BATCH_SIZE, filteredVehicles.length - visibleCount)})
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="border border-[#B4BAC4]/50 bg-white px-6 py-20 text-center">
                <p className="font-display text-2xl font-bold text-[#101114]">
                  Nenhum veículo encontrado para essa combinação.
                </p>
                <p className="mt-2 text-sm text-[#20232A]/75">
                  Amplie os critérios laterais ou acione nossa curadoria personalizada abaixo.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 bg-[#101114] px-6 py-3 text-xs font-bold tracking-wider text-[#C5F542] uppercase cursor-pointer"
                >
                  Redefinir Filtros
                </button>
              </div>
            )}

            <CustomSearchSection onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    </div>
  );
}
