'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCw } from 'lucide-react';
import ProductCard from '@/components/product-card';
import SectionHeading from '@/components/section-heading';
import { useStore } from '@/components/store-provider';

const TABS = [
  { id: 'all', label: 'All bikes' },
  { id: 'Motorcycle', label: 'Motorcycles' },
  { id: 'Scooter', label: 'Scooters' },
];

export default function Collection() {
  const { products, loading, error, refreshProducts } = useStore();
  const [tab, setTab] = useState('all');

  const list = useMemo(() => {
    const sorted = [...products].sort((a, b) => Number(b.id) - Number(a.id));
    return tab === 'all' ? sorted : sorted.filter((p) => p.category === tab);
  }, [products, tab]);

  const counts = useMemo(
    () => ({
      all: products.length,
      Motorcycle: products.filter((p) => p.category === 'Motorcycle').length,
      Scooter: products.filter((p) => p.category === 'Scooter').length,
    }),
    [products]
  );

  return (
    <section id="collection" className="section-pad relative scroll-mt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[26rem] w-[46rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-lime/[0.05] blur-[130px]"
      />

      <div className="container-x">
        <SectionHeading
          eyebrow="The collection"
          title="Our premium collection"
          description="Eight electric machines, one obsession. Every NEXRIDE pairs a removable lithium pack with a permanent-magnet motor — pick the silhouette that fits your ride, then let the specs do the talking."
          action={
            <Link href="/shop" className="btn-ghost group">
              View full lineup
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-lime transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />

        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                aria-pressed={active}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? 'text-ink' : 'text-white/70 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="collection-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-lime"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                {t.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none ${
                    active ? 'bg-ink/15 text-ink' : 'bg-white/[0.07] text-white/60'
                  }`}
                >
                  {counts[t.id]}
                </span>
              </button>
            );
          })}
        </div>

        {loading && products.length === 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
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
        ) : (
          <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} priority={i < 4} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {products.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-lime/20 bg-gradient-to-r from-lime/[0.1] via-panel/60 to-panel/30 p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <p className="font-display text-xl font-bold italic sm:text-2xl">Still deciding?</p>
                <p className="mt-1 text-sm text-muted">
                  Put any three models side by side — range, battery, motor and price — and pick with confidence.
                </p>
              </div>
              <Link href="/compare" className="btn shrink-0">
                Compare bikes <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
