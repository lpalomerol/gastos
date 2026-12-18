import type { Expense } from '../domain/expense';
import type { ExpenseRepository } from '../domain/ports/expenseRepository';

const STORAGE_KEY = 'gastos_v1';

export class LocalStorageExpenseRepository implements ExpenseRepository {
  getAll(): Expense[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      return [];
    }
  }

  saveAll(expenses: Expense[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Ignore storage quota errors silently in MVP
    }
  }
}
