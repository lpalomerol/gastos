# Proposal

## Why

The app currently tracks the total for the current calendar month ("Este mes") and renders a flat chronological list of expenses. For day-to-day personal finance control, users want to see their expenses organized by weeks instead of months, and have a global weekly summary table to compare spending across weeks without needing charts yet.

## What Changes

- **Weekly expense view & total**: Replace the current-month total in the header with the current-week total ("Esta semana", Monday to Sunday) and group the expense list by week.
- **Global weekly summary table**: Add a summary table listing all weeks with recorded expenses (e.g., week range and total amount), without charts or figures.

## Capabilities

### New Capabilities
- `weekly-summary`: Displays a global summary table of total expenses grouped by calendar week (Monday–Sunday), ordered from most recent to oldest, with no charts/figures.

### Modified Capabilities
- `expense-list`: Updates the header total from current month to current week ("Esta semana") and groups/displays expenses by week.

## Impact

- **Domain (`src/domain/expense.ts`)**: Add pure helpers for ISO/calendar week calculation (Monday–Sunday), current-week total, and weekly grouping/aggregation.
- **Hooks (`src/hooks/useExpenses.ts`)**: Expose `currentWeekTotal` and weekly grouped/summary data.
- **UI (`src/App.tsx`, `src/components/ExpenseList.tsx`, new `src/components/WeeklySummaryTable.tsx`, `src/App.css`)**: Update header label/value, group list by week, and render the weekly summary table.
- **Tests**: Unit tests for week helpers, component tests for `WeeklySummaryTable` and updated `ExpenseList` / `App`.
