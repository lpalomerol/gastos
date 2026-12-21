# Proposal

## Why

As expenses accumulate over time, showing all historical weeks in the main "Lista de gastos" tab makes the home screen long and noisy. Keeping only the current week and the previous week on the main list, while letting users click any week row in "Resumen por semanas" to expand and inspect its expenses, keeps the daily view focused without losing access to older records.

## What Changes

- **Main list (`ExpenseList`)**: Filter the displayed week groups to only the current week and the immediately preceding week (hiding older weeks from the main list).
- **Weekly summary (`WeeklySummaryTable`)**: Make each week row clickable/expandable to show or hide the list of expenses belonging to that week.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `expense-list`: Restricts the main expense list to only the current calendar week and the previous calendar week.
- `weekly-summary`: Makes each week row in the summary table expandable on click/tap to reveal that week's expenses.

## Impact

- **UI (`src/components/ExpenseList.tsx`, `src/components/WeeklySummaryTable.tsx`, `src/App.css`)**:
  - `ExpenseList.tsx`: Filter `summarizeExpensesByWeek(expenses)` to current week + previous week.
  - `WeeklySummaryTable.tsx`: Track expanded week(s) state (`expandedWeekStart`) and render the week's expenses inline when expanded.
- **Tests**: Update `tests/components/ExpenseList.test.tsx` and `tests/components/WeeklySummaryTable.test.tsx`.
