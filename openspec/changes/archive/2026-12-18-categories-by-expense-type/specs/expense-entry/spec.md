# Spec Delta

## MODIFIED Requirements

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
