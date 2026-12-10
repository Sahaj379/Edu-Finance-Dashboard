import React from 'react';
import PropTypes from 'prop-types';
import NavLinks from './NavLinks';

/** 224px on desktop, 76px compact on tablet, hidden on mobile (Header takes over). */
export default function Sidebar({ active }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[76px] shrink-0 flex-col bg-brand-dark px-3 py-4 md:flex xl:w-[224px]">
      <div className="mb-8 flex items-center gap-3 px-1">
        <img src={`${import.meta.env.BASE_URL}assets/logo.svg`} alt="" width="36" height="36" className="rounded-[10px]" />
        <span className="hidden text-lg font-bold text-white xl:inline">Edu Finance</span>
      </div>
      <nav aria-label="Primary">
        <NavLinks active={active} variant="side" />
      </nav>
    </aside>
  );
}

Sidebar.propTypes = { active: PropTypes.oneOf(['overview', 'transactions']).isRequired };
