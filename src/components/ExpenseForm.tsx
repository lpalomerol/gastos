import { useState, type FormEvent } from 'react';
import {
  CATEGORIES_BY_TYPE,
  EXPENSE_TYPES,
  type ExpenseCategory,
  type ExpenseType,
  type NewExpenseInput,
} from '../domain/expense';

interface ExpenseFormProps {
  onAdd: (input: NewExpenseInput) => void;
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<ExpenseType>('Diario');
  const [category, setCategory] = useState<ExpenseCategory>(CATEGORIES_BY_TYPE.Diario[0]);
  const [note, setNote] = useState('');
  const [date, setDate] = useState(getTodayISO);
  const [error, setError] = useState('');

  const allCategories = Array.from(
    new Set([
      ...CATEGORIES_BY_TYPE.Diario,
      ...CATEGORIES_BY_TYPE.Fijo,
      ...CATEGORIES_BY_TYPE.Eventual,
    ]),
  );

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    if (CATEGORIES_BY_TYPE.Fijo.includes(nextCategory)) {
      setType('Fijo');
    } else if (CATEGORIES_BY_TYPE.Eventual.includes(nextCategory) && !CATEGORIES_BY_TYPE.Diario.includes(nextCategory)) {
      setType('Eventual');
    } else if (CATEGORIES_BY_TYPE.Diario.includes(nextCategory)) {
      setType('Diario');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('Introduce un importe válido mayor que 0.');
      return;
    }

    setError('');
    onAdd({
      amount: Math.round(numericAmount * 100) / 100,
      category,
      type,
      note,
      date: date || getTodayISO(),
    });

    setAmount('');
    setType('Diario');
    setCategory(CATEGORIES_BY_TYPE.Diario[0]);
    setNote('');
  };

  return (
    <form className="card expense-form" onSubmit={handleSubmit} noValidate>
      <input
        className="input input-amount"
        type="number"
        inputMode="decimal"
        step="0.01"
        min="0.01"
        placeholder="0.00 €"
        aria-label="Importe"
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
          if (error) setError('');
        }}
      />

      <div className="form-row">
        <select
          className="select"
          aria-label="Categoría"
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          {allCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          className="input"
          type="date"
          aria-label="Fecha"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="type-selector" role="group" aria-label="Tipo de gasto">
        {EXPENSE_TYPES.map((expenseType) => (
          <button
            key={expenseType}
            type="button"
            className={`type-btn${type === expenseType ? ' active' : ''}`}
            aria-pressed={type === expenseType}
            onClick={() => setType(expenseType)}
          >
            {expenseType}
          </button>
        ))}
      </div>

      <input
        className="input"
        type="text"
        placeholder="Nota opcional (ej. Café)"
        aria-label="Nota"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      {error && <p className="error-text">{error}</p>}

      <button className="btn-submit" type="submit">
        Añadir gasto
      </button>
    </form>
  );
}
