import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import RegionRevenue from './components/RegionRevenue';
import Filters from './components/Filters';
import TransactionTable from './components/TransactionTable';
import useTransactionDashboard from './hooks/useTransactionDashboard';
import { formatINR, shortPeriod } from './utils/format';

function sectionFromHash() {
  return window.location.hash === '#transactions' ? 'transactions' : 'overview';
}

export default function App() {
  const [active, setActive] = useState(sectionFromHash);
  const {
    status, metadata, totalCount, rows, summary, filters, setFilter, resetFilters, retry,
  } = useTransactionDashboard();

  useEffect(() => {
    const onHash = () => setActive(sectionFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const period = metadata ? metadata.period : 'November 2026';

  return (
    <div className="flex min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-20 focus:rounded focus:bg-white focus:p-2">Skip to content</a>
      <Sidebar active={active} />
      <div className="min-w-0 flex-1">
        <Header period={shortPeriod(period)} active={active} />
        <main id="main" className="px-4 pb-8 pt-5 md:px-8">
          <section id="overview" className="scroll-mt-32 md:scroll-mt-24">
            <h1 className="m-0 text-[28px] font-bold leading-tight text-brand-dark">Transaction overview</h1>
            <p className="m-0 mb-4 mt-1 text-[15px] text-ink-soft">Sales performance · {period}</p>

            {status === 'loading' && (
              <p role="status" className="rounded-card bg-white p-6 text-[14px]">Loading transactions…</p>
            )}
            {status === 'error' && (
              <div role="alert" className="rounded-card border border-[#e3b4b4] bg-white p-6 text-[14px]">
                <p className="m-0 font-bold text-[#9b1c1c]">We couldn’t load the transaction data.</p>
                <p className="m-0 mt-1">Check your connection and try again.</p>
                <button type="button" onClick={retry} className="mt-3 h-10 rounded-[10px] bg-brand-dark px-5 text-[14px] font-medium text-white hover:bg-brand-accent">Retry</button>
              </div>
            )}

            {status === 'ready' && (
              <>
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4" role="group" aria-label="Summary for current filters">
                  <SummaryCard label="Paid revenue" value={formatINR(summary.paidRevenue)} />
                  <SummaryCard label="Transactions" value={String(summary.transactionCount)} />
                  <SummaryCard label="Paid orders" value={String(summary.paidOrders)} />
                  <SummaryCard label="Pending orders" value={String(summary.pendingOrders)} />
                </div>
                <div className="mt-5"><RegionRevenue data={summary.regionRevenue} /></div>

                <section id="transactions" aria-labelledby="tx-heading" className="mt-5 scroll-mt-32 rounded-card border border-[#dfe8e5] bg-white p-4 md:scroll-mt-24 md:p-5">
                  <h2 id="tx-heading" className="m-0 mb-3 text-lg font-bold text-brand-dark">Transactions</h2>
                  <Filters
                    filters={filters}
                    regions={metadata.regions}
                    statuses={metadata.statuses}
                    onChange={setFilter}
                    onReset={resetFilters}
                  />
                  <p role="status" className="my-3 text-[13px] text-ink-soft">
                    Showing {rows.length} of {totalCount} transactions
                  </p>
                  <TransactionTable rows={rows} sort={filters.sort} onSort={(v) => setFilter('sort', v)} />
                </section>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
