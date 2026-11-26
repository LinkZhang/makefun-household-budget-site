// Small number helpers for NestEgg: dollars, percents and the maths
// behind the summary cards and the savings targets.

// "$8,900" — whole dollars, thousands separated, no cents anywhere.
export function dollars(n) {
  const v = Math.round(Number(n) || 0);
  return '$' + v.toLocaleString('en-SG');
}

// "16.9%" — one decimal place.
export function percent(n) {
  return (Math.round(n * 10) / 10).toFixed(1) + '%';
}

export function addUp(rows) {
  return rows.reduce((sum, row) => sum + (Number(row.dollars) || 0), 0);
}

// Share of `part` in `whole`, as a 0–100 number. Zero when there is nothing.
export function shareOf(part, whole) {
  if (!whole) return 0;
  return (part / whole) * 100;
}

// Whole months left to reach a target at the current monthly pace.
// Returns null when the pace is zero and the target is not yet met.
export function monthsLeft(aim, banked, perMonth) {
  if (banked >= aim) return 0;
  if (!perMonth || perMonth <= 0) return null;
  return Math.ceil((aim - banked) / perMonth);
}

// A date `n` months from now, written "Mar 2027".
export function monthName(n) {
  if (n === null) return '—';
  const d = new Date();
  d.setMonth(d.getMonth() + n);
  return d.toLocaleString('en-SG', { month: 'short', year: 'numeric' });
}
