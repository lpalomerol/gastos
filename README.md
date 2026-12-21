# Gastos — Minimalist Personal Expense Tracker (PWA)

> **Open Source · Spec-Driven Development with [OpenSpec](https://github.com/Fission-AI/OpenSpec) · Mobile-First PWA**

Una aplicación móvil minimalista para apuntar gastos personales en segundos, diseñada para funcionar directamente en el navegador del móvil (sin tiendas de apps) y servir como escaparate de ingeniería de software asistida por IA mediante **OpenSpec**.

## 🎯 Objetivos del proyecto
- **Funcional y real:** Uso diario en el móvil, carga instantánea, funcionamiento offline (`localStorage` / `IndexedDB`) y exportable a CSV/JSON (ideal para análisis posterior en Python/R).
- **Minimalista:** Cero fricción al añadir un gasto (importe, categoría, nota opcional, fecha).
- **Spec-Driven Development (SDD):** Cada nueva funcionalidad nace como una especificación en `openspec/` antes de escribir código.

## 🛠️ Stack Tecnológico
- **Frontend:** React + TypeScript + Vite
- **Estilos:** CSS minimalista / diseño mobile-first (dark/light mode)
- **PWA:** `vite-plugin-pwa` (instalable en iOS y Android desde el navegador, soporte offline)
- **Metodología:** OpenSpec (`openspec/config.yaml`) + GitHub

## 🗺️ Hoja de Ruta
Consulta [ROADMAP.md](./ROADMAP.md) para ver las fases planificadas y las especificaciones asociadas.

## 🚀 Desarrollo local
```bash
npm install
npm run dev
```

## 📄 Licencia
Este proyecto es Open Source y se distribuye bajo la licencia [MIT](./LICENSE) © 2026 lpalomerol.
