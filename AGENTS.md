# Directrices para agentes — AWS Student Builder Group UTP

## Proyecto y alcance

Esta landing comunitaria es una SPA estática sin router, backend ni CMS. React 19, TypeScript estricto, Vite 8, Tailwind CSS 4, Framer Motion y Lucide forman el stack. Oxlint revisa el código. Amplify aloja el artefacto `dist/` desde `main`. Consulta [README](README.md) para requisitos y comandos.

- Preserva la V2 aprobada. Limita ajustes visuales a problemas de accesibilidad, funcionalidad o adaptación reproducibles.
- Usa el contenido confirmado en `src/data/content.ts` y los textos propios de cada sección. No inventes datos, eventos, destinos ni vínculos institucionales.
- Conserva fotos reales, logos, ilustraciones y variantes oficiales. Verifica referencias directas, dinámicas y de metadatos antes de proponer cambios de assets.
- Mantén IBM Plex local y conserva los avisos OFL. El filtro de Vite publica únicamente las fuentes y licencias autorizadas. No reincorpores fuentes propietarias pendientes de autorización.
- Conserva el tipado estricto y las reglas de lint. Usa el stack existente antes de proponer dependencias o abstracciones nuevas.
- Protege secretos y datos privados. Guarda capturas, logs, resultados y respaldos sensibles fuera del árbol versionado.

## Validación

Ejecuta `npm run lint`, `npm run typecheck` y `npm run build`. Para cambios de interfaz o interacción, prueba `dist/` con `npm run preview`. Comprueba teclado, foco visible, contraste, reflow, movimiento reducido, enlaces y recursos locales. Documenta motores, anchos y comprobaciones pendientes. [Flujo de trabajo](docs/WORKFLOW.md)

## Git y publicación

Trabaja en `dev` y revisa estado, índice y archivos nuevos antes de editar. Preserva el trabajo existente. La integración a `main`, las operaciones remotas, las reescrituras de historial y los despliegues requieren autorización explícita.

[Contenido y mantenimiento](docs/PROJECT.md) · [Identidad y assets](docs/DESIGN.md)
