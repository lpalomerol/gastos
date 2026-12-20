# Proposal

## Why

The export CSV icon button currently sits alone in a separate row inside `ExpenseList.tsx`, leaving it visually disconnected from the rest of the controls. Moving it into the same horizontal bar as the "Lista de gastos" and "Resumen por semanas" tabs makes the interface cleaner and keeps the export action accessible regardless of which tab is active.

## What Changes

- Move the export CSV icon button from `ExpenseList.tsx` into the `.tabs` bar in `App.tsx`, aligned horizontally at the same height as the "Lista de gastos" and "Resumen por semanas" tab buttons.
- Remove the now-redundant `.expense-list-header` wrapper from `ExpenseList.tsx`.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `expense-export`: Updates the export button placement requirement so it is aligned with the view tabs ("Lista de gastos" and "Resumen por semanas") rather than inside the expense list body.

## Impact

- **UI (`src/App.tsx`, `src/components/ExpenseList.tsx`, `src/App.css`)**: Render `.btn-export` inside `.tabs` (with `flex-shrink: 0`) and remove `.expense-list-header` from `ExpenseList.tsx`.
- **Tests**: Update `tests/components/ExpenseList.test.tsx` (remove export button assertions from `ExpenseList`) and verify export button behavior in `tests/functional/app.test.tsx`.
