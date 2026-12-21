'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  BatteryCharging,
  Bike as BikeIcon,
  CalendarClock,
  Check,
  ChevronRight,
  Cog,
  Gauge,
  Heart,
  RotateCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import Counter from '@/components/counter';
import EmptyState from '@/components/empty-state';
import ProductCard from '@/components/product-card';
import SectionHeading from '@/components/section-heading';
import SpecTable from '@/components/spec-table';
import { useStore } from '@/components/store-provider';
import { discountPercent, estimateEmi, inr, stockInfo, tagline } from '@/lib/format';

const TRUST = [
  { icon: Truck, title: 'Free home delivery', text: 'Doorstep delivery in 7–10 days in metro cities' },
  { icon: ShieldCheck, title: 'Battery warranty', text: 'Covered for years, not months' },
  { icon: CalendarClock, title: 'Free test ride', text: '30 minutes, at your doorstep' },
];

export default function BikeClient({ id, initialProduct = null, related = [] }) {
  const router = useRouter();
  const { products, loading, error, refreshProducts, cart, wish, cmp, addToCart, toggleWishlist, toggleCompare } =
    useStore();
  const [justAdded, setJustAdded] = useState(false);

  const numId = Number(id);
  const product = products.find((p) => Number(p.id) === numId) || initialProduct;
  const pool = related.length ? related : products.filter((p) => Number(p.id) !== numId).slice(0, 4);

  if (!product) {
    if (loading) {
      return (
        <div className="container-x pt-32" aria-busy="true" aria-label="Loading bike">
          <div className="h-4 w-48 animate-pulse rounded-full bg-panel" />
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div className="aspect-[4/3] animate-pulse rounded-[2rem] bg-panel" />
            <div className="space-y-4">
              <div className="h-4 w-24 animate-pulse rounded-full bg-panel" />
              <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-panel" />
              <div className="h-20 w-full animate-pulse rounded-2xl bg-panel/70" />
              <div className="h-12 w-48 animate-pulse rounded-full bg-panel" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="container-x pt-36">
        <EmptyState
          icon={BikeIcon}
          title="We could not find that bike."
          description={
            error
              ? 'The lineup could not be loaded right now. Check that the API server is running and try again.'
              : 'It may have been renamed or is no longer part of the lineup. Explore the current models instead.'
          }
          primary={{ href: '/shop', label: 'Explore all bikes' }}
          secondary={error ? undefined : { href: '/', label: 'Back to home' }}
        >
          {error && (
            <button type="button" onClick={refreshProducts} className="btn-ghost btn-sm mt-6">
              <RotateCw aria-hidden="true" className="h-3.5 w-3.5" /> Try again
            </button>
          )}
        </EmptyState>
      </div>
    );
  }

  const pid = Number(product.id);
  const soldOut = Number(product.stock) < 1;
  const inCart = cart.includes(pid);
  const saved = wish.includes(pid);
  const comparing = cmp.includes(pid);
  const stock = stockInfo(product);
  const off = discountPercent(product.price, product.mrp);
  const highlights = [
    { icon: Gauge, label: 'Claimed range', value: product.range_km, suffix: ' km' },
    { icon: Zap, label: 'Top speed', value: product.top_speed, suffix: ' km/h' },
    { icon: BatteryCharging, label: 'Battery pack', value: Number(product.battery), suffix: ' kWh', decimals: 1 },
    { icon: Cog, label: 'Motor power', value: Number(product.motor_kw), suffix: ' kW', decimals: 1 },
  ];

  const handleAdd = () => {
    const ok = addToCart(pid);
    if (ok) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1600);
    }
  };

  const handleBuyNow = () => {
    if (soldOut) return;
    addToCart(pid);
    router.push('/cart');
  };

  return (
    <>
      <div className="relative overflow-hidden pb-20 pt-28 md:pb-24 md:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="mask-fade-b absolute inset-0 grid-lines opacity-40" />
          <div className="absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-lime/[0.08] blur-[130px]" />
          <div className="absolute -left-24 top-96 h-80 w-80 rounded-full bg-teal-400/[0.08] blur-[110px]" />
        </div>

        <div className="container-x">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            <Link href="/" className="transition hover:text-lime">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/25" />
            <Link href="/shop" className="transition hover:text-lime">
              Explore
            </Link>
            <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/25" />
            <span className="text-white/80">{product.name}</span>
          </nav>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-panel shadow-card">
                <Image
                  src={product.image}
                  alt={`${product.name} electric ${String(product.category).toLowerCase()}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 620px, 94vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />

                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-ink/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                    {product.category}
                  </span>
                  {off > 0 && (
                    <span className="rounded-full bg-lime px-3 py-1.5 text-[11px] font-extrabold text-ink">
                      Save {off}%
                    </span>
                  )}
                </div>

                <span
                  className={`absolute bottom-5 left-5 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur ${stock.tone}`}
                >
                  {stock.label}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="chip !border-lime/25 !bg-lime/10 !text-lime">
                  <Star aria-hidden="true" className="h-3 w-3 fill-lime" /> 4.9 owner rating
                </span>
                <span className="chip">IP67 battery</span>
                <span className="chip">Smart BMS</span>
                <span className="chip">OTA updates</span>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                {tagline(product)}
              </span>
              <h1 className="display mt-3 text-4xl sm:text-5xl xl:text-[3.6rem]">{product.name}</h1>

              <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-base">{product.description}</p>

              <div className="mt-7 flex flex-wrap items-end gap-x-4 gap-y-2">
                <span className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {inr(product.price)}
                </span>
                {Number(product.mrp) > Number(product.price) && (
                  <span className="pb-1 text-base text-muted">
                    MRP <s>{inr(product.mrp)}</s>
                  </span>
                )}
                {off > 0 && (
                  <span className="mb-1.5 rounded-full bg-lime/15 px-2.5 py-1 text-xs font-bold text-lime">
                    You save {inr(Number(product.mrp) - Number(product.price))}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-muted">
                EMI from <span className="font-bold text-white">{inr(estimateEmi(product.price))}</span>/month for
                12 months · No-cost EMI options available at checkout call.
              </p>

              {/* Highlights */}
              <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {highlights.map(({ icon: Icon, label, value, suffix, decimals = 0 }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/[0.07] bg-panel/55 px-3 py-3.5 text-center backdrop-blur transition hover:border-lime/30"
                  >
                    <Icon aria-hidden="true" className="mx-auto h-4 w-4 text-lime" />
                    <dd className="mt-2 font-display text-xl font-bold leading-none text-white">
                      <Counter to={value} decimals={decimals} suffix={suffix} duration={1.4} />
                    </dd>
                    <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">{label}</dt>
                  </div>
                ))}
              </dl>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={soldOut}
                  className={`btn min-w-[10.5rem] px-7 py-3.5 text-[15px] ${
                    inCart ? '!bg-white/10 !text-lime hover:!shadow-none' : ''
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={soldOut ? 'out' : justAdded ? 'added' : inCart ? 'in' : 'add'}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-2"
                    >
                      {soldOut ? (
                        'Sold out'
                      ) : inCart ? (
                        <>
                          <Check aria-hidden="true" className="h-4 w-4" /> In cart
                        </>
                      ) : (
                        <>
                          <ShoppingBag aria-hidden="true" className="h-4 w-4" /> Add to cart
                        </>
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={soldOut}
                  className="btn-ghost px-7 py-3.5 text-[15px]"
                >
                  Buy now <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(pid)}
                  aria-pressed={saved}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition ${
                    saved
                      ? 'border-rose-300/40 bg-rose-400/20 text-rose-300'
                      : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-lime/60 hover:text-lime'
                  }`}
                >
                  <Heart aria-hidden="true" className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(pid)}
                  aria-pressed={comparing}
                  aria-label={comparing ? 'Remove from compare' : 'Add to compare'}
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition ${
                    comparing
                      ? 'border-lime/50 bg-lime/20 text-lime'
                      : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-lime/60 hover:text-lime'
                  }`}
                >
                  <ArrowLeftRight aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
                <Link href="/cart" className="font-semibold text-lime underline-offset-4 hover:underline">
                  Go to cart ({cart.length})
                </Link>
                <Link href="/compare" className="underline-offset-4 hover:text-white hover:underline">
                  Compare lineup
                </Link>
                <Link href="/test-ride" className="underline-offset-4 hover:text-white hover:underline">
                  Book a test ride
                </Link>
              </div>

              {/* Trust */}
              <ul className="mt-7 space-y-3 border-t border-white/[0.07] pt-6">
                {TRUST.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/20">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">{title}</span>
                      <span className="block text-xs text-muted">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Specs */}
          <section aria-labelledby="specs-title" className="mt-20">
            <h2 id="specs-title" className="display text-3xl sm:text-4xl">
              Full <span className="text-gradient-lime">specifications</span>
            </h2>
            <div className="mt-6">
              <SpecTable products={[product]} compact />
            </div>
            <p className="mt-4 text-xs text-muted">
              Demonstration figures, not independently verified. Real-world range and charging time vary with
              riding style, load, terrain and temperature.
            </p>
          </section>
        </div>
      </div>

      {/* Related */}
      {pool.length > 0 && (
        <section className="border-t border-white/[0.06] bg-ink-deep/50 py-20 md:py-24">
          <div className="container-x">
            <SectionHeading
              eyebrow="You may also like"
              title="More from the lineup"
              action={
                <Link href="/shop" className="btn-ghost btn-sm group">
                  View all <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              }
            />
            <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {pool.slice(0, 4).map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
