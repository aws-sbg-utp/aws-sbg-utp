# Flujo de trabajo y publicación

## Ramas y revisión

- `dev` es la rama de trabajo y revisión. Comprueba la rama, el estado local y los cambios preparados antes de editar.
- `main` es la rama de producción documentada para Amplify. Integra únicamente después de revisar el diff, comprobar los criterios de publicación y obtener autorización.
- Haz cambios pequeños y verificables. Usa commits descriptivos como `fix(a11y): mantener visible el foco del menú` o `docs: actualizar guía de mantenimiento`. La publicación y la reescritura de historial necesitan autorizaciones separadas.

## Validación local y CI

Con Node 22 LTS, parte del lockfile y ejecuta:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm run preview
```

GitHub Actions selecciona la línea **22** en push y pull request con destino a `main`. La versión exacta de una ejecución se obtiene del log de `actions/setup-node`. Para reproducir un resultado, registra la versión concreta de Node, npm y navegador. Consulta el [README](../README.md) para el requisito mínimo.

Sobre el preview de `dist/`, comprueba navegación y enlaces, menú móvil, FAQ, barranquero, fuentes, imágenes y consola. Revisa desde 320 px hasta escritorio, con teclado, zoom, reflow y movimiento reducido. Compara capturas equivalentes si hay cambios visuales. Los resultados y capturas de auditoría se guardan fuera del repositorio.

## AWS Amplify

El buildspec versionado usa `npm ci`, `npm run build` y `dist/`. El frontend estándar no necesita variables de entorno. Antes de publicar, revisa en Amplify:

1. Repositorio y rama conectada, versión exacta de Node, imagen de build, directorio de aplicación y cualquier sustitución del buildspec.
2. Comandos, salida, estado del dominio y reglas de rutas o redirección administradas en la consola.
3. Cabeceras declaradas y efectivas. El buildspec incluye `nosniff`, `DENY`, Referrer-Policy, Permissions-Policy, CSP restrictiva (`default-src 'self'`; estilos en línea permitidos para Framer Motion) y HSTS, además de caché inmutable para JS y CSS con hash, caché de una hora para fuentes y recursos gráficos y revalidación para fotografías. Comprueba las cabeceras reales en el despliegue de `dev`; si se añaden recursos externos, revisa y actualiza la CSP con pruebas de carga.
4. Correspondencia del artefacto publicado con la versión aprobada. Revisa HTML, fuentes IBM locales, imagen social, URLs y cabeceras desde el dominio oficial.

El build local y la configuración versionada permiten preparar la revisión. La consola y una prueba HTTP del despliegue autorizado confirman el comportamiento efectivo.

## Historial de recursos retirados

Los archivos tipográficos propietarios retirados siguen siendo accesibles en commits históricos. Su permiso de redistribución está pendiente. Cualquier saneamiento requiere respaldo privado verificado, ensayo en clon independiente, comparación de árboles y una decisión coordinada con quienes mantienen clones o ramas. Evita volver a compartir referencias antiguas durante una migración.
