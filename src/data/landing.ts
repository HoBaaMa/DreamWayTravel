// Illustrative homepage discovery content (destinations and feelings). Trip packages live in ./packages,
// destination records in ./destinations. Nothing here is a confirmed DreamWay service, trip or fact.
import { destinations as allDestinations, tripsFor, type Destination as DestinationRecord } from './destinations'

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
  return { id: d.slug, name: d.name, region: d.region, scope: d.scope, character: d.tagline, img: d.images[0].src, alt: d.images[0].alt }
})

export const byId = (id: string) => destinations.find((d) => d.id === id)!

export const feels: { id: FeelId; word: string; line: string; img: string; dests: string[] }[] = [
  { id: 'adventure', word: 'مغامرة', line: 'رمل تنزل عليه بسرعة، وجبال تمشي على قممها، وبحر تغطس تحت سطحه.', img: '/images/b-dunes.webp', dests: ['siwa', 'red-sea', 'georgia'] },
  { id: 'relax', word: 'استرخاء', line: 'أيام أبطأ، والمية قريبة منك، ومفيش جدول بيجري وراك.', img: '/images/b-dahab.webp', dests: ['dahab', 'red-sea', 'aswan'] },
  { id: 'culture', word: 'ثقافة وتاريخ', line: 'حكايات عمرها آلاف السنين، تشوفها بعينك بدل ما تقرا عنها.', img: '/images/b-luxor.webp', dests: ['luxor', 'cairo', 'istanbul'] },
  { id: 'nature', word: 'طبيعة', line: 'مساحات مفتوحة، وهوا نضيف، وطرق تمشيها على رجليك.', img: '/images/b-georgia.webp', dests: ['georgia', 'siwa', 'dahab'] },
  { id: 'city', word: 'استكشاف المدن', line: 'شوارع تتوه فيها بمزاجك، وأحياء لكل واحد فيها شخصيته.', img: '/images/b-istanbul.webp', dests: ['istanbul', 'lisbon', 'cairo'] },
]

/** Feelings for a destination: the homepage pairing plus the feelings of its sample trips. */
export function destinationFeels(d: DestinationRecord): FeelId[] {
  const ids = new Set<FeelId>([...feels.filter((f) => f.dests.includes(d.slug)).map((f) => f.id), ...tripsFor(d).flatMap((t) => t.feels)])
  return feels.map((f) => f.id).filter((id) => ids.has(id))
}
