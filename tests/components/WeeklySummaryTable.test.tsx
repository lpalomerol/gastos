import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WeeklySummaryTable } from '../../src/components/WeeklySummaryTable';
import type { WeeklySummary } from '../../src/domain/expense';

describe('WeeklySummaryTable', () => {
  it('renders nothing when there are no summaries', () => {
    const { container } = render(<WeeklySummaryTable summaries={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders weekly summary rows and expands/collapses week expenses on click', () => {
    const summaries: WeeklySummary[] = [
      {
        weekStart: '2026-12-14',
        label: '14/12 - 20/12',
        total: 42.5,
        expenses: [
          {
            id: '1',
            amount: 42.5,
            category: 'Comida en casa',
            type: 'Diario',
            date: '2026-12-15',
            note: 'Supermercado',
            createdAt: 1000,
          },
        ],
      },
      {
        weekStart: '2026-12-07',
        label: '07/12 - 13/12',
        total: 10,
        expenses: [],
      },
    ];

    render(<WeeklySummaryTable summaries={summaries} />);
    expect(screen.getByText('Resumen por semanas')).toBeTruthy();
    expect(screen.queryByText(/Supermercado/)).toBeNull();

    fireEvent.click(screen.getByText('14/12 - 20/12'));
    expect(screen.getByText(/Supermercado/)).toBeTruthy();

    fireEvent.click(screen.getByText('14/12 - 20/12'));
    expect(screen.queryByText(/Supermercado/)).toBeNull();
  });
});
