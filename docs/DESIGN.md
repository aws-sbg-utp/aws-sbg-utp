# Sistema de diseño de AWS SBG UTP

La identidad usa el chip morado como marca principal y el escudo hexagonal como marca complementaria. Las cuadrículas y los módulos geométricos acompañan a Hero, Nosotros y el cierre. Las fotografías del equipo conservan sus originales y se muestran en cajas 4:5.

## Color y superficies

La paleta oficial vive en `src/index.css` con Tailwind CSS v4 y tokens semánticos.

| Token de marca | Valor | Aplicación |
|---|---|---|
| Purple | `#AD5CFF` | Marca, CTA primario, acentos y superficies de Cómo unirte y cierre |
| Grey 850 | `#161D26` | Fondo principal y texto sobre morado |
| Black | `#000000` | Nosotros, Canales y FAQ |
| White | `#FFFFFF` | Texto principal sobre oscuro |
| Grey | `#656871` | Divisiones estructurales y bordes |
| Amber | `#FF9900` | Acento asociado a AWS |
| Blue | `#44B4FF` | Acento informativo disponible en el kit |
| Magenta | `#FF57EA` | Acento de una celda y de actividad |
| Mint | `#03E582` | Acento de actividad |
| Superficie elevada | `#202734` | Estado de módulos y popover |
| Texto secundario | `#C5C7CD` | Lectura secundaria sobre oscuro |

El foco sobre oscuro usa morado y sobre morado usa Grey 850. El morado sobre Grey 850 da 4,65:1, mientras que sobre la superficie elevada da 4,10:1. En esta última, los textos de los módulos y del popover usan blanco o texto secundario.

## Tipografía

El sistema usa pilas locales del sistema para texto y titulares, y una pila monoespaciada para etiquetas, índices y cargos. Amazon Ember, Ember Display y Ember Mono están previstos para esos roles cuando exista autorización de distribución web. Los TTF originales permanecen en `public/assets/fonts/`; su presencia allí no acredita licencia. El build excluye las fuentes de `dist/assets/fonts/` salvo las que se aprueben de forma expresa en `vite.config.ts`. Las fuentes externas de Google ya no se solicitan.

La escala fluida usa 36–72 px para el H1, 30–48 px para los H2, 20–26 px para los H3 y 16–20 px para el cuerpo según el rol. Las etiquetas usan 13 px y se conservan literales, incluidos los índices del brief.

## Layout y componentes

- Contenedor de hasta 1320 px, rejilla de 4, 8 y 12 columnas a base, 768 px y 1024 px. Navbar fija de 64 px o 76 px.
- Hero y cierre distribuyen contenido y gráfica en 7/5 columnas. Nosotros invierte la composición a 5/7 y FAQ utiliza 4/8. El contenido precede a la gráfica en pantallas pequeñas.
- `CtaButton` ofrece las variantes primaria, secundaria, oscura y enlace de texto. Recibe el icono funcional como elemento JSX. `SectionTag` mantiene la convención monoespaciada.
- `GeometricGrid` usa CSS para las celdas y los originales del kit para las marcas. `PixelIcon` conserva proporciones SVG y `SocialIcon` utiliza los PNG blancos en su tamaño nativo.
- Las superficies de módulo comparten líneas de 1 px. El radio de los botones es de 8 px. El equipo usa fotografías originales sin superponer elementos sobre el rostro.

## Accesibilidad y movimiento

El menú y la FAQ usan botones nativos, estado anunciado y foco visible. La navegación preserva los fragmentos y permite saltar directamente al contenido. El barranquero abre un diálogo contextual con devolución de foco al cerrar con Escape o su botón. Los estilos y Motion consultan movimiento reducido. Se comprueban los layouts con teclado, zoom, ventanas bajas y pantallas de 320 a 1920 px.

## Assets públicos

Los logos AWS y SBG viven en `public/assets/branding/aws/` y `public/assets/branding/sbg/`. Los iconos pixelados están bajo `icons/pixel/`; las marcas sociales bajo `icons/social/`. El barranquero está en `illustrations/` y las fotos de integrantes en `photos/team/`.

Los derivados versionados del chip táctil, del sello hexagonal y de Open Graph se guardan junto a las marcas SBG. Si un derivado cambia, se publica bajo otro nombre para conservar la compatibilidad con la caché declarada en `amplify.yml`.
