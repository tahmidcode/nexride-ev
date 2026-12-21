import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Reveal from '@/components/reveal';

/** Shared editorial page header used on every inner page. */
export default function PageHeader({ eyebrow, title, description, breadcrumbs = [], children }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] pb-14 pt-32 md:pb-20 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="mask-fade-b absolute inset-0 grid-lines opacity-60" />
        <div className="absolute -top-32 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-lime/10 blur-[120px]" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-[100px]" />
      </div>

      <div className="container-x">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted">
            {breadcrumbs.map((crumb, i) => (
              <span key={`${crumb.label}-${i}`} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-white/25" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition hover:text-lime">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <Reveal>
          {eyebrow && (
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {eyebrow}
            </span>
          )}
          <h1 className="display mt-4 text-4xl sm:text-5xl md:text-6xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
