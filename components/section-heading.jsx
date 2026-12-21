'use client';

import { motion } from 'framer-motion';

/**
 * Editorial section heading with an eyebrow, display title and optional copy
 * or action on the right. Children animate in on scroll.
 */
export default function SectionHeading({ eyebrow, title, description, align = 'left', action, className = '' }) {
  const centered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}
      >
        {eyebrow && (
          <span className={`eyebrow ${centered ? 'justify-center' : ''}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {eyebrow}
          </span>
        )}
        <h2 className="display mt-4 text-4xl sm:text-5xl md:text-[3.4rem]">{title}</h2>
        {description && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{description}</p>}
      </motion.div>

      {action && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}
