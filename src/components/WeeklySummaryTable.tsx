import type { WeeklySummary } from '../domain/expense';

interface WeeklySummaryTableProps {
  summaries: WeeklySummary[];
}

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export function WeeklySummaryTable({ summaries }: WeeklySummaryTableProps) {
  if (summaries.length === 0) {
    return null;
  }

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
          {summaries.map((week) => (
            <tr key={week.weekStart}>
              <td>{week.label}</td>
              <td className="align-right">{currencyFormatter.format(week.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
