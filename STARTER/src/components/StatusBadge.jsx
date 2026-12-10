import React from 'react';
import PropTypes from 'prop-types';

// All text/background pairs are >= 4.5:1 (see README, "Contrast").
const STYLES = {
  Paid: 'bg-[#e1f2e9] text-[#14532d]',
  Pending: 'bg-[#fdf0d2] text-[#7a4300]',
  Failed: 'bg-[#fde4e4] text-[#9b1c1c]',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${STYLES[status] || ''}`}>
      {status}
    </span>
  );
}

StatusBadge.propTypes = { status: PropTypes.string.isRequired };
