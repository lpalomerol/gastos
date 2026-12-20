# Tasks

## 1. CSV Serialization & Download Utility

- [x] 1.1 Create `src/application/exportExpensesCsv.ts` with a pure function to serialize `Expense[]` to UTF-8 CSV (with BOM, header `Fecha,Tipo,Categoría,Importe,Nota`, and RFC 4180 escaping) and a helper to trigger a `.csv` file download via `Blob` and `<a download>`; verify with unit tests in `tests/application/exportExpensesCsv.test.ts` covering ordering, empty list, and special characters (commas, quotes, newlines).

## 2. Export Button in Expense List UI

- [x] 2.1 Add an export icon button (`aria-label="Exportar gastos a CSV"`) to `src/components/ExpenseList.tsx` (disabled when there are no expenses, triggering the CSV download on click) and style it in `src/App.css`; verify with component tests in `tests/components/ExpenseList.test.tsx` checking button visibility, disabled state on empty list, and download invocation on click.

## 3. Verification

- [x] 3.1 Run `npm test` and `npm run build` to verify all unit/component tests pass and the TypeScript/Vite production build succeeds without errors.
