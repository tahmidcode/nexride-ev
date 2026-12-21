'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BatteryCharging, CalendarClock, Gauge, Zap } from 'lucide-react';
import Counter from '@/components/counter';
import { useThreeStage } from '@/lib/use-three-stage';

const HeroScene = dynamic(() => import('@/components/three/hero-scene'), { ssr: false });

const STATS = [
  { value: 240, suffix: ' km', label: 'Max claimed range', decimals: 0 },
  { value: 3.5, suffix: ' hr', label: 'Full charge time', decimals: 1 },
  { value: 8, suffix: '', label: 'Models to choose from', decimals: 0 },
  { value: 50, suffix: '+', label: 'Cities with test rides', decimals: 0 },
];

const LINE_ONE = ['THE', 'FUTURE'];
const LINE_TWO = ['IS', 'ELECTRIC.'];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { ready, active } = useThreeStage(ref);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const word = {
    hidden: { y: '115%', rotate: 3 },
    show: (i) => ({
      y: '0%',
      rotate: 0,
      transition: { duration: 0.9, delay: 0.25 + i * 0.09, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.55 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-32 pt-28 sm:pb-28 md:pb-20 md:pt-32"
    >
      {/* Background photograph with scroll parallax */}
      <div className="absolute inset-0 -z-20 overflow-hidden bg-ink-deep">
        <motion.div
          style={reduce ? undefined : { y: bgY }}
          className="absolute inset-x-0 -top-[10%] h-[120%]"
        >
          <Image
            src="/img/hero.jpg"
            alt="Rider on a yellow electric motorcycle in a green-lit city at night"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={90}
            className="scale-[1.04] object-cover object-[66%_center] md:object-center"
          />
        </motion.div>
      </div>

      {/* Readability overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/25 md:bg-gradient-to-r md:from-ink md:via-ink/75 md:to-ink/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-40 mask-fade-b" />

      {/* Paused-when-offscreen Three.js overlay (desktop/tablet only — on phones the core would sit behind the copy) */}
      {ready && (
        <div className="pointer-events-none absolute inset-0 -z-[5] hidden md:block">
          <HeroScene active={active} />
        </div>
      )}

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10"
      >
        <div className="max-w-3xl">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <Link
              href="/bike/7"
              className="group inline-flex items-center gap-2.5 rounded-full border border-lime/30 bg-lime/10 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-white/90 backdrop-blur-md transition hover:border-lime/60 hover:bg-lime/15"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink">
                <Zap aria-hidden="true" className="h-3 w-3 fill-ink" /> New
              </span>
              X3 Hyper — now open for test rides
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-lime transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>

          <h1
            id="hero-title"
            className="display mt-6 text-[clamp(3.1rem,10.5vw,7.6rem)] text-white"
          >
            <span className="block overflow-hidden pb-1">
              {LINE_ONE.map((w, i) => (
                <motion.span
                  key={w}
                  variants={word}
                  custom={i}
                  initial="hidden"
                  animate="show"
                  className="mr-[0.22em] inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden pb-2">
              {LINE_TWO.map((w, i) => (
                <motion.span
                  key={w}
                  variants={word}
                  custom={i + 2}
                  initial="hidden"
                  animate="show"
                  className={`mr-[0.22em] inline-block ${w === 'ELECTRIC.' ? 'text-gradient-lime' : ''}`}
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Move beyond limits. Instant torque, zero tailpipe emissions and a design obsession you can
            feel from the first twist of the throttle — engineered in India for the streets of tomorrow.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="/shop" className="btn group px-7 py-3.5 text-[15px]">
              Explore the range
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/test-ride" className="btn-ghost px-7 py-3.5 text-[15px]">
              <CalendarClock aria-hidden="true" className="h-4 w-4 text-lime" />
              Book a free test ride
            </Link>
          </motion.div>

          {/* Stat strip */}
          <motion.dl
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-7 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                  <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} duration={2} />
                </dd>
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {s.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>

      {/* Floating glass spec chip (desktop) */}
      <motion.aside
        initial={{ opacity: 0, x: 32, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="glass absolute bottom-24 right-8 z-10 hidden w-64 rounded-3xl p-5 xl:block 2xl:right-16"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-lime">Flagship</span>
          <span className="chip !border-lime/25 !bg-lime/10 !text-lime">In stock</span>
        </div>
        <p className="mt-3 font-display text-2xl font-bold italic leading-none">NEXRIDE X3</p>
        <p className="mt-1 text-xs text-muted">Hyper cafe racer</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { icon: Gauge, value: '240', unit: 'km' },
            { icon: Zap, value: '135', unit: 'km/h' },
            { icon: BatteryCharging, value: '5.5', unit: 'kWh' },
          ].map(({ icon: Icon, value, unit }) => (
            <div key={unit} className="rounded-2xl border border-white/[0.07] bg-ink/50 px-2 py-2.5">
              <Icon aria-hidden="true" className="mx-auto h-3.5 w-3.5 text-lime" />
              <p className="mt-1 text-sm font-bold leading-none text-white">{value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">{unit}</p>
            </div>
          ))}
        </div>
        <Link
          href="/bike/7"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lime transition hover:gap-2.5"
        >
          Discover X3 <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </motion.aside>

      {/* Scroll cue */}
      <motion.a
        href="#collection"
        aria-label="Scroll to the collection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/55 transition hover:text-lime md:flex"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/25 pt-1.5">
          <span className="h-2 w-1 rounded-full bg-lime animate-scroll-wheel" />
        </span>
        Scroll
      </motion.a>
    </section>
  );
}
