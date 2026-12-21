'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll-triggered entrance animation. Content fades and rises into view once
 * and respects the visitor's reduced-motion preference.
 */
export default function Reveal({ children, className = '', delay = 0, y = 28, duration = 0.7, once = true, amount = 0.15 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
