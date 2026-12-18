import { beforeEach, describe, expect, it } from 'vitest';
import { ExpenseService } from '../../src/application/expenseService';
import { LocalStorageExpenseRepository } from '../../src/infrastructure/localStorageExpenseRepository';

describe('ExpenseService + LocalStorageExpenseRepository (integration)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should persist, list, calculate monthly total, and remove expenses', () => {
    // Arrange
    const repo = new LocalStorageExpenseRepository();
    const service = new ExpenseService(repo);
    const today = new Date();
    const ym = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

    // Act
    service.add({ amount: 10, category: 'Comida', note: 'Menú', date: `${ym}-05` });
    const listAfterSecond = service.add({
      amount: 25.5,
      category: 'Transporte',
      date: `${ym}-10`,
    });
    const totalBeforeDelete = service.getMonthlyTotal(listAfterSecond);
    const listAfterDelete = service.remove(listAfterSecond[0].id);
    const totalAfterDelete = service.getMonthlyTotal(listAfterDelete);

    // Assert
    expect(listAfterSecond).toHaveLength(2);
    expect(listAfterSecond[0].amount).toBe(25.5);
    expect(totalBeforeDelete).toBe(35.5);
    expect(listAfterDelete).toHaveLength(1);
    expect(totalAfterDelete).toBe(10);
  });

  it('should fall back to an empty list when localStorage contains corrupted JSON', () => {
    // Arrange
    localStorage.setItem('gastos_v1', '{invalid-json');
    const service = new ExpenseService(new LocalStorageExpenseRepository());

    // Act
    const expenses = service.list();

    // Assert
    expect(expenses).toEqual([]);
  });
});
