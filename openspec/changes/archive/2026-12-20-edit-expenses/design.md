# Design

## Context

Expenses are managed through `ExpenseService` (`src/application/expenseService.ts`), `useExpenses` (`src/hooks/useExpenses.ts`), and rendered in `ExpenseList.tsx`. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**
- Allow editing any recorded expense's `amount`, `type`, `category`, `date`, and `note` while preserving `id` and `createdAt`.
- Provide an inline edit experience directly on the expense item in `ExpenseList.tsx` so it feels fast on mobile without modals or page navigation.
- Validate that `amount > 0` before saving.

**Non-Goals:**
- Bulk editing multiple expenses at once.
- Edit history / audit log.

## Decisions

1. **Inline editing in `ExpenseList.tsx` vs reusing `ExpenseForm.tsx`**:
   - *Rationale*: Inline editing keeps the user's scroll position in the list and avoids scrolling back up to the top form. Only one item is in edit mode at a time (`editingId: string | null`).

2. **`ExpenseService.update(id: string, input: NewExpenseInput): Expense[]`**:
   - *Rationale*: Uses `createExpense(input, existing.id, existing.createdAt)` to enforce the same validation (`amount > 0`), rounding to 2 decimals, and note trimming as `add()`, then saves via `repository.saveAll()` and returns `sortExpensesByDateDesc(updated)`.

## Risks / Trade-offs

- **[Changing `type` during edit]** → When the user changes `type` in the inline edit form, update `category` to the first category in `CATEGORIES_BY_TYPE[newType]` if the current category doesn't belong to the new type, matching `ExpenseForm` behavior.
