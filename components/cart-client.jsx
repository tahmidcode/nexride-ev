'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import EmptyState from '@/components/empty-state';
import Form from '@/components/form';
import PageHeader from '@/components/page-header';
import { api, useStore } from '@/components/store-provider';
import { estimateEmi, inr, stockInfo, tagline } from '@/lib/format';

const CHECKOUT_FIELDS = [
  { name: 'name', label: 'Full name', placeholder: 'Aarav Mehta' },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    half: true,
    placeholder: 'you@example.com',
  },
  {
    name: 'mobile',
    label: 'Mobile number',
    type: 'tel',
    half: true,
    placeholder: '98765 43210',
  },
  {
    name: 'address',
    label: 'Delivery address',
    placeholder: 'Flat / house no., building, street, landmark',
  },
  { name: 'city', label: 'City', half: true, placeholder: 'Bengaluru' },
  { name: 'state', label: 'State', half: true, placeholder: 'Karnataka' },
  { name: 'pin', label: 'PIN code', half: true, placeholder: '560038' },
];

const ASSURANCES = [
  { icon: LockKeyhole, text: 'No online payment — pay only after a confirmation call' },
  { icon: Truck, text: 'Free home delivery in 7–10 working days' },
  { icon: RotateCcw, text: '7-day replacement for manufacturing defects' },
  { icon: ShieldCheck, text: 'Battery warranty of up to 4 years' },
];

export default function CartClient() {
  const { products, loading, cart, removeFromCart, clearCart } = useStore();
  const [success, setSuccess] = useState(null);

  /* ----------------------------- Order placed ---------------------------- */
  if (success) {
    return (
      <section className="relative overflow-hidden pb-24 pt-32 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="mask-fade-b absolute inset-0 grid-lines opacity-40" />
          <div className="absolute left-1/2 top-24 h-96 w-[36rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-lime/10 blur-[130px]" />
        </div>

        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="card mx-auto max-w-2xl overflow-hidden p-7 text-center sm:p-12"
          >
            <motion.span
              initial={{ scale: 0.4, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
              className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-lime text-ink shadow-glow"
            >
              <CheckCircle2 aria-hidden="true" className="h-10 w-10" />
            </motion.span>

            <p className="eyebrow mt-7 justify-center">Order placed</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl">
              You are on the <span className="text-gradient-lime">list.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Order <span className="font-bold text-white">#{success.id}</span> is recorded as{' '}
              <span className="font-semibold text-lime">Awaiting payment</span>. No money has been taken — a
              NEXRIDE advisor will call you within one working day to confirm delivery, registration and payment.
            </p>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] text-left sm:grid-cols-3">
              {[
                { label: 'Order number', value: `#${success.id}` },
                { label: 'Bikes', value: `${success.count} ${success.count === 1 ? 'bike' : 'bikes'}` },
                { label: 'Order total', value: inr(success.total) },
              ].map((row) => (
                <div key={row.label} className="bg-panel/90 px-5 py-4">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">{row.label}</dt>
                  <dd className="mt-1 font-display text-xl font-bold text-white">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/shop" className="btn">
                Continue exploring <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/account" className="btn-ghost">
                View your account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  const items = cart.map((id) => products.find((p) => Number(p.id) === Number(id))).filter(Boolean);
  const total = items.reduce((sum, p) => sum + Number(p.price), 0);
  const savings = items.reduce((sum, p) => sum + Math.max(0, Number(p.mrp) - Number(p.price)), 0);

  const submitOrder = async (values) => {
    const data = await api('order', { ...values, items: items.map((p) => Number(p.id)) });
    const summary = { id: data.id, total, count: items.length };
    clearCart();
    setSuccess(summary);
    window.scrollTo({ top: 0 });
    return '';
  };

  return (
    <>
      <PageHeader
        eyebrow="Cart & checkout"
        title={
          <>
            Almost <span className="text-gradient-lime">yours.</span>
          </>
        }
        description="Review your ride, tell us where to deliver it and place the order. No payment is taken online — a NEXRIDE advisor calls to confirm everything first."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x">
          {items.length === 0 ? (
            loading && products.length === 0 ? (
              <div className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-panel/50" aria-hidden="true" />
            ) : (
              <EmptyState
                icon={ShoppingBag}
                title="Your cart is empty"
                description="Your next ride is a few clicks away. Explore the lineup, add a bike and we will hold your place in the queue."
                primary={{ href: '/shop', label: 'Explore bikes' }}
                secondary={{ href: '/wishlist', label: 'View wishlist' }}
              />
            )
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Left: items + form */}
              <div>
                <ul className="space-y-4" aria-label="Items in your cart">
                  <AnimatePresence initial={false}>
                    {items.map((p) => {
                      const stock = stockInfo(p);
                      return (
                        <motion.li
                          key={p.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -32, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="card flex gap-4 overflow-hidden p-4 sm:gap-5 sm:p-5"
                        >
                          <Link
                            href={`/bike/${p.id}`}
                            className="relative h-24 w-32 shrink-0 overflow-hidden rounded-2xl bg-ink sm:h-28 sm:w-44"
                          >
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="176px"
                              className="object-cover transition duration-500 hover:scale-105"
                            />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                                  {tagline(p)} · {p.category}
                                </p>
                                <h2 className="mt-0.5 truncate font-display text-xl font-bold italic">
                                  <Link href={`/bike/${p.id}`} className="transition hover:text-lime">
                                    {p.name}
                                  </Link>
                                </h2>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromCart(p.id)}
                                aria-label={`Remove ${p.name} from cart`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-red-400/50 hover:text-red-300"
                              >
                                <X aria-hidden="true" className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <span className="chip">{p.range_km} km range</span>
                              <span className="chip">{Number(p.battery)} kWh</span>
                              <span className={`!normal-case ${stock.tone} rounded-full border bg-transparent px-2 py-0.5 text-[10px] font-bold`}>
                                {stock.label}
                              </span>
                            </div>

                            <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-3">
                              <p className="font-display text-xl font-bold text-white">{inr(p.price)}</p>
                              <p className="text-[11px] text-muted">EMI from {inr(estimateEmi(p.price))}/mo</p>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-muted underline-offset-4 transition hover:text-red-300 hover:underline"
                  >
                    Clear cart
                  </button>
                </div>

                {/* Delivery details */}
                <div className="card mt-8 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
                      <Truck aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold italic leading-none">Delivery details</h2>
                      <p className="mt-1 text-xs text-muted">Where should we bring your new ride?</p>
                    </div>
                  </div>

                  <Form
                    key={items.map((p) => p.id).join('-')}
                    className="mt-6"
                    fields={CHECKOUT_FIELDS}
                    submit={submitOrder}
                    label="Place order"
                  />

                  <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
                    <CreditCard aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime" />
                    Placing an order does not charge you. Your order is marked “Awaiting payment” and our team
                    will call you on the mobile number above to arrange payment and registration.
                  </p>
                </div>
              </div>

              {/* Right: summary */}
              <aside className="lg:sticky lg:top-28">
                <div className="card overflow-hidden p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold italic">Order summary</h2>

                  <dl className="mt-6 space-y-3.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">Subtotal ({items.length} {items.length === 1 ? 'bike' : 'bikes'})</dt>
                      <dd className="font-semibold text-white">{inr(total)}</dd>
                    </div>
                    {savings > 0 && (
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">You save vs. MRP</dt>
                        <dd className="font-semibold text-lime">− {inr(savings)}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">Home delivery</dt>
                      <dd className="font-semibold text-lime">Free</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">Registration & insurance</dt>
                      <dd className="text-right text-xs text-muted">Included in on-road quote</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/[0.08] pt-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">Order total</p>
                      <p className="mt-1 font-display text-4xl font-bold tracking-tight text-white">{inr(total)}</p>
                    </div>
                    <span className="chip !border-lime/25 !bg-lime/10 !text-lime">Due later</span>
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    Payable only after our advisor confirms your order. EMI from{' '}
                    <span className="font-semibold text-white">{inr(estimateEmi(total))}</span>/month.
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                    {ASSURANCES.map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-start gap-2.5 text-xs leading-relaxed text-white/70">
                        <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-panel/40 px-5 py-4 text-xs text-muted">
                  <span>Questions about your order?</span>
                  <Link href="/contact" className="font-bold text-lime underline-offset-4 hover:underline">
                    Talk to us
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
