# Hoja de Ruta (Roadmap) — Gastos PWA

Este proyecto sigue **Spec-Driven Development (SDD)** con **OpenSpec**. Cada fase se define primero en `openspec/changes/` antes de implementarse.

---

## Fase 1: MVP — Registro Rápido y Offline (Core)
**Objetivo:** Poder apuntar gastos en el móvil desde el primer día.
- [ ] **Spec 01 (`expense-entry`):** Formulario minimalista de entrada rápida (importe, categoría, nota opcional, fecha por defecto hoy).
- [ ] **Spec 02 (`expense-list`):** Listado cronológico de gastos con total del mes actual y opción de eliminar/editar.
- [ ] **Spec 03 (`local-persistence`):** Persistencia local en el navegador (`localStorage` / `IndexedDB`) sin necesidad de backend ni login.
- [ ] **Spec 04 (`pwa-installable`):** Manifiesto PWA y Service Worker para instalar en la pantalla de inicio de iOS/Android y usar sin conexión.

## Fase 2: Análisis y Exportación (Data-Friendly)
**Objetivo:** Aprovechar los datos para análisis personal (Python / R).
- [ ] **Spec 05 (`monthly-summary`):** Resumen mensual por categorías (barra/gráfico minimalista).
- [ ] **Spec 06 (`data-export`):** Exportación e importación en **CSV** y **JSON** con un toque.

## Fase 3: Pulido y Calidad de Ingeniería
**Objetivo:** Demostrar buenas prácticas de ingeniería de software.
- [ ] **Spec 07 (`testing-ci`):** Tests unitarios (Vitest) y GitHub Actions para CI/CD automático (build + tests + deploy a GitHub Pages).
- [ ] **Spec 08 (`recurrent-expenses`):** Gastos recurrentes opcionales o presupuestos mensuales simples.
