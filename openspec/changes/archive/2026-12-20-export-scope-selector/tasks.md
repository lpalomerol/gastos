# Tasks

## 1. Export Scope Filter

- [x] 1.1 Add `ExportScope` (`'week' | 'month' | 'all'`) and `filterExpensesByScope` to `src/application/exportExpensesCsv.ts`; verify with unit tests in `tests/application/exportExpensesCsv.test.ts`.

## 2. Export Dropdown UI

- [x] 2.1 Update `src/App.tsx` (and `src/App.css`) so clicking `.btn-export` toggles a dropdown with radio buttons (`Semana actual`, `Mes actual`, `Todos los gastos`) and an `Aceptar` button that triggers `downloadExpensesCsv(filterExpensesByScope(expenses, exportScope))` and closes the dropdown; verify in `tests/functional/app.test.tsx`.

## 3. Verification

- [x] 3.1 Run `npm test` and `npm run build` to verify all tests pass and the production build succeeds.
