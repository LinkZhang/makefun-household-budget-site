// Hearth Ledger — hand-drawn inline SVG charts, computed by our own code.
// No chart library: the donut is a set of stroked circles, the bars are
// plain rectangles, so the first load stays small.

import { money, pct } from './format.js';

// Donut: segments are { label, value, color }. Returns an SVG string with
// the total written in the middle.
export function donutChart(segments, size = 220) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const arcs = segments
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / total;
      const dash = frac * circumference;
      const gap = circumference - dash;
      const svg =
        `<circle cx="110" cy="110" r="${radius}" fill="none" stroke="${s.color}" ` +
        `stroke-width="30" stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}" ` +
        `stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 110 110)"/>`;
      offset += dash;
      return svg;
    })
    .join('');
  return (
    `<svg width="${size}" height="${size}" viewBox="0 0 220 220" role="img" ` +
    `aria-label="Donut chart of monthly spending by category">` +
    arcs +
    `<text x="110" y="104" text-anchor="middle" class="donut-center" font-size="26" fill="#21312a">${money(total)}</text>` +
    `<text x="110" y="126" text-anchor="middle" font-size="12" fill="#5a6b60">planned a month</text>` +
    `</svg>`
  );
}

// Horizontal bars: rows are { label, value, max, color?, note? }.
// The longest bar fills the track; every bar is labelled with its value.
export function barChart(rows) {
  const max = Math.max(...rows.map((r) => r.max ?? r.value), 1);
  const bars = rows
    .map((r) => {
      const w = Math.max(1.5, (r.value / max) * 100);
      const color = r.color ?? '#2e6b4f';
      return (
        `<div class="meter-row"><span>${r.label}</span>` +
        `<span class="bar-track"><span style="width:${w.toFixed(1)}%;background:${color}"></span></span>` +
        `<span class="amt">${money(r.value)}${r.note ? ' ' + r.note : ''}</span></div>`
      );
    })
    .join('');
  return bars;
}

// A compact share bar for the 50/30/20 rule: three coloured segments.
export function ruleBar(needsPct, wantsPct, savePct) {
  const total = needsPct + wantsPct + savePct;
  const scale = total > 100 ? 100 / total : 1;
  return (
    `<div class="meter" style="height:16px" role="img" aria-label="Needs ${pct(needsPct)}, wants ${pct(wantsPct)}, savings ${pct(savePct)} of income">` +
    `<span style="display:block;height:100%;width:${(needsPct * scale).toFixed(1)}%;background:#2e6b4f;float:left"></span>` +
    `<span style="display:block;height:100%;width:${(wantsPct * scale).toFixed(1)}%;background:#d98e2b;float:left"></span>` +
    `<span style="display:block;height:100%;width:${(savePct * scale).toFixed(1)}%;background:#4a9a7d;float:left"></span>` +
    `</div>` +
    `<div class="legend">` +
    `<span><span class="swatch" style="background:#2e6b4f"></span>Needs ${pct(needsPct)} (aim 50%)</span>` +
    `<span><span class="swatch" style="background:#d98e2b"></span>Wants ${pct(wantsPct)} (aim 30%)</span>` +
    `<span><span class="swatch" style="background:#4a9a7d"></span>Savings ${pct(savePct)} (aim 20%)</span>` +
    `</div>`
  );
}
