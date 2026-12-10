import React from 'react';
import PropTypes from 'prop-types';
import { formatINR } from '../utils/format';

/** Paid revenue by region as horizontal bars; the amount is always shown as text. */
export default function RegionRevenue({ data }) {
  const max = Math.max(0, ...data.map((d) => d.revenue));
  return (
    <section aria-labelledby="region-heading" className="rounded-card border border-[#dfe8e5] bg-white p-4 md:p-5">
      <h2 id="region-heading" className="m-0 mb-4 text-lg font-bold text-brand-dark">Paid revenue by region</h2>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {data.map(({ region, revenue }) => (
          <li key={region} className="flex items-center gap-3 text-[13px]">
            <span className="w-12 shrink-0 text-ink">{region}</span>
            <span aria-hidden="true" className="h-3.5 min-w-0 flex-1">
              <span
                className="block h-full rounded-md bg-brand-accent"
                style={{ width: max ? `${(revenue / max) * 100}%` : '0%' }}
              />
            </span>
            <span className="w-[76px] shrink-0 text-right font-medium text-ink">{formatINR(revenue)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

RegionRevenue.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    region: PropTypes.string.isRequired,
    revenue: PropTypes.number.isRequired,
  })).isRequired,
};
