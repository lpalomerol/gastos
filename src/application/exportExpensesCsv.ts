import { getWeekStartDate, sortExpensesByDateDesc, type Expense } from '../domain/expense';

export type ExportScope = 'week' | 'month' | 'all';

export function filterExpensesByScope(
  expenses: Expense[],
  scope: ExportScope,
  referenceDate: Date = new Date(),
): Expense[] {
  if (scope === 'all') {
    return expenses;
  }
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');

  if (scope === 'month') {
    const yearMonth = `${year}-${month}`;
    return expenses.filter((e) => e.date.startsWith(yearMonth));
  }

  const currentWeekStart = getWeekStartDate(`${year}-${month}-${day}`);
  return expenses.filter((e) => getWeekStartDate(e.date) === currentWeekStart);
}

const CSV_HEADER = 'Fecha,Tipo,Categoría,Importe,Nota';
const UTF8_BOM = '\uFEFF';

function escapeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function serializeExpensesToCsv(expenses: Expense[]): string {
  const sorted = sortExpensesByDateDesc(expenses);
  const rows = sorted.map((expense) => {
    const fields = [
      expense.date,
      expense.type ?? 'Diario',
      expense.category,
      expense.amount.toFixed(2),
      expense.note ?? '',
    ];
    return fields.map(escapeCsvField).join(',');
  });

  return UTF8_BOM + [CSV_HEADER, ...rows].join('\r\n');
}

export function buildExportFilename(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `gastos-${year}-${month}-${day}.csv`;
}

export function downloadExpensesCsv(expenses: Expense[], referenceDate: Date = new Date()): void {
  const csvContent = serializeExpensesToCsv(expenses);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = buildExportFilename(referenceDate);
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
