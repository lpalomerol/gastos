import type { Expense } from '../domain/expense';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="card empty-state">
        Aún no hay gastos registrados. Añade el primero arriba.
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-item">
          <div className="expense-info">
            <span className="expense-category">{expense.category}</span>
            <span className="expense-meta">
              {expense.date}
              {expense.note ? ` · ${expense.note}` : ''}
            </span>
          </div>

          <div className="expense-right">
            <span className="expense-amount">
              {currencyFormatter.format(expense.amount)}
            </span>
            <button
              type="button"
              className="btn-delete"
              aria-label={`Eliminar gasto de ${expense.amount} €`}
              onClick={() => onDelete(expense.id)}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
