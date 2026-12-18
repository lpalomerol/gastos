# Spec Delta

## ADDED Requirements

### Requirement: Display expense type in list
The system SHALL display the expense type (`Diario`, `Fijo`, or `Eventual`) on each expense item in the list, defaulting to `Diario` for legacy records without a stored type.

#### Scenario: Displaying expense type
- **WHEN** an expense is rendered in the list
- **THEN** its expense type is visible alongside its category and date
