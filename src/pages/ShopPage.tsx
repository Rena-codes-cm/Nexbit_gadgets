import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_LABELS, CategoryId, PRODUCTS, formatINR } from '../data/products';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
type PriceBand = 'all' | 'under-5k' | '5k-10k' | 'over-10k';

const CATEGORY_TABS: Array<{ id: 'all' | CategoryId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'audio', label: CATEGORY_LABELS.audio },
  { id: 'wearables', label: CATEGORY_LABELS.wearables },
  { id: 'smart-home', label: CATEGORY_LABELS['smart-home'] },
  { id: 'accessories', label: CATEGORY_LABELS.accessories },
];

const PRICE_BANDS: Array<{ id: PriceBand; label: string }> = [
  { id: 'all', label: 'Any price' },
  { id: 'under-5k', label: 'Under ₹5,000' },
  { id: '5k-10k', label: '₹5,000 – ₹10,000' },
  { id: 'over-10k', label: 'Over ₹10,000' },
];

const isValidCategory = (value: string | null): value is CategoryId =>
  value === 'audio' || value === 'wearables' || value === 'smart-home' || value === 'accessories';

const isValidSort = (value: string | null): value is SortOption =>
  value === 'featured' ||
  value === 'price-asc' ||
  value === 'price-desc' ||
  value === 'rating-desc' ||
  value === 'name-asc';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');

  const rawCategory = searchParams.get('category');
  const activeCategory: 'all' | CategoryId = isValidCategory(rawCategory) ? rawCategory : 'all';

  const rawSort = searchParams.get('sort');
  const sortBy: SortOption = isValidSort(rawSort) ? rawSort : 'featured';

  const setCategory = (next: 'all' | CategoryId) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'all') {
      params.delete('category');
    } else {
      params.set('category', next);
    }
    setSearchParams(params, { replace: true });
  };

  const setSort = (next: SortOption) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'featured') {
      params.delete('sort');
    } else {
      params.set('sort', next);
    }
    setSearchParams(params, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setPriceBand('all');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (priceBand === 'under-5k' && product.price >= 5000) return false;
      if (priceBand === '5k-10k' && (product.price < 5000 || product.price > 10000)) return false;
      if (priceBand === 'over-10k' && product.price <= 10000) return false;

      if (normalizedQuery) {
        const haystack = [
          product.name,
          product.shortDescription,
          CATEGORY_LABELS[product.category],
          product.finish,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.trending)) - Number(Boolean(a.trending)));
    }
    return sorted;
  }, [activeCategory, priceBand, query, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'all' || priceBand !== 'all' || query.trim() !== '' || sortBy !== 'featured';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <header className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          Shop gadgets
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Filter across 16 Nexbit tools by category, budget, or rating. All prices include GST.
        </p>
      </header>

      {/* Toolbar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          {/* Category segmented tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by category"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white dark:bg-cyan-400 dark:text-[#060A12]'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="shop-search" className="sr-only">
              Search gadgets
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search gadgets..."
              className="w-full h-10 pl-9 pr-3 rounded-lg text-sm bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Price
            </span>
            <label htmlFor="price-filter" className="sr-only">
              Filter by price range
            </label>
            <select
              id="price-filter"
              value={priceBand}
              onChange={(event) => setPriceBand(event.target.value as PriceBand)}
              className="h-9 rounded-lg px-3 text-xs font-medium bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              {PRICE_BANDS.map((band) => (
                <option key={band.id} value={band.id}>
                  {band.label}
                </option>
              ))}
            </select>

            <label htmlFor="sort-order" className="text-xs font-medium text-slate-500 dark:text-slate-400 ml-1">
              Sort
            </label>
            <select
              id="sort-order"
              value={sortBy}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="h-9 rounded-lg px-3 text-xs font-medium bg-white dark:bg-[#080E1A] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="rating-desc">Highest rated</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results grid */}
      {filteredProducts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            No gadgets match your filters
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Try clearing your search query or selecting a broader price range (items range from {formatINR(2499)} to {formatINR(16999)}).
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-400 dark:text-[#060A12] dark:hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
