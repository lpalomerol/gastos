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
The system SHALL offer predefined categories scoped to the selected expense type (`Diario`, `Fijo`, or `Eventual`), pre-selecting the first category of the active type so the user can log an expense in one tap.

#### Scenario: Default category selection
- **WHEN** the user opens the expense form
- **THEN** a default category (`Comida en casa` for `Diario`) is pre-selected so the user only needs to type the amount to submit

#### Scenario: Default categories for Diario
- **WHEN** the user opens the expense form with `Diario` selected
- **THEN** the category selector offers `Comida en casa`, `Comida fuera`, `Ocio`, `Salud & Higiene`, `Hogar`, `Gasolina`, `Transporte`, and `Otros`, with `Comida en casa` pre-selected

#### Scenario: Switching to Fijo or Eventual updates categories
- **WHEN** the user switches the expense type to `Fijo` or `Eventual`
- **THEN** the category selector updates to show only the categories for that type (`Casa`, `Suministros`, `Suscripciones` for `Fijo`; `Regalos`, `Viajes o Vacaciones`, `Formación`, `Compras grandes`, `Hogar`, `Otros` for `Eventual`) and selects the first one

### Requirement: Expense type selection
The system SHALL allow the user to classify each expense as `Diario`, `Fijo`, or `Eventual`, with `Diario` pre-selected by default.

#### Scenario: Default expense type on load and after submit
- **WHEN** the user opens the expense form or submits an expense
- **THEN** the expense type selector has `Diario` selected by default

#### Scenario: Selecting Fijo or Eventual
- **WHEN** the user selects `Fijo` or `Eventual`, enters a valid amount, and submits
- **THEN** the recorded expense stores the selected expense type
