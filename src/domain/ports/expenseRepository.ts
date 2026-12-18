import type { Expense } from '../expense';

export interface ExpenseRepository {
  getAll(): Expense[];
  saveAll(expenses: Expense[]): void;
}
