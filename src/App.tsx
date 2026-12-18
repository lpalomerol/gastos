import './App.css';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { useExpenses } from './hooks/useExpenses';

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

function App() {
  const { expenses, currentMonthTotal, addExpense, deleteExpense } = useExpenses();

  return (
    <main className="app">
      <header className="header">
        <h1>Gastos</h1>
        <div className="monthly-total">
          <span className="label">Este mes</span>
          <span className="value">{currencyFormatter.format(currentMonthTotal)}</span>
        </div>
      </header>

      <ExpenseForm onAdd={addExpense} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </main>
  );
}

export default App;
