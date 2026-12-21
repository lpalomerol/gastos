# Spec Delta

## MODIFIED Requirements

### Requirement: Mobile-compatible CSV file download
The system SHALL open a dropdown menu with radio button options (`Semana actual`, `Mes actual`, `Todos los gastos`) and an `Aceptar` button when the user activates the export button, and trigger a client-side `.csv` download of the expenses matching the selected scope when `Aceptar` is clicked.

#### Scenario: Opening export scope dropdown and downloading CSV
- **WHEN** the user taps or clicks the enabled export button, selects a scope radio button (`Semana actual`, `Mes actual`, or `Todos los gastos`), and clicks `Aceptar`
- **THEN** the browser initiates a download of a `.csv` file containing only the expenses matching the selected scope and closes the dropdown
