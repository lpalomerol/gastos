import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as exportModule from '../../src/application/exportExpensesCsv';
import App from '../../src/App';

describe('App (functional)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('should show empty state and validate invalid amount submission', () => {
    // Arrange
    render(<App />);
    const submitBtn = screen.getByRole('button', { name: /Añadir gasto/i });

    // Act
    fireEvent.click(submitBtn);

    // Assert
    expect(screen.getByText(/Aún no hay gastos registrados/i)).toBeInTheDocument();
    expect(screen.getByText(/Introduce un importe válido/i)).toBeInTheDocument();
  });

  it('should add a Diario expense by default and show (D) badge', () => {
    // Arrange
    render(<App />);
    const amountInput = screen.getByLabelText('Importe');
    const noteInput = screen.getByLabelText('Nota');
    const submitBtn = screen.getByRole('button', { name: /Añadir gasto/i });

    // Act
    expect(screen.getByRole('button', { name: 'Diario' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.change(amountInput, { target: { value: '14.50' } });
    fireEvent.change(noteInput, { target: { value: 'Almuerzo' } });
    fireEvent.click(submitBtn);

    // Assert
    expect(screen.queryByText(/Aún no hay gastos registrados/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Almuerzo/)).toBeInTheDocument();
    expect(screen.getByText('(D)')).toBeInTheDocument();
    expect(screen.getAllByText(/14,50\s?€/)).toHaveLength(3);

    fireEvent.click(screen.getByRole('tab', { name: 'Resumen por semanas' }));
    expect(screen.getByRole('table')).toBeInTheDocument();
    const exportBtn = screen.getByRole('button', { name: 'Exportar gastos a CSV' });
    expect(exportBtn).toBeEnabled();

    fireEvent.click(exportBtn);
    expect(screen.getByRole('radio', { name: 'Semana actual' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Mes actual' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Todos los gastos' })).toBeChecked();

    const downloadSpy = vi.spyOn(exportModule, 'downloadExpensesCsv').mockImplementation(() => {});
    fireEvent.click(screen.getByRole('radio', { name: 'Semana actual' }));
    expect(screen.getByRole('radio', { name: 'Semana actual' })).toBeChecked();
    fireEvent.click(screen.getByRole('button', { name: 'Aceptar' }));
    expect(downloadSpy).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog', { name: 'Opciones de exportación' })).not.toBeInTheDocument();
    downloadSpy.mockRestore();
  });

  it('should auto-select Fijo type when choosing Casa category and reset to Diario on submit', () => {
    // Arrange
    render(<App />);
    const amountInput = screen.getByLabelText('Importe');
    const categorySelect = screen.getByLabelText('Categoría') as HTMLSelectElement;
    const submitBtn = screen.getByRole('button', { name: /Añadir gasto/i });

    // Act
    fireEvent.change(categorySelect, { target: { value: 'Casa' } });
    const isFijoPressed = screen.getByRole('button', { name: 'Fijo' }).getAttribute('aria-pressed');
    fireEvent.change(amountInput, { target: { value: '50' } });
    fireEvent.click(submitBtn);

    // Assert
    expect(isFijoPressed).toBe('true');
    expect(screen.getByText('(F)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Diario' })).toHaveAttribute('aria-pressed', 'true');
    expect(categorySelect.value).toBe('Comida en casa');
  });

  it('should auto-select Eventual for Regalos and Diario for Ocio', () => {
    // Arrange
    render(<App />);
    const categorySelect = screen.getByLabelText('Categoría') as HTMLSelectElement;

    // Act
    fireEvent.change(categorySelect, { target: { value: 'Regalos' } });
    const isEventualPressed = screen.getByRole('button', { name: 'Eventual' }).getAttribute('aria-pressed');
    fireEvent.change(categorySelect, { target: { value: 'Ocio' } });
    const isDiarioPressed = screen.getByRole('button', { name: 'Diario' }).getAttribute('aria-pressed');

    // Assert
    expect(isEventualPressed).toBe('true');
    expect(isDiarioPressed).toBe('true');
  });

  it('should remove an expense when clicking delete', () => {
    // Arrange
    render(<App />);
    fireEvent.change(screen.getByLabelText('Importe'), { target: { value: '20' } });
    fireEvent.click(screen.getByRole('button', { name: /Añadir gasto/i }));

    // Act
    fireEvent.click(screen.getByRole('button', { name: /Eliminar gasto/i }));

    // Assert
    expect(screen.getByText(/Aún no hay gastos registrados/i)).toBeInTheDocument();
  });

  it('should display open source and copyright footer', () => {
    render(<App />);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(/Open Source \(MIT\)/i);
    expect(footer).toHaveTextContent(/© 2026 lpalomerol/i);
  });
});
