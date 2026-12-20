# Design

## Context

The application is a client-side React + TypeScript PWA (`gastos-vite`) using a clean/hexagonal structure (`domain/`, `application/`, `infrastructure/`, `hooks/`, `components/`). Expenses are stored locally in `localStorage` and displayed via `ExpenseList.tsx`. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Provide a pure, testable CSV serialization function for `Expense[]`.
- Trigger a reliable client-side CSV download on mobile browsers (iOS Safari, Android Chrome) and installed PWAs.
- Keep the UI clean with an accessible icon button in the expense list header.

**Non-Goals:**
- Filtering by date range or category before exporting (future enhancement).
- Other export formats such as JSON, PDF, or Excel `.xlsx` (future enhancement).
- Server-side export or cloud sharing.

## Decisions

1. **Pure CSV serializer in `src/application/exportExpensesCsv.ts` (or `src/domain/`)**:
   - *Rationale*: Keeps CSV formatting and RFC 4180 escaping logic independent of React/DOM, making it trivial to unit-test with Vitest.
   - *UTF-8 BOM (`\uFEFF`)*: Prepend a UTF-8 BOM to the CSV string so Excel on Windows/mobile opens accented characters (e.g., `Alimentación`, `Categoría`) without encoding issues.
   - *Columns*: `Fecha,Tipo,Categoría,Importe,Nota` (matching the Spanish UI).

2. **Client-side download via `Blob` + temporary `<a download>`**:
   - *Rationale*: Creating a `Blob` with `type: 'text/csv;charset=utf-8;'`, generating an object URL via `URL.createObjectURL`, and programmatically clicking a temporary `<a href={url} download={filename}>` works across modern mobile browsers (Android Chrome, iOS Safari) and PWAs without external libraries.
   - *Cleanup*: Revoke the object URL after triggering the click (`setTimeout` or immediate `URL.revokeObjectURL` after a short delay) to avoid memory leaks.

3. **UI placement in `ExpenseList.tsx`**:
   - *Rationale*: Placing an icon button (inline SVG export/download icon with `aria-label="Exportar gastos a CSV"`) in the expense list header keeps it discoverable and directly associated with the list being exported. Disabled when `expenses.length === 0`.

## Risks / Trade-offs

- **[iOS Safari / PWA download quirks]** → Using `Blob` + `<a download>` with `text/csv;charset=utf-8;` is the standard web approach; revoking the object URL with a brief delay (`setTimeout(..., 1000)`) avoids premature revocation on slower mobile browsers.
- **[Spreadsheet formula injection]** → Notes starting with `=`, `+`, `-`, `@` could be interpreted as formulas in Excel; for a personal local-first app this is low risk, but we can keep standard RFC 4180 quoting.
