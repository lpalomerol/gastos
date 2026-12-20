# Design

## Context

`App.tsx` renders `.tabs` with "Lista de gastos" and "Resumen por semanas", while `ExpenseList.tsx` currently renders `.expense-list-header` containing `.btn-export`. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Place `.btn-export` inside `.tabs` in `App.tsx`, aligned vertically (`align-items: center`) at the same height as the tab buttons.
- Keep `ExpenseList.tsx` focused on rendering the grouped expense list and inline edit/delete actions.

**Non-Goals:**
- Changing CSV serialization or download behavior.

## Decisions

1. **Flex layout in `.tabs`**:
   - *Rationale*: `.tabs` already uses `display: flex; gap: 0.5rem;`. Adding `align-items: center;` and placing `.btn-export` (`flex-shrink: 0`) at the right end of `.tabs` keeps both tab buttons (`flex: 1`) and the export icon button on a single aligned row.
