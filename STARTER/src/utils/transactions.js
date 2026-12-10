export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (newest first)' },
  { value: 'date-asc', label: 'Date (oldest first)' },
  { value: 'amount-desc', label: 'Amount (high to low)' },
  { value: 'amount-asc', label: 'Amount (low to high)' },
];

export const DEFAULT_FILTERS = { search: '', region: 'All', status: 'All', sort: 'date-desc' };

/** Numeric part of an ID so TXN-1060 > TXN-998 (falls back to 0). */
function idNumber(id) {
  const n = parseInt(String(id).replace(/\D/g, ''), 10);
  return Number.isNaN(n) ? 0 : n;
}

/** Search (ID or account, case-insensitive) AND region AND status. */
export function filterTransactions(transactions, { search, region, status }) {
  const q = search.trim().toLowerCase();
  return transactions.filter((t) => (
    (!q || t.id.toLowerCase().includes(q) || t.customer.toLowerCase().includes(q))
    && (region === 'All' || t.region === region)
    && (status === 'All' || t.status === status)
  ));
}

/** Returns a sorted copy; the source array is never mutated. Ties break on ID descending. */
export function sortTransactions(transactions, sort) {
  const [key, dir] = sort.split('-');
  const sign = dir === 'asc' ? 1 : -1;
  return [...transactions].sort((a, b) => {
    const primary = key === 'amount'
      ? a.amount - b.amount
      : a.date.localeCompare(b.date);
    if (primary !== 0) return primary * sign;
    return idNumber(b.id) - idNumber(a.id);
  });
}

/** Card + region figures, all computed from the (filtered) rows. */
export function summarize(rows, regions) {
  const paid = rows.filter((t) => t.status === 'Paid');
  const regionRevenue = regions.map((region) => ({
    region,
    revenue: paid.filter((t) => t.region === region).reduce((sum, t) => sum + t.amount, 0),
  }));
  return {
    paidRevenue: paid.reduce((sum, t) => sum + t.amount, 0),
    transactionCount: rows.length,
    paidOrders: paid.length,
    pendingOrders: rows.filter((t) => t.status === 'Pending').length,
    regionRevenue,
  };
}
