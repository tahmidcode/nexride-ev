'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Mail, MapPin, MessageSquareText, Phone } from 'lucide-react';
import Form from '@/components/form';
import PageHeader from '@/components/page-header';
import Reveal from '@/components/reveal';
import { api } from '@/components/store-provider';

const TOPICS = [
  'Buying a new bike',
  'Test ride enquiry',
  'Order or delivery',
  'Service & warranty',
  'Financing & EMI',
  'Partnership or press',
  'Something else',
];

const FIELDS = [
  { name: 'name', label: 'Full name', placeholder: 'Aarav Mehta' },
  { name: 'email', label: 'Email address', type: 'email', half: true, placeholder: 'you@example.com' },
  { name: 'mobile', label: 'Mobile number', type: 'tel', half: true, placeholder: '98765 43210' },
  { name: 'topic', label: 'What can we help with?', type: 'select', options: TOPICS, placeholder: 'Choose a topic' },
  {
    name: 'message',
    label: 'Your message',
    type: 'textarea',
    rows: 5,
    placeholder: 'Tell us a little about what you need — the more detail, the better we can help.',
  },
];

const CHANNELS = [
  {
    icon: Phone,
    label: 'Call or WhatsApp',
    value: '+91 98765 43210',
    note: 'Mon–Sun · 10:00 AM – 8:00 PM IST',
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    label: 'Email us',
    value: 'hello@nexride.in',
    note: 'We reply within one working day',
    href: 'mailto:hello@nexride.in',
  },
  {
    icon: MapPin,
    label: 'Visit the flagship',
    value: '24, Electric Avenue, Indiranagar',
    note: 'Bengaluru, Karnataka 560038 · Open daily 10–8',
    href: 'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru',
    external: true,
  },
];

export default function ContactClient() {
  const submit = async (values) => {
    await api('contact', {
      name: values.name,
      email: values.email,
      mobile: values.mobile,
      message: `[${values.topic}] ${values.message}`,
    });
    return 'Message sent. Our team will get back to you within one working day.';
  };

  return (
    <>
      <PageHeader
        eyebrow="We are listening"
        title={
          <>
            Let&apos;s talk <span className="text-gradient-lime">electric.</span>
          </>
        }
        description="Questions about a model, an order or a test ride? Call, email, drop by the experience centre or send us a note — a real person from the NEXRIDE team will answer."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="pb-24 pt-10 md:pb-28">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Channels */}
          <div>
            <div className="space-y-4">
              {CHANNELS.map(({ icon: Icon, label, value, note, href, external }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="group flex items-start gap-4 rounded-3xl border border-white/[0.07] bg-panel/50 p-6 transition-colors duration-300 hover:border-lime/35 hover:bg-panel/80"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25 transition duration-300 group-hover:bg-lime group-hover:text-ink">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-muted">{label}</span>
                    <span className="mt-1.5 block font-display text-xl font-bold leading-tight text-white transition-colors group-hover:text-lime">
                      {value}
                    </span>
                    <span className="mt-1.5 block text-sm text-muted">{note}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 -translate-x-1 text-lime opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </motion.a>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-6 grid grid-cols-3 gap-3">
              {[
                { value: '2 hr', label: 'Test ride confirmation' },
                { value: '1 day', label: 'Reply to messages' },
                { value: '24/7', label: 'Owner roadside assistance' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.07] bg-ink-deep/60 px-4 py-5 text-center"
                >
                  <p className="font-display text-2xl font-bold italic leading-none text-lime">{stat.value}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">{stat.label}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.15} className="mt-6 flex flex-col gap-4 rounded-3xl border border-lime/20 bg-lime/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
                  <Clock aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold italic leading-tight">Looking for a quick answer?</p>
                  <p className="mt-1 text-sm text-muted">Range, charging, warranty and orders are covered in our FAQs.</p>
                </div>
              </div>
              <Link href="/#faq" className="btn-ghost btn-sm shrink-0">
                Read FAQs <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal
            delay={0.1}
            className="card overflow-hidden p-6 sm:p-8 lg:sticky lg:top-28"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  Send a message
                </span>
                <h2 className="display mt-3 text-3xl sm:text-4xl">Tell us what&apos;s on your mind</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Fill in the form and the right specialist — sales, service or delivery — will get back to you.
                </p>
              </div>
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25 sm:inline-flex">
                <MessageSquareText aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>

            <Form className="mt-7" fields={FIELDS} submit={submit} label="Send message" />

            <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-muted">
              We use your details only to respond to this enquiry. For immediate help, call{' '}
              <a href="tel:+919876543210" className="font-semibold text-lime underline-offset-4 hover:underline">
                +91 98765 43210
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
