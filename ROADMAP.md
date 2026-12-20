# Hoja de Ruta (Roadmap) — Gastos PWA

Este proyecto sigue **Spec-Driven Development (SDD)** con **OpenSpec**. Cada fase se define primero en `openspec/changes/` antes de implementarse.

---

## Fase 1: MVP — Registro Rápido y Offline (Core)
**Objetivo:** Poder apuntar gastos en el móvil desde el primer día.
- [x] **Spec 01 (`expense-entry`):** Formulario minimalista de entrada rápida (importe, categoría, nota opcional, fecha por defecto hoy).
- [x] **Spec 02 (`expense-list`):** Listado de gastos agrupado por semanas (lunes–domingo), edición en línea, eliminación, y cabecera con total de la semana actual (`DD/MM - DD/MM`) y del mes actual.
- [x] **Spec 03 (`local-persistence`):** Persistencia local en el navegador (`localStorage`) sin necesidad de backend ni login.
- [x] **Refactor (`hexagonal-architecture-refactor`):** Arquitectura Hexagonal (Ports & Adapters) con capas `domain/`, `application/`, `infrastructure/` y UI desacoplada.
- [x] **Spec 04 (`pwa-installable` & `webapp-icon`):** Manifiesto PWA, Service Worker offline e icono adaptativo con el emoji `💸` (`any maskable` + favicon SVG).

## Fase 2: Análisis y Exportación (Data-Friendly)
**Objetivo:** Aprovechar los datos para análisis personal (Python / R).
- [x] **Spec 05 (`weekly-summary`):** Resumen global por semanas en tabla (pestaña dedicada, sin gráficos).
- [ ] **Spec 05b (`monthly-summary`):** Resumen mensual por categorías (barra/gráfico minimalista).
- [x] **Spec 06 (`expense-export`):** Exportación a **CSV** UTF-8 con un toque desde la barra de pestañas (pendiente: importación / JSON).

## Fase 3: Pulido y Calidad de Ingeniería
**Objetivo:** Demostrar buenas prácticas de ingeniería de software.
- [x] **Spec 07 (`test-suite-and-makefile` & CI/CD):** Tests unitarios, de integración y funcionales con Vitest (>80% cobertura), `Makefile` (`make test`) y GitHub Actions para CI/CD automático a GitHub Pages.
- [ ] **Spec 08 (`recurrent-expenses`):** Gastos recurrentes opcionales o presupuestos mensuales simples.
