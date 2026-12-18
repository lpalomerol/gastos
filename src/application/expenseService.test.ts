import { beforeEach, describe, expect, it } from 'vitest';
import { LocalStorageExpenseRepository } from '../infrastructure/localStorageExpenseRepository';
import { ExpenseService } from './expenseService';

describe('ExpenseService + LocalStorageExpenseRepository (integration)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('persists, lists, calculates monthly total, and removes expenses', () => {
    const repo = new LocalStorageExpenseRepository();
    const service = new ExpenseService(repo);

    const today = new Date();
    const ym = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

    service.add({ amount: 10, category: 'Comida', note: 'Menú', date: `${ym}-05` });
    const listAfterSecond = service.add({
      amount: 25.5,
      category: 'Transporte',
      date: `${ym}-10`,
    });

    expect(listAfterSecond).toHaveLength(2);
    expect(listAfterSecond[0].amount).toBe(25.5);
    expect(service.getMonthlyTotal(listAfterSecond)).toBe(35.5);

    const listAfterDelete = service.remove(listAfterSecond[0].id);
    expect(listAfterDelete).toHaveLength(1);
    expect(service.getMonthlyTotal(listAfterDelete)).toBe(10);
  });

  it('falls back to empty list when localStorage contains corrupted JSON', () => {
    localStorage.setItem('gastos_v1', '{invalid-json');
    const service = new ExpenseService(new LocalStorageExpenseRepository());

    expect(service.list()).toEqual([]);
  });
});
