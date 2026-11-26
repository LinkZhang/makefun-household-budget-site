// Hearth Ledger — Budget planner: add, edit and remove income and
// expense lines, and see the 50/30/20 rule meter move as you type.
// Everything saves to the browser as you go.

import { CATEGORIES } from './data.js';
import {
  getState,
  totalIncome,
  totalExpenses,
  totalByCategory,
  totalByKind,
  addIncome,
  removeIncome,
  addExpense,
  removeExpense,
} from './store.js';
import { money, pct, escapeHtml } from './format.js';
import { ruleBar } from './charts.js';

export function renderPlanner() {
  const state = getState();
  const income = totalIncome();
  const spent = totalExpenses();
  const left = income - spent;
  const needs = totalByKind('need', CATEGORIES);
  const wants = totalByKind('want', CATEGORIES);
  const saved = totalByKind('save', CATEGORIES);
  const needsPct = income > 0 ? (needs / income) * 100 : 0;
  const wantsPct = income > 0 ? (wants / income) * 100 : 0;
  const savePct = income > 0 ? (saved / income) * 100 : 0;

  const incomeRows = state.income
    .map(
      (row) => `<tr><td>${escapeHtml(row.label)}</td><td class="num">${money(row.amount)}</td>` +
        `<td class="num"><button class="danger" data-remove-income="${row.id}">Remove</button></td></tr>`,
    )
    .join('');

  const categorySections = CATEGORIES.map((cat) => {
    const rows = state.expenses.filter((e) => e.category === cat.id);
    const total = totalByCategory(cat.id);
    const lines = rows
      .map(
        (row) => `<tr><td>${escapeHtml(row.label)}</td><td class="num">${money(row.amount)}</td>` +
          `<td class="num"><button class="danger" data-remove-expense="${row.id}">Remove</button></td></tr>`,
      )
      .join('');
    return `
    <div class="card">
      <div class="card-head"><h2><span class="swatch" style="background:${cat.color}"></span> ${cat.name}</h2><span class="pill">${money(total)} a month</span></div>
      <table>
        <thead><tr><th>What</th><th class="num">A month</th><th class="num"></th></tr></thead>
        <tbody>${lines || '<tr><td colspan="3" class="muted">Nothing here yet — add a line below.</td></tr>'}</tbody>
        <tfoot><tr><td>Total</td><td class="num">${money(total)}</td><td></td></tr></tfoot>
      </table>
      <form data-add-expense="${cat.id}" style="margin-top:12px">
        <div class="form-row">
          <div><label for="label-${cat.id}">New ${cat.name.toLowerCase()} line</label>
          <input type="text" id="label-${cat.id}" name="label" placeholder="e.g. Condo maintenance" required></div>
          <div><label for="amount-${cat.id}">Amount a month ($)</label>
          <input type="number" id="amount-${cat.id}" name="amount" min="0" step="1" placeholder="0" required></div>
        </div>
        <div class="actions"><button type="submit" class="small">Add to ${cat.name}</button></div>
      </form>
    </div>`;
  }).join('');

  const ruleVerdict =
    needsPct <= 50 && savePct >= 20
      ? `<div class="callout green"><p><strong>Balanced.</strong> Needs are ${pct(needsPct)} of income (aim: under 50%) and savings are ${pct(savePct)} (aim: 20% or more). This budget follows the 50/30/20 rule.</p></div>`
      : `<div class="callout"><p><strong>Needs are ${pct(needsPct)} of income, savings ${pct(savePct)}.</strong> The 50/30/20 rule aims for needs under 50%, wants around 30% and savings at least 20%. Housing is the usual lever: every $100 cut from a need frees $100 for savings.</p></div>`;

  return `
  <section class="page-head">
    <h1>Budget planner</h1>
    <p>Add your income and every regular expense. The totals and the 50/30/20 meter update as you type, and everything is saved in your browser.</p>
  </section>

  <div class="grid grid-3" style="margin-bottom:18px">
    <div class="card stat good"><div class="label">Monthly income</div><div class="value">${money(income)}</div></div>
    <div class="card stat"><div class="label">Planned outgo</div><div class="value">${money(spent)}</div></div>
    <div class="card stat ${left < 0 ? 'warn' : 'good'}"><div class="label">Left unallocated</div><div class="value">${money(left)}</div><div class="sub">${left < 0 ? 'Spending exceeds income' : 'Assign it to savings or a goal'}</div></div>
  </div>

  <div class="card" style="margin-bottom:18px">
    <h2>The 50/30/20 check</h2>
    ${ruleBar(needsPct, wantsPct, savePct)}
    <p class="muted" style="margin-top:12px">Needs ${money(needs)} · Wants ${money(wants)} · Savings ${money(saved)} a month.</p>
    ${ruleVerdict}
  </div>

  <div class="card" style="margin-bottom:18px">
    <h2>Income</h2>
    <table>
      <thead><tr><th>Source</th><th class="num">A month</th><th class="num"></th></tr></thead>
      <tbody>${incomeRows}</tbody>
      <tfoot><tr><td>Total income</td><td class="num">${money(income)}</td><td></td></tr></tfoot>
    </table>
    <form data-add-income style="margin-top:12px">
      <div class="form-row">
        <div><label for="income-label">New income source</label>
        <input type="text" id="income-label" name="label" placeholder="e.g. Weekend tutoring" required></div>
        <div><label for="income-amount">Amount a month ($)</label>
        <input type="number" id="income-amount" name="amount" min="0" step="1" placeholder="0" required></div>
      </div>
      <div class="actions"><button type="submit" class="small">Add income</button></div>
    </form>
  </div>

  <div class="grid grid-2">${categorySections}</div>`;
}

// Wire the planner's forms and remove buttons. Called by the router after
// each render of this view.
export function bindPlanner(root, rerender) {
  root.querySelectorAll('form[data-add-income]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const label = form.label.value.trim();
      const amount = Number(form.amount.value);
      if (!label || !(amount >= 0)) return;
      addIncome(label, amount);
      rerender();
    });
  });
  root.querySelectorAll('form[data-add-expense]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const label = form.label.value.trim();
      const amount = Number(form.amount.value);
      if (!label || !(amount >= 0)) return;
      addExpense(form.dataset.addExpense, label, amount);
      rerender();
    });
  });
  root.querySelectorAll('[data-remove-income]').forEach((button) => {
    button.addEventListener('click', () => {
      removeIncome(button.dataset.removeIncome);
      rerender();
    });
  });
  root.querySelectorAll('[data-remove-expense]').forEach((button) => {
    button.addEventListener('click', () => {
      removeExpense(button.dataset.removeExpense);
      rerender();
    });
  });
}
