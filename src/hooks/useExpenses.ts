import { useMemo, useState } from 'react';
import { ExpenseService } from '../application/expenseService';
import type { Expense, NewExpenseInput } from '../domain/expense';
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

  const currentMonthTotal = useMemo(
    () => service.getMonthlyTotal(expenses),
    [expenses, service],
  );

  return {
    expenses,
    currentMonthTotal,
    addExpense,
    deleteExpense,
  };
}
