# Tasks

## 1. Dominio

- [x] 1.1 Actualizar `src/domain/expense.ts` con `CATEGORIES_BY_TYPE` (`Fijo`, `Diario`, `Eventual`) y `ExpenseCategory = string` para mantener retrocompatibilidad con datos antiguos.

## 2. Interfaz de Usuario

- [x] 2.1 Actualizar `src/components/ExpenseForm.tsx` para derivar las opciones de categoría desde `CATEGORIES_BY_TYPE[type]` y seleccionar la primera categoría al cambiar de tipo o tras enviar el formulario.

## 3. Tests y Verificación

- [x] 3.1 Actualizar `tests/unit/expense.test.ts` y `tests/functional/app.test.tsx` (patrón AAA y `it('should ...')`) para verificar el cambio dinámico de categorías al cambiar de tipo.
- [x] 3.2 Ejecutar `make test` (cobertura >= 80%) y `make build` verificando que todo pasa en verde.
