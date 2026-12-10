import React from 'react';
import PropTypes from 'prop-types';
import NavLinks from './NavLinks';

/** Desktop/tablet: workspace title + fixed period. Mobile: brand + period + section nav. */
export default function Header({ period, active }) {
  return (
    <header className="sticky top-0 z-10 bg-white shadow-[0_1px_0_#e3eae8]">
      <div className="flex h-[72px] items-center justify-between px-4 md:px-8">
        <p className="m-0 text-[15px] font-bold text-ink">
          <span className="md:hidden">Edu Finance</span>
          <span className="hidden md:inline">Finance workspace</span>
        </p>
        <p className="m-0 text-[13px] text-ink-soft">
          <span className="sr-only">Period: </span>{period}
        </p>
      </div>
      <nav aria-label="Primary" className="border-t border-[#e3eae8] bg-brand-bg px-4 py-2 md:hidden">
        <NavLinks active={active} variant="top" />
      </nav>
    </header>
  );
}

Header.propTypes = {
  period: PropTypes.string.isRequired,
  active: PropTypes.oneOf(['overview', 'transactions']).isRequired,
};
