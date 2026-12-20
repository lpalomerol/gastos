# weekly-summary Specification

## Purpose

Provides a global summary table of recorded expenses aggregated by calendar week (Monday to Sunday) so users can compare weekly spending totals at a glance without charts.

## Requirements

### Requirement: Global weekly summary table
The system SHALL display a summary table of all weeks that have recorded expenses, showing each week's date range and total amount spent, ordered from most recent week to oldest.

#### Scenario: Displaying weekly summary table
- **WHEN** one or more expenses exist across one or more weeks
- **THEN** the system renders a table with one row per week showing the week range (Monday–Sunday) and the formatted total amount

#### Scenario: Empty state for weekly summary
- **WHEN** no expenses have been recorded yet
- **THEN** the weekly summary table is not shown or displays an empty state without errors

#### Scenario: No charts or figures
- **WHEN** the weekly summary is displayed
- **THEN** only tabular numerical data is rendered, with no charts or graphical figures
