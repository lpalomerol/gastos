import {
  calculateMonthlyTotal,
  createExpense,
  sortExpensesByDateDesc,
  type Expense,
  type NewExpenseInput,
} from '../domain/expense';
import type { ExpenseRepository } from '../domain/ports/expenseRepository';

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export class ExpenseService {
  private readonly repository: ExpenseRepository;

  constructor(repository: ExpenseRepository) {
    this.repository = repository;
  }

  list(): Expense[] {
    return sortExpensesByDateDesc(this.repository.getAll());
  }

  add(input: NewExpenseInput): Expense[] {
    const current = this.repository.getAll();
    const nextExpense = createExpense(input, generateId());
    const updated = [nextExpense, ...current];
    this.repository.saveAll(updated);
    return sortExpensesByDateDesc(updated);
  }

  update(id: string, input: NewExpenseInput): Expense[] {
    const current = this.repository.getAll();
    const updated = current.map((item) =>
      item.id === id ? createExpense(input, item.id, item.createdAt) : item,
    );
    this.repository.saveAll(updated);
    return sortExpensesByDateDesc(updated);
  }

  remove(id: string): Expense[] {
    const updated = this.repository.getAll().filter((item) => item.id !== id);
    this.repository.saveAll(updated);
    return sortExpensesByDateDesc(updated);
  }

  getMonthlyTotal(expenses: Expense[], referenceDate?: Date): number {
    return calculateMonthlyTotal(expenses, referenceDate);
  }
}
