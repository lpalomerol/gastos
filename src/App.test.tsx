import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('App (functional)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('allows adding an expense, updates monthly total, and allows deleting it', () => {
    render(<App />);

    expect(
      screen.getByText(/Aún no hay gastos registrados/i),
    ).toBeInTheDocument();

    const amountInput = screen.getByLabelText('Importe');
    const noteInput = screen.getByLabelText('Nota');
    const submitBtn = screen.getByRole('button', { name: /Añadir gasto/i });

    // Invalid submit shows error
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Introduce un importe válido/i)).toBeInTheDocument();

    // Valid submit (Diario pre-selected by default)
    expect(screen.getByRole('button', { name: 'Diario' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.change(amountInput, { target: { value: '14.50' } });
    fireEvent.change(noteInput, { target: { value: 'Almuerzo' } });
    fireEvent.click(submitBtn);

    expect(screen.queryByText(/Aún no hay gastos registrados/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Almuerzo/)).toBeInTheDocument();
    expect(screen.getByText('(D)')).toBeInTheDocument();
    expect(screen.getAllByText(/14,50\s?€/)).toHaveLength(2); // header total + item

    // Select Fijo and submit another expense
    fireEvent.click(screen.getByRole('button', { name: 'Fijo' }));
    fireEvent.change(amountInput, { target: { value: '50' } });
    fireEvent.click(submitBtn);
    expect(screen.getByText('(F)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Diario' })).toHaveAttribute('aria-pressed', 'true');

    // Delete expenses
    const deleteBtns = screen.getAllByRole('button', { name: /Eliminar gasto/i });
    fireEvent.click(deleteBtns[0]);
    fireEvent.click(screen.getByRole('button', { name: /Eliminar gasto/i }));

    expect(
      screen.getByText(/Aún no hay gastos registrados/i),
    ).toBeInTheDocument();
  });
});
