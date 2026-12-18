# Design

## Context

El proyecto parte de la plantilla estándar de Vite + React + TypeScript. No hay backend ni base de datos remota; toda la aplicación corre en el navegador del móvil. Ver `proposal.md` para la motivación.

## Goals / Non-Goals

**Goals:**
- Interfaz *mobile-first* minimalista, rápida de usar con una sola mano.
- Estado tipado en TypeScript (`Expense`: `id`, `amount`, `category`, `note?`, `date`, `createdAt`).
- Persistencia síncrona y sin fricción mediante `localStorage` bajo una clave versionada (`gastos_v1`).

**Non-Goals:**
- Autenticación, sincronización en la nube o backend.
- Gráficos avanzados o exportación CSV/JSON (planificados para la Fase 2).
- Service Worker / manifiesto PWA completo (se añadirá en una spec dedicada).

## Decisions

- **Estado local con React + `localStorage`:** Elegimos `useState` + `useEffect` (o un hook `useExpenses`) en lugar de Redux/Zustand o IndexedDB porque el volumen de datos de gastos personales en el MVP es pequeño y `localStorage` es síncrono, simple y sin dependencias externas.
- **CSS puro *mobile-first*:** Usamos variables CSS y estilos propios en lugar de añadir Tailwind o librerías de componentes pesadas para mantener el bundle mínimo y el código fácil de leer.

## Risks / Trade-offs

- **Límite de `localStorage` (~5 MB) y borrado de caché del navegador:** → Mitigación: suficiente para miles de gastos; en Fase 2 se añadirá exportación CSV/JSON para respaldo.
