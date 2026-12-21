'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import Reveal from '@/components/reveal';
import SectionHeading from '@/components/section-heading';

const CARDS = [
  {
    src: '/img/life-rider.jpg',
    alt: 'Rider leaning into a corner on a black electric motorcycle',
    tag: 'Weekend escapes',
    title: 'Own the long way home',
    copy: 'Ghats, backroads and coffee stops — up to 240 km of claimed range means fewer top-ups and more detours.',
    className: 'md:col-span-5 aspect-[4/5]',
    parallax: 34,
  },
  {
    src: '/img/life-neon.jpg',
    alt: 'Two riders on lit motorcycles at a neon night meet',
    tag: 'Night rides',
    title: 'After dark, electric',
    copy: 'Silent roll-outs, a signature LED halo and instant torque that leaves the traffic light first.',
    className: 'md:col-span-7 aspect-[16/10] md:aspect-auto md:min-h-[22rem]',
    parallax: -28,
  },
  {
    src: '/img/life-crew.jpg',
    alt: 'Group of riders in helmets and riding jackets gathered at a meet-up',
    tag: 'The community',
    title: 'Find your crew',
    copy: 'Rider meets, owner rides and a pit crew that actually picks up the phone.',
    className: 'md:col-span-4 aspect-[4/5]',
    parallax: 26,
  },
  {
    src: '/img/life-city.jpg',
    alt: 'Rider in a jacket and helmet riding an electric motorcycle on an open road',
    tag: 'Daily commute',
    title: 'Skip the queue',
    copy: 'Zero emissions, near-silent running and running costs that are a fraction of petrol.',
    className: 'md:col-span-4 aspect-[4/5]',
    parallax: -22,
  },
  {
    src: '/img/life-turbine.jpg',
    alt: 'Scooter rider travelling down a long road past wind turbines',
    tag: 'Clean energy',
    title: 'Charged by the wind',
    copy: 'Our Bengaluru experience centre runs on 100% renewable power. Ride on sunshine.',
    className: 'md:col-span-4 aspect-[4/5]',
    parallax: 30,
  },
];

function GalleryCard({ card, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [card.parallax, -card.parallax]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-panel shadow-card ${card.className}`}
    >
      <motion.div
        style={reduce ? undefined : { y }}
        className="absolute -inset-y-[12%] inset-x-0"
      >
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="(min-width: 768px) 42vw, 92vw"
          className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink-deep/10 opacity-95" />

      <div className="absolute inset-x-5 bottom-5 z-10 sm:inset-x-7 sm:bottom-7">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-ink/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-lime backdrop-blur">
          {card.tag}
        </span>
        <h3 className="mt-3 font-display text-2xl font-bold italic leading-[1.02] sm:text-[1.7rem]">
          {card.title}
        </h3>
        <p className="mt-2 max-h-0 max-w-md overflow-hidden text-sm leading-relaxed text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100 max-md:max-h-28 max-md:opacity-100">
          {card.copy}
        </p>
      </div>
    </motion.article>
  );
}

export default function Lifestyle() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow="The NEXRIDE life"
          title="Ride beyond the commute"
          description="A motorcycle is more than a way to get from A to B. It is the long way home, the Sunday breakfast run and the crew you meet along the way."
          action={
            <Link href="/shop" className="btn-ghost group">
              Find your ride
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-lime transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {CARDS.map((card, i) => (
            <GalleryCard key={card.src} card={card} index={i} />
          ))}
        </div>

        {/* Showroom strip */}
        <Reveal className="relative mt-5 overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-card">
          <div className="grid md:grid-cols-[1.25fr_1fr]">
            <div className="relative min-h-[16rem] md:min-h-[22rem]">
              <Image
                src="/img/life-showroom.jpg"
                alt="Rider browsing a lineup of motorcycles inside the NEXRIDE showroom"
                fill
                sizes="(min-width: 768px) 56vw, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/80 md:to-ink" />
            </div>
            <div className="relative flex flex-col justify-center gap-4 bg-panel/70 p-8 md:-ml-16 md:bg-transparent md:pl-4 lg:p-12">
              <span className="eyebrow">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5" /> Flagship experience centre
              </span>
              <h3 className="display text-3xl sm:text-4xl">Touch it. Sit on it. Ride it.</h3>
              <p className="text-sm leading-relaxed text-muted md:text-base">
                Walk into our Indiranagar showroom for a no-pressure walkaround, a coffee and a test ride
                booked on the spot — or we can bring the bike to your doorstep anywhere in 50+ cities.
              </p>
              <div className="mt-1 flex flex-wrap gap-3">
                <Link href="/test-ride" className="btn btn-sm">
                  Book a doorstep ride
                </Link>
                <Link href="/contact" className="btn-ghost btn-sm">
                  Visit the showroom
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
