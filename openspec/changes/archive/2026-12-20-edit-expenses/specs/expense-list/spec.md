# Spec Delta

## ADDED Requirements

### Requirement: Edit expense
The system SHALL allow the user to edit any recorded expense's amount, type, category, date, and optional note, and persist the updated expense.

#### Scenario: Editing an expense inline
- **WHEN** the user activates the edit action on an expense item, modifies its fields with a valid positive amount, and saves
- **THEN** the expense is updated in the list, persisted to local storage, and the weekly total and summary reflect the new values

#### Scenario: Canceling an edit
- **WHEN** the user activates the edit action on an expense item and then cancels
- **THEN** the expense remains unchanged and the item returns to its normal display state

#### Scenario: Invalid amount during edit
- **WHEN** the user attempts to save an edited expense with a zero, negative, or non-numeric amount
- **THEN** the system prevents saving and keeps the edit form open
