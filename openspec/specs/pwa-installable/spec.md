# pwa-installable Specification

## Purpose

Enables the application to be installed on Android devices as a Progressive Web App (PWA) and to work completely offline without a local development server.

## Requirements

### Requirement: Web App Manifest for Android installation
The system SHALL serve a valid Web App Manifest (`manifest.webmanifest`) with app name, short name, standalone display mode, theme color, and icons (`192x192` and `512x512`).

#### Scenario: Android browser recognizes installable PWA
- **WHEN** the user opens the deployed HTTPS URL in Chrome on Android
- **THEN** the browser presents the "Install app" / "Add to Home screen" capability and launches it in standalone mode without browser chrome

### Requirement: Offline asset caching via Service Worker
The system SHALL register a Service Worker that precaches the application shell and static assets so the app loads and functions without network connectivity.

#### Scenario: App opens offline
- **WHEN** the user launches the installed PWA with airplane mode enabled
- **THEN** the application loads its UI and reads/writes expenses from local storage normally
