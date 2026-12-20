# Spec Delta

## MODIFIED Requirements

### Requirement: Chronological expense list
The system SHALL display all recorded expenses grouped by calendar week (Monday to Sunday) and ordered from most recent week to oldest, showing amount, category, date, and optional note.

#### Scenario: Displaying recorded expenses
- **WHEN** one or more expenses exist
- **THEN** the system renders each expense grouped under its corresponding week section, ordered from most recent to oldest

#### Scenario: Empty state
- **WHEN** no expenses have been recorded yet
- **THEN** the system displays a minimal empty-state message inviting the user to add their first expense

### Requirement: Current month total
The system SHALL calculate and prominently display the sum of all expenses whose date falls within the current calendar week (Monday to Sunday).

#### Scenario: Weekly total updates on add or delete
- **WHEN** the user adds or deletes an expense dated in the current week
- **THEN** the displayed weekly total updates immediately to reflect the new sum

### Requirement: Delete expense
The system SHALL allow the user to delete any expense from the list.

#### Scenario: Deleting an expense
- **WHEN** the user taps the delete action on an expense item
- **THEN** the system removes that expense from the list and updates the weekly total
