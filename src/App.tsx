import { useState } from 'react';
import './App.css';
import {
  downloadExpensesCsv,
  filterExpensesByScope,
  type ExportScope,
} from './application/exportExpensesCsv';
import { getCurrentWeekRangeLabel, getMonthName } from './domain/expense';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { WeeklySummaryTable } from './components/WeeklySummaryTable';
import { useExpenses } from './hooks/useExpenses';

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

function App() {
  const {
    expenses,
    currentMonthTotal,
    currentWeekTotal,
    weeklySummaries,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useExpenses();
  const [activeTab, setActiveTab] = useState<'list' | 'summary'>('list');
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [exportScope, setExportScope] = useState<ExportScope>('all');
  const weekRangeLabel = getCurrentWeekRangeLabel();
  const monthName = getMonthName();

  const handleConfirmExport = () => {
    downloadExpensesCsv(filterExpensesByScope(expenses, exportScope));
    setIsExportMenuOpen(false);
  };

  return (
    <main className="app">
      <header className="header">
        <h1>Gastos</h1>
        <div className="header-totals">
          <div className="monthly-total">
            <span className="label">Esta semana ({weekRangeLabel})</span>
            <span className="value">{currencyFormatter.format(currentWeekTotal)}</span>
          </div>
          <div className="monthly-total">
            <span className="label">{monthName}</span>
            <span className="value">{currencyFormatter.format(currentMonthTotal)}</span>
          </div>
        </div>
      </header>

      <ExpenseForm onAdd={addExpense} />

      <div className="tabs" role="tablist" aria-label="Vistas de gastos">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'list'}
          className={`tab-btn${activeTab === 'list' ? ' active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          Lista de gastos
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'summary'}
          className={`tab-btn${activeTab === 'summary' ? ' active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          Resumen por semanas
        </button>
        <div className="export-menu-wrapper">
          <button
            type="button"
            className="btn-export"
            aria-label="Exportar gastos a CSV"
            aria-expanded={isExportMenuOpen}
            title="Exportar a CSV"
            disabled={expenses.length === 0}
            onClick={() => setIsExportMenuOpen((prev) => !prev)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>

          {isExportMenuOpen && (
            <div className="export-dropdown" role="dialog" aria-label="Opciones de exportación">
              <label className="export-option">
                <input
                  type="radio"
                  name="export-scope"
                  value="week"
                  checked={exportScope === 'week'}
                  onChange={() => setExportScope('week')}
                />
                Semana actual
              </label>
              <label className="export-option">
                <input
                  type="radio"
                  name="export-scope"
                  value="month"
                  checked={exportScope === 'month'}
                  onChange={() => setExportScope('month')}
                />
                Mes actual
              </label>
              <label className="export-option">
                <input
                  type="radio"
                  name="export-scope"
                  value="all"
                  checked={exportScope === 'all'}
                  onChange={() => setExportScope('all')}
                />
                Todos los gastos
              </label>
              <button
                type="button"
                className="btn-export-confirm"
                onClick={handleConfirmExport}
              >
                Aceptar
              </button>
            </div>
          )}
        </div>
      </div>

      {activeTab === 'list' ? (
        <ExpenseList expenses={expenses} onDelete={deleteExpense} onUpdate={updateExpense} />
      ) : (
        <WeeklySummaryTable summaries={weeklySummaries} />
      )}

      <footer className="app-footer">
        <p>Open Source (MIT) · © 2026 lpalomerol</p>
      </footer>
    </main>
  );
}

export default App;
