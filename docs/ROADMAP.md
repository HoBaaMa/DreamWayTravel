# DreamWay Travel — Next-Stage Roadmap

Status: Arabic RTL homepage ("Route Lines" direction) ready for approval. All destinations, trips,
routes and feeling suggestions are illustrative. No inner pages, backend or integrations exist.

## P0 — Business confirmation (blocks everything else)
1. Service scope: inbound (visiting Egypt), outbound (from Egypt), domestic, or a mix. This decides whether the hero path selector stays.
2. Real trips: routes, durations, audiences, accommodation level, inclusions, price basis and departure dates.
3. Contact channels and inquiry handling: phone, WhatsApp, email, office, hours and who responds.
4. Legal and trust facts: company registration, ETAA licence (if held), policies, and any approved reviews or team profiles.
5. Copy register: Egyptian colloquial for voice with Modern Standard Arabic for data (current), or a single register.

## P1 — Brand identity
- Logo and wordmark to replace the text-only "DreamWay. Travel".
- Confirm or replace the provisional palette (ink, bone, green, signal orange) and the type pair (Noto Kufi Arabic, IBM Plex Sans Arabic).
- Numeral convention: currently Western digits across the homepage.
- Licensed or commissioned photography to replace the generated images, keeping the same bright-daylight grading.

## P2 — Homepage approval and polish
- Replace demo content with confirmed data, and remove the demo labels only for verified items.
- Add a trust section once real facts exist. Add the contact step and footer contacts once channels are confirmed.
- Hand-test on real iOS and Android devices with screen readers (VoiceOver, TalkBack).
- Optimise images (responsive `srcset`, lazy loading below the fold).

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
