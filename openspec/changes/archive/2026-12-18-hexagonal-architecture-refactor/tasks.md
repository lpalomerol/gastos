# Tasks

## 1. Capa de Dominio y Puertos

- [x] 1.1 Crear `src/domain/expense.ts` con las entidades (`Expense`, `ExpenseCategory`, `NewExpenseInput`), `EXPENSE_CATEGORIES` y funciones puras (`createExpense`, `sortExpensesByDateDesc`, `calculateMonthlyTotal`), verificando que no importa React ni APIs del navegador y compila con `tsc --noEmit`.
- [x] 1.2 Crear el puerto `src/domain/ports/expenseRepository.ts` con la interfaz `ExpenseRepository`, verificando que compila sin errores.

## 2. Capa de Aplicación e Infraestructura

- [x] 2.1 Crear `src/application/expenseService.ts` recibiendo `ExpenseRepository` por constructor/parámetro para orquestar `list`, `add`, `remove` y `getMonthlyTotal`, verificando que compila sin errores.
- [x] 2.2 Crear el adaptador `src/infrastructure/localStorageExpenseRepository.ts` implementando `ExpenseRepository` con `gastos_v1` y manejo seguro de JSON inválido, verificando que compila sin errores.

## 3. Adaptador Primario (React UI) y Limpieza

- [x] 3.1 Refactorizar `src/hooks/useExpenses.ts` para usar `ExpenseService` + `LocalStorageExpenseRepository` y actualizar `src/components/ExpenseForm.tsx` y `src/components/ExpenseList.tsx` para importar los tipos desde `src/domain/expense.ts`, eliminando `src/types/expense.ts`.
- [x] 3.2 Verificar que `npm run build` compila sin errores y la aplicación mantiene exactamente el mismo comportamiento.
