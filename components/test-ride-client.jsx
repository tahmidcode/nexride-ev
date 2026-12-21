'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Check, Clock, Headset, MapPin, ShieldCheck } from 'lucide-react';
import Form from '@/components/form';
import PageHeader from '@/components/page-header';
import Reveal from '@/components/reveal';
import { api, useStore } from '@/components/store-provider';
import { todayISO } from '@/lib/format';

const CITIES = [
  'Bengaluru',
  'Mumbai',
  'Delhi NCR',
  'Hyderabad',
  'Chennai',
  'Pune',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Kochi',
  'Other city',
];

const SLOTS = ['10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00'].map((value) => ({
  value,
  label: `${Number(value.slice(0, 2)) % 12 || 12}:00 ${Number(value.slice(0, 2)) >= 12 ? 'PM' : 'AM'}`,
}));

const FALLBACK_BIKES = ['NEXRIDE X1', 'NEXRIDE S1', 'NEXRIDE R1', 'NEXRIDE Z1', 'NEXRIDE X3', 'NEXRIDE S3'];

const STEPS = [
  {
    icon: CalendarCheck,
    title: 'Pick a bike, date & time',
    text: 'Choose any model and a 30-minute slot that suits you — seven days a week, including Sundays.',
  },
  {
    icon: Headset,
    title: 'We confirm within 2 hours',
    text: 'A NEXRIDE advisor calls or messages to confirm your slot, the exact address and the rider assigned.',
  },
  {
    icon: ShieldCheck,
    title: 'Ride it. No pressure.',
    text: 'Your rider arrives with the bike, a helmet if you need one and a briefing. Bring a licence and ride.',
  },
];

const NEEDS = ['Valid two-wheeler riding licence', 'Your own helmet (or borrow ours)', 'Closed shoes & comfortable clothes'];

export default function TestRideClient() {
  const { products } = useStore();

  const bikeOptions = products.length
    ? [
        ...products.map((p) => ({ value: p.name, label: `${p.name} — ${p.category} · ${p.range_km} km range` })),
        { value: 'Not sure yet', label: 'Not sure yet — help me choose' },
      ]
    : FALLBACK_BIKES.map((name) => ({ value: name, label: name }));

  const fields = [
    { name: 'name', label: 'Full name', placeholder: 'Aarav Mehta' },
    { name: 'email', label: 'Email address', type: 'email', half: true, placeholder: 'you@example.com' },
    { name: 'mobile', label: 'Mobile number', type: 'tel', half: true, placeholder: '98765 43210' },
    { name: 'bike', label: 'Which bike would you like to ride?', type: 'select', options: bikeOptions, placeholder: 'Choose a model' },
    { name: 'date', label: 'Preferred date', type: 'date', half: true, min: todayISO() },
    { name: 'time', label: 'Preferred time', type: 'select', options: SLOTS, half: true, placeholder: 'Choose a slot' },
    { name: 'city', label: 'Your city', type: 'select', options: CITIES, placeholder: 'Where should we bring the bike?' },
  ];

  const submit = async (values) => {
    await api('booking', values);
    return 'Request received. Our team will call or message you within 2 hours to confirm your test ride.';
  };

  return (
    <>
      <PageHeader
        eyebrow="Feel it first"
        title={
          <>
            Book a free <span className="text-gradient-lime">test ride.</span>
          </>
        }
        description="Thirty minutes, your neighbourhood, zero commitment. Pick a model and a slot and we will bring the bike to your doorstep — or meet us at the flagship experience centre."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Test ride' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Left: editorial + steps */}
          <div>
            <Reveal className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-card">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/img/life-showroom.jpg"
                  alt="Rider getting to know a motorcycle inside the NEXRIDE showroom"
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 94vw"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="chip !border-lime/30 !bg-lime/15 !text-lime">Always free</span>
                    <p className="mt-3 font-display text-2xl font-bold italic leading-none sm:text-3xl">
                      Doorstep rides in 50+ cities
                    </p>
                  </div>
                  <span className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold">
                    <Clock aria-hidden="true" className="h-3.5 w-3.5 text-lime" /> 30 min
                  </span>
                </div>
              </div>
            </Reveal>

            <ol className="mt-8 space-y-4">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title}>
                  <Reveal delay={0.06 * i} className="flex gap-4 rounded-3xl border border-white/[0.07] bg-panel/45 p-5">
                    <div className="relative shrink-0">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-lime font-display text-[10px] font-bold text-ink">
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-bold italic leading-tight">{title}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/[0.07] bg-ink-deep/60 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">What to bring</p>
                <ul className="mt-3 space-y-2 text-sm text-white/80">
                  {NEEDS.map((need) => (
                    <li key={need} className="flex items-start gap-2">
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-white/[0.07] bg-ink-deep/60 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">Prefer to visit us?</p>
                <p className="mt-3 flex items-start gap-2 text-sm text-white/80">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  <span>
                    Flagship Experience Centre
                    <br />
                    24, Electric Avenue, Indiranagar
                    <br />
                    Bengaluru 560038
                  </span>
                </p>
                <p className="mt-3 text-xs text-muted">Open every day, 10 AM – 8 PM</p>
              </div>
            </Reveal>
          </div>

          {/* Right: booking form */}
          <Reveal
            delay={0.1}
            className="card overflow-hidden p-6 sm:p-8 lg:sticky lg:top-28"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  Booking form
                </span>
                <h2 className="display mt-3 text-3xl sm:text-4xl">Reserve your 30 minutes</h2>
                <p className="mt-2 text-sm text-muted">Takes under a minute. No payment details needed.</p>
              </div>
              <span className="hidden shrink-0 rounded-2xl border border-lime/25 bg-lime/10 px-3.5 py-2 text-center sm:block">
                <span className="block font-display text-2xl font-bold leading-none text-lime">₹0</span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-lime/80">Free</span>
              </span>
            </div>

            <Form key={bikeOptions.length} className="mt-7" fields={fields} submit={submit} label="Book my test ride" />

            <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-muted">
              By booking you agree to be contacted about your test ride. Slots are subject to rider
              availability in your area; we will confirm within 2 hours during working hours (10 AM – 8 PM).
            </p>
          </Reveal>
        </div>

        <div className="container-x mt-14">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/[0.07] bg-panel/40 p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-muted">
              Already ridden one and ready to make it yours?{' '}
              <span className="font-semibold text-white">Your dream bike is one click away.</span>
            </p>
            <Link href="/shop" className="btn btn-sm shrink-0">
              Explore the lineup <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
