# Proposal

## Why

The header currently shows only the current week's total ("Esta semana") without indicating the week's date range, and users also want to see the current month's total alongside its month name (e.g., "Diciembre"). Showing both the week (with its date range) and the month (with its month name) gives immediate context on both short-term and monthly spending.

## What Changes

- **Header summary**: Display both the current week total with its date range (e.g., `Esta semana (14/12 - 20/12)`) and the current month total with its month name (e.g., `Diciembre`).
- **Weekly summary tab**: Keep the global weekly summary table showing each week's date range.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `expense-list`: Updates the header summary to display both the current week total (with its date range) and the current month total (with the current month's name).

## Impact

- **Domain (`src/domain/expense.ts`)**: Reuse `getWeekStartDate`, `getWeekRangeLabel`, `calculateWeeklyTotal`, `calculateMonthlyTotal`, and add a helper for the Spanish month name (e.g., `getMonthName(date)`).
- **UI (`src/App.tsx`, `src/App.css`)**: Render both weekly and monthly totals in the header with their respective range/month labels.
- **Tests**: Unit tests for month name helper and functional tests in `tests/functional/app.test.tsx`.
