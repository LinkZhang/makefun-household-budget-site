// Hearth Ledger — Savings goals: each goal shows its target, what is
// saved, the monthly contribution, and the date it will be reached.
// Updating the amount saved recomputes the finish date at once.

import { getState, updateGoal } from './store.js';
import { money } from './format.js';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function finishDate(monthsLeft) {
  if (!Number.isFinite(monthsLeft) || monthsLeft <= 0) return 'Reached';
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() + Math.ceil(monthsLeft), 1);
  return MONTHS[target.getMonth()] + ' ' + target.getFullYear();
}

export function renderGoals() {
  const state = getState();
  const cards = state.goals
    .map((goal) => {
      const remaining = goal.target - goal.saved;
      const monthsLeft = goal.monthly > 0 ? remaining / goal.monthly : Infinity;
      const progress = Math.min(100, (goal.saved / goal.target) * 100);
      return `
      <div class="card">
        <div class="goal-top"><h2>${goal.name}</h2><span class="pill">${Math.round(progress)}% saved</span></div>
        <div class="goal-amount">${money(goal.saved)} <span class="muted" style="font-size:1rem">of ${money(goal.target)}</span></div>
        <div class="meter" style="margin:12px 0"><span style="width:${progress.toFixed(1)}%"></span></div>
        <p class="goal-meta">${money(remaining)} to go · ${money(goal.monthly)} a month · done around <strong>${finishDate(monthsLeft)}</strong> (${Number.isFinite(monthsLeft) ? Math.ceil(monthsLeft) + ' months' : 'set a monthly amount to see a date'}).</p>
        <p class="muted">${goal.note}</p>
        <form data-goal="${goal.id}">
          <label for="saved-${goal.id}">Update amount saved ($)</label>
          <div class="form-row">
            <input type="number" id="saved-${goal.id}" name="saved" min="0" max="${goal.target}" step="1" value="${goal.saved}" required>
            <button type="submit" class="small">Save new amount</button>
          </div>
        </form>
      </div>`;
    })
    .join('');

  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p>Three goals, each with a finish date computed from what you save a month. Update the amount saved and the date moves. A goal with no monthly amount has no date — that is the point: a goal without a monthly habit is a wish.</p>
  </section>

  <div class="grid grid-2">${cards}</div>

  <div class="card" style="margin-top:18px">
    <h2>How to set a goal that works</h2>
    <p><strong>Start with the emergency fund.</strong> Three to six months of essential spending (housing, food, transport, utilities) is the usual target. For the Tan household, essentials run about $4,100 a month, so six months is about $24,600 — this page tracks the first $18,000 of it.</p>
    <p><strong>Give every goal a monthly amount.</strong> A goal of $4,500 with $300 a month finishes in 15 months; the same goal with no monthly amount never finishes. The date above is the honest part of the page.</p>
    <p><strong>Keep goal money separate.</strong> A separate savings account for each goal stops a holiday from quietly eating the emergency fund.</p>
  </div>`;
}

export function bindGoals(root, rerender) {
  root.querySelectorAll('form[data-goal]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      updateGoal(form.dataset.goal, Number(form.saved.value));
      rerender();
    });
  });
}
