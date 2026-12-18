# Proposal

## Why

Actualmente los tests están co-ubicados dentro de `src/` y no siguen explícitamente el patrón **Arrange – Act – Assert**. Moverlos a una carpeta `tests/` separada en la raíz (`unit/`, `integration/`, `functional/`) deja `src/` limpio solo con código de producción y hace la suite más legible y mantenible.

## What Changes

- Mover los tests de `src/` a `tests/`:
  - `tests/unit/expense.test.ts`
  - `tests/integration/expenseService.test.ts`
  - `tests/functional/app.test.tsx`
- Reestructurar cada test siguiendo explícitamente `// Arrange`, `// Act`, `// Assert` (y dividir el test funcional en casos independientes).
- Eliminar los antiguos `*.test.ts(x)` de `src/`.

## Capabilities

### New Capabilities
<!-- Refactor puro de tests: sin nuevas capacidades observables -->

### Modified Capabilities
<!-- Sin cambios en los requisitos de negocio existentes -->

## Impact

- `tests/` (nuevos archivos de test).
- `src/` (eliminación de `*.test.ts(x)`).
- `vitest.config.ts` (asegurar que Vitest descubre `tests/**/*.test.{ts,tsx}` y mide cobertura sobre `src/`).
