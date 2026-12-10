import React from 'react';
import PropTypes from 'prop-types';
import { SORT_OPTIONS } from '../utils/transactions';

const fieldClass = 'h-10 w-full rounded-[10px] border border-[#678079] bg-white px-3 text-[14px] text-ink';
const labelClass = 'mb-1 block text-[13px] font-medium text-ink';

export default function Filters({
  filters, regions, statuses, onChange, onReset,
}) {
  return (
    <form
      role="search"
      aria-label="Filter transactions"
      onSubmit={(e) => e.preventDefault()}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1.3fr_auto] xl:items-end"
    >
      <div>
        <label htmlFor="f-search" className={labelClass}>Search ID or account</label>
        <input
          id="f-search"
          type="search"
          value={filters.search}
          placeholder="Search…"
          onChange={(e) => onChange('search', e.target.value)}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="f-region" className={labelClass}>Region</label>
        <select id="f-region" value={filters.region} onChange={(e) => onChange('region', e.target.value)} className={fieldClass}>
          <option value="All">All</option>
          {regions.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-status" className={labelClass}>Status</label>
        <select id="f-status" value={filters.status} onChange={(e) => onChange('status', e.target.value)} className={fieldClass}>
          <option value="All">All</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-sort" className={labelClass}>Sort by</label>
        <select id="f-sort" value={filters.sort} onChange={(e) => onChange('sort', e.target.value)} className={fieldClass}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="h-10 rounded-[10px] bg-brand-dark px-5 text-[14px] font-medium text-white hover:bg-brand-accent sm:col-span-2 xl:col-span-1"
      >
        Reset
      </button>
    </form>
  );
}

Filters.propTypes = {
  filters: PropTypes.shape({
    search: PropTypes.string.isRequired,
    region: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    sort: PropTypes.string.isRequired,
  }).isRequired,
  regions: PropTypes.arrayOf(PropTypes.string).isRequired,
  statuses: PropTypes.arrayOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
