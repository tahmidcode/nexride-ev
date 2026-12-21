'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeftRight, ArrowRight, Sparkles, X } from 'lucide-react';
import EmptyState from '@/components/empty-state';
import PageHeader from '@/components/page-header';
import ProductCard from '@/components/product-card';
import SectionHeading from '@/components/section-heading';
import SpecTable from '@/components/spec-table';
import { useStore } from '@/components/store-provider';

export default function CompareClient() {
  const { products, loading, cmp, toggleCompare } = useStore();
  const list = cmp.map((id) => products.find((p) => Number(p.id) === Number(id))).filter(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Head to head"
        title={
          <>
            Compare up to <span className="text-gradient-lime">three.</span>
          </>
        }
        description="Put your shortlist side by side. Every row where the models differ lights up in lime, so the trade-offs are impossible to miss."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Compare' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x">
          {loading && products.length === 0 ? (
            <div className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-panel/50" aria-hidden="true" />
          ) : list.length === 0 ? (
            <EmptyState
              icon={ArrowLeftRight}
              title="Nothing to compare yet"
              description="Tap the compare icon on any bike card — on the home page, in Explore or on a bike page — to add up to three models here."
              primary={{ href: '/shop', label: 'Explore bikes' }}
              secondary={{ href: '/', label: 'Back to home' }}
            />
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 text-sm text-muted">
                    <Sparkles aria-hidden="true" className="h-4 w-4 text-lime" />
                    <span>
                      Comparing <span className="font-bold text-white">{list.length}</span> of 3 ·{' '}
                      <span className="text-lime">highlighted rows differ</span>
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {list.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/75 transition hover:border-red-400/50 hover:text-red-300"
                        aria-label={`Remove ${p.name} from compare`}
                      >
                        {p.name} <X aria-hidden="true" className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>

                <SpecTable products={list} compact />

                {list.length === 1 && (
                  <p className="mt-4 text-sm text-muted">
                    Add one or two more bikes to see where they differ.{' '}
                    <Link href="/shop" className="font-semibold text-lime underline-offset-4 hover:underline">
                      Explore the lineup
                    </Link>
                  </p>
                )}
              </motion.div>

              <div className="mt-16">
                <SectionHeading
                  eyebrow="Your shortlist"
                  title="Add one to the cart"
                  description="Ready to commit? Add a bike straight from your shortlist, or open its page for the full specification."
                  action={
                    <Link href="/cart" className="btn btn-sm group">
                      Go to cart <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  }
                />
                <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {list.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
