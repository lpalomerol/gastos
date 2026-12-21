# Spec Delta

## MODIFIED Requirements

### Requirement: Chronological expense list
The system SHALL display recorded expenses from the current calendar week and the immediately preceding calendar week, grouped by week and ordered from most recent to oldest, showing amount, category, date, and optional note.

#### Scenario: Displaying only current and previous week
- **WHEN** expenses exist across the current week, the previous week, and older weeks
- **THEN** the main expense list displays only the current week and the previous week, hiding older weeks

#### Scenario: Empty state
- **WHEN** no expenses have been recorded yet
- **THEN** the system displays a minimal empty-state message inviting the user to add their first expense
