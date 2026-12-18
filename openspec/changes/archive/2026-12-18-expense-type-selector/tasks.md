# Tasks

## 1. Dominio

- [x] 1.1 Añadir `EXPENSE_TYPES = ['Diario', 'Fijo', 'Eventual'] as const`, `ExpenseType` y `type?: ExpenseType` en `src/domain/expense.ts`, haciendo que `createExpense` asigne `'Diario'` por defecto si no se especifica.

## 2. Interfaz de Usuario

- [x] 2.1 Añadir selector segmentado (`Diario`, `Fijo`, `Eventual`) en `src/components/ExpenseForm.tsx` con `'Diario'` preseleccionado por defecto (y reseteado a `'Diario'` tras enviar), con estilos en `src/App.css`.
- [x] 2.2 Mostrar el tipo de gasto (`expense.type ?? 'Diario'`) en cada elemento de `src/components/ExpenseList.tsx`.

## 3. Tests y Verificación

- [x] 3.1 Actualizar `src/domain/expense.test.ts` y `src/App.test.tsx` para verificar la selección por defecto (`Diario`), selección de `Fijo`/`Eventual` y visualización en la lista.
- [x] 3.2 Ejecutar `make test` (cobertura >= 80%) y `make build` verificando que todo pasa en verde.
