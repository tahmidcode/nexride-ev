'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Plus } from 'lucide-react';
import Reveal from '@/components/reveal';

const FAQS = [
  {
    q: 'How far can a NEXRIDE really go on one charge?',
    a: 'Claimed range across the lineup runs from 100 km on the Z1 to 240 km on the X3 under standard test conditions. Real-world range depends on riding style, load, terrain and climate — expect roughly 80–90% of the claimed figure in mixed city use. Every product page lists the battery capacity so you can compare models directly.',
  },
  {
    q: 'How do I charge my bike at home?',
    a: 'Every NEXRIDE pack is removable and charges from a regular 5A household socket using the charger included in the box. Full charge takes roughly 3 to 4.5 hours depending on pack size, and an optional fast charger takes the battery from 0 to 80% in about 45 minutes. No wallbox installation is needed.',
  },
  {
    q: 'How do I book a test ride and what do I need to bring?',
    a: 'Use the test ride page to pick your preferred model, date, time and city. You can ride at our flagship experience centre in Bengaluru or request a free doorstep test ride in 50+ cities. Just bring a valid two-wheeler riding licence and your own helmet — we provide the bike, a briefing and a 30-minute slot.',
  },
  {
    q: 'What does the warranty cover?',
    a: 'Every new NEXRIDE comes with a 2 to 4-year battery warranty depending on the model, plus a standard vehicle warranty covering the motor, controller and electricals. Wear items such as tyres, brake pads and lamps are not covered. Full terms are handed over at delivery.',
  },
  {
    q: 'Can I buy online and how does payment work?',
    a: 'Yes. Add a bike to your cart, fill in your delivery details and place the order. The order is recorded as “Awaiting payment” — no money is taken online. A NEXRIDE advisor calls you within one working day to confirm your colour, RTO registration, financing options (EMI from about 1/12th of the price per month) and payment method.',
  },
  {
    q: 'How long does delivery take?',
    a: 'In-stock models are typically delivered within 7–10 working days in metro cities and 12–18 working days elsewhere in India. Your advisor shares a live delivery date once registration paperwork is complete. If a model sells out, you can ask us to notify you the moment it is back.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section-pad relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-ink-deep/60">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-25 mask-fade-b" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Good to know
            </span>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Questions, <span className="text-gradient-lime">answered.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Everything you might want to know before your first electric ride. Still curious? Our team
              replies within one working day.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 rounded-3xl border border-white/[0.07] bg-panel/60 p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
            </span>
            <p className="mt-4 font-display text-xl font-bold italic">Talk to a real human</p>
            <p className="mt-1.5 text-sm text-muted">Mon–Sun, 10 AM – 8 PM IST</p>
            <Link href="/contact" className="btn btn-sm mt-5">
              Contact us <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                key={item.q}
                delay={Math.min(i * 0.05, 0.25)}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'border-lime/30 bg-panel/80'
                    : 'border-white/[0.07] bg-panel/40 hover:border-white/15'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`hidden font-display text-sm font-bold italic sm:inline ${
                          isOpen ? 'text-lime' : 'text-muted/60'
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span className="text-[15px] font-bold text-white sm:text-base">{item.q}</span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        isOpen ? 'border-lime bg-lime text-ink' : 'border-white/15 text-white/70'
                      }`}
                    >
                      <Plus aria-hidden="true" className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted sm:pl-[3.25rem] sm:pr-12">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
