import React from 'react';
import PropTypes from 'prop-types';
import StatusBadge from './StatusBadge';
import { formatINR } from '../utils/format';

const COLUMNS = ['ID', 'Date', 'Account', 'Product', 'Region', 'Amount', 'Status'];
const transactionShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  customer: PropTypes.string.isRequired,
  product: PropTypes.string.isRequired,
  region: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  status: PropTypes.string.isRequired,
});

function ariaSort(sort, key) {
  if (!sort.startsWith(key)) return 'none';
  return sort.endsWith('asc') ? 'ascending' : 'descending';
}

/** Table from md up (scrolls inside its own container); stacked cards on mobile. */
export default function TransactionTable({ rows, sort, onSort }) {
  const toggle = (key) => onSort(sort === `${key}-desc` ? `${key}-asc` : `${key}-desc`);
  const arrow = (key) => {
    if (!sort.startsWith(key)) return '';
    return sort.endsWith('asc') ? ' ↑' : ' ↓';
  };

  if (rows.length === 0) {
    return (
      <p role="status" className="m-0 rounded-[10px] bg-brand-bg p-6 text-center text-[14px] text-ink">
        No transactions match your filters. Try a different search or reset the filters.
      </p>
    );
  }

  return (
    <>
      <div className="hidden max-h-[480px] overflow-auto rounded-[10px] md:block" tabIndex={0} role="region" aria-label="Transactions table, scrollable">
        <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
          <caption className="sr-only">Transactions for the selected filters</caption>
          <thead className="sticky top-0 bg-[#edf3f1]">
            <tr>
              {COLUMNS.map((col) => {
                const key = col === 'Date' ? 'date' : col === 'Amount' ? 'amount' : null;
                return (
                  <th key={col} scope="col" aria-sort={key ? ariaSort(sort, key) : undefined} className="px-2 py-3 text-[12px] xl:px-3 font-bold text-brand-dark">
                    {key ? (
                      <button type="button" onClick={() => toggle(key)} className="m-0 rounded border-0 bg-transparent p-0 text-[12px] font-bold text-brand-dark underline-offset-2 hover:underline">
                        {col}{arrow(key)}
                      </button>
                    ) : col}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.id} className="border-b border-[#e3eae8] text-ink">
                <th scope="row" className="px-2 py-2.5 font-normal xl:px-3">{t.id}</th>
                <td className="px-2 py-2.5 xl:px-3">{t.date}</td>
                <td className="px-2 py-2.5 xl:px-3">{t.customer}</td>
                <td className="px-2 py-2.5 xl:px-3">{t.product}</td>
                <td className="px-2 py-2.5 xl:px-3">{t.region}</td>
                <td className="px-2 py-2.5 xl:px-3">{formatINR(t.amount)}</td>
                <td className="px-2 py-2.5 xl:px-3"><StatusBadge status={t.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="m-0 flex list-none flex-col gap-2 p-0 md:hidden" aria-label="Transactions">
        {rows.map((t) => (
          <li key={t.id} className="rounded-[10px] bg-brand-bg p-3 text-[13px] text-ink">
            <p className="m-0 font-bold">{t.id} · {t.customer}</p>
            <p className="m-0 mt-1">{t.product} · {t.region}</p>
            <p className="m-0 mt-1 flex flex-wrap items-center gap-2">
              <span>{t.date}</span>
              <span className="font-medium">{formatINR(t.amount)}</span>
              <StatusBadge status={t.status} />
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

TransactionTable.propTypes = {
  rows: PropTypes.arrayOf(transactionShape).isRequired,
  sort: PropTypes.string.isRequired,
  onSort: PropTypes.func.isRequired,
};