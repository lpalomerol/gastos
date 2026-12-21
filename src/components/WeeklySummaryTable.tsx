import { Fragment, useState } from 'react';
import type { WeeklySummary } from '../domain/expense';

interface WeeklySummaryTableProps {
  summaries: WeeklySummary[];
}

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export function WeeklySummaryTable({ summaries }: WeeklySummaryTableProps) {
  const [expandedWeekStart, setExpandedWeekStart] = useState<string | null>(null);

  if (summaries.length === 0) {
    return null;
  }

  const toggleWeek = (weekStart: string) => {
    setExpandedWeekStart((prev) => (prev === weekStart ? null : weekStart));
  };

  return (
    <section className="card weekly-summary" aria-label="Resumen semanal de gastos">
      <h2 className="weekly-summary-title">Resumen por semanas</h2>
      <table className="weekly-summary-table">
        <thead>
          <tr>
            <th>Semana</th>
            <th className="align-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {summaries.map((week) => {
            const isExpanded = expandedWeekStart === week.weekStart;
            return (
              <Fragment key={week.weekStart}>
                <tr
                  className="weekly-summary-row"
                  aria-expanded={isExpanded}
                  onClick={() => toggleWeek(week.weekStart)}
                >
                  <td>
                    <span className="weekly-summary-chevron" aria-hidden="true">
                      {isExpanded ? '▾' : '▸'}
                    </span>
                    {week.label}
                  </td>
                  <td className="align-right">{currencyFormatter.format(week.total)}</td>
                </tr>
                {isExpanded && (
                  <tr className="weekly-summary-details">
                    <td colSpan={2}>
                      <ul className="weekly-summary-expense-list">
                        {week.expenses.map((expense) => (
                          <li key={expense.id} className="weekly-summary-expense-item">
                            <span>
                              {expense.category} · {expense.date}
                              {expense.note ? ` · ${expense.note}` : ''}
                            </span>
                            <span>{currencyFormatter.format(expense.amount)}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
