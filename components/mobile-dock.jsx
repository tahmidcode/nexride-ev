'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Compass, Heart, Home, ShoppingBag } from 'lucide-react';
import { useStore } from '@/components/store-provider';

const ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/shop', label: 'Explore', icon: Compass },
  { href: '/compare', label: 'Compare', icon: ArrowLeftRight },
  { href: '/wishlist', label: 'Saved', icon: Heart },
  { href: '/cart', label: 'Cart', icon: ShoppingBag },
];

function isActive(pathname, href) {
  if (href === '/') return pathname === '/';
  if (href === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/bike/');
  return pathname.startsWith(href);
}

/** Fixed bottom navigation for phones and small tablets. */
export default function MobileDock() {
  const pathname = usePathname();
  const { cart, wish, cmp } = useStore();

  const badges = {
    '/cart': cart.length,
    '/wishlist': wish.length,
    '/compare': cmp.length,
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/90 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          const badge = badges[item.href] || 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center gap-1 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                active ? 'text-lime' : 'text-muted hover:text-white'
              }`}
            >
              <span className="relative">
                <Icon aria-hidden="true" className="h-[21px] w-[21px]" />
                {badge > 0 && (
                  <span className="absolute -right-3 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-lime px-1 text-[9px] font-extrabold leading-none text-ink">
                    {badge}
                  </span>
                )}
              </span>
              {item.label}
              {active && (
                <motion.span
                  layoutId="dock-indicator"
                  className="absolute inset-x-5 top-0 h-0.5 rounded-full bg-lime"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
