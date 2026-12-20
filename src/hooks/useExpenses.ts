import { useMemo, useState } from 'react';
import { ExpenseService } from '../application/expenseService';
import {
  calculateWeeklyTotal,
  summarizeExpensesByWeek,
  type Expense,
  type NewExpenseInput,
} from '../domain/expense';
import { LocalStorageExpenseRepository } from '../infrastructure/localStorageExpenseRepository';

const defaultService = new ExpenseService(new LocalStorageExpenseRepository());

export function useExpenses(service: ExpenseService = defaultService) {
  const [expenses, setExpenses] = useState<Expense[]>(() => service.list());

  const addExpense = (input: NewExpenseInput) => {
    setExpenses(service.add(input));
  };

  const deleteExpense = (id: string) => {
    setExpenses(service.remove(id));
  };

  const updateExpense = (id: string, input: NewExpenseInput) => {
    setExpenses(service.update(id, input));
  };

  const currentMonthTotal = useMemo(
    () => service.getMonthlyTotal(expenses),
    [expenses, service],
  );

  const currentWeekTotal = useMemo(
    () => calculateWeeklyTotal(expenses),
    [expenses],
  );

  const weeklySummaries = useMemo(
    () => summarizeExpensesByWeek(expenses),
    [expenses],
  );

  return {
    expenses,
    currentMonthTotal,
    currentWeekTotal,
    weeklySummaries,
    addExpense,
    updateExpense,
    deleteExpense,
  };
}
