import { inr } from '@/lib/format';

const ROWS = [
  { key: 'price', label: 'Price', format: (v) => inr(v) },
  { key: 'category', label: 'Type', format: (v) => v },
  { key: 'battery', label: 'Battery', format: (v) => `${Number(v)} kWh` },
  { key: 'range_km', label: 'Claimed range', format: (v) => `${v} km` },
  { key: 'top_speed', label: 'Top speed', format: (v) => `${v} km/h` },
  { key: 'motor_kw', label: 'Motor power', format: (v) => `${Number(v)} kW` },
  { key: 'charge_hours', label: 'Charging time', format: (v) => `${Number(v)} hr` },
  { key: 'warranty_years', label: 'Battery warranty', format: (v) => `${v} yr${Number(v) === 1 ? '' : 's'}` },
];

/**
 * Comparison table. With two or more products, rows whose values differ are
 * highlighted in lime so trade-offs jump out.
 */
export default function SpecTable({ products, compact = false }) {
  const multiple = products.length > 1;

  return (
    <div className="overflow-x-auto rounded-3xl border border-white/[0.07] bg-panel/50 backdrop-blur">
      <table className={`w-full border-collapse text-left ${compact ? 'text-sm' : 'text-sm md:text-[15px]'}`}>
        <caption className="sr-only">Specification comparison</caption>
        <thead>
          <tr className="border-b border-white/[0.08]">
            <th scope="col" className="w-40 px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
              Specification
            </th>
            {products.map((p) => (
              <th key={p.id} scope="col" className="min-w-[10.5rem] px-5 py-4 align-bottom">
                <span className="block font-display text-lg font-bold italic leading-tight text-white">{p.name}</span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-lime">
                  {p.category}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, r) => {
            const values = products.map((p) => row.format(p[row.key]));
            const differs = multiple && new Set(values).size > 1;
            return (
              <tr
                key={row.key}
                className={`border-b border-white/[0.05] last:border-0 ${r % 2 ? 'bg-white/[0.015]' : ''}`}
              >
                <th
                  scope="row"
                  className="sticky left-0 bg-panel/95 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted backdrop-blur"
                >
                  {row.label}
                </th>
                {products.map((p, i) => (
                  <td
                    key={p.id}
                    className={`px-5 py-4 font-semibold tabular-nums ${
                      multiple && differs ? 'text-lime' : 'text-white/90'
                    }`}
                  >
                    {values[i]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
