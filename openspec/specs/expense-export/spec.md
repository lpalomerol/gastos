# expense-export Specification

## Purpose

Allows users to export their recorded expenses from the application into a portable CSV file that can be downloaded on mobile and desktop browsers.

## Requirements

### Requirement: Export button in expense list
The system SHALL display the export button with an export icon aligned in the same horizontal bar as the view tabs ("Lista de gastos" and "Resumen por semanas") so users can trigger an export of their recorded expenses from either view.

#### Scenario: Export button is visible when expenses exist
- **WHEN** the user views the application with one or more recorded expenses
- **THEN** the export icon button is visible and enabled alongside the view tabs

#### Scenario: Export button is disabled when no expenses exist
- **WHEN** the user views the application with zero recorded expenses
- **THEN** the export icon button is disabled and does not trigger a download

### Requirement: CSV generation with expense fields
The system SHALL serialize all recorded expenses into a UTF-8 CSV format with a header row and one row per expense containing date, type, category, amount, and note.

#### Scenario: Standard expense serialization
- **WHEN** the user exports expenses containing date, type, category, amount, and note
- **THEN** the generated CSV includes a header row followed by one row per expense ordered from most recent to oldest

#### Scenario: Escaping special characters in CSV fields
- **WHEN** an expense note or category contains commas, double quotes, or newlines
- **THEN** the field is wrapped in double quotes and internal double quotes are escaped as `""`

### Requirement: Mobile-compatible CSV file download
The system SHALL trigger a client-side file download of the generated CSV with a `.csv` filename when the user activates the export button.

#### Scenario: Downloading CSV file
- **WHEN** the user taps or clicks the enabled export button
- **THEN** the browser initiates a download of a `.csv` file (e.g., `gastos-YYYY-MM-DD.csv`) containing the serialized expenses
