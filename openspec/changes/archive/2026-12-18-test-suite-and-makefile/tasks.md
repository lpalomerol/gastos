# Tasks

## 1. Configuración de Vitest y Makefile

- [x] 1.1 Instalar `vitest`, `@vitest/coverage-v8`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` como `devDependencies` y añadir `"test": "vitest run --coverage"` en `package.json`.
- [x] 1.2 Configurar `vitest` en `vite.config.ts` (o `vitest.config.ts`) con `environment: 'jsdom'`, `globals: true` y `coverage.thresholds` al 80% (lines, functions, branches, statements).
- [x] 1.3 Crear `Makefile` en la raíz con los targets `test`, `dev` y `build`, verificando que `make test` invoca correctamente a `npm test`.

## 2. Suite de Tests (Unitarios, Integración y Funcionales)

- [x] 2.1 Crear `src/domain/expense.test.ts` con tests unitarios para `createExpense` (validación positiva, redondeo), `sortExpensesByDateDesc` y `calculateMonthlyTotal`.
- [x] 2.2 Crear `src/application/expenseService.test.ts` con tests de integración para `ExpenseService` + `LocalStorageExpenseRepository` (persistencia, listado, borrado y fallback ante JSON corrupto).
- [x] 2.3 Crear `src/App.test.tsx` con tests funcionales del flujo completo (añadir gasto, actualizar total mensual, eliminar gasto) y verificar que `make test` (superando el 80% de cobertura) y `make build` pasan en verde.
