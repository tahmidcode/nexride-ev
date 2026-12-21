const ITEMS = [
  'Zero tailpipe emissions',
  'Instant electric torque',
  'IP67 battery packs',
  'Free doorstep test rides',
  '3-year battery warranty',
  'Made in India',
];

function Row({ reverse = false, tone = 'lime' }) {
  const list = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-hidden="true"
      className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} ${
        tone === 'lime' ? 'bg-lime text-ink' : 'bg-ink-deep text-white/80'
      }`}
    >
      {list.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="flex shrink-0 items-center gap-6 px-6 py-3.5 font-display text-sm font-bold uppercase italic tracking-[0.12em] sm:text-base"
        >
          {item}
          <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 ${reverse ? 'fill-lime' : 'fill-ink'}`} aria-hidden="true">
            <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Infinite marquee bands between hero and collection. */
export default function Marquee() {
  return (
    <section aria-label="NEXRIDE highlights" className="relative overflow-hidden border-y border-white/[0.07]">
      <Row />
      <div className="overflow-hidden border-t border-ink/15">
        <Row reverse tone="dark" />
      </div>
    </section>
  );
}
