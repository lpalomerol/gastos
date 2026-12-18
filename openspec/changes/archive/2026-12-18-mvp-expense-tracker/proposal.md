# Proposal

## Why

Actualmente el proyecto solo contiene la plantilla inicial de Vite + React. Para que la app sea útil desde el primer día en el móvil, necesitamos el MVP funcional que permita registrar gastos en segundos, ver el resumen del mes actual y guardarlos localmente sin depender de internet ni backend.

## What Changes

- Sustituir la plantilla inicial de Vite por una interfaz minimalista *mobile-first* para control de gastos personales.
- Añadir un formulario de entrada rápida (importe, categoría, nota opcional, fecha por defecto hoy).
- Añadir un listado cronológico de gastos con el total del mes actual y opción de eliminar un gasto.
- Persistir los gastos localmente en el navegador (`localStorage`).

## Capabilities

### New Capabilities
- `expense-entry`: Registro rápido de un gasto personal con importe, categoría, nota opcional y fecha.
- `expense-list`: Visualización cronológica de gastos registrados, cálculo del total del mes actual y eliminación de gastos.
- `local-persistence`: Almacenamiento y recuperación automática de los gastos en `localStorage` del navegador.

### Modified Capabilities
<!-- No existing capabilities are modified in this initial MVP -->

## Impact

- `src/App.tsx`, `src/App.css`, `src/index.css`, `index.html` (reemplazo de la plantilla inicial por la UI del MVP y metadatos móviles).
- Nuevos módulos en `src/` para el modelo de datos, almacenamiento local y componentes de UI.
