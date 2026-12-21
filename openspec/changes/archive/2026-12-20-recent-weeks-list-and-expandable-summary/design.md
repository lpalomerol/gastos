# Design

## Context

`ExpenseList.tsx` currently renders all weeks from `summarizeExpensesByWeek(expenses)`, and `WeeklySummaryTable.tsx` renders static `<tr>` rows with `label` and `total`. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Show only the current calendar week and the previous calendar week in `ExpenseList.tsx`.
- Make each week row in `WeeklySummaryTable.tsx` interactive (accessible button/clickable row with `aria-expanded`) to toggle displaying that week's expenses.

**Non-Goals:**
- Editing or deleting expenses directly from the expanded summary view (remains in `ExpenseList.tsx` for recent weeks).

## Decisions

1. **Filtering recent weeks in `ExpenseList.tsx`**:
   - *Rationale*: Compute `currentWeekStart` (Monday of current week) and `previousWeekStart` (Monday minus 7 days). Filter `summarizeExpensesByWeek(expenses)` to `week.weekStart === currentWeekStart || week.weekStart === previousWeekStart`. If no expenses exist in those two weeks (but older ones exist), show a brief message pointing to "Resumen por semanas".

2. **Expandable rows in `WeeklySummaryTable.tsx`**:
   - *Rationale*: Track `expandedWeekStart: string | null` in component state. Clicking a week row toggles `expandedWeekStart`. When expanded, render a detail row (`<tr className="weekly-summary-details">`) below it listing each expense's category, date, note, and formatted amount.
