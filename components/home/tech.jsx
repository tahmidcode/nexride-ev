'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BatteryCharging, CircuitBoard, PlugZap, ShieldCheck } from 'lucide-react';
import Counter from '@/components/counter';
import Reveal from '@/components/reveal';
import { useThreeStage } from '@/lib/use-three-stage';

const TechScene = dynamic(() => import('@/components/three/tech-scene'), { ssr: false });

const PILLARS = [
  {
    icon: BatteryCharging,
    title: 'Removable lithium packs',
    text: 'Carry the pack indoors and charge from any 5A socket — no special wallbox required.',
  },
  {
    icon: PlugZap,
    title: 'Fast home charging',
    text: '0 to 80% in about 45 minutes on models with the optional fast charger.',
  },
  {
    icon: ShieldCheck,
    title: 'IP67 sealed cells',
    text: 'Monsoon-ready, thermally managed cells with a 3-year warranty as standard.',
  },
  {
    icon: CircuitBoard,
    title: 'Smart BMS + connected app',
    text: 'Live range, charge state, ride history and over-the-air firmware updates.',
  },
];

const BARS = [
  { label: 'Real-world efficiency', value: '94%', width: '94%' },
  { label: 'Cells above 80% capacity after 1,000 cycles', value: '92%', width: '92%' },
  { label: 'Recyclable pack materials', value: '88%', width: '88%' },
];

export default function TechSection() {
  const sceneRef = useRef(null);
  const { ready, active } = useThreeStage(sceneRef, { threshold: 0.1 });

  return (
    <section className="section-pad relative overflow-hidden border-y border-white/[0.06] bg-ink-deep/70">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[30rem] w-[30rem] rounded-full bg-teal-400/10 blur-[140px]"
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* Visual */}
        <div className="relative">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-card">
            <div className="relative aspect-[4/3]">
              <Image
                src="/img/tech-charge.jpg"
                alt="Close-up of an electric vehicle charging connector plugged into a charge port"
                fill
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />

              {ready && (
                <div ref={sceneRef} className="pointer-events-none absolute inset-0">
                  <TechScene active={active} />
                </div>
              )}

              <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-lime">Live energy</p>
                  <p className="mt-1 font-display text-2xl font-bold italic leading-none">
                    <Counter to={5.5} decimals={1} suffix=" kWh" /> pack
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-ink/70 px-3.5 py-1.5 text-xs font-semibold text-lime backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                  </span>
                  Charging · 80%
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.15}
            className="glass absolute -right-3 -top-5 hidden rounded-2xl px-5 py-4 sm:block lg:-right-8"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted">0 → 80%</p>
            <p className="mt-1 font-display text-3xl font-bold italic leading-none text-lime">45 min</p>
          </Reveal>
        </div>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Battery & technology
            </span>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Power that <span className="text-gradient-lime">outlasts</span> the commute.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Under every NEXRIDE sits a sealed, thermally managed lithium pack and a connected battery
              management system that watches every cell. The result: consistent range, quicker charging
              and a battery that still feels new years down the road.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  delay={0.08 * i}
                  className="group rounded-2xl border border-white/[0.07] bg-panel/50 p-5 transition duration-300 hover:border-lime/35 hover:bg-panel/80"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25 transition group-hover:bg-lime group-hover:text-ink">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-9 space-y-5">
            {BARS.map((bar, i) => (
              <Reveal key={bar.label} delay={0.06 * i}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-white/75">{bar.label}</span>
                  <span className="font-display text-lg font-bold text-lime">{bar.value}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: bar.width }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 1.2, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-lime to-teal-300"
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-9">
            <Link href="/shop" className="group inline-flex items-center gap-2 text-sm font-bold text-lime">
              Find your pack size
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
