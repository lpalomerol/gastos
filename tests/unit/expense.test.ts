import { describe, expect, it } from 'vitest';
import {
  calculateMonthlyTotal,
  createExpense,
  sortExpensesByDateDesc,
  type Expense,
  type NewExpenseInput,
} from '../../src/domain/expense';

describe('domain/expense (unit)', () => {
  it('should create an expense rounding amount to 2 decimals, trimming note, and defaulting type to Diario', () => {
    // Arrange
    const input: NewExpenseInput = {
      amount: 12.345,
      category: 'Comida',
      note: '  Café  ',
      date: '2026-12-18',
    };

    // Act
    const expense = createExpense(input, 'id-1', 1000);

    // Assert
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

  it('should throw an error when amount is zero, negative, or NaN', () => {
    // Arrange
    const zeroInput: NewExpenseInput = { amount: 0, category: 'Otros', date: '2026-12-18' };
    const negativeInput: NewExpenseInput = { amount: -5, category: 'Otros', date: '2026-12-18' };
    const nanInput: NewExpenseInput = { amount: Number.NaN, category: 'Otros', date: '2026-12-18' };

    // Act & Assert
    expect(() => createExpense(zeroInput, 'id-1')).toThrow();
    expect(() => createExpense(negativeInput, 'id-2')).toThrow();
    expect(() => createExpense(nanInput, 'id-3')).toThrow();
  });

  it('should sort expenses by date descending, then createdAt descending', () => {
    // Arrange
    const expenses: Expense[] = [
      { id: '1', amount: 10, category: 'Comida', date: '2026-12-01', createdAt: 100 },
      { id: '2', amount: 20, category: 'Ocio', date: '2026-12-18', createdAt: 100 },
      { id: '3', amount: 30, category: 'Hogar', date: '2026-12-18', createdAt: 200 },
    ];

    // Act
    const sorted = sortExpensesByDateDesc(expenses);

    // Assert
    expect(sorted.map((e) => e.id)).toEqual(['3', '2', '1']);
  });

  it('should calculate monthly total only for the reference month', () => {
    // Arrange
    const expenses: Expense[] = [
      { id: '1', amount: 15.5, category: 'Comida', date: '2026-12-01', createdAt: 1 },
      { id: '2', amount: 4.5, category: 'Ocio', date: '2026-12-18', createdAt: 2 },
      { id: '3', amount: 100, category: 'Hogar', date: '2026-11-30', createdAt: 3 },
    ];
    const referenceDate = new Date('2026-12-18T12:00:00');

    // Act
    const total = calculateMonthlyTotal(expenses, referenceDate);

    // Assert
    expect(total).toBe(20);
  });
});
