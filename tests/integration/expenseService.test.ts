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

  it('should update an existing expense while preserving id and createdAt', () => {
    const service = new ExpenseService(new LocalStorageExpenseRepository());
    const [created] = service.add({
      amount: 10,
      category: 'Ocio',
      type: 'Diario',
      date: '2026-12-20',
      note: 'Cine',
    });

    const updated = service.update(created.id, {
      amount: 18.5,
      category: 'Casa',
      type: 'Fijo',
      date: '2026-12-19',
      note: 'Luz',
    });

    expect(updated).toHaveLength(1);
    expect(updated[0].id).toBe(created.id);
    expect(updated[0].createdAt).toBe(created.createdAt);
    expect(updated[0].amount).toBe(18.5);
    expect(updated[0].category).toBe('Casa');
    expect(updated[0].type).toBe('Fijo');
    expect(updated[0].note).toBe('Luz');
  });
});
