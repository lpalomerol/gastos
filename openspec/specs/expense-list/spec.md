# expense-list Specification

## Purpose

Displays the recorded expenses in chronological order, shows the total spent in the current month, and lets users delete individual entries.

## Requirements

### Requirement: Chronological expense list
The system SHALL display all recorded expenses sorted from most recent to oldest, showing amount, category, date, and optional note.

#### Scenario: Displaying recorded expenses
- **WHEN** one or more expenses exist
- **THEN** the system renders each expense in a mobile-friendly list ordered by date descending

#### Scenario: Empty state
- **WHEN** no expenses have been recorded yet
- **THEN** the system displays a minimal empty-state message inviting the user to add their first expense

### Requirement: Current month total
The system SHALL calculate and prominently display the sum of all expenses whose date falls within the current calendar month.

#### Scenario: Monthly total updates on add or delete
- **WHEN** the user adds or deletes an expense dated in the current month
- **THEN** the displayed monthly total updates immediately to reflect the new sum

### Requirement: Delete expense
The system SHALL allow the user to delete any expense from the list.

#### Scenario: Deleting an expense
- **WHEN** the user taps the delete action on an expense item
- **THEN** the system removes that expense from the list and updates the monthly total

### Requirement: Display expense type in list
The system SHALL display the expense type (`Diario`, `Fijo`, or `Eventual`) on each expense item in the list, defaulting to `Diario` for legacy records without a stored type.

#### Scenario: Displaying expense type
- **WHEN** an expense is rendered in the list
- **THEN** its expense type is visible alongside its category and date
