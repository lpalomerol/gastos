# Design

## Context

Actualmente `src/hooks/useExpenses.ts` mezcla acceso directo a `localStorage`, generación de IDs, ordenación y cálculo del total mensual, mientras que `src/components/ExpenseForm.tsx` contiene la validación del importe.

## Goals / Non-Goals

**Goals:**
- Aislar el **Dominio** y la **Aplicación** de React y de `localStorage` (cero imports de `react` o APIs del navegador en `domain/` y `application/`).
- Definir el puerto `ExpenseRepository` como interfaz TypeScript para desacoplar la persistencia.
- Facilitar tests unitarios puros del dominio y casos de uso sin necesidad de montar componentes React.

**Non-Goals:**
- Añadir un contenedor de inyección de dependencias externo (basta con instanciación explícita en un composition root ligero).
- Cambiar la UI, estilos o añadir nuevas funcionalidades.

## Decisions

- **Estructura de carpetas en `src/`:**
  - `src/domain/expense.ts`: Tipos (`Expense`, `ExpenseCategory`, `NewExpenseInput`), constantes (`EXPENSE_CATEGORIES`) y funciones puras (`createExpense`, `sortExpensesByDateDesc`, `calculateMonthlyTotal`).
  - `src/domain/ports/expenseRepository.ts`: Interfaz `ExpenseRepository` (`getAll()`, `saveAll(expenses)`).
  - `src/application/expenseService.ts`: Clase o conjunto de funciones que reciben `ExpenseRepository` y exponen `list()`, `add(input)`, `remove(id)`, `getMonthlyTotal()`.
  - `src/infrastructure/localStorageExpenseRepository.ts`: Implementación de `ExpenseRepository` usando `localStorage` (`gastos_v1`).
  - `src/hooks/useExpenses.ts`: Adaptador React que conecta `ExpenseService` con el estado de React (`useState`).

## Risks / Trade-offs

- **Mayor número de archivos para una app pequeña:** → Mitigación: mantener las interfaces y servicios concisos y sin boilerplate innecesario; el beneficio en testabilidad y portfolio compensa el tamaño extra.
