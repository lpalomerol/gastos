# Tasks

## 1. Domain Weekly Helpers

- [x] 1.1 Add `getWeekStartDate`, `getWeekRangeLabel`, `calculateWeeklyTotal`, and `summarizeExpensesByWeek` to `src/domain/expense.ts` (using Monday–Sunday local calendar weeks); verify with unit tests in `tests/unit/expense.test.ts` covering week boundaries, Sunday/Monday edge cases, and weekly aggregation.

## 2. Hook & Header Weekly Total

- [x] 2.1 Update `src/hooks/useExpenses.ts` to expose `currentWeekTotal` and `weeklySummaries`, and update `src/App.tsx` to display `"Esta semana"` with `currentWeekTotal`; verify with functional tests in `tests/functional/app.test.tsx`.

## 3. Weekly Grouped List & Summary Table

- [x] 3.1 Update `src/components/ExpenseList.tsx` to group expenses by week with week range headers, and verify in `tests/components/ExpenseList.test.tsx`.
- [x] 3.2 Create `src/components/WeeklySummaryTable.tsx` (and styles in `src/App.css`) to display the global weekly summary table (`Semana`, `Total`) with no charts, integrate it in `src/App.tsx`, and verify with component tests in `tests/components/WeeklySummaryTable.test.tsx`.

## 4. Verification

- [x] 4.1 Run `npm test` and `npm run build` to verify all tests pass and the production build succeeds.
