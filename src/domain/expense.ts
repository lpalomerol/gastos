export const EXPENSE_TYPES = ['Diario', 'Fijo', 'Eventual'] as const;

export type ExpenseType = (typeof EXPENSE_TYPES)[number];

export const CATEGORIES_BY_TYPE: Record<ExpenseType, readonly string[]> = {
  Fijo: ['Casa', 'Suministros', 'Suscripciones'],
  Diario: [
    'Comida en casa',
    'Comida fuera',
    'Ocio',
    'Salud & Higiene',
    'Hogar',
    'Gasolina',
    'Transporte',
    'Otros',
  ],
  Eventual: [
    'Regalos',
    'Viajes o Vacaciones',
    'Formación',
    'Compras grandes',
    'Hogar',
    'Otros',
  ],
};

export type ExpenseCategory = string;

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  type?: ExpenseType;
  note?: string;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export interface NewExpenseInput {
  amount: number;
  category: ExpenseCategory;
  type?: ExpenseType;
  note?: string;
  date: string;
}

export function createExpense(input: NewExpenseInput, id: string, createdAt: number = Date.now()): Expense {
  if (Number.isNaN(input.amount) || input.amount <= 0) {
    throw new Error('Expense amount must be a positive number.');
  }

  return {
    id,
    amount: Math.round(input.amount * 100) / 100,
    category: input.category,
    type: input.type ?? 'Diario',
    note: input.note?.trim() || undefined,
    date: input.date,
    createdAt,
  };
}

export function sortExpensesByDateDesc(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.createdAt - a.createdAt;
  });
}

export function calculateMonthlyTotal(expenses: Expense[], referenceDate: Date = new Date()): number {
  const yearMonth = `${referenceDate.getFullYear()}-${String(referenceDate.getMonth() + 1).padStart(2, '0')}`;
  return expenses
    .filter((e) => e.date.startsWith(yearMonth))
    .reduce((sum, e) => sum + e.amount, 0);
}
