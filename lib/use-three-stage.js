'use client';

import { useEffect, useState } from 'react';

/**
 * Coordinates lazy, performance-friendly Three.js canvases:
 * - `ready` is true once mounted on a device that allows motion,
 * - `active` is true only while the observed element is on screen so the
 *   canvas can be paused (frameloop="never") when scrolled past.
 */
export function useThreeStage(ref, { threshold = 0.04 } = {}) {
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold, rootMargin: '80px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  const ready = mounted && !reduced;
  return { ready, active: ready && inView };
}
