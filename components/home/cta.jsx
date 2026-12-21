'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarClock, ShieldCheck, Zap } from 'lucide-react';
import { useThreeStage } from '@/lib/use-three-stage';

const CtaScene = dynamic(() => import('@/components/three/cta-scene'), { ssr: false });

const ASSURANCES = ['Free doorstep test rides', 'No-cost EMI options', '3–4 year battery warranty'];

export default function Cta() {
  const ref = useRef(null);
  const { ready, active } = useThreeStage(ref, { threshold: 0.15 });

  return (
    <section className="pb-24 pt-6 md:pb-28 md:pt-10">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-[2.25rem] border border-lime/25 bg-gradient-to-br from-panel via-ink to-ink-deep px-6 py-16 shadow-card sm:px-12 md:py-24"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-40" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 -z-10 h-96 w-96 rounded-full bg-lime/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-10 -z-10 h-96 w-96 rounded-full bg-teal-400/15 blur-[110px]"
          />

          {ready && (
            <div ref={ref} className="pointer-events-none absolute inset-0 -z-[5] hidden opacity-80 md:block">
              <CtaScene active={active} />
            </div>
          )}

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-lime backdrop-blur">
              <Zap aria-hidden="true" className="h-3.5 w-3.5 fill-lime" />
              Your first electric ride is free
            </span>

            <h2 className="display mt-6 text-[clamp(2.5rem,6.4vw,4.75rem)]">
              Your next ride is
              <br />
              <span className="text-gradient-lime">already here.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Book a free 30-minute test ride at your doorstep, or step into our flagship experience centre
              and ride home on a promise: if it does not make you grin, it is not a NEXRIDE.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/test-ride" className="btn group px-7 py-3.5 text-[15px]">
                <CalendarClock aria-hidden="true" className="h-4 w-4" />
                Book a free test ride
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/shop" className="btn-ghost px-7 py-3.5 text-[15px]">
                Explore the lineup
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/65">
              {ASSURANCES.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
