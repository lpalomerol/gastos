# Tasks

## 1. Configuración PWA

- [x] 1.1 Instalar `vite-plugin-pwa` como `devDependency` en `package.json`.
- [x] 1.2 Generar/añadir iconos PWA (`public/icon-192.png` y `public/icon-512.png`) y configurar `VitePWA` + `base: '/gastos/'` en `vite.config.ts`.
- [x] 1.3 Verificar con `npm run build` que `dist/manifest.webmanifest` y `dist/sw.js` se generan correctamente, y que `make test` sigue pasando.

## 2. Despliegue automático en GitHub Pages

- [x] 2.1 Crear `.github/workflows/deploy.yml` para ejecutar `npm ci`, `npm test`, `npm run build` y desplegar `dist/` en GitHub Pages.
- [x] 2.2 Habilitar GitHub Pages en el repositorio (`gh api` o instrucciones) para servir desde GitHub Actions.
