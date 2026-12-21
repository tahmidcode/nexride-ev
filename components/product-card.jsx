'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeftRight, ArrowUpRight, Check, Heart, Plus } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { discountPercent, estimateEmi, inr, stockInfo, tagline } from '@/lib/format';

/** Product tile used on the home collection, shop, wishlist and related rows. */
export default function ProductCard({ product: p, index = 0, priority = false }) {
  const { cart, wish, cmp, addToCart, toggleWishlist, toggleCompare } = useStore();
  const id = Number(p.id);
  const inCart = cart.includes(id);
  const saved = wish.includes(id);
  const comparing = cmp.includes(id);
  const soldOut = Number(p.stock) < 1;
  const stock = stockInfo(p);
  const off = discountPercent(p.price, p.mrp);

  const specs = [
    { label: 'Range', value: `${p.range_km} km` },
    { label: 'Top speed', value: `${p.top_speed} km/h` },
    { label: 'Battery', value: `${Number(p.battery)} kWh` },
  ];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-panel/60 shadow-card backdrop-blur transition-colors duration-300 hover:border-lime/35"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/bike/${p.id}`} aria-label={`View ${p.name}`} className="absolute inset-0 block">
          <Image
            src={p.image}
            alt={`${p.name} electric ${String(p.category).toLowerCase()}`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 46vw, 92vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-ink/25" />
        </Link>

        <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap gap-2">
          <span className="rounded-full bg-ink/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
            {p.category}
          </span>
          {off > 0 && (
            <span className="rounded-full bg-lime px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-ink">
              SAVE {off}%
            </span>
          )}
        </div>

        <div className="absolute right-4 top-4 z-10 flex gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(id)}
            aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
            aria-pressed={saved}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition ${
              saved
                ? 'border-rose-300/40 bg-rose-400/20 text-rose-300'
                : 'border-white/10 bg-ink/55 text-white/80 hover:border-lime/60 hover:text-lime'
            }`}
          >
            <motion.span
              key={saved ? 'on' : 'off'}
              initial={{ scale: 0.55 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 16 }}
              className="inline-flex"
            >
              <Heart aria-hidden="true" className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            </motion.span>
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(id)}
            aria-label={comparing ? `Remove ${p.name} from compare` : `Add ${p.name} to compare`}
            aria-pressed={comparing}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition ${
              comparing
                ? 'border-lime/50 bg-lime/20 text-lime'
                : 'border-white/10 bg-ink/55 text-white/80 hover:border-lime/60 hover:text-lime'
            }`}
          >
            <ArrowLeftRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <span
          className={`absolute bottom-4 left-4 z-10 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur ${stock.tone}`}
        >
          {stock.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{tagline(p)}</p>
            <h3 className="mt-1 font-display text-xl font-bold italic leading-tight tracking-tight">
              <Link href={`/bike/${p.id}`} className="transition hover:text-lime">
                {p.name}
              </Link>
            </h3>
          </div>
          <Link
            href={`/bike/${p.id}`}
            aria-label={`View ${p.name} details`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-lime/60 hover:text-lime"
          >
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <dl className="mt-4 grid grid-cols-3 divide-x divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-ink/45 py-3 text-center">
          {specs.map((spec) => (
            <div key={spec.label} className="px-1.5">
              <dd className="text-[13px] font-bold leading-tight text-white">{spec.value}</dd>
              <dt className="mt-0.5 text-[10px] uppercase tracking-wider text-muted">{spec.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-2xl font-bold tracking-tight text-white">{inr(p.price)}</span>
            {Number(p.mrp) > Number(p.price) && <s className="text-xs text-muted">{inr(p.mrp)}</s>}
          </div>
          <span className="whitespace-nowrap text-[11px] text-muted">EMI from {inr(estimateEmi(p.price))}/mo</span>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={() => addToCart(id)}
            disabled={soldOut}
            className={`btn btn-sm flex-1 ${
              inCart
                ? 'bg-white/10 text-lime hover:bg-white/10 hover:text-lime hover:shadow-none'
                : ''
            }`}
          >
            {soldOut ? (
              'Sold out'
            ) : inCart ? (
              <>
                <Check aria-hidden="true" className="h-3.5 w-3.5" /> In cart
              </>
            ) : (
              <>
                <Plus aria-hidden="true" className="h-3.5 w-3.5" /> Add to cart
              </>
            )}
          </button>
          <Link href={`/bike/${p.id}`} className="btn-ghost btn-sm">
            Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
