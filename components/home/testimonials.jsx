'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/section-heading';

const REVIEWS = [
  {
    quote:
      'I swapped a 400cc petrol bike for the X1 and my commute went from chore to highlight. The torque off the line is addictive, and charging at my desk takes care of itself.',
    name: 'Aarav Mehta',
    role: 'Product designer · Bengaluru',
    bike: 'NEXRIDE X1',
    stars: 5,
  },
  {
    quote:
      'Booked a doorstep test ride on a Saturday, and the advisor spent 40 minutes answering every question. The S1 has been flawless for eight months of daily rides.',
    name: 'Priya Nair',
    role: 'School teacher · Pune',
    bike: 'NEXRIDE S1',
    stars: 5,
  },
  {
    quote:
      'My weekend rides are now 180 km loops with a breakfast stop in the middle. The R1 is quick, quiet and turns heads every single time I park it.',
    name: 'Rohan Kulkarni',
    role: 'Architect · Mumbai',
    bike: 'NEXRIDE R1',
    stars: 5,
  },
];

const initials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function Testimonials() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] top-1/4 -z-10 h-96 w-96 rounded-full bg-teal-400/[0.08] blur-[120px]"
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Owner stories"
          title="Loved by riders, daily"
          description="Over 12,000 owners have made the switch. Here is what a few of them told us after living with their NEXRIDE day in and day out."
          action={
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 backdrop-blur">
              <span className="font-display text-3xl font-bold italic leading-none text-lime">4.9</span>
              <div>
                <div className="flex gap-0.5" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} aria-hidden="true" className="h-3.5 w-3.5 fill-lime text-lime" />
                  ))}
                </div>
                <p className="mt-1 text-[11px] text-muted">from 2,400+ verified owner reviews</p>
              </div>
            </div>
          }
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col rounded-[1.75rem] border border-white/[0.07] bg-panel/55 p-7 backdrop-blur transition-colors duration-300 hover:border-lime/30 hover:bg-panel/80"
            >
              <Quote
                aria-hidden="true"
                className="absolute right-6 top-6 h-9 w-9 rotate-180 text-white/[0.06] transition-colors duration-300 group-hover:text-lime/20"
              />
              <div className="flex gap-1" aria-label={`Rated ${review.stars} out of 5`}>
                {Array.from({ length: review.stars }).map((_, s) => (
                  <Star key={s} aria-hidden="true" className="h-4 w-4 fill-lime text-lime" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-white/85">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-white/[0.07] pt-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lime to-teal-300 font-display text-sm font-bold text-ink">
                  {initials(review.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">{review.name}</p>
                  <p className="truncate text-xs text-muted">{review.role}</p>
                </div>
                <span className="chip shrink-0 !border-lime/25 !bg-lime/10 !text-lime">{review.bike}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
