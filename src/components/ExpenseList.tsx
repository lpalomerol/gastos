import { useState } from 'react';
import {
  CATEGORIES_BY_TYPE,
  EXPENSE_TYPES,
  getWeekStartDate,
  summarizeExpensesByWeek,
  type Expense,
  type ExpenseType,
  type NewExpenseInput,
} from '../domain/expense';

const TYPE_BADGE: Record<ExpenseType, string> = {
  Diario: '(D)',
  Fijo: '(F)',
  Eventual: '(E)',
};

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onUpdate?: (id: string, input: NewExpenseInput) => void;
}

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

function getRecentWeekStarts(referenceDate: Date = new Date()): Set<string> {
  const format = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const currentWeekStart = getWeekStartDate(format(referenceDate));
  const [y, m, day] = currentWeekStart.split('-').map(Number);
  const prevMonday = new Date(y, m - 1, day - 7);
  return new Set([currentWeekStart, format(prevMonday)]);
}

export function ExpenseList({ expenses, onDelete, onUpdate }: ExpenseListProps) {
  const hasExpenses = expenses.length > 0;
  const recentWeekStarts = getRecentWeekStarts();
  const recentWeeks = summarizeExpensesByWeek(expenses).filter((week) =>
    recentWeekStarts.has(week.weekStart),
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState('');
  const [editType, setEditType] = useState<ExpenseType>('Diario');
  const [editCategory, setEditCategory] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editNote, setEditNote] = useState('');

  const startEdit = (expense: Expense) => {
    setEditingId(expense.id);
    setEditAmount(String(expense.amount));
    setEditType(expense.type ?? 'Diario');
    setEditCategory(expense.category);
    setEditDate(expense.date);
    setEditNote(expense.note ?? '');
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleTypeChange = (nextType: ExpenseType) => {
    setEditType(nextType);
    const categories = CATEGORIES_BY_TYPE[nextType];
    if (!categories.includes(editCategory)) {
      setEditCategory(categories[0]);
    }
  };

  const saveEdit = (id: string) => {
    const parsedAmount = Number(editAmount.replace(',', '.'));
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return;
    }
    onUpdate?.(id, {
      amount: parsedAmount,
      type: editType,
      category: editCategory,
      date: editDate,
      note: editNote,
    });
    setEditingId(null);
  };

  return (
    <div className="expense-list-container">
      {!hasExpenses ? (
        <div className="card empty-state">
          Aún no hay gastos registrados. Añade el primero arriba.
        </div>
      ) : recentWeeks.length === 0 ? (
        <div className="card empty-state">
          No hay gastos en la semana actual ni en la anterior. Consulta las semanas anteriores en «Resumen por semanas».
        </div>
      ) : (
        <div className="expense-list">
          {recentWeeks.map((week) => (
            <section key={week.weekStart} className="week-group">
              <h3 className="week-group-header">{week.label}</h3>
              {week.expenses.map((expense) =>
                editingId === expense.id ? (
                  <div key={expense.id} className="expense-item expense-edit-form">
                    <div className="expense-edit-row">
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        aria-label="Editar importe"
                        value={editAmount}
                        onChange={(e) => setEditAmount(e.target.value)}
                      />
                      <select
                        aria-label="Editar tipo"
                        value={editType}
                        onChange={(e) => handleTypeChange(e.target.value as ExpenseType)}
                      >
                        {EXPENSE_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="expense-edit-row">
                      <select
                        aria-label="Editar categoría"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                      >
                        {CATEGORIES_BY_TYPE[editType].map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        type="date"
                        aria-label="Editar fecha"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                      />
                    </div>
                    <input
                      type="text"
                      aria-label="Editar nota"
                      placeholder="Nota (opcional)"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                    />
                    <div className="expense-edit-actions">
                      <button
                        type="button"
                        className="btn-save-edit"
                        onClick={() => saveEdit(expense.id)}
                      >
                        Guardar
                      </button>
                      <button
                        type="button"
                        className="btn-cancel-edit"
                        onClick={cancelEdit}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div key={expense.id} className="expense-item">
                    <div className="expense-info">
                      <span className="expense-category">
                        {expense.category}
                        <span className="expense-type-badge">
                          {TYPE_BADGE[expense.type ?? 'Diario']}
                        </span>
                      </span>
                      <span className="expense-meta">
                        {expense.date}
                        {expense.note ? ` · ${expense.note}` : ''}
                      </span>
                    </div>

                    <div className="expense-right">
                      <span className="expense-amount">
                        {currencyFormatter.format(expense.amount)}
                      </span>
                      {onUpdate && (
                        <button
                          type="button"
                          className="btn-edit"
                          aria-label={`Editar gasto de ${expense.amount} €`}
                          onClick={() => startEdit(expense)}
                        >
                          ✎
                        </button>
                      )}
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
                ),
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
