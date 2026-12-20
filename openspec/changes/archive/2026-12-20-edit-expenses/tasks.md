# Tasks

## 1. Service & Hook Update

- [x] 1.1 Add `update(id: string, input: NewExpenseInput): Expense[]` to `src/application/expenseService.ts` and `updateExpense` to `src/hooks/useExpenses.ts`; verify with integration tests in `tests/integration/expenseService.test.ts`.

## 2. Inline Edit UI in ExpenseList

- [x] 2.1 Add inline edit mode to `src/components/ExpenseList.tsx` (edit icon button, pre-filled inputs for amount, type, category, date, note, Save/Cancel buttons, and positive-amount validation) and wire `onUpdate={updateExpense}` in `src/App.tsx`, with styles in `src/App.css`; verify with component tests in `tests/components/ExpenseList.test.tsx` and functional tests in `tests/functional/app.test.tsx`.

## 3. Verification

- [x] 3.1 Run `npm test` and `npm run build` to verify all tests pass and the production build succeeds.
