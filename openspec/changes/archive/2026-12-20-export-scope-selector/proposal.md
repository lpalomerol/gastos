# Proposal

## Why

Currently, clicking the export button immediately downloads a CSV of all recorded expenses. Users often want to export only the current week or the current month rather than their entire history. Adding a dropdown popover with radio buttons ("Semana actual", "Mes actual", "Todos los gastos") and an "Aceptar" button gives users control over what gets exported without cluttering the main UI.

## What Changes

- Clicking the export icon button toggles a compact dropdown menu/popover instead of immediately downloading.
- Inside the dropdown: three radio buttons (`Semana actual`, `Mes actual`, `Todos los gastos`) and an `Aceptar` button.
- Clicking `Aceptar` filters the expenses by the selected scope, generates the CSV, triggers the download, and closes the dropdown.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `expense-export`: Updates the export button interaction to open a scope-selection dropdown with radio buttons (week, month, all) and an "Aceptar" button that triggers the filtered CSV download.

## Impact

- **Application (`src/application/exportExpensesCsv.ts`)**: Add a pure helper `filterExpensesByScope(expenses, scope, referenceDate?)` supporting `'week' | 'month' | 'all'`.
- **UI (`src/App.tsx`, `src/App.css`)**: Manage dropdown open state and selected export scope, render the popover with radio buttons and "Aceptar" button.
- **Tests**: Unit tests for `filterExpensesByScope` in `tests/application/exportExpensesCsv.test.ts` and functional tests in `tests/functional/app.test.tsx`.
