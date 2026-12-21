# Design

## Context

`App.tsx` currently calls `downloadExpensesCsv(expenses)` directly on `.btn-export` click. `src/domain/expense.ts` already provides `getWeekStartDate` for week boundaries. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Provide a clean, mobile-friendly dropdown popover anchored to the export button.
- Support three scopes via radio buttons: `Semana actual` (`'week'`), `Mes actual` (`'month'`), and `Todos los gastos` (`'all'`, default).
- Trigger the CSV download only when clicking `Aceptar`, then close the dropdown.

**Non-Goals:**
- Custom arbitrary date-range pickers.

## Decisions

1. **Pure scope filter `filterExpensesByScope(expenses, scope, referenceDate)`**:
   - `'week'`: expenses whose `getWeekStartDate(e.date)` equals `getWeekStartDate(todayStr)`.
   - `'month'`: expenses whose `e.date` starts with `YYYY-MM`.
   - `'all'`: all expenses.

2. **Popover positioning**:
   - Wrap `.btn-export` and the dropdown in a `position: relative` container (`.export-menu-wrapper`) inside `.tabs`, with `.export-dropdown` positioned `position: absolute; right: 0; top: calc(100% + 0.5rem); z-index: 20;` so it doesn't shift layout on mobile.
