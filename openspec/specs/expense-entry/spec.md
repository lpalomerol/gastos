# expense-entry Specification

## Purpose

Allows users to quickly record a personal expense with an amount, category, optional note, and date from a mobile-first interface.

## Requirements

### Requirement: Quick expense form submission
The system SHALL provide a form to create an expense with a positive numeric amount, a category, an optional note, and a date defaulting to today.

#### Scenario: Valid expense submission
- **WHEN** the user enters a positive amount, selects a category, optionally enters a note, and submits the form
- **THEN** the system records the new expense, resets the amount and note fields, and keeps the form ready for the next entry

#### Scenario: Invalid or empty amount
- **WHEN** the user attempts to submit the form with an empty, zero, or negative amount
- **THEN** the system prevents submission and indicates that a valid positive amount is required

### Requirement: Predefined expense categories
The system SHALL offer a concise set of predefined categories (e.g., Comida, Transporte, Ocio, Hogar, Salud, Otros) so the user can log an expense in one tap.

#### Scenario: Default category selection
- **WHEN** the user opens the expense form
- **THEN** a default category is pre-selected so the user only needs to type the amount to submit

### Requirement: Expense type selection
The system SHALL allow the user to classify each expense as `Diario`, `Fijo`, or `Eventual`, with `Diario` pre-selected by default.

#### Scenario: Default expense type on load and after submit
- **WHEN** the user opens the expense form or submits an expense
- **THEN** the expense type selector has `Diario` selected by default

#### Scenario: Selecting Fijo or Eventual
- **WHEN** the user selects `Fijo` or `Eventual`, enters a valid amount, and submits
- **THEN** the recorded expense stores the selected expense type
