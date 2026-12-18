# Design

## Context

Los tests actuales usan Vitest + React Testing Library + `jsdom` con umbral del 80% de cobertura en `vitest.config.ts`. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Separar completamente `src/` (código de producción) de `tests/` (`unit/`, `integration/`, `functional/`).
- Estructurar cada `it('should ...')` con el estándar `"should..."` y comentarios explícitos `// Arrange`, `// Act`, `// Assert`.
- Mantener cobertura >= 80% en `make test`.

**Non-Goals:**
- Añadir nuevas librerías de testing.

## Decisions

- **`tests/{unit,integration,functional}/`:** Refleja directamente la pirámide de testing y resulta familiar para perfiles de Python/R/C++ y Arquitectura Hexagonal.
- **Un comportamiento por test funcional:** Separar `app.test.tsx` en tests independientes (estado vacío + validación, añadir gasto diario por defecto, seleccionar tipo Fijo, eliminar gasto).
