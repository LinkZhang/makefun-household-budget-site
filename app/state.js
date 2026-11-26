// NestEgg's working copy of the plan.
//
// The site starts from the figures in facts.js. Every edit the visitor
// makes lands here first, then in the browser's local storage, so a
// reload keeps their own numbers. "Reset" throws the edits away and
// goes back to the Tans' figures. Nothing ever leaves the browser.

import { PAYCHECKS, OUTGOINGS, TARGETS } from './facts.js';

const STORAGE_KEY = 'nestegg-plan-v1';

function freshCopy() {
  return {
    income: PAYCHECKS.map((row) => ({ ...row })),
    spending: OUTGOINGS.map((row) => ({ ...row })),
    targets: TARGETS.map((row) => ({ ...row })),
  };
}

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.income)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const plan = readStored() || freshCopy();

export function keep() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  } catch {
    // Private mode or a full store: the page still works for this visit.
  }
}

export function resetPlan() {
  const fresh = freshCopy();
  plan.income = fresh.income;
  plan.spending = fresh.spending;
  plan.targets = fresh.targets;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clean up.
  }
}

let counter = 100;
export function nextKey(prefix) {
  counter += 1;
  return prefix + counter + '-' + Date.now().toString(36);
}
