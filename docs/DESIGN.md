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

IBM Plex Sans usa los pesos 400 para cuerpo, 500 para navegación, 600 para subtítulos, botones, nombres y preguntas del FAQ, y 700 para H1 y H2 de sección. IBM Plex Mono usa 400 para numeraciones y metadatos, y 500 para etiquetas, cargos y encabezados del pie. El popover mantiene la misma jerarquía de familias.

Los WOFF2 provienen de [IBM Plex Sans Variable 3.1, paquete 1.0.0](https://github.com/IBM/plex/tree/2e90fe366fdc27c12682db13e5aa20ded3d90908/packages/plex-sans-variable) y de [IBM Plex Mono 2.5.0](https://github.com/IBM/plex/releases/tag/%40ibm%2Fplex-mono%402.5.0). Son subconjuntos Latin1 distribuidos por IBM. Se conservan sus binarios y avisos de licencia íntegros, bajo SIL OFL 1.1, en `public/assets/fonts/ibm-plex-sans/` y `public/assets/fonts/ibm-plex-mono/`. Los nombres incluyen la versión de distribución para distinguir cada binario en la caché.

Los `@font-face` son locales, declaran `font-display: swap` y mantienen pilas de reserva del sistema. El HTML precarga el WOFF2 variable de Sans. El build filtra `dist/assets/fonts/` mediante una lista explícita de los tres binarios aprobados y sus dos licencias. Los originales propietarios retirados permanecen en un respaldo privado fuera del repositorio.

La escala fluida usa 38–72 px para el H1, 32–52 px para los H2 y 22–28 px para los títulos de módulo. El cuerpo general usa 17–19 px y el destacado, 18–22 px. Las etiquetas usan 13–14 px y conservan los índices del brief.

## Layout y componentes

- Contenedor de hasta 1320 px, rejilla de 4, 8 y 12 columnas a base, 768 px y 1024 px. Navbar fija de 64 px o 76 px.
- Hero y cierre distribuyen contenido y gráfica en 7/5 columnas. Nosotros invierte la composición a 5/7 y FAQ utiliza 4/8. El contenido precede a la gráfica en pantallas pequeñas.
- `CtaButton` ofrece las variantes primaria, secundaria, oscura y enlace de texto. Recibe el icono funcional como elemento JSX. `SectionTag` mantiene la convención monoespaciada.
- `GeometricGrid` distingue tres composiciones. Hero usa una retícula parcial de módulos cuadrados en un plano de 6 × 5, reducido a 6 × 4 en móvil, con el chip en una pieza de 3 × 3. Nosotros presenta el escudo en un marco sin líneas internas. El cierre usa 6 × 3 con el icono de Equipo en un campo oscuro. Las superficies opacas cubren la retícula bajo cada símbolo.
- `PixelIcon` conserva las proporciones SVG y `SocialIcon` utiliza los PNG blancos a 24 px. En Canales, la caja que enmarca el icono refuerza su presencia. Cómo unirte utiliza tres filas con divisiones horizontales, y Equipo limita el ancho del conjunto de retratos a 67 rem.
- Las superficies de módulo comparten líneas de 1 px. El radio de los botones es de 8 px. El equipo usa fotografías originales sin superponer elementos sobre el rostro. Las fotos del equipo desactivan el arrastre y el menú contextual para disuadir descargas casuales, sin impedir capturas ni acceso desde el navegador.

## Accesibilidad y movimiento

El menú y la FAQ usan botones nativos, estado anunciado y foco visible. La navegación preserva los fragmentos y permite saltar directamente al contenido. El barranquero abre un diálogo contextual con devolución de foco al cerrar con Escape o su botón. Los estilos y Motion consultan movimiento reducido. Se comprueban los layouts con teclado, zoom, ventanas bajas y pantallas de 320 a 1920 px.

## Assets públicos

Los logos AWS y SBG viven en `public/assets/branding/aws/` y `public/assets/branding/sbg/`. Los iconos pixelados están bajo `icons/pixel/`; las marcas sociales bajo `icons/social/`. El barranquero está en `illustrations/` y las fotos de integrantes en `photos/team/`. Los originales y las variantes no publicadas del kit se conservan en `design-kit/assets/`, fuera de `public/`, para no incluirlos en el artefacto.

Las variantes gráficas oficiales se conservan intencionalmente. La licencia MIT cubre el código propio. IBM Plex conserva sus avisos SIL OFL 1.1. Para logos AWS, identidad SBG, fotografías e ilustraciones, valida la procedencia y las condiciones específicas antes de redistribuir o modificar los recursos.

Incorpora cada recurso en la categoría existente, usa nombres descriptivos, registra procedencia y licencia y verifica su referencia de aplicación o metadatos. Reserva dimensiones y comprueba el recurso en `dist/`. Un archivo en `public/` puede terminar en el artefacto aunque ningún navegador lo solicite.

Los derivados versionados del chip táctil, del sello hexagonal y de Open Graph se guardan junto a las marcas SBG. Si un derivado cambia, se publica bajo otro nombre para evitar mezclas con versiones anteriores en la caché. `amplify.yml` aplica caché inmutable a JS y CSS con hash, caché de una hora a fuentes y recursos gráficos, y revalidación a fotografías.
