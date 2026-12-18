# Tasks

## 1. Modelo de datos y persistencia local

- [x] 1.1 Crear `src/types/expense.ts` con la interfaz `Expense` y las categorías predefinidas (`Comida`, `Transporte`, `Ocio`, `Hogar`, `Salud`, `Otros`), verificando que `tsc --noEmit` compila sin errores.
- [x] 1.2 Crear `src/hooks/useExpenses.ts` con lectura/escritura segura en `localStorage` (`gastos_v1`), cálculo del total del mes actual y funciones `addExpense` y `deleteExpense`, verificando que maneja JSON inválido sin fallar.

## 2. Interfaz minimalista mobile-first

- [x] 2.1 Actualizar `index.html` (título, viewport móvil, meta theme-color) y `src/index.css` / `src/App.css` con un diseño limpio, minimalista y *mobile-first*, verificando que se ve correctamente en pantalla móvil.
- [x] 2.2 Implementar `src/components/ExpenseForm.tsx` con validación de importe positivo, selector de categoría con valor por defecto, nota opcional y fecha por defecto hoy, verificando que al enviar resetea importe y nota.
- [x] 2.3 Implementar `src/components/ExpenseList.tsx` y conectar todo en `src/App.tsx` mostrando el total del mes actual, la lista cronológica descendente, el estado vacío y el botón de eliminar, verificando con `npm run build` que compila sin errores.
