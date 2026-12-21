'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FilterX, RotateCw, Search, SearchX, SlidersHorizontal } from 'lucide-react';
import PageHeader from '@/components/page-header';
import ProductCard from '@/components/product-card';
import { useStore } from '@/components/store-provider';
import { inr } from '@/lib/format';

const CATEGORIES = [
  { id: 'all', label: 'All types' },
  { id: 'Motorcycle', label: 'Motorcycles' },
  { id: 'Scooter', label: 'Scooters' },
];

const SORTS = [
  { id: 'new', label: 'Newest first' },
  { id: 'low', label: 'Price: low to high' },
  { id: 'high', label: 'Price: high to low' },
  { id: 'range', label: 'Longest range' },
];

export default function ShopClient() {
  const { products, loading, error, refreshProducts } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [max, setMax] = useState(null);
  const [sort, setSort] = useState('new');

  const priceCap = useMemo(() => {
    const top = Math.max(120000, ...products.map((p) => Number(p.price) || 0));
    return Math.ceil(top / 5000) * 5000;
  }, [products]);

  const priceMax = Math.min(max ?? priceCap, priceCap);
  const filtersActive = q.trim() !== '' || cat !== 'all' || priceMax < priceCap || sort !== 'new';

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products
      .filter((p) => {
        if (needle && !`${p.name} ${p.category}`.toLowerCase().includes(needle)) return false;
        if (cat !== 'all' && p.category !== cat) return false;
        if (Number(p.price) > priceMax) return false;
        return true;
      })
      .sort((a, b) => {
        if (sort === 'low') return a.price - b.price;
        if (sort === 'high') return b.price - a.price;
        if (sort === 'range') return b.range_km - a.range_km;
        return b.id - a.id;
      });
  }, [products, q, cat, priceMax, sort]);

  const reset = () => {
    setQ('');
    setCat('all');
    setMax(null);
    setSort('new');
  };

  return (
    <>
      <PageHeader
        eyebrow="Explore the lineup"
        title={
          <>
            Find your <span className="text-gradient-lime">electric.</span>
          </>
        }
        description="Eight machines, from the lightweight Z1 city scooter to the 240 km X3 hyper. Filter by type, budget or range and compare specs as you go."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Explore' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x">
          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="card p-5 sm:p-6"
          >
            <div className="grid gap-4 lg:grid-cols-[1.2fr_auto_auto] lg:items-end">
              <div>
                <label htmlFor="shop-search" className="label">
                  Search
                </label>
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  />
                  <input
                    id="shop-search"
                    type="search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search by model name, e.g. X3 or Scooter"
                    className="field !pl-11"
                    autoComplete="off"
                  />
                </div>
              </div>

              <div>
                <span className="label" id="shop-type-label">
                  Bike type
                </span>
                <div
                  role="group"
                  aria-labelledby="shop-type-label"
                  className="inline-flex rounded-full border border-line bg-ink/70 p-1"
                >
                  {CATEGORIES.map((c) => {
                    const active = cat === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCat(c.id)}
                        aria-pressed={active}
                        className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                          active ? 'text-ink' : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="shop-cat-pill"
                            className="absolute inset-0 -z-10 rounded-full bg-lime"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          />
                        )}
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="shop-sort" className="label">
                  Sort by
                </label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="field min-w-[12.5rem]"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 grid gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="shop-price" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
                    Budget up to
                  </label>
                  <output htmlFor="shop-price" className="font-display text-lg font-bold text-lime">
                    {inr(priceMax)}
                  </output>
                </div>
                <input
                  id="shop-price"
                  type="range"
                  min={70000}
                  max={priceCap}
                  step={5000}
                  value={priceMax}
                  onChange={(e) => setMax(Number(e.target.value))}
                  className="mt-3 w-full cursor-pointer accent-lime"
                />
                <div className="mt-1 flex justify-between text-[11px] text-muted">
                  <span>{inr(70000)}</span>
                  <span>{inr(priceCap)}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:justify-end">
                {filtersActive && (
                  <button type="button" onClick={reset} className="btn-ghost btn-sm">
                    <FilterX aria-hidden="true" className="h-3.5 w-3.5" /> Clear filters
                  </button>
                )}
                <p role="status" aria-live="polite" className="text-xs text-muted">
                  <span className="font-bold text-white">{list.length}</span> of {products.length} bikes
                </p>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          {loading && products.length === 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-[30rem] animate-pulse rounded-[1.75rem] border border-white/[0.06] bg-panel/50" />
              ))}
            </div>
          ) : error && products.length === 0 ? (
            <div className="card mt-8 flex flex-col items-start gap-4 p-8">
              <p className="text-sm text-white/80">{error}</p>
              <button type="button" onClick={refreshProducts} className="btn btn-sm">
                <RotateCw aria-hidden="true" className="h-3.5 w-3.5" /> Try again
              </button>
            </div>
          ) : list.length === 0 ? (
            <div className="card mt-8 flex flex-col items-center px-6 py-16 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
                <SearchX aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold italic">No bikes match those filters.</h2>
              <p className="mt-2 max-w-md text-sm text-muted">
                Try a wider budget, a different bike type, or clear the search to see all {products.length} models.
              </p>
              <button type="button" onClick={reset} className="btn btn-sm mt-6">
                Reset filters
              </button>
            </div>
          ) : (
            <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {list.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} priority={i < 4} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
