'use client';

import Link from 'next/link';
import { ArrowLeftRight, Heart } from 'lucide-react';
import EmptyState from '@/components/empty-state';
import PageHeader from '@/components/page-header';
import ProductCard from '@/components/product-card';
import { useStore } from '@/components/store-provider';

export default function WishlistClient() {
  const { products, loading, wish } = useStore();
  const list = wish.map((id) => products.find((p) => Number(p.id) === Number(id))).filter(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Your shortlist"
        title={
          <>
            Saved for <span className="text-gradient-lime">later.</span>
          </>
        }
        description="The bikes that caught your eye, kept in one place. Add them to the cart when you are ready — or compare them side by side first."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x">
          {loading && products.length === 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-[30rem] animate-pulse rounded-[1.75rem] border border-white/[0.06] bg-panel/50" />
              ))}
            </div>
          ) : list.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="Your wishlist is empty"
              description="Tap the heart on any bike to save it here. It stays on this device, so your shortlist is waiting when you come back."
              primary={{ href: '/shop', label: 'Explore bikes' }}
              secondary={{ href: '/compare', label: 'Compare models' }}
            />
          ) : (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted">
                  <span className="font-bold text-white">{list.length}</span>{' '}
                  {list.length === 1 ? 'bike' : 'bikes'} saved
                </p>
                <Link href="/compare" className="btn-ghost btn-sm">
                  <ArrowLeftRight aria-hidden="true" className="h-3.5 w-3.5 text-lime" /> Compare saved bikes
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
