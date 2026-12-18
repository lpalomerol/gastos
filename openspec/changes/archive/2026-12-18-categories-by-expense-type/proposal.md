# Proposal

## Why

Las categorías actuales (`Comida`, `Transporte`, `Ocio`, `Hogar`, `Salud`, `Otros`) son demasiado genéricas y no distinguen entre gastos diarios, fijos y eventuales. Adoptar la taxonomía inspirada en el método de Dimitri Uralov y asociar las categorías al tipo de gasto seleccionado hace el registro más preciso y evita elegir categorías incoherentes.

## What Changes

- Definir `CATEGORIES_BY_TYPE` en `src/domain/expense.ts`:
  - **Fijo:** `Casa`, `Suministros`, `Suscripciones`
  - **Diario:** `Comida en casa`, `Comida fuera`, `Ocio`, `Salud & Higiene`, `Hogar`, `Gasolina`, `Transporte`, `Otros`
  - **Eventual:** `Regalos`, `Viajes o Vacaciones`, `Formación`, `Compras grandes`, `Hogar`, `Otros`
- Actualizar `ExpenseForm` para que el selector de categorías muestre únicamente las categorías del tipo seleccionado (`Diario` por defecto) y seleccione automáticamente la primera categoría al cambiar de tipo.
- Mantener compatibilidad con gastos antiguos guardados en `localStorage` (`Expense.category: string`).

## Capabilities

### New Capabilities
<!-- No se crean nuevas capacidades independientes -->

### Modified Capabilities
- `expense-entry`: Las categorías disponibles dependen dinámicamente del tipo de gasto seleccionado (`Diario`, `Fijo`, `Eventual`).

## Impact

- `src/domain/expense.ts` (`CATEGORIES_BY_TYPE`, `ExpenseCategory`).
- `src/components/ExpenseForm.tsx` (sincronización de categoría al cambiar el tipo).
- `tests/unit/expense.test.ts` y `tests/functional/app.test.tsx`.
