# DreamWay Travel — Roadmap

## Phase status

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Foundation and initial design | Completed |
| Phase 1.5 | Landing page audit and refinement | Completed |
| Phase 2 | Trips, packages and details | Completed |
| Phase 2.1 | Visual QA and creative motion upgrade | Completed |
| Phase 2.1.1 | Synchronization, metadata and deployment | Completed (per project handoff) |
| Phase 2.1.2 | Final browser and device QA | In progress — [results and release blockers](QA-2.1.2.md) |
| Phase 3 | Destinations | Upcoming |
| Phase 4 | About Us | Upcoming |
| Phase 5 | Contact and inquiries | Upcoming |
| Phase 6 | Backend and production readiness | Upcoming |

### Phase 2.1.2 remaining checks
- Confirm native OS reduced motion, real phone performance and background-tab behavior.
- Test Safari and Firefox, including actual View Transitions support or fallback.
- Complete manual visual and accessibility review and verify the fixes on production.

## Business and product backlog

Current state: landing page, Trips & Packages and Trip Details are built (Arabic RTL, "Route Lines"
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
| Destination | Editorial overview, best-fit feelings, related trips, verified practical info |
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
