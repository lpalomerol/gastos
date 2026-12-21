# app-footer Specification

## Purpose

Muestra de forma discreta y accesible en la interfaz de la aplicación su condición de software Open Source bajo licencia MIT y la titularidad del copyright de `lpalomerol`.

## Requirements

### Requirement: Application displays open source and copyright footer
The system SHALL render a semantic `<footer>` at the bottom of the main application view displaying that the project is Open Source (MIT License) and attributing copyright to `lpalomerol`.

#### Scenario: Footer is visible on initial load
- **WHEN** the user opens the application
- **THEN** a `<footer>` element is rendered below the main content containing "Open Source" (or "MIT") and "© 2026 lpalomerol" (or "lpalomerol")

#### Scenario: Footer adapts to mobile-first layout and theme
- **WHEN** the application is viewed on mobile or desktop in light or dark mode
- **THEN** the footer remains legible, centered, and visually unobtrusive without overlapping interactive controls
