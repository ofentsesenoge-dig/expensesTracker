export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string; // ISO
}

export type ExpenseInput = Omit<Expense, 'id'>;

export const categories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Other'] as const;