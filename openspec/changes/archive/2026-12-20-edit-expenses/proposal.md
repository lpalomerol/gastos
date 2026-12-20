# Proposal

## Why

Users currently can only add or delete expenses. If they make a typo in the amount, category, type, date, or note, they have to delete the expense and re-enter it from scratch. Allowing users to edit recorded expenses directly in the list makes corrections fast and frictionless.

## What Changes

- Add an `update` method to `ExpenseService` and `updateExpense` to `useExpenses` to persist edited expense fields (`amount`, `category`, `type`, `date`, `note`) while preserving `id` and `createdAt`.
- Add an edit button (e.g., pencil icon `✎`) on each expense item in `ExpenseList.tsx` that opens an inline edit form pre-filled with the expense's current values, with Save and Cancel actions.
- Validate edited values (positive amount) and update weekly totals and summaries immediately on save.

## Capabilities

### New Capabilities
<!-- None: editing is part of managing expenses in expense-list. -->

### Modified Capabilities
- `expense-list`: Adds the ability to edit any recorded expense's amount, type, category, date, and note, updating the list and weekly total immediately.

## Impact

- **Application (`src/application/expenseService.ts`)**: Add `update(id, input)` method.
- **Hooks (`src/hooks/useExpenses.ts`)**: Expose `updateExpense(id, input)`.
- **UI (`src/components/ExpenseList.tsx`, `src/App.tsx`, `src/App.css`)**: Inline edit mode per expense item with Save/Cancel buttons.
- **Tests**: Service tests in `tests/integration/expenseService.test.ts`, component tests in `tests/components/ExpenseList.test.tsx`, and functional tests in `tests/functional/app.test.tsx`.
