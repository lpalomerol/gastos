# Proposal

## Why

Actualmente la app solo se puede abrir en el móvil conectándose al servidor de desarrollo local del PC (`npm run dev -- --host`). Para usarla a diario en Android sin depender del PC, necesitamos convertirla en una **PWA instalable y offline** y desplegarla automáticamente en **GitHub Pages** (HTTPS).

## What Changes

- Configurar `vite-plugin-pwa` con Web App Manifest e iconos para que Android permita **Instalar aplicación** en la pantalla de inicio y funcione **100% offline**.
- Configurar `base: '/gastos/'` en `vite.config.ts` para servir correctamente desde GitHub Pages.
- Añadir un workflow de GitHub Actions (`.github/workflows/deploy.yml`) que ejecute `npm test`, `npm run build` y publique `dist/` en GitHub Pages en cada push a `main`.

## Capabilities

### New Capabilities
- `pwa-installable`: Manifiesto PWA y Service Worker para instalar la app en Android y usarla sin conexión a internet.

### Modified Capabilities
<!-- Sin cambios en los requisitos de negocio existentes -->

## Impact

- `package.json` (`vite-plugin-pwa` en `devDependencies`).
- `vite.config.ts` (`base` y plugin `VitePWA`).
- `public/` (iconos PWA `icon-192.png`, `icon-512.png`).
- `.github/workflows/deploy.yml` (CI/CD a GitHub Pages).
