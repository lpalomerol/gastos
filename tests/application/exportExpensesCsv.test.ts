import { describe, expect, it } from 'vitest';
import {
  buildExportFilename,
  filterExpensesByScope,
  serializeExpensesToCsv,
} from '../../src/application/exportExpensesCsv';
import type { Expense } from '../../src/domain/expense';

describe('exportExpensesCsv', () => {
  it('serializes empty list with UTF-8 BOM and header only', () => {
    const csv = serializeExpensesToCsv([]);
    expect(csv).toBe('\uFEFFFecha,Tipo,Categoría,Importe,Nota');
  });

  it('serializes expenses ordered from most recent to oldest', () => {
    const expenses: Expense[] = [
      {
        id: '1',
        date: '2026-12-18',
        type: 'Diario',
        category: 'Comida fuera',
        amount: 12.5,
        note: 'Menú',
        createdAt: 1000,
      },
      {
        id: '2',
        date: '2026-12-20',
        type: 'Fijo',
        category: 'Casa',
        amount: 800,
        createdAt: 2000,
      },
    ];

    const csv = serializeExpensesToCsv(expenses);
    const lines = csv.replace('\uFEFF', '').split('\r\n');

    expect(lines).toEqual([
      'Fecha,Tipo,Categoría,Importe,Nota',
      '2026-12-20,Fijo,Casa,800.00,',
      '2026-12-18,Diario,Comida fuera,12.50,Menú',
    ]);
  });

  it('defaults missing type to Diario and escapes commas, quotes, and newlines', () => {
    const expenses: Expense[] = [
      {
        id: '1',
        date: '2026-12-20',
        category: 'Salud & Higiene, Otros',
        amount: 25.3,
        note: 'Compra "urgente"\nen farmacia',
        createdAt: 1000,
      },
    ];

    const csv = serializeExpensesToCsv(expenses);
    const lines = csv.replace('\uFEFF', '').split('\r\n');

    expect(lines[0]).toBe('Fecha,Tipo,Categoría,Importe,Nota');
    expect(lines[1]).toBe('2026-12-20,Diario,"Salud & Higiene, Otros",25.30,"Compra ""urgente""\nen farmacia"');
  });

  it('builds filename with YYYY-MM-DD format', () => {
    const date = new Date(2026, 11, 5); // 2026-12-05
    expect(buildExportFilename(date)).toBe('gastos-2026-12-05.csv');
  });

  it('filters expenses by week, month, and all scopes', () => {
    const expenses: Expense[] = [
      { id: '1', date: '2026-12-20', category: 'Ocio', amount: 10, createdAt: 1 }, // current week & month
      { id: '2', date: '2026-12-02', category: 'Casa', amount: 50, createdAt: 2 }, // current month, older week
      { id: '3', date: '2026-11-25', category: 'Otros', amount: 20, createdAt: 3 }, // older month
    ];
    const ref = new Date(2026, 11, 20); // 2026-12-20

    expect(filterExpensesByScope(expenses, 'week', ref).map((e) => e.id)).toEqual(['1']);
    expect(filterExpensesByScope(expenses, 'month', ref).map((e) => e.id)).toEqual(['1', '2']);
    expect(filterExpensesByScope(expenses, 'all', ref).map((e) => e.id)).toEqual(['1', '2', '3']);
  });
});
