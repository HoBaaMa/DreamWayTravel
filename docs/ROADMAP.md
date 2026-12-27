# DreamWay Travel — Roadmap

## Phase status

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Foundation and initial design | Completed |
| Phase 1.5 | Landing page refinement | Completed |
| Phase 2 | Trips, packages and details | Completed |
| Phase 2.1 | Visual QA and motion upgrade | Completed |
| Phase 2.1.1 | Synchronization and deployment | Completed |
| Phase 2.1.2 | Final browser and device QA | Completed — [QA record](QA-2.1.2.md) |
| Phase 3 | Destinations | Completed — awaiting user review |
| Phase 4 | About Us | Completed — awaiting user review |
| Phase 5 | Contact and inquiries | Upcoming |
| Phase 6 | Backend and production readiness | Upcoming |

## Phase 3 — Destinations

### Routes
| Route | Page |
|---|---|
| `/destinations` | Listing: search, direction, feeling and "has packages" filters (URL-synced: `q`, `scope`, `feel`, `trips=1`), editorial card grid, link on to `/trips` |
| `/destinations/:slug` | Detail: hero, about and facts card, optional highlights, associated packages, destinations in the same area, closing CTA |
| `/destinations/<unknown>` | The shared 404 page |

Both pages are lazy-loaded (`src/routes.ts`). Header nav "الوجهات", homepage carousel cards, the footer
"اكتشف مصر" links and the trip detail facts card all link to destination pages.

### Data model
`src/data/destinations.ts` is the single destination source (15 records). The homepage carousel
(`src/data/landing.ts`) derives its list from it; ids are slugs.

| Field | Notes |
|---|---|
| `slug` | Stable unique URL key |
| `name`, `country`, `region`, `scope` | `scope` is `in` (Egypt) or `out` |
| `tagline`, `shortDescription`, `description[]` | Card line, card/meta text, detail paragraphs |
| `highlights?` | `{ title, text }[]`, illustrative; the section is hidden when absent |
| `images[]` | First is the cover; optional `focus` sets the crop (`object-position`) |
| `tripMatch` | `{ destinationIds?, stops? }`, see below |
| `area?` | Shared key for "same area" related destinations; no key means no related section |

### Destination → trip relationship
Trips are never copied into destination records. `tripsFor(destination)` filters `packages` in
`src/data/packages.ts`: a package belongs to a destination when its `destination.id` is listed in
`tripMatch.destinationIds`, or one of its `route` stops exactly matches `tripMatch.stops`. Examples:
Luxor and Aswan both reach the Nile cruise through its route stops, and Red Sea groups the Dahab,
Sharm and Hurghada packages. Counts, feeling filters (`destinationFeels` in `landing.ts`: homepage
pairings plus the feelings of its trips) and the trip page "اتعرّف على الوجهة" links are derived the same way.

### Adding or editing a destination
1. Add a record to `destinations` with a new unique `slug` and at least one image in `public/images/`.
2. Link trips with `tripMatch` (package `destination.id` or exact route stop names). Leave it empty for an "لا توجد باقات بعد" destination.
3. Optionally add `highlights` and an `area` key shared with nearby destinations.
4. To show it on the homepage carousel, add the slug to `homeOrder` in `landing.ts`; to pair it with a feeling there, add it to that feeling's `dests`.

### Known limitations
- All descriptions, highlights, images and linked packages are illustrative, marked on the pages. Cairo and Lisbon have no packages and show the empty state.
- Search matches the destination's own fields (name, country, region, tagline, description, highlight titles), not package titles.
- Page titles and descriptions are set client-side; crawlers that do not run JavaScript see the site default. The site stays `noindex`, and no canonical URLs are set until the production domain is confirmed.
- Tested in headless Chromium only. Safari, Firefox, physical devices and screen readers have not been tested.

## Phase 4 — About Us

Route `/about` (lazy-loaded), linked as "من نحن" in the header, mobile menu and footer quick links (`siteNav`).
Sections: hero, who we are, mission → vision (one drawn route), values, the DreamWay experience (links to
`/destinations`, `/#feel`, `/trips`), closing CTA to `/destinations`. All copy is provisional and lives in
`src/data/about.ts`; it contains no dates, addresses, licences, partners, team, testimonials or metrics.
New photos: `public/images/about-hero.webp`, `about-map.webp` (AI-generated, illustrative).

## Business and product backlog

Current state: landing page, Trips & Packages, Trip Details and Destinations are built (Arabic RTL, "Route Lines"
motion system). All destinations, packages, prices and itineraries are illustrative. No backend or
integrations exist.

## P0 — Business confirmation (blocks everything else)
1. Service scope: inbound (visiting Egypt), outbound (from Egypt), domestic, or a mix. This decides whether the hero path selector stays.
2. Real trips: routes, durations, audiences, accommodation level, inclusions, price basis and departure dates.
3. Contact channels and inquiry handling: phone, WhatsApp, email, office, hours and who responds.
4. Legal and trust facts: company registration, ETAA licence (if held), policies, and any approved reviews or team profiles.
5. Copy register: Egyptian colloquial for voice with Modern Standard Arabic for data (current), or a single register.

## P1 — Brand identity (applied)
- Done: supplied Logo #2 in the header and footer (light surfaces only), and the agreed palette (Ocean Blue, Sky Blue, Warm White, Charcoal, Sand Gold) as theme tokens in `src/index.css`.
- Needed: a transparent and a reversed (light-on-dark) logo, plus an approved compact or icon mark for favicon and small sizes.
- Confirm the type pair (Noto Kufi Arabic for headings, IBM Plex Sans Arabic for body) against the logo's serif wordmark.
- Licensed or commissioned photography to replace the generated images.

## P2 — Homepage approval and polish
- Replace demo content with confirmed data, and remove the demo labels only for verified items.
- Add a trust section once real facts exist. Add the contact step and footer contacts once channels are confirmed.
- Hand-test on real iOS and Android devices with screen readers (VoiceOver, TalkBack).
- Optimise images (responsive `srcset`, lazy loading below the fold).

## Phase 2 — done
- `/trips` (listing with search, filters, sorting and URL-synced state) and `/trips/:slug` (details, itinerary, gallery, inquiry placeholder, related trips).
- One sample dataset: `src/data/packages.ts` (10 fictional packages, all labelled as demo content). Swap this module for an API that returns the same `TravelPackage` shape.
- One comparison store (`src/compare/useCompare.ts`, kept for the browser session) shared by the landing page and the trip pages.
- Inquiry channels: `src/config/inquiry.ts` (empty until real contact details are confirmed).

## P3 — Proposed inner pages (build only after P0)
| Page | Purpose |
|---|---|
| Trip detail | Full route map, day-by-day itinerary, inclusions, price basis, dates, inquiry |
| Trips listing | Filter by feeling, direction, duration and style, with comparison carried over from the homepage |
| Destination | Built in Phase 3 with illustrative content; verified practical info still needed |
| Planning / inquiry | Short guided form (feeling, month, travellers, budget band) leading to a human follow-up |
| About / trust | Verified company facts, team (if approved), policies |
| Travel info | Maintained pre-trip guidance (documents, entry rules), published only when verified |

## P4 — Navigation and inquiry journey
Feeling → destinations/trips → compare → trip detail → inquiry, with the selected trips and feeling
carried into the inquiry so the visitor never restarts the conversation. A WhatsApp handoff can be
added once a number is confirmed.

## P5 — Technical (later phases)
- English LTR version: the layout already uses logical properties. Content needs extracting into locale files.
- CMS for trips, destinations and copy (staff-editable). Inquiry storage and notifications.
- Analytics with consent. SEO metadata and structured data per page.
- Out of scope until approved: booking engine, live availability, payments, local instalment providers, PDF proposals.
