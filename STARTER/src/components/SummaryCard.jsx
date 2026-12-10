import React from 'react';
import PropTypes from 'prop-types';

export default function SummaryCard({ label, value }) {
  return (
    <div className="rounded-card border border-[#dfe8e5] bg-white p-3 md:p-4">
      <p className="m-0 text-[13px] text-ink-soft">{label}</p>
      <p className="m-0 mt-2 text-2xl font-bold text-brand-dark">{value}</p>
    </div>
  );
}

SummaryCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};
