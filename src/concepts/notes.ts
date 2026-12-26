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
    name: 'Route Lines — Modern Explorer',
    arName: 'خطوط الطريق',
    thesis: 'DreamWay as a confident trip-discovery tool: pick a direction, see the stops, and compare trips on real details. Energetic, never discount-market.',
    sections: [
      ['Mood & personality', 'Bone background, deep ink and a signal orange-red. Bold, curious and practical, with youthful energy that stays organized.'],
      ['Hero & headline', 'A heavy Kufi headline ("Where to this time?") beside a three-image route collage with numbered stops. A segmented control swaps the collage between Visit Egypt and Travel from Egypt.'],
      ['Navigation', 'A floating ink bar with the wordmark, links and a strong call to action. On mobile, a sticky bottom call to action keeps the primary action within thumb reach, and the menu drops down as a card.'],
      ['Section sequence', 'Hero with the path switch, then an intent filter with a scrolling destination track, then information-rich trip cards with a compare toggle. Planned next: guided-trip teaser, trust, closing call to action and footer.'],
      ['Destination & trip cards', 'Destination cards use color blocks and tags. Trip cards carry a code, a route-dot diagram, a large duration figure, audience, style chips, a 4-step comfort meter, and a price/date note in place of a fake price.'],
      ['Art direction', 'Bright, saturated daylight with people in motion (snorkeling, sandboarding, hiking, city ferries). Rounded crops give a consistent, contemporary feel.'],
      ['Motion', 'A staggered rise when the path is switched, image zoom on hover, a horizontal track scrolled by arrow buttons that respects RTL direction, and a ring highlight on cards added to the comparison.'],
      ['Arabic RTL', 'Kufi gives a bold, modern Arabic voice. Western numerals for quick scanning of durations, route diagrams that flow right to left, carousel arrows mirrored, and scroll direction computed for RTL.'],
      ['Research applied', 'Intrepid: comparable trip cards with a route preview, duration, comfort tier and code. kimkim: multi-stop routes. Gazef: inbound/outbound separation. Black Tomato: intent-led entry. TourRadar: clarity of trip information.'],
      ['Strengths / risks', 'Most useful for comparison and closest to a scalable product. Risks: needs real data to shine, the many components need discipline, and saturated imagery is harder to keep consistent.'],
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
