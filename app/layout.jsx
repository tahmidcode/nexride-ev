import { Chakra_Petch, Manrope } from 'next/font/google';
import './globals.css';
import StoreProvider from '@/components/store-provider';
import SmoothScroll from '@/components/smooth-scroll';
import ScrollProgress from '@/components/scroll-progress';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import MobileDock from '@/components/mobile-dock';
import { getProducts } from '@/lib/products';

const display = Chakra_Petch({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

// Products are read from the PHP API on each request so stock and pricing
// changes are reflected without a rebuild.
export const dynamic = 'force-dynamic';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NEXRIDE EV — Electric Motorcycles & Scooters',
    template: '%s · NEXRIDE EV',
  },
  description:
    'NEXRIDE EV builds premium electric motorcycles and scooters — instant torque, zero tailpipe emissions and obsessive design. Explore the range and book a free test ride.',
  keywords: ['electric motorcycle', 'electric scooter', 'EV two wheeler', 'NEXRIDE EV', 'test ride'],
  openGraph: {
    type: 'website',
    siteName: 'NEXRIDE EV',
    title: 'NEXRIDE EV — The Future is Electric',
    description:
      'Premium electric motorcycles and scooters engineered for the streets of tomorrow. Zero emissions, instant torque, obsessive design.',
    images: [{ url: '/img/og-image.jpg', width: 1200, height: 630, alt: 'NEXRIDE EV electric motorcycle at night' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXRIDE EV — The Future is Electric',
    description: 'Premium electric motorcycles and scooters. Explore the range and book a free test ride.',
    images: ['/img/og-image.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
};

export const viewport = {
  themeColor: '#10191B',
  colorScheme: 'dark',
};

export default async function RootLayout({ children }) {
  const products = await getProducts();

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <StoreProvider initialProducts={products}>
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-ink"
            >
              Skip to content
            </a>
            <ScrollProgress />
            <SiteHeader />
            <main id="main" className="relative min-h-screen pb-24 md:pb-0">
              {children}
            </main>
            <SiteFooter />
            <MobileDock />
          </SmoothScroll>
        </StoreProvider>
      </body>
    </html>
  );
}
