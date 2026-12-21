# Proposal

## Why

La aplicación de gastos va a publicarse como proyecto de código abierto bajo licencia MIT para servir como ejemplo de ingeniería de software y Spec-Driven Development en el portfolio profesional de `lpalomerol`. Actualmente, la interfaz no muestra información de autoría ni de licencia, y el repositorio carece de un archivo `LICENSE` y de los pasos documentados para su apertura pública en GitHub.

## What Changes

- Añadir un `<footer>` minimalista en la interfaz principal (`src/App.tsx`) que indique que la aplicación es Open Source (licencia MIT) y muestre el copyright de `lpalomerol` (con enlace opcional al repositorio).
- Crear el archivo `LICENSE` en la raíz del proyecto con la licencia MIT a nombre de `lpalomerol` (2026).
- Actualizar `README.md` con una sección de licencia que refleje la licencia MIT.
- Documentar en las tareas el cambio de visibilidad del repositorio en GitHub a público (vía `gh repo edit --visibility public` o desde la configuración de GitHub).

## Capabilities

### New Capabilities
- `app-footer`: Footer minimalista en la aplicación que muestra la naturaleza Open Source (MIT) y el copyright de `lpalomerol`.

### Modified Capabilities
<!-- Sin cambios en requisitos de capacidades existentes -->

## Impact

- `src/App.tsx` y `src/App.css`: incorporación y estilos del elemento `<footer>` respetando el diseño mobile-first y los temas claro/oscuro.
- `LICENSE`: nuevo archivo de licencia MIT en la raíz del repositorio.
- `README.md`: referencia a la licencia MIT.
- `tests/`: test unitario para verificar que el footer se renderiza con el texto de Open Source y copyright `lpalomerol`.
- Repositorio GitHub: cambio de visibilidad de privado a público.
