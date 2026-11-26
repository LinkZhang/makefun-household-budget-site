// The "Savings targets" section: one card per target with a progress
// bar, the months left at the current monthly pace, and an editable
// monthly amount — raise it and the finish date moves closer at once.

import { dollars, percent, monthsLeft, monthName } from './money.js';
import { plan, keep, nextKey } from './state.js';

export function targetsSection(redraw) {
  const wrap = document.createElement('div');
  wrap.className = 'goals';

  const paint = () => {
    wrap.innerHTML = plan.targets
      .map((goal) => {
        const done = goal.aim ? (goal.banked / goal.aim) * 100 : 0;
        const left = monthsLeft(goal.aim, goal.banked, goal.perMonth);
        const when =
          left === 0
            ? 'Reached — well done.'
            : left === null
              ? 'Add a monthly amount to see a finish date.'
              : `About ${left} month${left === 1 ? '' : 's'} to go — around ${monthName(left)}.`;
        return `<article class="goal">
          <h3>${escapeHtml(goal.title)}</h3>
          <p class="saved">${dollars(goal.banked)}</p>
          <p class="of">saved of ${dollars(goal.aim)} · ${percent(done)} there</p>
          <div class="track"><div class="fill" style="width:${Math.min(100, done).toFixed(1)}%"></div></div>
          <p class="meta">${when}</p>
          <label>Monthly contribution ($)
            <input type="number" min="0" step="10" value="${goal.perMonth}" data-target-monthly="${goal.key}" aria-label="Monthly contribution for ${escapeHtml(goal.title)}">
          </label>
          <p class="note">${escapeHtml(goal.why)}</p>
        </article>`;
      })
      .join('');
  };
  paint();

  wrap.addEventListener('input', (event) => {
    const el = event.target;
    const key = el.dataset.targetMonthly;
    if (!key) return;
    const goal = plan.targets.find((g) => g.key === key);
    if (!goal) return;
    goal.perMonth = Math.max(0, Math.round(Number(el.value) || 0));
    keep();
    paint();
    redraw();
  });

  return wrap;
}

export function addTargetForm(redraw) {
  const form = document.createElement('div');
  form.className = 'add-row';
  form.innerHTML = `
    <input type="text" id="new-target-title" placeholder="New target, e.g. New laptop" aria-label="New target name">
    <input type="number" id="new-target-aim" min="1" step="1" placeholder="Target $" aria-label="Target amount">
    <input type="number" id="new-target-monthly" min="0" step="10" placeholder="$/month" aria-label="Monthly contribution">
    <button type="button" id="add-target">Add target</button>`;
  form.addEventListener('click', (event) => {
    if (event.target.id !== 'add-target') return;
    const title = form.querySelector('#new-target-title').value.trim();
    const aim = Math.round(Number(form.querySelector('#new-target-aim').value) || 0);
    const perMonth = Math.max(0, Math.round(Number(form.querySelector('#new-target-monthly').value) || 0));
    if (!title || aim <= 0) return;
    plan.targets.push({ key: nextKey('t'), title, aim, banked: 0, perMonth, why: 'A new target — set its monthly amount and watch the date move.' });
    keep();
    redraw();
  });
  return form;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
