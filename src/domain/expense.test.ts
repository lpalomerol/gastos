import { describe, expect, it } from 'vitest';
import {
  calculateMonthlyTotal,
  createExpense,
  sortExpensesByDateDesc,
  type Expense,
} from './expense';

describe('domain/expense (unit)', () => {
  it('creates an expense rounding amount to 2 decimals and trimming note', () => {
    const expense = createExpense(
      { amount: 12.345, category: 'Comida', note: '  Café  ', date: '2026-12-18' },
      'id-1',
      1000,
    );

    expect(expense).toEqual({
      id: 'id-1',
      amount: 12.35,
      category: 'Comida',
      type: 'Diario',
      note: 'Café',
      date: '2026-12-18',
      createdAt: 1000,
    });
  });

  it('throws when amount is zero, negative, or NaN', () => {
    expect(() =>
      createExpense({ amount: 0, category: 'Otros', date: '2026-12-18' }, 'id-1'),
    ).toThrow();
    expect(() =>
      createExpense({ amount: -5, category: 'Otros', date: '2026-12-18' }, 'id-1'),
    ).toThrow();
    expect(() =>
      createExpense({ amount: Number.NaN, category: 'Otros', date: '2026-12-18' }, 'id-1'),
    ).toThrow();
  });

  it('sorts expenses by date descending, then createdAt descending', () => {
    const expenses: Expense[] = [
      { id: '1', amount: 10, category: 'Comida', date: '2026-12-01', createdAt: 100 },
      { id: '2', amount: 20, category: 'Ocio', date: '2026-12-18', createdAt: 100 },
      { id: '3', amount: 30, category: 'Hogar', date: '2026-12-18', createdAt: 200 },
    ];

    const sorted = sortExpensesByDateDesc(expenses);
    expect(sorted.map((e) => e.id)).toEqual(['3', '2', '1']);
  });

  it('calculates monthly total only for the reference month', () => {
    const expenses: Expense[] = [
      { id: '1', amount: 15.5, category: 'Comida', date: '2026-12-01', createdAt: 1 },
      { id: '2', amount: 4.5, category: 'Ocio', date: '2026-12-18', createdAt: 2 },
      { id: '3', amount: 100, category: 'Hogar', date: '2026-11-30', createdAt: 3 },
    ];

    const total = calculateMonthlyTotal(expenses, new Date('2026-12-18T12:00:00'));
    expect(total).toBe(20);
  });
});
