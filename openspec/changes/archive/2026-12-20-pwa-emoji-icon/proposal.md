# Proposal

## Why

The web application currently uses generic/placeholder PWA icons (`icon-192.png`, `icon-512.png`) and lacks a browser favicon in `index.html`. Using the `💸` emoji as the app icon gives the PWA and browser tab a clear, recognizable visual identity aligned with personal expense tracking.

## What Changes

- Replace `public/icon-192.png` and `public/icon-512.png` with icons featuring the `💸` emoji centered on the app's `#0f172a` theme background.
- Add an SVG favicon (`public/favicon.svg`) with the `💸` emoji and reference it (along with `apple-touch-icon`) in `index.html`.

## Capabilities

### New Capabilities
- `webapp-icon`: Provides the `💸` emoji-based application icon across browser tabs (SVG favicon) and installable PWA/mobile home screens (`192x192` and `512x512` PNGs).

### Modified Capabilities
<!-- None: pwa-installable already requires 192x192 and 512x512 icons. -->

## Impact

- **Static assets**: `public/icon-192.png`, `public/icon-512.png`, `public/favicon.svg`.
- **HTML**: `index.html` (`<link rel="icon">` and `<link rel="apple-touch-icon">`).
- **PWA**: `vite.config.ts` already references `icon-192.png` and `icon-512.png` in `manifest.icons` and `includeAssets`.
