# Spec Delta

## ADDED Requirements

### Requirement: Expense type selection
The system SHALL allow the user to classify each expense as `Diario`, `Fijo`, or `Eventual`, with `Diario` pre-selected by default.

#### Scenario: Default expense type on load and after submit
- **WHEN** the user opens the expense form or submits an expense
- **THEN** the expense type selector has `Diario` selected by default

#### Scenario: Selecting Fijo or Eventual
- **WHEN** the user selects `Fijo` or `Eventual`, enters a valid amount, and submits
- **THEN** the recorded expense stores the selected expense type
