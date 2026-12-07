---
name: sbg-redesign
description: Directrices de diseño editorial y reglas anti-slop adaptadas para AWS Student Builder Group UTP.
---

# Directrices de Rediseño: AWS SBG UTP

Estas directrices mantienen la identidad editorial y visual de la V2 aprobada de AWS Student Builder Group UTP. Consulta `docs/DESIGN.md` para las composiciones vigentes y `docs/WORKFLOW.md` para validar los cambios.

---

## 1. Principio de Autenticidad Estudiantil
- **Cero invenciones de datos**: No inventes fechas, métricas de asistentes, salas concretas, periodicidades fijas ni promesas no verificables.
- **Identidad universitaria real**: Refleja la voz y vida de una comunidad de estudiantes de la UTP, no una consultora empresarial B2B ni una startup de inteligencia artificial.
- **Preservación de recursos reales**: Las fotografías del equipo en el campus (`public/assets/photos/team/*.webp`) y los sellos oficiales de la UTP y AWS son el eje de credibilidad. No emplees imágenes de stock ni retratos ficticios.

---

## 2. Restricciones Anti-Slop (Taste Framework Adaptado)
- **Prohibidas las falsas consolas de comandos**: No construyas ventanas de terminal con botones estilo macOS ni prompts simulados de bash (`$ ./join.sh`) sin funcionalidad real.
- **Prohibido el lenguaje de consola**: Evita prompts simulados, barras dobles decorativas y ASCII art. Conserva las etiquetas editoriales aprobadas con barra simple, como `01 / NOSOTROS`.
- **Prohibidos los scroll cues decorativos**: No incluyas botones de "scroll" con flechas animadas saltando en el hero.
- **Prohibidos los falsos indicadores de estado**: No agregues luces verdes de "ACTIVE" o "LIVE" si no representan el estado dinámico real de un servicio.
- **Prohibidos los gradientes de texto cliché**: Evita gradientes violeta/cian de estilo IA generativa en textos destacados. Usa tipografía de peso contundente y alto contraste.
- **Composición deliberada en lugar de tarjetas clónicas**: Evita filas de 3 tarjetas idénticas si la información requiere jerarquía diferenciada.

---

## 3. Arquitectura y Reglas Técnicas
- **Stack inmutable**: React 19, TypeScript strict mode, Vite 8, Tailwind CSS v4, Framer Motion 14.
- **Prohibido introducir librerías de animación externas**: Todo el movimiento debe resolverse con Framer Motion y transiciones CSS nativas.
- **Accesibilidad estricta (WCAG 2.2 AA)**:
  - Ratio de contraste mínimo de 4.5:1 para texto normal y 3:1 para textos grandes y bordes activos.
  - Indicadores de foco visibles en todos los elementos interactivos (`:focus-visible`).
  - Respeta `prefers-reduced-motion` en CSS y mediante `useReducedMotion()` en Framer Motion.
  - Comprueba el foco del menú móvil al salir con Tab o Shift+Tab y al cerrar con Escape. La cabecera fija debe dejar visibles los controles enfocados y los destinos de ancla.
- **Tipografía**: Usa IBM Plex Sans Variable (fuente 3.1, paquete 1.0.0, pesos 400 a 700) e IBM Plex Mono (2.5.0, pesos 400 y 500) desde los WOFF2 Latin1 locales de IBM, bajo SIL OFL 1.1. Mantén los pesos en `src/index.css`, las licencias íntegras en `public/assets/fonts/` y la lista explícita de publicación en `vite.config.ts`.
- **Superficies de marca**: Usa Grey 850 y negro en la secuencia de la landing. Reserva la superficie morada integral para Cómo unirte y el CTA final. Consulta `docs/DESIGN.md` para tokens, tipografía y recursos originales.
