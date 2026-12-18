# Design

## Context

El proyecto usa Vite 6 + React 19 + TypeScript y Arquitectura Hexagonal (`domain/`, `application/`, `infrastructure/`, `hooks/`, `components/`). Ver `proposal.md` para la motivación.

## Goals / Non-Goals

**Goals:**
- Ejecutar toda la suite de tests y verificar un mínimo del **80% de cobertura** (lines, functions, branches, statements) en un solo comando: `make test` (que invoca `vitest run --coverage`).
- Cubrir las 3 capas principales:
  1. **Unitarios (`src/domain/expense.test.ts`):** `createExpense`, `sortExpensesByDateDesc`, `calculateMonthlyTotal` sin DOM ni mocks.
  2. **Integración (`src/application/expenseService.test.ts`):** `ExpenseService` junto con `LocalStorageExpenseRepository` sobre `jsdom` `localStorage`.
  3. **Funcionales (`src/App.test.tsx`):** Interacción real de usuario (rellenar importe, enviar formulario, verificar listado y total, eliminar gasto).

**Non-Goals:**
- Tests E2E con Playwright/Cypress en navegador real (suficiente con Vitest + Testing Library en esta fase).
- Cobertura del 100% de ramas triviales.

## Decisions

- **Vitest + React Testing Library + jsdom:** Integración nativa con Vite y TypeScript sin configuración pesada de Babel/Jest.
- **`Makefile` minimalista:** Targets `.PHONY: test dev build` para ofrecer una interfaz CLI universal (`make test`).

## Risks / Trade-offs

- **Compatibilidad de `@testing-library/react` con React 19:** → Mitigación: instalar la última versión de `@testing-library/react` compatible con React 19 y verificar con `make test`.
