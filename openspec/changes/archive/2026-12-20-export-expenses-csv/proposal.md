# Proposal

## Why

Users currently have no way to extract their recorded expenses from the app for external analysis, backup, or sharing (e.g., opening in Excel/Google Sheets). Providing a one-tap CSV export directly from the expense list solves this need, especially on mobile devices where the app is primarily used as a PWA.

## What Changes

- Add an export action button with an export icon in the expense list UI.
- Generate a UTF-8 CSV file containing all recorded expenses (date, type, category, amount, note) properly escaped for spreadsheet compatibility.
- Trigger a client-side file download (e.g., `gastos-YYYY-MM-DD.csv`) that works reliably on mobile browsers and installed PWAs.

## Capabilities

### New Capabilities
- `expense-export`: Export recorded expenses to a downloadable CSV file from the UI, including CSV serialization, proper escaping, and mobile-compatible download triggering.

### Modified Capabilities
<!-- None: existing expense-list requirements remain unchanged. -->

## Impact

- **Domain / Application**: Pure CSV serialization utility/function (e.g., in `src/application/` or `src/domain/`) formatting `Expense` records into CSV.
- **UI**: `src/components/ExpenseList.tsx` (or header/toolbar) to render the export icon button and handle empty-list state.
- **Browser APIs**: Uses `Blob`, `URL.createObjectURL`, and anchor download (`<a download>`) for client-side download without backend dependencies.
- **Tests**: Unit tests for CSV generation/escaping and component tests for the export button behavior.
