/** Format an INR integer amount, e.g. 354400 -> "₹354,400". */
export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-US')}`;
}

/** "November 2026" -> "Nov 2026" for the compact header badge. */
export function shortPeriod(period) {
  const [month, year] = String(period).split(' ');
  return month && year ? `${month.slice(0, 3)} ${year}` : String(period);
}
