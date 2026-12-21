'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  Heart,
  LogOut,
  Package,
  RotateCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
} from 'lucide-react';
import Form from '@/components/form';
import PageHeader from '@/components/page-header';
import { api, useStore } from '@/components/store-provider';
import { inr, statusLabel } from '@/lib/format';

const EMAIL_FIELD = {
  name: 'email',
  label: 'Email address',
  type: 'email',
  placeholder: 'you@example.com',
  half: true,
};

const PASSWORD_FIELD = {
  name: 'password',
  label: 'Password',
  type: 'password',
  placeholder: '8+ characters, letters & numbers',
  half: true,
};

const LOGIN_FIELDS = [EMAIL_FIELD, PASSWORD_FIELD];

const REGISTER_FIELDS = [
  { name: 'name', label: 'Full name', placeholder: 'Aarav Mehta' },
  EMAIL_FIELD,
  PASSWORD_FIELD,
];

const STATUS_TONE = {
  delivered: 'border-lime/30 bg-lime/10 text-lime',
  cancelled: 'border-red-400/30 bg-red-400/10 text-red-300',
  pending_payment: 'border-amber-300/30 bg-amber-300/10 text-amber-200',
  paid: 'border-teal-300/30 bg-teal-300/10 text-teal-200',
  shipped: 'border-sky-300/30 bg-sky-300/10 text-sky-200',
};

const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'NX';

export default function AccountClient() {
  const { cart, wish, cmp, notify } = useStore();
  const [status, setStatus] = useState('checking'); // checking | guest | user
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [mode, setMode] = useState('login');
  const [loggingOut, setLoggingOut] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await api('me');
      if (data?.user) {
        setUser(data.user);
        setOrders(Array.isArray(data.orders) ? data.orders : []);
        setStatus('user');
        return true;
      }
    } catch {
      /* 401 → guest */
    }
    setUser(null);
    setOrders([]);
    setStatus('guest');
    return false;
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submitAuth = async (values) => {
    await api(mode, values);
    const ok = await load();
    if (ok) {
      notify(mode === 'register' ? 'Account created — welcome to NEXRIDE.' : 'Welcome back to NEXRIDE.', 'success');
    }
    return '';
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await api('logout', {});
    } catch {
      /* clear local state regardless */
    }
    setUser(null);
    setOrders([]);
    setMode('login');
    setStatus('guest');
    setLoggingOut(false);
    notify('You have been logged out.', 'info');
  };

  const stats = [
    { href: '/cart', label: 'In cart', value: cart.length, icon: ShoppingBag },
    { href: '/wishlist', label: 'Wishlisted', value: wish.length, icon: Heart },
    { href: '/compare', label: 'Comparing', value: cmp.length, icon: ArrowLeftRight },
  ];

  return (
    <>
      <PageHeader
        eyebrow={status === 'user' ? 'Your garage' : 'Your account'}
        title={
          status === 'user' ? (
            <>
              Hello, <span className="text-gradient-lime">{String(user?.name || '').split(' ')[0] || 'rider'}.</span>
            </>
          ) : (
            <>
              Your rides, <span className="text-gradient-lime">in one place.</span>
            </>
          )
        }
        description={
          status === 'user'
            ? 'Track your orders, revisit your shortlist and keep your details ready for the next ride.'
            : 'Log in to track orders and check out faster — or create a NEXRIDE account in under a minute.'
        }
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Account' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x">
          {status === 'checking' ? (
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]" aria-busy="true" aria-label="Checking your session">
              <div className="h-80 animate-pulse rounded-3xl border border-white/[0.06] bg-panel/50" />
              <div className="h-80 animate-pulse rounded-3xl border border-white/[0.06] bg-panel/40" />
            </div>
          ) : status === 'guest' ? (
            <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Value props */}
              <div className="space-y-4">
                {[
                  {
                    icon: Package,
                    title: 'Track every order',
                    text: 'See order totals and live status — from “Awaiting payment” to “Delivered” — whenever you log in.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Faster checkout',
                    text: 'Your details are pre-filled for checkout and test ride bookings so you are never typing your PIN code twice.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Private by default',
                    text: 'Passwords are stored as salted hashes. We never see or keep your card details.',
                  },
                ].map(({ icon: Icon, title, text }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="flex gap-4 rounded-3xl border border-white/[0.07] bg-panel/45 p-6"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold italic leading-tight">{title}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  </motion.div>
                ))}

                <div className="rounded-3xl border border-white/[0.07] bg-ink-deep/60 p-6 text-sm text-muted">
                  <p className="flex items-center gap-2 font-semibold text-white">
                    <UserRound aria-hidden="true" className="h-4 w-4 text-lime" /> Just here to browse?
                  </p>
                  <p className="mt-1.5">
                    Your cart, wishlist and compare list live on this device and do not need an account.{' '}
                    <Link href="/shop" className="font-semibold text-lime underline-offset-4 hover:underline">
                      Explore the bikes
                    </Link>
                  </p>
                </div>
              </div>

              {/* Auth card */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="card p-6 sm:p-8"
              >
                <div
                  role="tablist"
                  aria-label="Account action"
                  className="grid grid-cols-2 rounded-full border border-line bg-ink/70 p-1"
                >
                  {[
                    { id: 'login', label: 'Log in' },
                    { id: 'register', label: 'Create account' },
                  ].map((tab) => {
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`account-tab-${tab.id}`}
                        aria-selected={active}
                        aria-controls="account-panel"
                        onClick={() => setMode(tab.id)}
                        className={`relative rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                          active ? 'text-ink' : 'text-white/65 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="account-tab-pill"
                            className="absolute inset-0 -z-10 rounded-full bg-lime"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          />
                        )}
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div id="account-panel" role="tabpanel" aria-labelledby={`account-tab-${mode}`} className="mt-7">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={mode}
                      initial={{ opacity: 0, x: mode === 'register' ? 18 : -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: mode === 'register' ? -18 : 18 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h2 className="font-display text-2xl font-bold italic">
                        {mode === 'register' ? 'Join the electric decade' : 'Welcome back'}
                      </h2>
                      <p className="mt-1.5 text-sm text-muted">
                        {mode === 'register'
                          ? 'Create your NEXRIDE account with your name, email and a secure password.'
                          : 'Log in with the email and password you registered with.'}
                      </p>

                      <Form
                        key={mode}
                        className="mt-6"
                        fields={mode === 'register' ? REGISTER_FIELDS : LOGIN_FIELDS}
                        submit={submitAuth}
                        label={mode === 'register' ? 'Create account' : 'Log in'}
                      />
                    </motion.div>
                  </AnimatePresence>

                  <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-muted">
                    Passwords need at least 8 characters with one letter and one number. This demo storefront
                    stores accounts in your local MySQL database only — feel free to use a test email.
                  </p>

                  <button
                    type="button"
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="mt-4 text-sm font-semibold text-lime underline-offset-4 hover:underline"
                  >
                    {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
                  </button>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              {/* Profile */}
              <motion.aside
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="card p-6 sm:p-8 lg:sticky lg:top-28"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lime to-teal-300 font-display text-xl font-bold text-ink shadow-glow-sm">
                    {initials(user?.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-2xl font-bold italic leading-tight">{user?.name}</p>
                    <p className="mt-0.5 truncate text-sm text-muted">{user?.email}</p>
                  </div>
                </div>

                <span className="chip mt-5 !border-lime/25 !bg-lime/10 !text-lime">
                  {user?.role === 'admin' ? 'Administrator' : 'NEXRIDE rider'}
                </span>

                <dl className="mt-6 grid grid-cols-3 gap-3">
                  {stats.map(({ href, label, value, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      className="group rounded-2xl border border-white/[0.07] bg-ink/40 px-3 py-4 text-center transition hover:border-lime/35"
                    >
                      <Icon aria-hidden="true" className="mx-auto h-4 w-4 text-lime" />
                      <dd className="mt-2 font-display text-2xl font-bold leading-none text-white">{value}</dd>
                      <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted transition group-hover:text-white/80">
                        {label}
                      </dt>
                    </Link>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={logout}
                  disabled={loggingOut}
                  className="btn-ghost btn-sm mt-6 w-full !border-white/15 hover:!border-red-400/50 hover:!text-red-300"
                >
                  {loggingOut ? (
                    <>
                      <RotateCw aria-hidden="true" className="h-3.5 w-3.5 animate-spin" /> Logging out…
                    </>
                  ) : (
                    <>
                      <LogOut aria-hidden="true" className="h-3.5 w-3.5" /> Log out
                    </>
                  )}
                </button>
              </motion.aside>

              {/* Orders */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="display text-3xl sm:text-4xl">Your orders</h2>
                    <p className="mt-2 text-sm text-muted">
                      {orders.length === 0
                        ? 'Orders placed while logged in will appear here.'
                        : `${orders.length} ${orders.length === 1 ? 'order' : 'orders'} on your account.`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => load()}
                    className="btn-ghost btn-sm"
                    aria-label="Refresh orders"
                  >
                    <RotateCw aria-hidden="true" className="h-3.5 w-3.5" /> Refresh
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="card mt-6 flex flex-col items-center px-6 py-14 text-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
                      <Package aria-hidden="true" className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold italic">No orders yet</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                      When you place an order while logged in, it shows up here with its live status so you can
                      follow it from booking to delivery day.
                    </p>
                    <Link href="/shop" className="btn btn-sm mt-6">
                      Explore the lineup <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <ul className="mt-6 space-y-3">
                    {orders.map((order, i) => (
                      <motion.li
                        key={order.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="card flex flex-wrap items-center justify-between gap-4 p-5 transition hover:border-lime/25 sm:p-6"
                      >
                        <div className="flex items-center gap-4">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
                            <Package aria-hidden="true" className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="font-display text-lg font-bold leading-tight">
                              Order #{order.id}
                            </p>
                            <p className="mt-0.5 text-xs text-muted">Total {inr(order.total)}</p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            STATUS_TONE[order.status] || 'border-white/15 bg-white/[0.05] text-white/75'
                          }`}
                        >
                          {statusLabel(order.status)}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 rounded-2xl border border-white/[0.07] bg-panel/40 px-5 py-4 text-xs leading-relaxed text-muted">
                  Need to change or cancel an order?{' '}
                  <Link href="/contact" className="font-semibold text-lime underline-offset-4 hover:underline">
                    Contact our team
                  </Link>{' '}
                  with your order number and we will sort it out.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
