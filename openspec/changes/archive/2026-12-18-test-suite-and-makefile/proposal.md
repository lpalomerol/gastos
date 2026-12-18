# Proposal

## Why

Ahora que la aplicación sigue una Arquitectura Hexagonal, necesitamos una suite de tests automatizados (unitarios, de integración y funcionales) y un `Makefile` estándar para ejecutarlos fácilmente en local con `make test`, demostrando calidad de ingeniería y previniendo regresiones.

## What Changes

- Configurar **Vitest** (+ `@testing-library/react`, `jsdom` y `@vitest/coverage-v8` con umbral mínimo del **80% de cobertura**).
- Añadir tests **unitarios** para el dominio puro (`src/domain/expense.ts`).
- Añadir tests de **integración** para `ExpenseService` + `LocalStorageExpenseRepository`.
- Añadir tests **funcionales** para el flujo completo de usuario en `App` (añadir gasto, ver total mensual, eliminar gasto).
- Crear un `Makefile` en la raíz con `make test` (y targets útiles como `make dev`, `make build`).

## Capabilities

### New Capabilities
<!-- Infraestructura de testing y automatización local; sin cambios en capacidades observables de la app -->

### Modified Capabilities
<!-- Sin cambios en los requisitos de negocio existentes -->

## Impact

- `package.json` (devDependencies: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`; script `test`).
- `vite.config.ts` o `vitest.config.ts`.
- Nuevos archivos de test en `src/` (`*.test.ts`, `*.test.tsx`).
- Nuevo archivo `Makefile` en la raíz del proyecto.
