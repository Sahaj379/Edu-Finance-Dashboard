import React from 'react';
import PropTypes from 'prop-types';

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', short: 'O' },
  { id: 'transactions', label: 'Transactions', short: 'T' },
];

export default function NavLinks({ active, variant }) {
  const isSide = variant === 'side';
  return (
    <ul className={isSide ? 'flex flex-col gap-2' : 'flex gap-2'}>
      {NAV_ITEMS.map((item) => {
        const current = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current ? 'location' : undefined}
              aria-label={item.label}
              className={`flex items-center gap-3 rounded-[10px] text-sm font-medium no-underline ${
                isSide
                  ? `h-11 px-3 text-white ${current ? 'bg-brand-accent' : 'hover:bg-white/10'}`
                  : `h-10 px-4 ${current ? 'bg-brand-dark text-white' : 'bg-white text-ink hover:bg-white/70'}`
              }`}
            >
              {isSide && <span aria-hidden="true" className="w-5 text-center text-base font-bold">{item.short}</span>}
              <span className={isSide ? 'hidden xl:inline' : ''}>{item.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

NavLinks.propTypes = {
  active: PropTypes.oneOf(['overview', 'transactions']).isRequired,
  variant: PropTypes.oneOf(['side', 'top']).isRequired,
};
