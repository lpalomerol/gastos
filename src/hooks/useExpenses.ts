import { useEffect, useMemo, useState } from 'react';
import type { Expense, NewExpenseInput } from '../types/expense';

const STORAGE_KEY = 'gastos_v1';

function loadExpenses(): Expense[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Ignore storage quota errors silently in MVP
    }
  }, [expenses]);

  const addExpense = (input: NewExpenseInput) => {
    const newExpense: Expense = {
      id: generateId(),
      amount: input.amount,
      category: input.category,
      note: input.note?.trim() || undefined,
      date: input.date,
      createdAt: Date.now(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const sortedExpenses = useMemo(() => {
    return [...expenses].sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.createdAt - a.createdAt;
    });
  }, [expenses]);

  const currentMonthTotal = useMemo(() => {
    const now = new Date();
    const yearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    return expenses
      .filter((e) => e.date.startsWith(yearMonth))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  return {
    expenses: sortedExpenses,
    currentMonthTotal,
    addExpense,
    deleteExpense,
  };
}
