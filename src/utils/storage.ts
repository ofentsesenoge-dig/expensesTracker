import { Expense } from '../types/expense';
const STORAGE_KEY = 'expenses';

export const loadExpenses = (): Expense[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try { return JSON.parse(data); } catch { return []; }
};

export const saveExpenses = (expenses: Expense[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};