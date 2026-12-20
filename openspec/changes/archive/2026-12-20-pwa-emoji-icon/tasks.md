# Tasks

## 1. Emoji Icon Assets

- [x] 1.1 Create `public/favicon.svg` with the `💸` emoji and verify it is valid SVG.
- [x] 1.2 Generate `public/icon-192.png` (192x192) and `public/icon-512.png` (512x512) with the `💸` emoji on `#0f172a` background and verify dimensions and non-empty PNG output.

## 2. HTML & Build Verification

- [x] 2.1 Update `index.html` to link `favicon.svg` (`rel="icon"`) and `icon-192.png` (`rel="apple-touch-icon"`).
- [x] 2.2 Run `npm run build` and `npm test` to verify the PWA manifest, precached assets, and existing tests pass.
