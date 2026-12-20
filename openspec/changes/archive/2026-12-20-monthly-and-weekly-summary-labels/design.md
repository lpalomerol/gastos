# Design

## Context

`useExpenses.ts` already computes both `currentMonthTotal` and `currentWeekTotal`, and `src/domain/expense.ts` has `getWeekStartDate` and `getWeekRangeLabel`. Currently `App.tsx` only renders `currentWeekTotal` in the header. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Display the current week's date range (`DD/MM - DD/MM`) next to the weekly total in the header.
- Display the current month's name (capitalized in Spanish, e.g., `Diciembre`) next to the monthly total in the header.
- Keep the header compact and mobile-friendly.

**Non-Goals:**
- Adding a separate monthly summary table (only the current month total in the header).

## Decisions

1. **Spanish month name formatting**:
   - *Rationale*: Use `Intl.DateTimeFormat('es-ES', { month: 'long' }).format(date)` and capitalize the first letter (e.g., `diciembre` → `Diciembre`).

2. **Header layout**:
   - *Rationale*: Render a `.header-totals` container with two compact blocks: `Esta semana (DD/MM - DD/MM)` and `{MonthName}` (e.g., `Diciembre`).

## Risks / Trade-offs

- **[Header width on small mobile screens]** → Use `flex-wrap: wrap` or a 2-column grid in `.header-totals` so both totals fit cleanly on 320px–375px viewports.
