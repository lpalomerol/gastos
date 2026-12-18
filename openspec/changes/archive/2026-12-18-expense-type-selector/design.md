# Design

## Context

El dominio sigue Arquitectura Hexagonal (`src/domain/expense.ts`). Los usuarios ya pueden tener gastos guardados en `localStorage` (`gastos_v1`) sin el campo `type`.

## Goals / Non-Goals

**Goals:**
- Selector táctil y minimalista (`Diario` | `Fijo` | `Eventual`) en `ExpenseForm`, con `Diario` preseleccionado.
- Retrocompatibilidad total con gastos existentes en `localStorage` sin `type` (se tratan como `'Diario'`).

**Non-Goals:**
- Filtrado por tipo de gasto en el listado o estadísticas (se puede añadir en Fase 2).

## Decisions

- **`type?: ExpenseType` en `Expense` o fallback `'Diario'` en lectura:** `createExpense` asigna `input.type ?? 'Diario'`, y `ExpenseList` muestra `expense.type ?? 'Diario'` para no romper datos antiguos.
- **Botones segmentados (segmented control)** en lugar de un segundo `<select>` para que cambiar entre `Diario`, `Fijo` y `Eventual` sea de un solo toque en el móvil.

## Risks / Trade-offs

- **Datos antiguos sin `type`:** → Mitigación: fallback explícito a `'Diario'` en UI y dominio.
