// The "Money in & out" section: editable tables of income and spending,
// plus the form that adds a new line to either table.
//
// Every amount field is a real input: change a number and the section's
// totals, the overview cards and the bars all redraw from the same state.

import { BUCKETS } from './facts.js';
import { dollars, addUp } from './money.js';
import { plan, keep, nextKey } from './state.js';

function bucketOf(id) {
  return BUCKETS.find((b) => b.id === id) || BUCKETS[0];
}

function incomeTable() {
  const rows = plan.income
    .map(
      (row) => `<tr>
        <td><input type="text" value="${escapeHtml(row.what)}" data-income-label="${row.key}" aria-label="Income source"></td>
        <td class="num"><input type="number" min="0" step="1" value="${row.dollars}" data-income-amount="${row.key}" aria-label="Monthly amount in dollars"> <button class="ghost small" data-drop-income="${row.key}" type="button">Remove</button></td>
      </tr>`,
    )
    .join('');
  return `<table class="lines">
    <thead><tr><th>Where it comes from</th><th style="text-align:right">Per month</th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr class="total"><td>Total income</td><td class="num" id="income-total">${dollars(addUp(plan.income))}</td></tr></tfoot>
  </table>`;
}

function spendingTable() {
  const rows = plan.spending
    .map((row) => {
      const bucket = bucketOf(row.group);
      const options = BUCKETS.map(
        (b) => `<option value="${b.id}" ${b.id === row.group ? 'selected' : ''}>${b.label}</option>`,
      ).join('');
      return `<tr>
        <td><span class="dot" style="background:${bucket.tint}"></span><input type="text" value="${escapeHtml(row.what)}" data-spend-label="${row.key}" aria-label="Spending item" style="width:55%;min-width:140px">
        <select data-spend-bucket="${row.key}" aria-label="Category">${options}</select></td>
        <td class="num"><input type="number" min="0" step="1" value="${row.dollars}" data-spend-amount="${row.key}" aria-label="Monthly amount in dollars"> <button class="ghost small" data-drop-spend="${row.key}" type="button">Remove</button></td>
      </tr>`;
    })
    .join('');
  return `<table class="lines">
    <thead><tr><th>What it goes to</th><th style="text-align:right">Per month</th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr class="total"><td>Total spending</td><td class="num" id="spend-total">${dollars(addUp(plan.spending))}</td></tr></tfoot>
  </table>`;
}

export function workbenchSection(redraw) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="panel">
      <h3>Money coming in</h3>
      <p class="sub">Salaries, side work, interest — everything the household earns in a month.</p>
      <div data-slot="income"></div>
      <div class="add-row">
        <input type="text" id="new-income-label" placeholder="New income source, e.g. Weekend tutoring" aria-label="New income source">
        <input type="number" id="new-income-amount" min="0" step="1" placeholder="0" aria-label="Monthly amount">
        <button type="button" id="add-income">Add income</button>
      </div>
    </div>
    <div class="panel">
      <h3>Money going out</h3>
      <p class="sub">Every regular outgoing, grouped into six buckets. Pick a bucket when you add a line.</p>
      <div data-slot="spending"></div>
      <div class="add-row">
        <input type="text" id="new-spend-label" placeholder="New outgoing, e.g. School bus fare" aria-label="New outgoing">
        <select id="new-spend-bucket" aria-label="Category">${BUCKETS.map((b) => `<option value="${b.id}">${b.label}</option>`).join('')}</select>
        <input type="number" id="new-spend-amount" min="0" step="1" placeholder="0" aria-label="Monthly amount">
        <button type="button" id="add-spend">Add outgoing</button>
      </div>
    </div>
    <p><button type="button" class="ghost" id="reset-plan">Reset to the Tan household's figures</button></p>`;

  const paint = () => {
    wrap.querySelector('[data-slot="income"]').innerHTML = incomeTable();
    wrap.querySelector('[data-slot="spending"]').innerHTML = spendingTable();
  };
  paint();

  wrap.addEventListener('input', (event) => {
    const el = event.target;
    const incomeKey = el.dataset.incomeAmount;
    const spendKey = el.dataset.spendAmount;
    if (incomeKey) {
      const row = plan.income.find((r) => r.key === incomeKey);
      if (row) row.dollars = Math.max(0, Math.round(Number(el.value) || 0));
    } else if (spendKey) {
      const row = plan.spending.find((r) => r.key === spendKey);
      if (row) row.dollars = Math.max(0, Math.round(Number(el.value) || 0));
    } else if (el.dataset.incomeLabel) {
      const row = plan.income.find((r) => r.key === el.dataset.incomeLabel);
      if (row) row.what = el.value;
    } else if (el.dataset.spendLabel) {
      const row = plan.spending.find((r) => r.key === el.dataset.spendLabel);
      if (row) row.what = el.value;
    } else if (el.dataset.spendBucket) {
      const row = plan.spending.find((r) => r.key === el.dataset.spendBucket);
      if (row) row.group = el.value;
    } else {
      return;
    }
    keep();
    // Amount changes move the totals: repaint this section's tables, then
    // the whole page (cards, bars, targets) from the same state.
    const incomeCell = wrap.querySelector('#income-total');
    if (incomeCell) incomeCell.textContent = dollars(addUp(plan.income));
    const spendCell = wrap.querySelector('#spend-total');
    if (spendCell) spendCell.textContent = dollars(addUp(plan.spending));
    redraw();
  });

  wrap.addEventListener('click', (event) => {
    const el = event.target;
    if (el.id === 'add-income') {
      const label = wrap.querySelector('#new-income-label').value.trim();
      const amount = Math.max(0, Math.round(Number(wrap.querySelector('#new-income-amount').value) || 0));
      if (!label) return;
      plan.income.push({ key: nextKey('p'), what: label, dollars: amount });
      wrap.querySelector('#new-income-label').value = '';
      wrap.querySelector('#new-income-amount').value = '';
      keep();
      paint();
      redraw();
    } else if (el.id === 'add-spend') {
      const label = wrap.querySelector('#new-spend-label').value.trim();
      const amount = Math.max(0, Math.round(Number(wrap.querySelector('#new-spend-amount').value) || 0));
      if (!label) return;
      plan.spending.push({
        key: nextKey('o'),
        group: wrap.querySelector('#new-spend-bucket').value,
        what: label,
        dollars: amount,
      });
      wrap.querySelector('#new-spend-label').value = '';
      wrap.querySelector('#new-spend-amount').value = '';
      keep();
      paint();
      redraw();
    } else if (el.dataset.dropIncome) {
      plan.income = plan.income.filter((r) => r.key !== el.dataset.dropIncome);
      keep();
      paint();
      redraw();
    } else if (el.dataset.dropSpend) {
      plan.spending = plan.spending.filter((r) => r.key !== el.dataset.dropSpend);
      keep();
      paint();
      redraw();
    } else if (el.id === 'reset-plan') {
      // state.js owns the reset; re-import the fresh copy through reload.
      import('./state.js').then((mod) => {
        mod.resetPlan();
        paint();
        redraw();
      });
    }
  });

  return wrap;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
