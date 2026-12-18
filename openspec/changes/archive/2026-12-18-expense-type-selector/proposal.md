# Proposal

## Why

Para analizar mejor los hábitos de gasto personal, no basta con la categoría (Comida, Hogar, etc.): necesitamos distinguir si un gasto es **Diario** (día a día), **Fijo** (suministros, suscripciones, alquiler) o **Eventual** (regalos, gastos extraordinarios), con **Diario** preseleccionado por defecto para mantener la rapidez de registro.

## What Changes

- Añadir el tipo `ExpenseType = 'Diario' | 'Fijo' | 'Eventual'` en el dominio (`src/domain/expense.ts`), con `'Diario'` como valor por defecto (retrocompatible con gastos ya guardados sin este campo).
- Añadir un selector segmentado / de tipo de gasto en `ExpenseForm` con `'Diario'` preseleccionado.
- Mostrar el tipo de gasto en cada elemento de `ExpenseList`.
- Actualizar los tests unitarios, de integración y funcionales para cubrir el nuevo campo y mantener >= 80% de cobertura.

## Capabilities

### New Capabilities
<!-- No se crean nuevas capacidades independientes -->

### Modified Capabilities
- `expense-entry`: Añadir selección de tipo de gasto (`Diario`, `Fijo`, `Eventual`) con `Diario` preseleccionado por defecto.
- `expense-list`: Mostrar el tipo de gasto en cada entrada del listado (asumiendo `Diario` si un registro antiguo no lo tiene).

## Impact

- `src/domain/expense.ts` (`ExpenseType`, `EXPENSE_TYPES`, `Expense.type`).
- `src/components/ExpenseForm.tsx` y `src/components/ExpenseList.tsx`.
- `src/App.css` (estilos del selector).
- `src/domain/expense.test.ts`, `src/application/expenseService.test.ts`, `src/App.test.tsx`.
