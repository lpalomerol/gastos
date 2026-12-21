# expense-list Specification

## Purpose

Displays the recorded expenses in chronological order, shows the total spent in the current week and month, and lets users edit or delete individual entries.

## Requirements

### Requirement: Chronological expense list
The system SHALL display recorded expenses from the current calendar week and the immediately preceding calendar week, grouped by week and ordered from most recent to oldest, showing amount, category, date, and optional note.

#### Scenario: Displaying only current and previous week
- **WHEN** expenses exist across the current week, the previous week, and older weeks
- **THEN** the main expense list displays only the current week and the previous week, hiding older weeks

#### Scenario: Empty state
- **WHEN** no expenses have been recorded yet
- **THEN** the system displays a minimal empty-state message inviting the user to add their first expense

### Requirement: Current month total
The system SHALL calculate and prominently display both the current calendar week total (with its Monday–Sunday date range) and the current calendar month total (with the month's name).

#### Scenario: Weekly and monthly totals update on add, edit, or delete
- **WHEN** the user adds, edits, or deletes an expense dated in the current week or current month
- **THEN** both the displayed weekly total (with date range) and monthly total (with month name) update immediately to reflect the new sums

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

### Requirement: Delete expense
The system SHALL allow the user to delete any expense from the list.

#### Scenario: Deleting an expense
- **WHEN** the user taps the delete action on an expense item
- **THEN** the system removes that expense from the list and updates the weekly total

### Requirement: Display expense type in list
The system SHALL display the expense type (`Diario`, `Fijo`, or `Eventual`) on each expense item in the list, defaulting to `Diario` for legacy records without a stored type.

#### Scenario: Displaying expense type
- **WHEN** an expense is rendered in the list
- **THEN** its expense type is visible alongside its category and date
