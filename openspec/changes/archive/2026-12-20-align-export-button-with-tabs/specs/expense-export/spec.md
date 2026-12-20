# Spec Delta

## MODIFIED Requirements

### Requirement: Export button in expense list
The system SHALL display the export button with an export icon aligned in the same horizontal bar as the view tabs ("Lista de gastos" and "Resumen por semanas") so users can trigger an export of their recorded expenses from either view.

#### Scenario: Export button is visible when expenses exist
- **WHEN** the user views the application with one or more recorded expenses
- **THEN** the export icon button is visible and enabled alongside the view tabs

#### Scenario: Export button is disabled when no expenses exist
- **WHEN** the user views the application with zero recorded expenses
- **THEN** the export icon button is disabled and does not trigger a download
