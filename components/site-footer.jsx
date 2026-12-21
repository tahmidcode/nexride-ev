import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/logo';

const EXPLORE = [
  { href: '/shop', label: 'All bikes' },
  { href: '/shop', label: 'Motorcycles' },
  { href: '/shop', label: 'Scooters' },
  { href: '/compare', label: 'Compare models' },
  { href: '/wishlist', label: 'Your wishlist' },
];

const SUPPORT = [
  { href: '/test-ride', label: 'Book a test ride' },
  { href: '/contact', label: 'Contact & showrooms' },
  { href: '/account', label: 'Your account' },
  { href: '/cart', label: 'Cart & checkout' },
  { href: '/#faq', label: 'FAQs' },
];

/* lucide-react no longer ships brand marks, so social glyphs are inline SVGs. */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'h-4 w-4',
};

function InstagramGlyph() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeGlyph() {
  return (
    <svg {...iconProps}>
      <path d="M21.5 7.2a2.8 2.8 0 0 0-2-2C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2.1 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.5.4 7.5.4s5.8 0 7.5-.4a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .4-4.8 29 29 0 0 0-.4-4.8Z" />
      <path d="m10 15.2 5-3.2-5-3.2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XGlyph() {
  return (
    <svg {...iconProps}>
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg {...iconProps}>
      <path d="M14.5 21v-7.5h2.6l.5-3.2h-3.1V8.2c0-.9.3-1.6 1.7-1.6h1.6V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.5H8.6v3.2h2.7V21" />
    </svg>
  );
}

const SOCIALS = [
  { href: 'https://www.instagram.com/', label: 'Instagram', icon: InstagramGlyph },
  { href: 'https://www.youtube.com/', label: 'YouTube', icon: YoutubeGlyph },
  { href: 'https://twitter.com/', label: 'X (Twitter)', icon: XGlyph },
  { href: 'https://www.facebook.com/', label: 'Facebook', icon: FacebookGlyph },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-deep">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-96 w-[48rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-lime/[0.08] blur-[130px]"
      />

      <div className="container-x relative pb-10 pt-16 md:pb-14 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.35fr]">
          <div>
            <Link href="/" aria-label="NEXRIDE EV — home" className="inline-flex rounded-xl">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              We build electric motorcycles and scooters for people who love the ride and care about the
              planet. Zero tailpipe emissions, instant torque and obsessive design — engineered in India
              for the streets of tomorrow.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="icon-btn h-9 w-9"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore">
            <h2 className="font-display text-sm font-bold uppercase italic tracking-wider text-white">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {EXPLORE.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted transition hover:text-lime">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h2 className="font-display text-sm font-bold uppercase italic tracking-wider text-white">Support</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SUPPORT.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted transition hover:text-lime">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-bold uppercase italic tracking-wider text-white">Flagship experience centre</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-muted">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>
                  24, Electric Avenue, Indiranagar
                  <br />
                  Bengaluru, Karnataka 560038
                </span>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <a href="tel:+919876543210" className="transition hover:text-lime">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <a href="mailto:hello@nexride.in" className="transition hover:text-lime">
                  hello@nexride.in
                </a>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>Mon – Sun · 10:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} NEXRIDE EV Mobility Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Designed for the electric decade · Made in India
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center font-display text-[19vw] font-bold italic leading-[0.72] tracking-tight text-white/[0.028]"
      >
        NEXRIDE
      </div>
    </footer>
  );
}
