# Design

## Context

`ExpenseForm` ya tiene un selector segmentado para `Diario | Fijo | Eventual` y un `<select>` para la categoría. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Mapa tipado `CATEGORIES_BY_TYPE: Record<ExpenseType, readonly string[]>` en `src/domain/expense.ts`.
- Cambio automático a la primera categoría del nuevo tipo cuando el usuario pulsa `Diario`, `Fijo` o `Eventual`.
- Retrocompatibilidad con gastos ya guardados en `localStorage` que tengan categorías anteriores (ej. `Comida`).

**Non-Goals:**
- Migración automática de categorías antiguas en `localStorage`.

## Decisions

- **Categoría como `string` en `Expense` (con valores tipados en `CATEGORIES_BY_TYPE`):** Evita errores de tipo al leer registros antiguos de `localStorage` con categorías previas como `Comida` o `Salud`.
