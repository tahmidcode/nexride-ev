'use client';

import { motion } from 'framer-motion';
import { BatteryCharging, CheckCircle2, Headset, Leaf, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/section-heading';

const FEATURES = [
  {
    icon: Leaf,
    title: 'Eco friendly by design',
    text: 'Zero tailpipe emissions and a recyclable pack. Every kilometre on a NEXRIDE is cleaner than the petrol alternative — and quieter, too.',
    points: ['Zero tailpipe CO₂', 'Recyclable battery packs'],
  },
  {
    icon: BatteryCharging,
    title: 'Battery tech that keeps up',
    text: 'Compare capacity, range and charging time for every model side by side. Removable packs charge from any regular 5A socket at home.',
    points: ['IP67 sealed cells', '3-year battery warranty'],
  },
  {
    icon: CheckCircle2,
    title: 'Test first, buy later',
    text: 'Ride before you decide. Book a free 30-minute test ride at your doorstep or at our experience centre — licence and helmet are all you need.',
    points: ['Free doorstep test rides', 'No booking fee, no pressure'],
  },
  {
    icon: Headset,
    title: 'Support that shows up',
    text: 'Real humans on call, mobile service vans in 18 cities and over-the-air updates that keep your bike improving after you ride it home.',
    points: ['Roadside assistance 24/7', 'Mobile service in 18 cities'],
  },
];

export default function Features() {
  return (
    <section className="section-pad relative overflow-hidden border-y border-white/[0.06] bg-ink-deep/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 -z-10 h-[26rem] w-[26rem] rounded-full bg-lime/[0.07] blur-[130px]"
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Why NEXRIDE"
          title="Why choose NEXRIDE?"
          description="We sweat the engineering so you can simply enjoy the ride. Here is what every owner gets on day one — and every day after."
          align="center"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-panel/55 p-7 transition-colors duration-300 hover:border-lime/35 hover:bg-panel/85"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lime/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25 transition duration-300 group-hover:bg-lime group-hover:text-ink group-hover:shadow-glow-sm">
                    <Icon aria-hidden="true" className="h-[22px] w-[22px]" />
                  </span>
                  <span className="font-display text-4xl font-bold italic tracking-tight text-white/[0.07] transition-colors duration-300 group-hover:text-lime/20">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold italic leading-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>

                <ul className="mt-6 space-y-2 border-t border-white/[0.06] pt-5 text-xs font-semibold text-white/75">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-lime" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
