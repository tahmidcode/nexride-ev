import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pb-24 pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="mask-fade-b absolute inset-0 grid-lines opacity-50" />
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] max-w-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[130px]" />
      </div>

      <div className="container-x text-center">
        <p className="eyebrow justify-center">
          <Compass aria-hidden="true" className="h-3.5 w-3.5" /> Off the map
        </p>
        <p className="display mt-4 text-[clamp(6rem,22vw,13rem)] leading-none text-gradient-lime">404</p>
        <h1 className="display mt-2 text-3xl sm:text-5xl">This road does not exist.</h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">
          The page you were looking for may have been moved, sold out or never built. Let us get you back
          on a road we know.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn px-7 py-3.5">
            Back to home <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link href="/shop" className="btn-ghost px-7 py-3.5">
            Explore the bikes
          </Link>
        </div>
      </div>
    </section>
  );
}
