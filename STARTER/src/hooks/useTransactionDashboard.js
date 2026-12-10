import { useCallback, useEffect, useMemo, useState } from 'react';
import { getMetadata, getTransactions } from '../services/api';
import {
  DEFAULT_FILTERS, filterTransactions, sortTransactions, summarize,
} from '../utils/transactions';

/**
 * Fetches both mock endpoints and owns filter/sort state.
 * Returns load status, the filtered+sorted rows and the summary derived from them.
 */
export default function useTransactionDashboard() {
  const [load, setLoad] = useState({ status: 'loading', transactions: [], metadata: null });
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoad((prev) => ({ ...prev, status: 'loading' }));
    Promise.all([getTransactions(), getMetadata()])
      .then(([txData, metadata]) => {
        if (!cancelled) setLoad({ status: 'ready', transactions: txData.transactions, metadata });
      })
      .catch(() => {
        if (!cancelled) setLoad({ status: 'error', transactions: [], metadata: null });
      });
    return () => { cancelled = true; };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const setFilter = useCallback((name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  }, []);
  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const rows = useMemo(
    () => sortTransactions(filterTransactions(load.transactions, filters), filters.sort),
    [load.transactions, filters],
  );
  const summary = useMemo(
    () => summarize(rows, load.metadata ? load.metadata.regions : []),
    [rows, load.metadata],
  );

  return {
    status: load.status,
    metadata: load.metadata,
    totalCount: load.transactions.length,
    rows,
    summary,
    filters,
    setFilter,
    resetFilters,
    retry,
  };
}
