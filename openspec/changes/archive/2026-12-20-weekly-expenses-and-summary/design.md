# Design

## Context

Currently `App.tsx` displays `currentMonthTotal` ("Este mes") using `calculateMonthlyTotal` in `src/domain/expense.ts`, and `ExpenseList.tsx` renders a flat list of expenses. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Define a deterministic calendar week boundary: Monday 00:00 to Sunday 23:59 (local date `YYYY-MM-DD`).
- Group expenses by week in `ExpenseList.tsx` and show the current week total ("Esta semana") in `App.tsx`.
- Render a clean, mobile-friendly `WeeklySummaryTable` component showing each week's range (e.g., `15/12 - 21/12`) and total amount.

**Non-Goals:**
- Charts, graphs, or visual figures (explicitly excluded for this version).
- Week-by-category breakdown in the summary table (global weekly totals only).

## Decisions

1. **Week boundary (Monday–Sunday)**:
   - *Rationale*: Standard in Spain (`es-ES` locale). Given a `YYYY-MM-DD` string, we parse it in local time (`new Date(y, m - 1, d)`), compute Monday (`dayOfWeek === 0 ? -6 : 1 - dayOfWeek`), and Sunday (`monday + 6 days`). The week key is the Monday `YYYY-MM-DD` string, which sorts lexicographically.

2. **Domain helpers in `src/domain/expense.ts`**:
   - `getWeekStartDate(dateStr: string): string` (returns Monday `YYYY-MM-DD`).
   - `getWeekRangeLabel(weekStartStr: string): string` (e.g., `14/12 - 20/12`).
   - `calculateWeeklyTotal(expenses: Expense[], referenceDate?: Date): number`.
   - `summarizeExpensesByWeek(expenses: Expense[]): WeeklySummary[]` returning `{ weekStart, label, total, expenses }` sorted descending by `weekStart`.

3. **UI layout**:
   - `App.tsx` header: `"Esta semana"` with `currentWeekTotal`.
   - `WeeklySummaryTable.tsx`: rendered as a compact card/table (e.g., below the header or above/below the list) with columns `Semana` and `Total`.
   - `ExpenseList.tsx`: renders week group headers (e.g., `14/12 - 20/12`) with their corresponding expenses underneath.

## Risks / Trade-offs

- **[Timezone off-by-one when parsing `YYYY-MM-DD`]** → Always parse `YYYY-MM-DD` by splitting year/month/day into `new Date(year, month - 1, day)` rather than `new Date(dateStr)` (which parses as UTC and can shift days in negative-UTC timezones).
