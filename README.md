# AWS Student Builder Group UTP

Landing de la comunidad estudiantil independiente AWS Student Builder Group de la Universidad Tecnológica de Pereira. Reúne información sobre actividades, participación, equipo y canales oficiales. [awsutp.cloud](https://awsutp.cloud/)

## Desarrollo local

La aplicación usa React 19, TypeScript estricto, Vite 8, Tailwind CSS 4, Framer Motion, Lucide y Oxlint. Usa npm y conserva `package-lock.json`.

**Recomendado:** Node.js 22 LTS, en la misma línea que GitHub Actions. Las herramientas del lockfile declaran como mínimo Node 20.19 en la línea 20 o 22.12 en la línea 22 y admiten ramas superiores. Para este proyecto usa **22.12 o posterior en la línea 22**. [Flujo de validación y publicación](docs/WORKFLOW.md)

```bash
npm ci
npm run dev
```

El servidor de desarrollo escucha por defecto en `http://localhost:5173/`.

| Comando | Propósito |
|---|---|
| `npm run lint` | Ejecutar Oxlint. |
| `npm run typecheck` | Verificar TypeScript. |
| `npm run build` | Verificar tipos y generar `dist/`. |
| `npm run preview` | Servir el build local, por defecto en `http://localhost:4173/`. |

## Estructura

- `src/App.tsx` compone la landing y coordina la navegación por fragmentos.
- `src/components/` contiene las secciones y sus interacciones. `ui/` reúne los componentes visuales compartidos.
- `src/data/content.ts` contiene colecciones y enlaces. Los textos de presentación de cada sección también se editan en su componente.
- `src/index.css` contiene los tokens y estilos de la V2, con IBM Plex Sans Variable y Mono locales.
- `public/assets/` conserva imágenes, logos, iconos, fuentes y avisos publicados. `design-kit/assets/` conserva los originales y variantes no publicadas. `index.html` contiene los metadatos públicos.

Para actualizar contenido y canales, usa la [guía de mantenimiento](docs/PROJECT.md). Para tipografía, recursos y composición, consulta la [guía de diseño](docs/DESIGN.md).

## Contribución y publicación

Desarrolla y valida en `dev`. `main` es la rama de producción documentada para AWS Amplify. El archivo `amplify.yml` instala con `npm ci`, ejecuta `npm run build` y define `dist/` como artefacto. Antes de integrar, revisa las pruebas y la configuración efectiva de hosting, y obtén aprobación para la publicación. [Proceso y comprobaciones](docs/WORKFLOW.md)

## Licencias

La licencia MIT del repositorio cubre el código propio. IBM Plex se distribuye bajo SIL OFL 1.1 con sus avisos originales. Las marcas, logos, fotografías, ilustraciones y otros recursos de terceros conservan sus derechos y condiciones de uso. [MIT](LICENSE) · [Procedencia y manejo de recursos](docs/DESIGN.md)
