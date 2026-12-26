export type ConceptId = 'a' | 'b' | 'c'

export type ConceptNote = {
  id: ConceptId
  letter: string
  name: string
  arName: string
  thesis: string
  sections: [string, string][]
}

export const notes: ConceptNote[] = [
  {
    id: 'a',
    letter: 'A',
    name: 'The Journal — Luxury Editorial',
    arName: 'دفتر الرحلة',
    thesis: 'DreamWay as a travel magazine you plan from: discovery starts with a feeling, and every trip reads like a short story with honest facts in the margin.',
    sections: [
      ['Mood & personality', 'Warm paper, ink and a muted oxblood accent. Literate, calm and unhurried: aspirational without the gold-on-black clichés.'],
      ['Hero & headline', 'An editorial split with a large Amiri (Naskh) headline that runs over the edge of a tall photograph. Not a centered headline over a darkened photo.'],
      ['Navigation', 'A centered masthead with a hairline rule and text links. The mobile menu is an inline list set in large Naskh type, and the language control is presented as "English later".'],
      ['Section sequence', 'Hero, then mood discovery on a dark spread, then two pathways set out as a table of contents, then a featured trip as an editorial feature. Planned next: trust, inspiration story, closing call to action and footer.'],
      ['Destination & trip cards', 'Few and large. A trip is one editorial feature with a magazine-style fact sidebar (route, duration, pace, audience, code). No card grids.'],
      ['Art direction', 'Cinematic, film-graded photography with soft grain and quiet subjects (Nile felucca, Siwa dunes, Red Sea from above). Generous negative space and consistent warm grading.'],
      ['Motion', 'A slow clip-path reveal on the hero image, staggered text rise, and an underline that grows under the selected mood. Nothing loops.'],
      ['Arabic RTL', 'Naskh display type gives a native Arabic editorial voice. Arabic-Indic numerals throughout, logical properties, Latin wordmark and codes isolated LTR, and the forward arrow mirrored.'],
      ['Research applied', 'Black Tomato: start discovery from feeling, with editorial storytelling. Gazef: separate inbound and outbound paths. Intrepid: practical trip fields, but only the ones that can be supported.'],
      ['Strengths / risks', 'Strongest emotional pull and the most ownable. Risks: lower information density, and Naskh display type needs careful sizing on small screens. Could feel premium-only if real trips are budget-oriented.'],
    ],
  },
  {
    id: 'b',
    letter: 'B',
    name: 'Route Lines — Modern Explorer (selected, refined)',
    arName: 'خطوط الطريق',
    thesis: 'Selected direction, now refined. B keeps its energy and route language, adds A\'s feeling-first entry and C\'s plain-fact clarity: start from a feeling, see where it could lead, then compare trips honestly.',
    sections: [
      ['Mood & personality', 'Bone, deep ink, deep green and a single signal orange-red, all provisional tokens. The per-destination color blocks are gone: one accent plus green keeps it energetic without clutter.'],
      ['Hero & headline', 'The split layout and route collage are kept. New Egyptian-Arabic headline: "مش كل رحلة بتبدأ من مكان… بعضها بيبدأ بإحساس". The primary call to action leads into feeling discovery. The path selector now has clear labels and descriptions, and its choice carries into destination browsing.'],
      ['Navigation', 'The ink bar and wordmark are kept, linking to the 4 numbered sections. The mobile menu shows the same numbering. A sticky bottom call-to-action bar on mobile adds a comparison shortcut once trips are selected.'],
      ['Section sequence', 'Hero, then 01 feeling discovery, then 02 destinations (dark), then 03 trip cards and comparison, then 04 how planning could work (green), then a closing call to action and footer. Numbered markers show visitors where they are on the page.'],
      ['Destination & trip cards', 'Destination cards: one consistent treatment showing name, region, inside/outside-Egypt badge and character. Trip cards in order: title, route line, duration, style and audience, unconfirmed fields stated plainly, an expandable outline, and a compare toggle feeding a side-by-side table.'],
      ['Art direction', 'Bright natural daylight with people in place, kept to one saturation level. Three new photos (Dahab, Aswan, Islamic Cairo) are graded to match. Every image uses the same rounded-3xl crop.'],
      ['Motion', 'The selected feeling tile widens (flex-grow), with fade-ins on content changes, a staggered collage when the path is switched, and a gentle image zoom on hover. All of it respects reduced-motion settings.'],
      ['Arabic RTL', 'Egyptian colloquial voice for headlines and calls to action, Modern Standard Arabic for data labels. Western numerals throughout. Route lines, step connectors and carousel arrows flow right to left, and English names are isolated left-to-right.'],
      ['Research applied', 'Black Tomato: feeling-first discovery. Intrepid: comparable trip cards with route and duration. Gazef: inbound/outbound paths. Audley and kimkim: a guided "discover, explore, talk" journey. Market gap #4 (credibility): "added when confirmed" instead of fake data.'],
      ['Open items', 'Confirm which services exist (inbound, outbound or both), real contact channels for step 3 and the inquiry action, real trips and inclusions, and the final copy register.'],
    ],
  },
  {
    id: 'c',
    letter: 'C',
    name: 'Quiet Clarity — Contemporary Minimal',
    arName: 'وضوح هادئ',
    thesis: 'DreamWay as the most transparent voice in the market: precise typography, strict grid and plain facts. Trust is earned through clarity rather than decoration.',
    sections: [
      ['Mood & personality', 'Ivory, stone and graphite with one sea-glass accent. Composed, honest and architectural. Calm confidence rather than spectacle.'],
      ['Hero & headline', 'A light IBM Plex Sans Arabic headline set on a 12-column grid with a numbered section label, above a wide architectural Giza band. A three-column pathway index sits underneath.'],
      ['Navigation', 'A thin bar with the wordmark, three links, an ع/EN language indicator and a single "Start" link. The mobile menu expands inline with ruled rows.'],
      ['Section sequence', 'Hero with the pathway index, then "When do you travel?" with a month grid, then a trip spec sheet, then a three-step planning process. Planned next: trust, inspiration, closing call to action and footer.'],
      ['Destination & trip cards', 'A spec-sheet table (route, duration, character, audience, accommodation, price, code). Unknown fields are shown as "to be confirmed" in a muted tone instead of being invented.'],
      ['Art direction', 'Pale, natural daylight, geometric architecture and empty space (a Giza terrace, a whitewashed coast). Very low saturation and no people in the hero.'],
      ['Motion', 'Minimal: a fade-in for the hero and a crossfade when the selected month changes. Feedback is mostly color inversion on selected states.'],
      ['Arabic RTL', 'Plex Sans Arabic gives excellent legibility at small sizes. Arabic-Indic numerals, Arabic letter indices (أ ب ج), borders drawn with logical properties so the dividers mirror correctly, and LTR-isolated codes.'],
      ['Research applied', 'Audley: "where to go when" seasonal discovery. Egyptra: practical detail over promotion. Market gap #4 (credibility): an explicit "to be confirmed" convention. kimkim and Tripdizer: a guided "tell us, we suggest" process.'],
      ['Strengths / risks', 'The most credible and the easiest to extend into inner pages. Risks: could read as generic or cold if photography is weak, it has the least emotional pull, and it depends heavily on typographic craft.'],
    ],
  },
]
