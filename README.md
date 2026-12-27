# DreamWay Travel

Arabic-first (RTL) travel discovery website for **DreamWay Travel**, an independent travel brand.
The current build is a **frontend demo**: all destinations, packages, prices and itineraries are
illustrative and clearly labelled as demo content. There is no backend, booking or payment system.

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing page: feeling-first discovery, destinations carousel, featured sample trips, comparison, suggested planning journey |
| `/trips` | Trips & Packages: search, filters (destination, type, duration, sample price), sorting, comparison tray |
| `/trips/:slug` | Trip details: overview, day-by-day itinerary, included/excluded, gallery lightbox, related trips, inquiry placeholder |
| `/destinations` | Destinations: search, direction/feeling/has-packages filters, editorial grid |
| `/destinations/:slug` | Destination details: overview, highlights, associated packages (derived from package data), same-area destinations |
| `*` | 404 page |

## Stack

- React 19, TypeScript, Vite 8
- React Router (data mode, `src/routes.ts`), trip and destination pages lazy-loaded
- Tailwind CSS v4 (brand tokens in `src/index.css`)
- Fonts: Noto Kufi Arabic (headings), IBM Plex Sans Arabic (body) via Google Fonts
- No animation library: the "Route Lines" motion system is CSS plus small hooks in `src/motion/motion.ts`, using the View Transitions API where supported. All motion respects `prefers-reduced-motion`.

## Project structure

```
src/
  components/   layout, header/footer, package card, comparison, gallery, itinerary, inquiry CTA, shared UI
  pages/        HomePage, TripsPage, TripDetailPage, DestinationsPage, DestinationDetailPage, NotFoundPage
  data/         packages.ts (sample packages, single source), destinations.ts (destination records, trips derived), landing.ts (landing discovery content)
  compare/      useCompare.ts (shared comparison store, sessionStorage)
  config/       inquiry.ts (inquiry channels; intentionally empty and disabled)
  motion/       motion.ts (scroll reveal, parallax, tilt)
public/         images, brand logo, favicon
docs/ROADMAP.md project phases and next steps
```

## Run locally

Requires Node.js and pnpm (versions in `.mise.toml`).

```bash
pnpm install
pnpm dev        # development server
pnpm build      # production build to dist/
pnpm preview    # serve the production build locally
```

## Content and data

- Sample packages live in `src/data/packages.ts` (`TravelPackage` type). Replace this module, or back it with an API returning the same shape, when real inventory exists.
- Every place that shows packages displays the notice: «هذه باقات تجريبية لأغراض العرض، وسيتم تحديثها بالرحلات الفعلية قريباً.»
- Inquiry is disabled on purpose (`src/config/inquiry.ts`). No contact details are shown until real ones are confirmed.

## Deployment

Static SPA. `vercel.json` rewrites all routes to `index.html` so nested routes such as
`/trips/<slug>` load directly. Page metadata (title, description, language, favicon, robots) is
configured in `.figma/make/site.json` and injected at build time by `vite.config.ts`.
Indexing is currently **disabled** (`noindex`) because the site contains demo content.

## Current limitations

- Demo content only: no real trips, prices, availability, reviews or company details.
- No backend, inquiry submission, booking or payments.
- English (LTR) version not implemented yet.
- Page transitions need the View Transitions API (Chromium, Safari 18+). Other browsers fall back to normal navigation.
