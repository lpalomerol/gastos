# webapp-icon Specification

## Purpose

Defines the visual icon assets for the web application, using the `💸` emoji across browser tabs and installable PWA home screens.

## Requirements

### Requirement: Browser tab favicon
The system SHALL serve an SVG favicon featuring the `💸` emoji and reference it in `index.html`.

#### Scenario: Favicon is linked in HTML
- **WHEN** the application HTML is loaded in a browser
- **THEN** `index.html` includes a `<link rel="icon" type="image/svg+xml" href="...">` pointing to the `💸` emoji favicon

### Requirement: PWA emoji app icons
The system SHALL provide `192x192` and `512x512` PNG icons featuring the `💸` emoji on the `#0f172a` theme background for PWA installation and mobile home screen shortcuts.

#### Scenario: PWA icons exist and are referenced
- **WHEN** the application is built or installed as a PWA
- **THEN** `public/icon-192.png` (192x192) and `public/icon-512.png` (512x512) are valid PNGs and `index.html` includes `<link rel="apple-touch-icon">`
