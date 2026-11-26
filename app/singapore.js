// The "Singapore benchmarks" section: the country's own household
// spending figures, a table of the big groups, and spending by income
// band — so a family can see where it sits next to the average.

import { SINGAPORE } from './facts.js';
import { dollars, percent } from './money.js';

export function benchmarksSection() {
  const wrap = document.createElement('div');

  const groupRows = SINGAPORE.groups
    .map(
      (g) => `<tr>
        <td>${g.name}<br><span style="color:#6b7280;font-size:13px">${g.detail}</span></td>
        <td class="num">${dollars(g.dollars)}</td>
        <td class="num">${g.slice === null ? '—' : percent(g.slice)}</td>
      </tr>`,
    )
    .join('');

  const bands = SINGAPORE.byIncome
    .map((b) => {
      const widest = SINGAPORE.byIncome[SINGAPORE.byIncome.length - 1].dollars;
      const w = ((b.dollars / widest) * 100).toFixed(1);
      return `<div class="quint">
        <span>${b.band}</span>
        <span class="q-track"><span class="q-fill" style="display:block;width:${w}%"></span></span>
        <span class="q-val">${dollars(b.dollars)}</span>
      </div>`;
    })
    .join('');

  wrap.innerHTML = `
    <div class="panel">
      <h3>What the average Singapore household spends</h3>
      <p class="sub">Monthly averages per resident household. Shares are of total spending including imputed rent on owner-occupied homes (${dollars(SINGAPORE.spendWithRent)} a month).</p>
      <table class="bench-table">
        <thead><tr><th>Group</th><th style="text-align:right">Per month</th><th style="text-align:right">Share</th></tr></thead>
        <tbody>${groupRows}</tbody>
        <tfoot><tr class="total" style="font-weight:700"><td>All spending</td><td class="num">${dollars(SINGAPORE.spendPerMonth)}</td><td></td></tr></tfoot>
      </table>
      <p class="src">Source: ${SINGAPORE.source} (${SINGAPORE.released}); survey period ${SINGAPORE.surveyed}. Average household income: ${dollars(SINGAPORE.incomePerMonth)} a month.</p>
    </div>
    <div class="panel">
      <h3>Spending by income band</h3>
      <p class="sub">Average monthly spending, 2023 — higher-earning households spend more, but not in proportion to what they earn.</p>
      ${bands}
      <p class="src">${SINGAPORE.trend}</p>
    </div>`;
  return wrap;
}
