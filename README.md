# Travel Journal · Blog de Viajes

[Versión en español](./README.es.md)

[![Deploy to GitHub Pages](https://github.com/kevin0018/Blog-de-Viajes/actions/workflows/deploy.yml/badge.svg)](https://github.com/kevin0018/Blog-de-Viajes/actions/workflows/deploy.yml)

Follow the paths around Kyoto’s shrines, take the ferry across Sydney Harbour
or plan a few days in Rome. This bilingual journal pairs city walks with a
trip planner that lets you save and share your own route.

[Open Travel Journal](https://kevin0018.github.io/Blog-de-Viajes/en/) ·
[Explore destinations](https://kevin0018.github.io/Blog-de-Viajes/en/destinations/) ·
[Read the journal](https://kevin0018.github.io/Blog-de-Viajes/en/blog/)

![Lisbon’s yellow tram on the cover, with links to the catalogue and journal](./docs/blog-de-viajes-preview.jpg)

## Plan a trip

1. **Find a city.** Use the cover arrows to change the featured city or filter
   the catalogue by stay length, season, budget and travel style.
2. **Read the guide.** Open a postcard for a quick look at when to go and
   where to start. Continue to the full guide or go straight to the planner.
3. **Make the route yours.** Choose 1, 3 or 5 days. Add, remove and reorder
   stops, then copy the link. It opens the same route on another device.
   The browser also saves your last itinerary for each city.

Try [a five-day London itinerary](https://kevin0018.github.io/Blog-de-Viajes/en/destinations/london/?dias=5&paradas=westminster,borough-market,south-kensington,notting-hill,greenwich#itinerary).
Switch to Spanish and the stops stay in order. The language switch also
keeps your destination filters and place within a story.

## Screenshots

Select a screenshot to view it at full size. These captures come from the
generated site in Chromium.

| Destination filters | Rome city guide | About the journal |
| --- | --- | --- |
| [![City postcards below the four filters](./docs/destinations-preview.jpg)](./docs/destinations-preview.jpg) | [![Rome, the Colosseum and a link to build an itinerary](./docs/rome-preview.jpg)](./docs/rome-preview.jpg) | [![Introduction with a link to the Kyoto walk](./docs/about-preview.jpg)](./docs/about-preview.jpg) |

| Journal on mobile | London itinerary | Contact |
| --- | --- | --- |
| [![City stories and planning notes, featuring Kyoto](./docs/journal-mobile.jpg)](./docs/journal-mobile.jpg) | [![Five days in London with editable stops](./docs/itinerary-mobile.jpg)](./docs/itinerary-mobile.jpg) | [![Contact card with GitHub links over Copenhagen harbour](./docs/contact-mobile.jpg)](./docs/contact-mobile.jpg) |

The [Kyoto walk](https://kevin0018.github.io/Blog-de-Viajes/en/blog/kyoto-beyond-the-torii/)
has a section index and a link to the city guide. [About](https://kevin0018.github.io/Blog-de-Viajes/en/about/)
introduces the journal. [Contact](https://kevin0018.github.io/Blog-de-Viajes/en/contact/)
links to the author’s GitHub profile and the form for suggesting a destination.

## Architecture

```mermaid
flowchart LR
  visitor["Visitor"] --> pages["Nuxt pages"]
  pages --> content["Typed articles + destinations"]
  pages --> planner["Itinerary composable"]
  planner --> storage["Versioned localStorage"]
  planner --> url["Shareable URL state"]
  content --> seo["Canonical + JSON-LD + sitemap"]
  pages --> generate["Nuxt static generation"]
  seo --> generate
  generate --> github["GitHub Pages"]
```

The deployed application is fully static. The browser owns itinerary state,
while the `dias` and `paradas` query parameters carry the duration and ordered
stop IDs in shared links. No account is required.

### Decisions worth reviewing

- Shared typed sources drive listings, detail pages, filters, metadata, and the
  generated sitemap without duplicating content.
- URL state takes precedence over local persistence when a shared itinerary is
  opened. Later edits update both the URL and local storage.
- Pure itinerary utilities are kept separate from Vue lifecycle and browser
  storage concerns.
- The image pipeline generates responsive AVIF assets with WebP fallbacks while
  preserving crawler-friendly social images.
- Router scroll behavior is explicit, preventing a late Nuxt loading hook from
  overriding a visitor's manual scroll.
- The cover changes only on request. Transitions and scrolling respect
  `prefers-reduced-motion`.

## Stack

- **Application:** Nuxt 3, Vue 3, and TypeScript
- **Interface:** Tailwind CSS 4, custom design tokens, Nuxt Icon, and Nuxt Fonts
- **Content:** typed article and destination modules with dynamic routes
- **State:** Vue composables, URL query parameters, and versioned local storage
- **Media:** Sharp, responsive AVIF, and WebP fallbacks
- **Testing:** Vitest, Vue Test Utils, happy-dom, and Playwright
- **Delivery:** pnpm, GitHub Actions, static generation, and GitHub Pages

## Project structure

```text
Blog-de-Viajes/
├── app/                       # Router behavior
├── components/                # Header, footer, media, and trip planner
├── composables/               # Itinerary, canonical, and JSON-LD behavior
├── data/                      # Typed articles and destinations
├── pages/                     # Static and dynamic Nuxt routes
├── scripts/                   # Reproducible image optimization
├── server/routes/             # Sitemap generated from shared content
├── tests/                     # Unit, component, and browser tests
├── types/                     # Public content and itinerary contracts
└── utils/                     # Pure itinerary and site utilities
```

## Local development

Use Node.js 22 and the pnpm version pinned in [package.json](./package.json).

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000/Blog-de-Viajes/). It uses the
same base path as GitHub Pages. Before the first end-to-end run, install
Chromium with `pnpm exec playwright install chromium`.

## Commands

```bash
pnpm lint             # ESLint
pnpm typecheck        # Nuxt and Vue type checking
pnpm test             # Unit and component tests
pnpm test:e2e         # Chromium end-to-end checks
pnpm images:optimize  # Regenerate AVIF and WebP assets from source JPGs
pnpm generate         # Generate the complete static site
```

## GitHub Pages deployment

Every push to `main` runs linting, type checking, Vitest, Playwright, and static
generation before GitHub Actions publishes `.output/public`. The workflow can
also be started manually.

A compatibility deployment through the `gh-pages` branch remains available:

```bash
pnpm generate
pnpm deploy
```

## Content and photo credits

The guides are editorial starting points, not live advice about visas, safety,
prices, or accessibility. Travel photography comes from Unsplash and retains
author attribution in the interface.

The cover, destination cards, quick guides and city pages share responsive AVIF
and WebP files. The [catalogue](./data/destinations.ts) links to the original
photo and photographer for each city. The cover features
[Lisbon by Aayush Gupta](https://unsplash.com/photos/yellow-tram-in-historic-lisbon-street-ljhCEaHYWJ8),
[Barcelona by Logan Armstrong](https://unsplash.com/es/fotos/vista-aerea-de-los-edificios-de-la-ciudad-durante-el-dia-hVhfqhDYciU),
[Istanbul by Vitor Vilas Boas](https://unsplash.com/photos/galata-tower-in-istanbul-street-kxJXRI5i-vU)
and [Sydney by Photoholgic](https://unsplash.com/photos/sydney-opera-house-australia-xmW_c5chJys).
All are available under the [Unsplash License](https://unsplash.com/license).

Keep the source JPGs in `assets/images` outside the static output. Record the
source height and ascending widths in [the image manifest](./data/destination-photos.json).
The last width must match the source. Run `pnpm images:optimize sydney-cover`
to rebuild a single city. Existing social image URLs stay available.
