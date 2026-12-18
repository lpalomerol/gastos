# local-persistence Specification

## Purpose

Persists personal expense records locally in the user's browser so data survives page reloads and works offline without a backend.

## Requirements

### Requirement: Automatic local persistence
The system SHALL save the expense list to browser `localStorage` whenever an expense is added or deleted, and restore it on application load.

#### Scenario: Data survives page reload
- **WHEN** the user adds an expense and reloads the browser page
- **THEN** the previously added expense is still present in the list and included in the monthly total

#### Scenario: Corrupted or empty storage fallback
- **WHEN** `localStorage` has no expense data or contains invalid JSON
- **THEN** the system initializes with an empty expense list without crashing
