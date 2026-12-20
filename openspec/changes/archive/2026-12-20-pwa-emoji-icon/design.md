# Design

## Context

`vite.config.ts` already configures `VitePWA` with `icon-192.png` and `icon-512.png` in `includeAssets` and `manifest.icons`, and uses `base: '/gastos/'`. `index.html` currently has no `<link rel="icon">` or `<link rel="apple-touch-icon">`.

## Goals / Non-Goals

**Goals:**
- Generate crisp `192x192` and `512x512` PNG icons with the `💸` emoji centered on a `#0f172a` rounded/full background.
- Provide a lightweight `public/favicon.svg` using the `💸` emoji.
- Link the favicon and `apple-touch-icon` in `index.html` using relative paths compatible with Vite's `base: '/gastos/'`.

**Non-Goals:**
- Changing the app's `theme_color` or `background_color` (`#0f172a`).
- Adding maskable icon variants unless needed later.

## Decisions

1. **SVG favicon (`public/favicon.svg`)**:
   - *Rationale*: An inline-text SVG (`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💸</text></svg>`) is tiny, sharp at any resolution, and supported by all modern browsers.

2. **PNG icon generation (`icon-192.png` and `icon-512.png`)**:
   - *Rationale*: Android/iOS PWA installers require PNGs. We can generate them locally (e.g., via Python/Pillow, ImageMagick, or headless browser/canvas) from the `💸` emoji on `#0f172a` background, or a clean vector/raster render.

3. **Relative paths in `index.html`**:
   - *Rationale*: Vite automatically prefixes relative/root paths or we can use `./favicon.svg` and `./icon-192.png` so they resolve under `/gastos/` in production.

## Risks / Trade-offs

- **[Emoji font rendering in headless/CLI PNG generation]** → Verify the generated PNGs visually or check their dimensions/non-empty content; if system emoji font is missing in CLI, use Noto Color Emoji or a clean SVG-to-PNG render.
