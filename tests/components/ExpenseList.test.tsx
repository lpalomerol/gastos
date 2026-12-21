import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ExpenseList } from '../../src/components/ExpenseList';
import type { Expense } from '../../src/domain/expense';

describe('ExpenseList', () => {
  it('renders empty state when there are no expenses', () => {
    render(<ExpenseList expenses={[]} onDelete={vi.fn()} />);
    expect(screen.getByText(/Aún no hay gastos registrados/i)).toBeTruthy();
  });

  it('shows only current and previous week in the main list', () => {
    const expenses: Expense[] = [
      {
        id: '1',
        amount: 10,
        category: 'Comida',
        type: 'Diario',
        date: '2026-12-01', // older week
        createdAt: 1000,
      },
      {
        id: '2',
        amount: 20,
        category: 'Ocio',
        type: 'Diario',
        date: '2026-12-20', // current week (2026-12-14 - 2026-12-20)
        createdAt: 2000,
      },
    ];

    render(<ExpenseList expenses={expenses} onDelete={vi.fn()} />);
    expect(screen.getByText('14/12 - 20/12')).toBeTruthy();
    expect(screen.queryByText('30/11 - 06/12')).toBeNull();
  });

  it('allows editing an expense inline and canceling', () => {
    const onUpdate = vi.fn();
    const expenses: Expense[] = [
      {
        id: '1',
        amount: 10,
        category: 'Comida en casa',
        type: 'Diario',
        date: '2026-12-20',
        note: 'Pan',
        createdAt: 1000,
      },
    ];

    render(<ExpenseList expenses={expenses} onDelete={vi.fn()} onUpdate={onUpdate} />);
    fireEvent.click(screen.getByRole('button', { name: 'Editar gasto de 10 €' }));

    const amountInput = screen.getByLabelText('Editar importe') as HTMLInputElement;
    fireEvent.change(amountInput, { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));
    expect(onUpdate).not.toHaveBeenCalled();

    fireEvent.change(amountInput, { target: { value: '12.5' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));
    expect(onUpdate).toHaveBeenCalledWith('1', {
      amount: 12.5,
      type: 'Diario',
      category: 'Comida en casa',
      date: '2026-12-20',
      note: 'Pan',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Editar gasto de 10 €' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByLabelText('Editar importe')).toBeNull();
  });
});
