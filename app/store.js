// Hearth Ledger — the household's budget state, kept in memory and saved
// to localStorage when the browser allows it. Falls back to memory only
// when storage is unavailable (private mode, or the hosted sandbox).

import { SAMPLE } from './data.js';

const KEY = 'hearth-ledger-v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.income) || !Array.isArray(parsed.expenses)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function clone(o) {
  return JSON.parse(JSON.stringify(o));
}

let state = load() ?? clone(SAMPLE);

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable: the budget still works for this visit.
  }
}

export const getState = () => state;

export const totalIncome = () =>
  state.income.reduce((sum, row) => sum + Number(row.amount || 0), 0);

export const totalExpenses = () =>
  state.expenses.reduce((sum, row) => sum + Number(row.amount || 0), 0);

export const totalByCategory = (categoryId) =>
  state.expenses
    .filter((row) => row.category === categoryId)
    .reduce((sum, row) => sum + Number(row.amount || 0), 0);

export const totalByKind = (kind, categories) =>
  categories
    .filter((c) => c.kind === kind)
    .reduce((sum, c) => sum + totalByCategory(c.id), 0);

export function addIncome(label, amount) {
  state.income.push({ id: 'i-' + Date.now(), label, amount });
  save();
}

export function removeIncome(id) {
  state.income = state.income.filter((row) => row.id !== id);
  save();
}

export function addExpense(category, label, amount) {
  state.expenses.push({ id: 'e-' + Date.now(), category, label, amount });
  save();
}

export function removeExpense(id) {
  state.expenses = state.expenses.filter((row) => row.id !== id);
  save();
}

export function updateGoal(id, saved) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) {
    goal.saved = Math.max(0, Math.min(Number(saved) || 0, goal.target));
    save();
  }
}

export function resetToSample() {
  state = clone(SAMPLE);
  save();
}
