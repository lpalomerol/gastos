import { describe, expect, it } from 'vitest';
import {
  calculateMonthlyTotal,
  calculateWeeklyTotal,
  createExpense,
  getCurrentWeekRangeLabel,
  getMonthName,
  getWeekRangeLabel,
  getWeekStartDate,
  sortExpensesByDateDesc,
  summarizeExpensesByWeek,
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

  it('should compute Monday week start and range label for Monday and Sunday', () => {
    // 2026-12-20 is Sunday; its Monday is 2026-12-14
    expect(getWeekStartDate('2026-12-20')).toBe('2026-12-14');
    expect(getWeekStartDate('2026-12-14')).toBe('2026-12-14');
    expect(getWeekRangeLabel('2026-12-14')).toBe('14/12 - 20/12');
  });

  it('should calculate weekly total only for the reference week', () => {
    const expenses: Expense[] = [
      { id: '1', amount: 12, category: 'Comida', date: '2026-12-14', createdAt: 1 },
      { id: '2', amount: 8, category: 'Ocio', date: '2026-12-20', createdAt: 2 },
      { id: '3', amount: 50, category: 'Hogar', date: '2026-12-13', createdAt: 3 },
    ];
    const referenceDate = new Date(2026, 11, 20); // 2026-12-20 (Sunday)

    expect(calculateWeeklyTotal(expenses, referenceDate)).toBe(20);
  });

  it('should summarize expenses by week ordered from most recent to oldest', () => {
    const expenses: Expense[] = [
      { id: '1', amount: 10, category: 'Comida', date: '2026-12-10', createdAt: 1 },
      { id: '2', amount: 25, category: 'Ocio', date: '2026-12-15', createdAt: 2 },
      { id: '3', amount: 15, category: 'Hogar', date: '2026-12-20', createdAt: 3 },
    ];

    const summaries = summarizeExpensesByWeek(expenses);
    expect(summaries).toHaveLength(2);
    expect(summaries[0].weekStart).toBe('2026-12-14');
    expect(summaries[0].label).toBe('14/12 - 20/12');
    expect(summaries[0].total).toBe(40);
    expect(summaries[0].expenses.map((e) => e.id)).toEqual(['3', '2']);
    expect(summaries[1].weekStart).toBe('2026-12-07');
    expect(summaries[1].total).toBe(10);
  });

  it('should format current week range label and Spanish month name', () => {
    const referenceDate = new Date(2026, 11, 20); // 2026-12-20
    expect(getCurrentWeekRangeLabel(referenceDate)).toBe('14/12 - 20/12');
    expect(getMonthName(referenceDate)).toBe('Diciembre');
  });
});
