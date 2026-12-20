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

export interface WeeklySummary {
  weekStart: string; // YYYY-MM-DD (Monday)
  label: string; // DD/MM - DD/MM
  total: number;
  expenses: Expense[];
}

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getWeekStartDate(dateStr: string): string {
  const date = parseLocalDate(dateStr);
  const dayOfWeek = date.getDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  date.setDate(date.getDate() + diffToMonday);
  return formatLocalDate(date);
}

export function getWeekRangeLabel(weekStartStr: string): string {
  const start = parseLocalDate(weekStartStr);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const fmt = (d: Date) =>
    `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  return `${fmt(start)} - ${fmt(end)}`;
}

export function calculateWeeklyTotal(expenses: Expense[], referenceDate: Date = new Date()): number {
  const currentWeekStart = getWeekStartDate(formatLocalDate(referenceDate));
  return expenses
    .filter((e) => getWeekStartDate(e.date) === currentWeekStart)
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getCurrentWeekRangeLabel(referenceDate: Date = new Date()): string {
  return getWeekRangeLabel(getWeekStartDate(formatLocalDate(referenceDate)));
}

export function getMonthName(referenceDate: Date = new Date()): string {
  const name = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(referenceDate);
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function summarizeExpensesByWeek(expenses: Expense[]): WeeklySummary[] {
  const sorted = sortExpensesByDateDesc(expenses);
  const groups = new Map<string, Expense[]>();

  for (const expense of sorted) {
    const weekStart = getWeekStartDate(expense.date);
    const list = groups.get(weekStart);
    if (list) {
      list.push(expense);
    } else {
      groups.set(weekStart, [expense]);
    }
  }

  return Array.from(groups.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([weekStart, weekExpenses]) => ({
      weekStart,
      label: getWeekRangeLabel(weekStart),
      total: weekExpenses.reduce((sum, e) => sum + e.amount, 0),
      expenses: weekExpenses,
    }));
}
