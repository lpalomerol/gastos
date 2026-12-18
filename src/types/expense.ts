export const EXPENSE_CATEGORIES = [
  'Comida',
  'Transporte',
  'Ocio',
  'Hogar',
  'Salud',
  'Otros',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  note?: string;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export interface NewExpenseInput {
  amount: number;
  category: ExpenseCategory;
  note?: string;
  date: string;
}
