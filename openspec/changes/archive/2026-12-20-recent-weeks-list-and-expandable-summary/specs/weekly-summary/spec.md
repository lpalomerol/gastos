# Spec Delta

## ADDED Requirements

### Requirement: Expandable weekly expense details
The system SHALL allow the user to click or tap any week row in the weekly summary table to expand and view the individual expenses for that week, and click again to collapse them.

#### Scenario: Expanding a week row
- **WHEN** the user clicks or taps a week row in the weekly summary table
- **THEN** the system expands that row to display the expenses recorded in that week (category, date, note, and amount)

#### Scenario: Collapsing an expanded week row
- **WHEN** the user clicks or taps an already-expanded week row
- **THEN** the system collapses the expense details for that week
