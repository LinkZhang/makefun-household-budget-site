// NestEgg's charts, drawn with plain HTML and CSS — no chart library.
// Two shapes: horizontal bars for "how much of the money goes where",
// and one stacked strip for the 50/30/20 split.

import { dollars, percent } from './money.js';

// One row per bucket: label, a bar sized to its share, and "$x · y%".
// `rows` is [{ label, tint, amount, total }] — the bar is amount / total.
export function shareBars(rows) {
  const total = rows.reduce((s, r) => s + r.amount, 0);
  return rows
    .map((row) => {
      const share = total ? (row.amount / total) * 100 : 0;
      return `<div class="bar-row">
        <span class="bar-name"><span class="dot" style="background:${row.tint}"></span>${row.label}</span>
        <span class="bar-track"><span class="bar-fill" style="display:block;width:${share.toFixed(1)}%;background:${row.tint}"></span></span>
        <span class="bar-val">${dollars(row.amount)} · ${percent(share)}</span>
      </div>`;
    })
    .join('');
}

// The 50/30/20 strip: needs, wants and saving as one continuous bar,
// with a key underneath. `parts` is [{ label, tint, amount }].
export function splitStrip(parts) {
  const total = parts.reduce((s, p) => s + p.amount, 0);
  const strip = parts
    .map((p) => {
      const w = total ? (p.amount / total) * 100 : 0;
      return `<span style="width:${w.toFixed(1)}%;background:${p.tint}" title="${p.label} ${percent(w)}"></span>`;
    })
    .join('');
  const key = parts
    .map((p) => {
      const w = total ? (p.amount / total) * 100 : 0;
      return `<span><i style="background:${p.tint}"></i>${p.label} — ${dollars(p.amount)} (${percent(w)})</span>`;
    })
    .join('');
  return `<div class="meter" role="img" aria-label="Needs, wants and saving split">${strip}</div>
    <div class="meter-key">${key}</div>`;
}
