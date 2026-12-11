import {RotateCcw, Scale, Search} from 'lucide-react';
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

  // Reset progressive batch pagination when any filter/sort changes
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

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:py-16">
      {/* Page Header */}
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase">
          Acervo Multimarcas · Pronta Entrega & Curadoria
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              Catálogo de Veículos
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              Explore {VEHICLES.length} exemplares entre unidades à pronta entrega e modelos demonstrativos de vitrine (valores, quilometragem e disponibilidade exibidos para fins ilustrativos).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {compareCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate({page: 'compare'})}
                className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
              >
                <Scale className="h-3.5 w-3.5 text-zinc-300" />
                Comparar ({compareCount}/3)
              </button>
            )}
            <p className="text-sm text-zinc-600 tabular-nums">
              Exibindo <span className="font-semibold text-zinc-950">{visibleVehicles.length}</span> de{' '}
              <span className="font-semibold text-zinc-950">{filteredVehicles.length}</span> veículos
            </p>
          </div>
        </div>
      </div>

      {/* Category Quick Bar */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('todas')}
          className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            selectedCategory === 'todas'
              ? 'bg-zinc-950 text-white'
              : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-950'
          }`}
        >
          Todas
        </button>
        {CATEGORY_SHOWCASE.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => {
              setSelectedCategory(cat.slug);
              trackEvent('filter_category', {category: cat.slug, origin: 'catalogo'});
            }}
            className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.slug
                ? 'bg-zinc-950 text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-950'
            }`}
          >
            {cat.titulo}
          </button>
        ))}
      </div>

      {/* Interactive Filters Bar */}
      <section
        aria-label="Filtros do catálogo"
        className="mt-5 border border-zinc-200 bg-white p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* Smart Search */}
          <div className="sm:col-span-2 lg:col-span-4">
            <label
              htmlFor="filter-search"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Pesquisa inteligente
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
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
                placeholder="Ex.: V12, blindado, carbono, SF90, Porsche..."
                className="w-full border border-zinc-300 bg-white py-2.5 pr-3 pl-9 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
              />
            </div>
          </div>

          {/* Marca */}
          <div className="lg:col-span-2">
            <label
              htmlFor="filter-marca"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Marca
            </label>
            <select
              id="filter-marca"
              value={selectedMarca}
              onChange={(e) => handleMarcaChange(e.target.value)}
              className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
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
          <div className="lg:col-span-2">
            <label
              htmlFor="filter-modelo"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Modelo
            </label>
            <select
              id="filter-modelo"
              value={selectedModelo}
              onChange={(e) => setSelectedModelo(e.target.value)}
              className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            >
              <option value="todos">Todos os modelos</option>
              {modelosDisponiveis.map((modelo) => (
                <option key={modelo} value={modelo}>
                  {modelo}
                </option>
              ))}
            </select>
          </div>

          {/* Ano */}
          <div className="lg:col-span-2">
            <label
              htmlFor="filter-ano"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Ano
            </label>
            <select
              id="filter-ano"
              value={selectedAno}
              onChange={(e) => setSelectedAno(e.target.value)}
              className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            >
              <option value="todos">Todos os anos</option>
              {ANOS_DISPONIVEIS.map((ano) => (
                <option key={ano} value={String(ano)}>
                  {ano}
                </option>
              ))}
            </select>
          </div>

          {/* Quilometragem */}
          <div className="lg:col-span-2">
            <label
              htmlFor="filter-km"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Quilometragem
            </label>
            <select
              id="filter-km"
              value={maxKm}
              onChange={(e) => setMaxKm(e.target.value)}
              className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            >
              <option value="todas">Qualquer km</option>
              <option value="0">0 km (Zero)</option>
              <option value="2000">Até 2.000 km</option>
              <option value="5000">Até 5.000 km</option>
              <option value="10000">Até 10.000 km</option>
            </select>
          </div>

          {/* Combustível */}
          <div className="lg:col-span-3">
            <label
              htmlFor="filter-fuel"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Propulsão / Combustível
            </label>
            <select
              id="filter-fuel"
              value={selectedFuel}
              onChange={(e) => setSelectedFuel(e.target.value as 'todos' | FuelFilterType)}
              className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            >
              <option value="todos">Todos</option>
              <option value="Gasolina">Gasolina</option>
              <option value="Híbrido">Híbrido</option>
              <option value="Elétrico">Elétrico</option>
            </select>
          </div>

          {/* Blindagem */}
          <div className="lg:col-span-3">
            <label
              htmlFor="filter-armor"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Blindagem
            </label>
            <select
              id="filter-armor"
              value={selectedArmor}
              onChange={(e) => setSelectedArmor(e.target.value as ArmorFilter)}
              className="mt-1.5 w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
            >
              <option value="todos">Indiferente</option>
              <option value="blindado">Blindado Nível III-A</option>
              <option value="sem-blindagem">Sem blindagem</option>
            </select>
          </div>

          {/* Preço Máximo */}
          <div className="sm:col-span-2 lg:col-span-6">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="filter-preco"
                className="font-medium tracking-wider text-zinc-600 uppercase"
              >
                Preço máximo
              </label>
              <span className="font-mono font-medium text-zinc-950 tabular-nums">
                {maxPrice >= MAX_PRICE_CEILING ? 'Sem limite (até R$ 8,5 mi+)' : formatBRL(maxPrice)}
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
              className="monolith-range mt-4 w-full"
            />
          </div>
        </div>

        {/* Secondary Toolbar: Offers Toggle, Sort, Reset */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOffersOnly(false)}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                !offersOnly
                  ? 'bg-zinc-950 text-white'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
              }`}
            >
              Todos os Veículos
            </button>
            <button
              type="button"
              onClick={() => setOffersOnly(true)}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                offersOnly
                  ? 'bg-zinc-950 text-white'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400'
              }`}
            >
              Condições Especiais
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Limpar Filtros
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="filter-sort" className="text-xs text-zinc-500 whitespace-nowrap">
              Ordenar por
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 focus:border-zinc-950 focus:outline-none"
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
      </section>

      {/* Catalog Grid or Empty State */}
      {filteredVehicles.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={(slug) => onNavigate({page: 'vehicle', slug})}
                isFavorite={isFavorite(vehicle.id)}
                onToggleFavorite={onToggleFavorite}
                isCompared={isCompared(vehicle.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>

          {hasMoreVehicles && (
            <div className="mt-10 flex flex-col items-center gap-3 border-t border-zinc-200 pt-8">
              <p className="text-xs text-zinc-500 tabular-nums">
                Exibindo {visibleVehicles.length} de {filteredVehicles.length} veículos selecionados
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_BATCH_SIZE)}
                className="border border-zinc-950 bg-white px-7 py-3 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white cursor-pointer"
              >
                Carregar mais veículos ({Math.min(PAGE_BATCH_SIZE, filteredVehicles.length - visibleCount)})
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-12 border border-zinc-200 bg-white px-6 py-16 text-center">
          <p className="font-display text-2xl font-medium text-zinc-950">
            Nenhum veículo encontrado para os filtros selecionados.
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Amplie os critérios ou utilize nossa curadoria personalizada abaixo para buscar o modelo desejado.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 bg-zinc-950 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 cursor-pointer"
          >
            Redefinir Filtros
          </button>
        </div>
      )}

      {/* Seção de Curadoria e Busca Personalizada */}
      <CustomSearchSection onNavigate={onNavigate} />
    </div>
  );
}
