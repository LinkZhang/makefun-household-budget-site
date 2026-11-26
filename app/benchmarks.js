// Hearth Ledger — Singapore averages: the national reference figures
// from the Household Expenditure Survey 2023, and a tool that compares
// your own monthly spending with them.

import { SINGAPORE_AVERAGES } from './data.js';
import { totalByCategory } from './store.js';
import { money } from './format.js';
import { barChart } from './charts.js';

export function renderBenchmarks() {
  const avg = SINGAPORE_AVERAGES;

  const categoryRows = avg.categories
    .map((c) => {
      const share = c.share === null ? '—' : c.share.toFixed(1) + '%';
      return `<tr><td>${c.name}</td><td class="num">${money(c.amount)}</td><td class="num">${share}</td><td>${c.note}</td></tr>`;
    })
    .join('');

  const quintileRows = avg.quintiles
    .map((q) => `<tr><td>${q.label}</td><td class="num">${money(q.amount)}</td></tr>`)
    .join('');

  // Your household's spending by the same categories, beside the average.
  const mine = [
    { label: 'Your housing', value: totalByCategory('housing'), max: avg.categories[0].amount, color: '#2e6b4f' },
    { label: 'Your food', value: totalByCategory('food'), max: avg.categories[1].amount, color: '#d98e2b' },
    { label: 'Your transport', value: totalByCategory('transport'), max: avg.categories[2].amount, color: '#3a6ea5' },
    { label: 'Singapore average', value: avg.totalPerMonth, max: avg.totalPerMonth, color: '#8a9a90' },
  ];

  return `
  <section class="page-head">
    <h1>Singapore averages</h1>
    <p>What does a typical household actually spend? The figures below are the national averages from the Household Expenditure Survey 2023 — use them as a benchmark, not a verdict. A one-person household and a family of five should not spend the same.</p>
  </section>

  <div class="grid grid-3" style="margin-bottom:18px">
    <div class="card stat"><div class="label">Average monthly spending</div><div class="value">${money(avg.totalPerMonth)}</div><div class="sub">Per resident household, 2023</div></div>
    <div class="card stat"><div class="label">Including imputed rent</div><div class="value">${money(avg.totalWithImputedRent)}</div><div class="sub">Owner-occupied homes counted at market rent</div></div>
    <div class="card stat"><div class="label">Average monthly income</div><div class="value">${money(avg.incomePerMonth)}</div><div class="sub">All sources, 2023</div></div>
  </div>

  <div class="card" style="margin-bottom:18px">
    <h2>Where the average dollar goes</h2>
    <table>
      <thead><tr><th>Category</th><th class="num">A month</th><th class="num">Share</th><th>Note</th></tr></thead>
      <tbody>${categoryRows}</tbody>
    </table>
    <p class="muted" style="margin-top:12px">Shares are shares of total expenditure including imputed rental of owner-occupied accommodation. ${avg.growthNote}</p>
    <p class="muted">Source: ${avg.source} (${avg.published}). Survey period: ${avg.surveyPeriod}.</p>
  </div>

  <div class="grid grid-2">
    <div class="card">
      <h2>Your spending against the average</h2>
      ${barChart(mine)}
      <p class="muted" style="margin-top:12px">Bars are measured against the same category's national average; the grey bar is the average household's whole monthly spend of ${money(avg.totalPerMonth)}.</p>
    </div>
    <div class="card">
      <h2>Spending by income group</h2>
      <table>
        <thead><tr><th>Household income group</th><th class="num">Spends a month</th></tr></thead>
        <tbody>${quintileRows}</tbody>
      </table>
      <p class="muted" style="margin-top:12px">The lowest fifth of households spends ${money(avg.quintiles[0].amount)} a month; the highest fifth spends ${money(avg.quintiles[4].amount)}. Find your group and compare honestly — averages hide how wide the spread is.</p>
    </div>
  </div>`;
}
