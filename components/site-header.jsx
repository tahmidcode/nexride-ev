'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, Heart, Menu, ShoppingBag, UserRound, X } from 'lucide-react';
import Logo from '@/components/logo';
import { useStore } from '@/components/store-provider';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Explore' },
  { href: '/compare', label: 'Compare' },
  { href: '/wishlist', label: 'Wishlist' },
  { href: '/test-ride', label: 'Test ride' },
  { href: '/contact', label: 'Contact' },
];

function isActive(pathname, href) {
  if (href === '/') return pathname === '/';
  if (href === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/bike/');
  return pathname.startsWith(href);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { cart, wish, cmp } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 24));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="NEXRIDE EV — home" className="shrink-0 rounded-xl">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-inset ring-lime/25"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/account" aria-label="Account" className="icon-btn hidden sm:inline-flex">
            <UserRound aria-hidden="true" className="h-[18px] w-[18px]" />
          </Link>
          <Link
            href="/cart"
            className="group relative inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-sm font-bold text-ink transition duration-300 hover:bg-lime-2 hover:shadow-glow-sm"
            aria-label={`Cart, ${cart.length} ${cart.length === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <motion.span
              key={cart.length}
              initial={{ scale: 0.6, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-extrabold text-lime"
            >
              {cart.length}
            </motion.span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="icon-btn lg:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial="closed"
            animate="open"
            exit="closed"
          >
            <motion.button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 h-full w-full cursor-default bg-ink-deep/75 backdrop-blur-sm"
            />

            <motion.nav
              variants={{ open: { x: 0 }, closed: { x: '100%' } }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="absolute right-0 top-0 flex h-full w-[min(23rem,92vw)] flex-col overflow-y-auto border-l border-white/10 bg-ink px-6 pb-8 pt-5"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="icon-btn">
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.28em] text-muted">Navigate</p>
              <ul className="mt-3 flex flex-col">
                {NAV.map((item, index) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + index * 0.045, duration: 0.35 }}
                      className="border-b border-white/[0.06]"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between py-4 font-display text-2xl font-bold uppercase italic tracking-tight transition-colors ${
                          active ? 'text-lime' : 'text-white hover:text-lime'
                        }`}
                      >
                        {item.label}
                        <span className="text-xs font-medium not-italic tracking-widest text-muted">
                          0{index + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Link href="/account" onClick={() => setOpen(false)} className="btn-ghost btn-sm">
                  <UserRound aria-hidden="true" className="h-4 w-4" /> Account
                </Link>
                <Link href="/cart" onClick={() => setOpen(false)} className="btn btn-sm">
                  <ShoppingBag aria-hidden="true" className="h-4 w-4" /> Cart ({cart.length})
                </Link>
              </div>

              {(wish.length > 0 || cmp.length > 0) && (
                <p className="mt-4 text-center text-xs text-muted">
                  {wish.length} saved · {cmp.length} in compare
                </p>
              )}

              <Link
                href="/test-ride"
                onClick={() => setOpen(false)}
                className="mt-auto flex items-center justify-between gap-3 rounded-2xl border border-lime/25 bg-lime/10 p-4 pt-4 text-sm font-semibold text-lime transition hover:bg-lime/15"
              >
                <span>
                  Book a free test ride
                  <span className="mt-0.5 block text-xs font-normal text-lime/70">Doorstep rides in 50+ cities</span>
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
