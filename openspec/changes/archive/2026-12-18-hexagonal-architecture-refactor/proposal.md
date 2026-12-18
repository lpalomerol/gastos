# Proposal

## Why

El MVP actual acopla la lógica de negocio (validación, ordenación, cálculo mensual) y la persistencia (`localStorage`) directamente dentro de hooks y componentes de React. Refactorizar ahora hacia una **Arquitectura Hexagonal (Ports & Adapters)** mientras el código es pequeño facilitará añadir futuras capacidades (exportación CSV/JSON, IndexedDB, tests unitarios puros, o sincronización remota) sin tocar el dominio.

## What Changes

- Reorganizar `src/` en capas claras:
  - `src/domain/`: Entidades (`Expense`, `ExpenseCategory`), reglas de negocio puras (validación, cálculo mensual, ordenación) y **puertos** (`ExpenseRepository`).
  - `src/application/`: Casos de uso (`AddExpense`, `DeleteExpense`, `ListExpenses`, `GetMonthlyTotal`) que orquestan el dominio usando los puertos.
  - `src/infrastructure/`: **Adaptadores** concretos (ej. `LocalStorageExpenseRepository` implementando `ExpenseRepository`).
  - `src/ui/` (o `src/components/` + `src/hooks/`): **Adaptadores primarios** (React UI) que consumen los casos de uso mediante inyección de dependencias.
- Mantener exactamente el mismo comportamiento observable para el usuario (refactor puro, `skip_specs: true`).

## Capabilities

### New Capabilities
<!-- Refactor arquitectónico puro: sin nuevas capacidades observables -->

### Modified Capabilities
<!-- Sin cambios en los requisitos de negocio existentes -->

## Impact

- Reestructuración de `src/types/`, `src/hooks/`, `src/components/` y `src/App.tsx`.
- Sin cambios en `index.html`, estilos CSS ni comportamiento en pantalla.
