# Tasks

## 1. Licencia y documentación Open Source

- [x] 1.1 Crear el archivo `LICENSE` en la raíz del proyecto con el texto de la licencia MIT a nombre de `lpalomerol` (2026) y verificar que existe en la raíz.
- [x] 1.2 Añadir una sección de licencia en `README.md` indicando que el proyecto está bajo licencia MIT y verificar que enlaza correctamente a `LICENSE`.

## 2. Footer en la aplicación

- [x] 2.1 Añadir un `<footer>` semántico en `src/App.tsx` y sus estilos en `src/App.css` mostrando que la app es Open Source (MIT) y el copyright `© 2026 lpalomerol`, verificando visualmente que se adapta al diseño mobile-first y a los temas claro/oscuro.
- [x] 2.2 Añadir o actualizar un test en `tests/` que verifique que el `<footer>` se renderiza con el texto de Open Source y `lpalomerol`, y confirmar que `npm test` y `npm run lint` pasan sin errores.

## 3. Apertura del repositorio Git

- [x] 3.1 Cambiar la visibilidad del repositorio en GitHub a público (mediante `gh repo edit --visibility public` o desde Settings → Danger Zone en GitHub) y verificar que el repositorio es accesible públicamente.
