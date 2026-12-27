# Blog de Viajes

[English version](./README.md)

[![Despliegue en GitHub Pages](https://github.com/kevin0018/Blog-de-Viajes/actions/workflows/deploy.yml/badge.svg)](https://github.com/kevin0018/Blog-de-Viajes/actions/workflows/deploy.yml)

Recorre los senderos de Kioto entre torii, cruza el puerto de Sídney en
ferri o prepara una escapada a Roma. Este cuaderno bilingüe combina crónicas
y guías de ciudad con un planificador para guardar y compartir tu propia ruta.

[Abrir Blog de Viajes](https://kevin0018.github.io/Blog-de-Viajes/) ·
[Explorar destinos](https://kevin0018.github.io/Blog-de-Viajes/destinations/) ·
[Leer el cuaderno](https://kevin0018.github.io/Blog-de-Viajes/blog/)

![Portada con el tranvía amarillo de Lisboa y los accesos al catálogo y al cuaderno](./docs/blog-de-viajes-preview-es.jpg)

## Planear una escapada

1. **Elige una ciudad.** Cambia de portada con las flechas o filtra el
   catálogo por duración, época, presupuesto y estilo de viaje.
2. **Consulta la guía.** Abre una postal para ver cuándo ir y por dónde
   empezar. Puedes seguir leyendo la ficha completa o ir al planificador.
3. **Prepara tu ruta.** Elige 1, 3 o 5 días. Añade, quita y reordena paradas.
   Copia el enlace para abrir la misma ruta en otro dispositivo. El navegador
   también guarda el último itinerario de cada ciudad.

Prueba [una ruta de cinco días por Londres](https://kevin0018.github.io/Blog-de-Viajes/destinations/london/?dias=5&paradas=westminster,borough-market,south-kensington,notting-hill,greenwich#itinerary).
Al cambiar a inglés se conserva el orden de las paradas. El selector de idioma
también mantiene los filtros de destinos y la sección de la crónica que estás leyendo.

## Capturas

Selecciona una imagen para verla a tamaño completo. Las capturas muestran
el sitio estático en Chromium.

| Filtros de destinos | Guía de Roma | Sobre mí |
| --- | --- | --- |
| [![Postales de ciudades bajo los cuatro filtros](./docs/destinations-preview-es.jpg)](./docs/destinations-preview-es.jpg) | [![El Coliseo y el acceso al planificador de Roma](./docs/rome-preview-es.jpg)](./docs/rome-preview-es.jpg) | [![Presentación y enlace al paseo por Kioto](./docs/about-preview-es.jpg)](./docs/about-preview-es.jpg) |

| Cuaderno en móvil | Itinerario de Londres | Contacto |
| --- | --- | --- |
| [![Crónicas y consejos con Kioto como lectura destacada](./docs/journal-mobile-es.jpg)](./docs/journal-mobile-es.jpg) | [![Cinco días en Londres con paradas editables](./docs/itinerary-mobile-es.jpg)](./docs/itinerary-mobile-es.jpg) | [![Postal con enlaces a GitHub sobre el puerto de Copenhague](./docs/contact-mobile-es.jpg)](./docs/contact-mobile-es.jpg) |

El [paseo por Kioto](https://kevin0018.github.io/Blog-de-Viajes/blog/kyoto-beyond-the-torii/)
incluye un índice por secciones y un enlace a la ficha de la ciudad.
[Sobre mí](https://kevin0018.github.io/Blog-de-Viajes/about/) presenta el cuaderno.
Desde [Contacto](https://kevin0018.github.io/Blog-de-Viajes/contact/) puedes visitar
el perfil del autor en GitHub o proponer un destino.

## Arquitectura

```mermaid
flowchart LR
  visitor["Visitante"] --> pages["Páginas Nuxt"]
  pages --> content["Artículos + destinos tipados"]
  pages --> planner["Composable de itinerario"]
  planner --> storage["localStorage versionado"]
  planner --> url["Estado compartible en URL"]
  content --> seo["Canonical + JSON-LD + sitemap"]
  pages --> generate["Generación estática Nuxt"]
  seo --> generate
  generate --> github["GitHub Pages"]
```

La aplicación desplegada es completamente estática. El navegador conserva el
itinerario y los parámetros `dias` y `paradas` del enlace indican la duración
y el orden de las paradas. No hace falta crear una cuenta.

### Decisiones que merece la pena revisar

- Las mismas fuentes tipadas alimentan listados, detalles, filtros, metadatos y
  sitemap sin duplicar contenido.
- Al abrir un itinerario compartido, la URL tiene prioridad sobre la
  persistencia local. Las ediciones posteriores actualizan ambos estados.
- Las utilidades puras del itinerario están separadas del ciclo de vida de Vue
  y de las APIs del navegador.
- El pipeline de imágenes genera AVIF responsive con fallback WebP y conserva
  imágenes sociales compatibles con crawlers.
- El scroll del router es explícito para impedir que un hook tardío de Nuxt
  sobrescriba el desplazamiento manual del visitante.
- La portada cambia al pulsar las flechas. Las transiciones y el desplazamiento
  respetan `prefers-reduced-motion`.

## Tecnologías

- **Aplicación:** Nuxt 3, Vue 3 y TypeScript
- **Interfaz:** Tailwind CSS 4, design tokens, Nuxt Icon y Nuxt Fonts
- **Contenido:** módulos tipados de artículos y destinos con rutas dinámicas
- **Estado:** composables de Vue, parámetros de URL y almacenamiento versionado
- **Multimedia:** Sharp, AVIF responsive y fallback WebP
- **Testing:** Vitest, Vue Test Utils, happy-dom y Playwright
- **Entrega:** pnpm, GitHub Actions, generación estática y GitHub Pages

## Estructura del proyecto

```text
Blog-de-Viajes/
├── app/                       # Comportamiento del router
├── components/                # Header, footer, multimedia y planificador
├── composables/               # Itinerario, canonical y JSON-LD
├── data/                      # Artículos y destinos tipados
├── pages/                     # Rutas estáticas y dinámicas de Nuxt
├── scripts/                   # Optimización reproducible de imágenes
├── server/routes/             # Sitemap generado desde el contenido
├── tests/                     # Tests unitarios, de componente y navegador
├── types/                     # Contratos de contenido e itinerario
└── utils/                     # Utilidades puras del itinerario y del sitio
```

## Desarrollo local

Usa Node.js 22 y la versión de pnpm indicada en [package.json](./package.json).

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Abre el [sitio local](http://localhost:3000/Blog-de-Viajes/). Utiliza la
misma ruta base que GitHub Pages. Antes de ejecutar las pruebas E2E por
primera vez, instala Chromium con `pnpm exec playwright install chromium`.

## Comandos

```bash
pnpm lint             # ESLint
pnpm typecheck        # Comprobación de tipos de Nuxt y Vue
pnpm test             # Tests unitarios y de componente
pnpm test:e2e         # Comprobaciones E2E en Chromium
pnpm images:optimize  # Regenera AVIF y WebP desde los JPG fuente
pnpm generate         # Genera el sitio estático completo
```

## Despliegue en GitHub Pages

Cada push a `main` ejecuta lint, tipos, Vitest, Playwright y generación estática
antes de que GitHub Actions publique `.output/public`. El workflow también se
puede iniciar manualmente.

Se conserva un despliegue de compatibilidad mediante la rama `gh-pages`:

```bash
pnpm generate
pnpm deploy
```

## Contenido y créditos fotográficos

Las guías son puntos de partida editoriales, no información en tiempo real sobre
visados, seguridad, precios o accesibilidad. Las fotografías proceden de
Unsplash y mantienen la atribución de sus autores en la interfaz.

La portada, las tarjetas, las guías rápidas y las fichas comparten archivos
AVIF y WebP adaptados a cada pantalla. El [catálogo](./data/destinations.ts)
enlaza a la foto original y a su autor en cada ciudad. En portada aparecen
[Lisboa de Aayush Gupta](https://unsplash.com/photos/yellow-tram-in-historic-lisbon-street-ljhCEaHYWJ8),
[Barcelona de Logan Armstrong](https://unsplash.com/es/fotos/vista-aerea-de-los-edificios-de-la-ciudad-durante-el-dia-hVhfqhDYciU),
[Estambul de Vitor Vilas Boas](https://unsplash.com/photos/galata-tower-in-istanbul-street-kxJXRI5i-vU)
y [Sídney de Photoholgic](https://unsplash.com/photos/sydney-opera-house-australia-xmW_c5chJys).
Todas están disponibles con [licencia de Unsplash](https://unsplash.com/license).

Los JPG fuente se guardan en `assets/images`, fuera del sitio estático.
Registra la altura original y los anchos en orden ascendente en el
[manifiesto de imágenes](./data/destination-photos.json). El último ancho
debe coincidir con el original. Ejecuta `pnpm images:optimize sydney-cover`
para regenerar una ciudad. Se mantienen las URL de las imágenes para redes sociales.
