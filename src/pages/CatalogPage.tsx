import {RotateCcw, Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import {CustomSearchSection} from '../components/CustomSearchSection';
import {VehicleCard} from '../components/VehicleCard';
import {ANOS_DISPONIVEIS, MARCAS_DISPONIVEIS, VEHICLES} from '../data/vehicles';
import {AppRoute} from '../types/navigation';
import {formatBRL} from '../utils/format';

interface CatalogPageProps {
  initialOffersOnly?: boolean;
  onNavigate: (route: AppRoute) => void;
}

type SortOption = 'destaque' | 'menor-preco' | 'maior-preco' | 'menor-km' | 'mais-novo';

export function CatalogPage({initialOffersOnly = false, onNavigate}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMarca, setSelectedMarca] = useState<string>('todas');
  const [selectedModelo, setSelectedModelo] = useState<string>('todos');
  const [selectedAno, setSelectedAno] = useState<string>('todos');
  const [maxPrice, setMaxPrice] = useState<number>(2500000);
  const [offersOnly, setOffersOnly] = useState<boolean>(initialOffersOnly);
  const [sortBy, setSortBy] = useState<SortOption>('destaque');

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
    setSelectedAno('todos');
    setMaxPrice(2500000);
    setOffersOnly(false);
    setSortBy('destaque');
  };

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = VEHICLES.filter((v) => {
      if (selectedMarca !== 'todas' && v.marca !== selectedMarca) return false;
      if (selectedModelo !== 'todos' && v.modelo !== selectedModelo) return false;
      if (selectedAno !== 'todos' && v.ano !== Number(selectedAno)) return false;
      if (v.preco > maxPrice) return false;
      if (offersOnly && !v.emOferta) return false;
      if (query) {
        const text = `${v.marca} ${v.modelo} ${v.versao} ${v.categoria} ${v.especificacoes.corExterna}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'menor-preco':
          return a.preco - b.preco;
        case 'maior-preco':
          return b.preco - a.preco;
        case 'menor-km':
          return a.quilometragem - b.quilometragem;
        case 'mais-novo':
          return b.ano - a.ano;
        default:
          return Number(b.emOferta) - Number(a.emOferta) || b.ano - a.ano;
      }
    });
  }, [searchQuery, selectedMarca, selectedModelo, selectedAno, maxPrice, offersOnly, sortBy]);

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedMarca !== 'todas' ||
    selectedModelo !== 'todos' ||
    selectedAno !== 'todos' ||
    maxPrice < 2500000 ||
    offersOnly;

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-8 lg:py-16">
      {/* Page Header */}
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">
          Acervo Disponível
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            Catálogo de Veículos
          </h1>
          <p className="text-sm text-zinc-600 tabular-nums">
            Exibindo <span className="font-semibold text-zinc-950">{filteredVehicles.length}</span> de{' '}
            {VEHICLES.length} veículos selecionados
          </p>
        </div>
      </div>

      {/* Interactive Filters Bar */}
      <section
        aria-label="Filtros do catálogo"
        className="mt-8 border border-zinc-200 bg-white p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* Search */}
          <div className="lg:col-span-3">
            <label
              htmlFor="filter-search"
              className="block text-xs font-medium tracking-wider text-zinc-600 uppercase"
            >
              Buscar
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                id="filter-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Marca, modelo ou cor..."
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
              <option value="todas">Todas as marcas</option>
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

          {/* Preço Máximo */}
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="filter-preco"
                className="font-medium tracking-wider text-zinc-600 uppercase"
              >
                Preço até
              </label>
              <span className="font-mono font-medium text-zinc-950 tabular-nums">
                {maxPrice >= 2500000 ? 'Sem limite' : formatBRL(maxPrice)}
              </span>
            </div>
            <input
              id="filter-preco"
              type="range"
              min={800000}
              max={2500000}
              step={50000}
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
              Somente Ofertas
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
              <option value="menor-km">Menor quilometragem</option>
              <option value="mais-novo">Ano mais recente</option>
            </select>
          </div>
        </div>
      </section>

      {/* Catalog Grid or Empty State */}
      {filteredVehicles.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelect={(slug) => onNavigate({page: 'vehicle', slug})}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-zinc-200 bg-white px-6 py-16 text-center">
          <p className="font-display text-lg font-medium text-zinc-950">
            Nenhum veículo encontrado para os filtros selecionados.
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Amplie a faixa de preço ou limpe os filtros para visualizar todo o acervo disponível.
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
      <CustomSearchSection />
    </div>
  );
}
