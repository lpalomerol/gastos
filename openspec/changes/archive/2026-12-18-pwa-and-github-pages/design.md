# Design

## Context

La app ya funciona offline a nivel de datos (`localStorage`), pero necesita HTTPS, Service Worker y Web App Manifest para instalarse en Android y funcionar sin servidor local. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Instalación con un toque desde Chrome en Android (`display: 'standalone'`).
- Despliegue automático y gratuito en `https://lpalomerol.github.io/gastos/` mediante GitHub Actions.
- Pasar `npm test` (con cobertura >= 80%) antes de cada despliegue.

**Non-Goals:**
- Publicación en Google Play Store (TWA/APK).
- Notificaciones push o sincronización en segundo plano.

## Decisions

- **`vite-plugin-pwa` con `registerType: 'autoUpdate'`:** Genera automáticamente `manifest.webmanifest` y el Service Worker (Workbox) en `dist/` sin mantener código de SW a mano.
- **GitHub Pages con `actions/deploy-pages@v4`:** Despliegue oficial sin necesidad de rama `gh-pages` manual.

## Risks / Trade-offs

- **Caché agresiva del Service Worker al actualizar:** → Mitigación: `registerType: 'autoUpdate'` actualiza el SW automáticamente en segundo plano cuando hay nueva versión.
