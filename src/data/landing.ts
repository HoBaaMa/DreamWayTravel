// Illustrative homepage discovery content (destinations and feelings). Trip packages live in ./packages,
// destination records in ./destinations. Nothing here is a confirmed DreamWay service, trip or fact.
import { destinations as allDestinations, tripsFor, type Destination as DestinationRecord } from './destinations'
import { tr } from '../i18n/locale'

export type Scope = 'in' | 'out'
export type FeelId = 'adventure' | 'relax' | 'culture' | 'nature' | 'city'

export type Destination = {
  id: string
  name: string
  region: string
  scope: Scope
  character: string
  img: string
  alt: string
}

// Homepage carousel order. Ids are destination slugs, so cards link to /destinations/:id.
const homeOrder = ['red-sea', 'dahab', 'siwa', 'luxor', 'aswan', 'cairo', 'georgia', 'istanbul', 'lisbon']

export const destinations: Destination[] = homeOrder.map((slug) => {
  const d = allDestinations.find((x) => x.slug === slug)!
  // Getters read the (localized) record at render time instead of copying one language.
  return {
    id: d.slug,
    get name() { return d.name },
    get region() { return d.region },
    scope: d.scope,
    get character() { return d.tagline },
    img: d.images[0].src,
    get alt() { return d.images[0].alt },
  }
})

export const byId = (id: string) => destinations.find((d) => d.id === id)!

const feel = (id: FeelId, word: [string, string], line: [string, string], img: string, dests: string[]) => ({
  id,
  get word() { return tr(...word) },
  get line() { return tr(...line) },
  img,
  dests,
})

export const feels: { id: FeelId; readonly word: string; readonly line: string; img: string; dests: string[] }[] = [
  feel('adventure', ['مغامرة', 'Adventure'], ['رمل تنزل عليه بسرعة، وجبال تمشي على قممها، وبحر تغطس تحت سطحه.', 'Sand to race down, mountain ridges to walk and a sea to dive beneath.'], '/images/b-dunes.webp', ['siwa', 'red-sea', 'georgia']),
  feel('relax', ['استرخاء', 'Relaxation'], ['أيام أبطأ، والمية قريبة منك، ومفيش جدول بيجري وراك.', 'Slower days, water close by and no schedule chasing you.'], '/images/b-dahab.webp', ['dahab', 'red-sea', 'aswan']),
  feel('culture', ['ثقافة وتاريخ', 'Culture & history'], ['حكايات عمرها آلاف السنين، تشوفها بعينك بدل ما تقرا عنها.', 'Stories thousands of years old that you see for yourself instead of reading about them.'], '/images/b-luxor.webp', ['luxor', 'cairo', 'istanbul']),
  feel('nature', ['طبيعة', 'Nature'], ['مساحات مفتوحة، وهوا نضيف، وطرق تمشيها على رجليك.', 'Open spaces, fresh air and trails to explore on foot.'], '/images/b-georgia.webp', ['georgia', 'siwa', 'dahab']),
  feel('city', ['استكشاف المدن', 'City exploring'], ['شوارع تتوه فيها بمزاجك، وأحياء لكل واحد فيها شخصيته.', 'Streets to happily get lost in, and neighbourhoods that each have their own character.'], '/images/b-istanbul.webp', ['istanbul', 'lisbon', 'cairo']),
]

/** Feelings for a destination: the homepage pairing plus the feelings of its sample trips. */
export function destinationFeels(d: DestinationRecord): FeelId[] {
  const ids = new Set<FeelId>([...feels.filter((f) => f.dests.includes(d.slug)).map((f) => f.id), ...tripsFor(d).flatMap((t) => t.feels)])
  return feels.map((f) => f.id).filter((id) => ids.has(id))
}
