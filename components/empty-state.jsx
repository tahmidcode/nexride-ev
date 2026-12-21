import Link from 'next/link';

/** Friendly empty / missing state used on wishlist, compare, cart, 404 bike etc. */
export default function EmptyState({ icon: Icon, title, description, primary, secondary, children }) {
  return (
    <div className="card mx-auto flex max-w-xl flex-col items-center px-6 py-14 text-center sm:px-10">
      {Icon && (
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-lime/10 text-lime ring-1 ring-inset ring-lime/25">
          <Icon aria-hidden="true" className="h-7 w-7" />
        </span>
      )}
      <h2 className="mt-6 font-display text-2xl font-bold italic sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
      {children}
      {(primary || secondary) && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {primary && (
            <Link href={primary.href} className="btn">
              {primary.label}
            </Link>
          )}
          {secondary && (
            <Link href={secondary.href} className="btn-ghost">
              {secondary.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
