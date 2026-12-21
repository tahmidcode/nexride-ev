import { Zap } from 'lucide-react';

/** Brand lockup used in the header, footer and mobile menu. */
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime text-ink shadow-glow-sm">
        <Zap aria-hidden="true" className="h-5 w-5 fill-ink" strokeWidth={2.4} />
      </span>
      <span className="font-display text-xl font-bold italic leading-none tracking-tight">
        NEXRIDE<span className="ml-1 text-lime">EV</span>
      </span>
    </span>
  );
}
