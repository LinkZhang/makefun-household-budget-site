// Hearth Ledger — small formatting helpers used by every view.

export const money = (n) => {
  const v = Math.round(Number(n) || 0);
  return '$' + v.toLocaleString('en-SG');
};

export const moneySigned = (n) => (Number(n) < 0 ? '−' + money(-n) : money(n));

export const pct = (n) => (Math.round(Number(n) * 10) / 10).toString() + '%';

export const escapeHtml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const uid = (prefix) =>
  prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
