// Hearth Ledger — Dashboard: the month at a glance. Income, planned
// spending, what is left over, the savings rate, a donut of spending by
// category, and a bar comparison with the Singapore average household.

import { CATEGORIES } from './data.js';
import { getState, totalIncome, totalExpenses, totalByCategory } from './store.js';
import { money, pct } from './format.js';
import { donutChart, barChart } from './charts.js';
import { SINGAPORE_AVERAGES } from './data.js';

export function renderDashboard() {
  const state = getState();
  const income = totalIncome();
  const spent = totalExpenses();
  const left = income - spent;
  const saved = totalByCategory('savings');
  const saveRate = income > 0 ? (saved / income) * 100 : 0;

  const segments = CATEGORIES.map((c) => ({
    label: c.name,
    value: totalByCategory(c.id),
    color: c.color,
  }));

  const legend = segments
    .map(
      (s) =>
        `<span><span class="swatch" style="background:${s.color}"></span>${s.label} ${money(s.value)}</span>`,
    )
    .join('');

  // Your food / transport / housing against the Singapore average household.
  const compareRows = [
    { label: 'Housing', value: totalByCategory('housing'), max: SINGAPORE_AVERAGES.categories[0].amount, color: '#2e6b4f' },
    { label: 'Food', value: totalByCategory('food'), max: SINGAPORE_AVERAGES.categories[1].amount, color: '#d98e2b' },
    { label: 'Transport', value: totalByCategory('transport'), max: SINGAPORE_AVERAGES.categories[2].amount, color: '#3a6ea5' },
    { label: 'Singapore avg. total', value: SINGAPORE_AVERAGES.totalPerMonth, max: SINGAPORE_AVERAGES.totalPerMonth, color: '#8a9a90' },
  ];
  const compareNote =
    'Your housing, food and transport bars are measured against the same ' +
    'categories in the Singapore average; the grey bar is the average ' +
    'household’s whole monthly spend.';

  const verdict =
    saveRate >= 20
      ? `<div class="callout green"><p><strong>On track.</strong> You are saving ${pct(saveRate)} of income — at or above the 20% the 50/30/20 rule aims for. The unallocated ${money(left)} can go to a goal or stay as slack.</p></div>`
      : `<div class="callout"><p><strong>Room to grow.</strong> You are saving ${pct(saveRate)} of income; the 50/30/20 rule aims for 20%. Moving ${money(Math.max(0, income * 0.2 - saved))} a month from wants to savings would close the gap.</p></div>`;

  return `
  <section class="page-head">
    <h1>Your month at a glance</h1>
    <p>${state.household} · ${state.members} · Every figure below is live: change a number in the <a href="#/plan">budget planner</a> and this page updates.</p>
  </section>

  <div class="grid grid-3" style="margin-bottom:18px">
    <div class="card stat good">
      <div class="label">Monthly income</div>
      <div class="value">${money(income)}</div>
      <div class="sub">${state.income.length} income sources</div>
    </div>
    <div class="card stat">
      <div class="label">Planned spending + saving</div>
      <div class="value">${money(spent)}</div>
      <div class="sub">${pct((spent / income) * 100)} of income</div>
    </div>
    <div class="card stat ${left < 0 ? 'warn' : 'good'}">
      <div class="label">Left unallocated</div>
      <div class="value">${money(left)}</div>
      <div class="sub">${left < 0 ? 'Over budget — see the planner' : 'Free to assign to a goal'}</div>
    </div>
  </div>

  <div class="grid grid-main" style="margin-bottom:18px">
    <div class="card">
      <div class="card-head"><h2>Where the money goes</h2><span class="pill">Savings rate ${pct(saveRate)}</span></div>
      <div class="donut-wrap">
        ${donutChart(segments)}
        <div class="legend" style="flex-direction:column;gap:8px">${legend}</div>
      </div>
      <p class="muted" style="margin-top:14px">Housing is the biggest slice at ${money(totalByCategory('housing'))} — the same pattern as the national average, where housing is 29.8% of spending.</p>
    </div>
    <div class="card">
      <h2>Against the Singapore average</h2>
      ${barChart(compareRows)}
      <p class="muted" style="margin-top:12px">${compareNote}</p>
      <p class="muted">Source: ${SINGAPORE_AVERAGES.source}, 2023.</p>
      <p><a href="#/compare">See the full comparison →</a></p>
    </div>
  </div>

  ${verdict}

  <div class="grid grid-2" style="margin-top:18px">
    <div class="card">
      <h2>Biggest single lines this month</h2>
      <table>
        <thead><tr><th>What</th><th>Category</th><th class="num">A month</th></tr></thead>
        <tbody>
          ${[...state.expenses]
            .sort((a, b) => b.amount - a.amount)
            .slice(0, 5)
            .map((row) => {
              const cat = CATEGORIES.find((c) => c.id === row.category);
              return `<tr><td>${row.label}</td><td>${cat ? cat.name : row.category}</td><td class="num">${money(row.amount)}</td></tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>
    <div class="card">
      <h2>What to do next</h2>
      <p><strong>1.</strong> <a href="#/plan">Check the planner</a> — every line is editable, and the 50/30/20 meter shows whether needs, wants and savings are in balance.</p>
      <p><strong>2.</strong> <a href="#/goals">Set a savings goal</a> — the emergency fund is ${money(state.goals[0].saved)} of ${money(state.goals[0].target)}; at ${money(state.goals[0].monthly)} a month it is ${Math.ceil((state.goals[0].target - state.goals[0].saved) / state.goals[0].monthly)} months away.</p>
      <p><strong>3.</strong> <a href="#/guides">Read the guides</a> — five short, specific guides for household money, including how to cut food spending without cooking every night.</p>
    </div>
  </div>`;
}
