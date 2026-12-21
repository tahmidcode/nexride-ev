'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Heart, Info } from 'lucide-react';

const StoreContext = createContext(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

/** Calls the PHP JSON API. Throws the parsed JSON body on non-2xx responses. */
export async function api(route, body) {
  const res = await fetch(`/api/index.php?r=${encodeURIComponent(route)}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
  });
  const data = await res.json().catch(() => ({ error: 'Server unavailable. Try again.' }));
  if (!res.ok) throw data;
  return data;
}

const STORAGE = {
  cart: 'nexride:cart',
  wish: 'nexride:wishlist',
  cmp: 'nexride:compare',
};

function readIds(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.map(Number).filter((n) => Number.isInteger(n) && n > 0))];
  } catch {
    return [];
  }
}

function writeIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* storage unavailable (private mode) — keep the in-memory state */
  }
}

const TOAST_ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
  wish: Heart,
};

export default function StoreProvider({ initialProducts = [], children }) {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [error, setError] = useState('');

  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);
  const [cmp, setCmp] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const notify = useCallback((message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      timers.current.delete(id);
    }, 3600);
    timers.current.set(id, timer);
  }, []);

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => clearTimeout(t));
  }, []);

  const refreshProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api('products');
      if (!Array.isArray(data)) throw new Error('Unexpected response');
      setProducts(data);
      setError('');
    } catch (e) {
      setError(e?.error || 'Could not load bikes. Make sure the API server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  // If the server render could not reach the PHP API, retry from the browser
  // through the /api rewrite.
  useEffect(() => {
    if (!initialProducts.length) refreshProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Hydrate cart / wishlist / compare from localStorage after mount so the
  // server-rendered markup and the first client render always match.
  useEffect(() => {
    setCart(readIds(STORAGE.cart));
    setWish(readIds(STORAGE.wish));
    setCmp(readIds(STORAGE.cmp));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeIds(STORAGE.cart, cart);
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) writeIds(STORAGE.wish, wish);
  }, [wish, hydrated]);
  useEffect(() => {
    if (hydrated) writeIds(STORAGE.cmp, cmp);
  }, [cmp, hydrated]);

  const findProduct = useCallback((id) => products.find((p) => Number(p.id) === Number(id)), [products]);

  const addToCart = useCallback(
    (id) => {
      const p = findProduct(id);
      if (!p) return false;
      if (Number(p.stock) < 1) {
        notify(`${p.name} is sold out right now.`, 'error');
        return false;
      }
      setCart((prev) => {
        if (prev.includes(Number(id))) return prev;
        return [...prev, Number(id)];
      });
      notify(cart.includes(Number(id)) ? `${p.name} is already in your cart.` : `${p.name} added to your cart.`, cart.includes(Number(id)) ? 'info' : 'success');
      return true;
    },
    [cart, findProduct, notify]
  );

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((x) => x !== Number(id)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id) => {
      const num = Number(id);
      const p = findProduct(num);
      if (wish.includes(num)) {
        setWish((prev) => prev.filter((x) => x !== num));
        notify(`${p?.name || 'Bike'} removed from wishlist.`, 'info');
      } else {
        setWish((prev) => [...prev, num]);
        notify(`${p?.name || 'Bike'} saved to your wishlist.`, 'wish');
      }
    },
    [wish, findProduct, notify]
  );

  const toggleCompare = useCallback(
    (id) => {
      const num = Number(id);
      if (cmp.includes(num)) {
        setCmp((prev) => prev.filter((x) => x !== num));
        return;
      }
      if (cmp.length >= 3) {
        notify('You can compare up to 3 bikes at once.', 'info');
        return;
      }
      setCmp((prev) => [...prev, num]);
      notify('Added to compare.', 'success');
    },
    [cmp, notify]
  );

  const value = useMemo(
    () => ({
      products,
      loading,
      error,
      refreshProducts,
      cart,
      wish,
      cmp,
      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,
      toggleCompare,
      notify,
    }),
    [products, loading, error, refreshProducts, cart, wish, cmp, addToCart, removeFromCart, clearCart, toggleWishlist, toggleCompare, notify]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}

      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-24 right-4 z-[90] flex w-[min(22rem,calc(100vw-2rem))] flex-col items-end gap-2 md:bottom-6 md:right-6"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const Icon = TOAST_ICONS[t.tone] || Info;
            const tone = t.tone === 'error' ? 'text-red-300' : t.tone === 'wish' ? 'text-rose-300' : 'text-lime';
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 28, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="pointer-events-auto flex w-full items-start gap-3 rounded-2xl border border-white/10 bg-panel/95 px-4 py-3 text-sm text-white shadow-card backdrop-blur-xl"
              >
                <Icon aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${tone}`} />
                <span className="leading-snug">{t.message}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </StoreContext.Provider>
  );
}
