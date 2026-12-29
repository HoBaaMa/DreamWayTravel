// Hero destination showcase. Editable: order, copy, media and focal points live here.
// `destinationId` must match a destination in ./packages so the CTA links to a real filtered listing.
// `video` is optional: add { src, poster } (muted MP4/WebM, ideally < 4 MB) to play a loop for
// that slide on larger screens. No licensed footage exists yet, so every slide uses a still image.
import { localize, type Overlay } from '../i18n/localize'

export type HeroSlide = {
  destinationId: string
  name: string
  /** Location context shown above the headline. */
  label: string
  /** One supporting sentence. */
  line: string
  image: { src: string; alt: string; focusDesktop: string; focusMobile: string }
  video?: { src: string; type: 'video/mp4' | 'video/webm'; poster: string }
}

export const heroSlides: HeroSlide[] = [
  {
    destinationId: 'luxor-aswan',
    name: 'الأقصر وأسوان',
    label: 'مصر · وادي النيل',
    line: 'معابد عمرها آلاف السنين، والنيل بيمشي على مهله بينها.',
    image: { src: '/images/p-aswan-felucca.webp', alt: 'مراكب فلوكة بيضاء على النيل في أسوان', focusDesktop: '50% 55%', focusMobile: '35% 50%' },
  },
  {
    destinationId: 'siwa',
    name: 'سيوة',
    label: 'مصر · الصحراء الغربية',
    line: 'بحيرات ملح فيروزية في قلب بحر من الرمل.',
    image: { src: '/images/p-siwa-salt.webp', alt: 'مسافرون يطفون في بحيرة ملح فيروزية في سيوة', focusDesktop: '50% 60%', focusMobile: '30% 60%' },
  },
  {
    destinationId: 'sharm',
    name: 'شرم الشيخ',
    label: 'مصر · جنوب سيناء',
    line: 'مية صافية وشعاب ملوّنة على بعد خطوات من الشط.',
    image: { src: '/images/p-sharm-boat.webp', alt: 'مركب رحلات فوق مياه فيروزية في رأس محمد', focusDesktop: '50% 55%', focusMobile: '45% 55%' },
  },
  {
    destinationId: 'turkey',
    name: 'تركيا',
    label: 'تركيا · كابادوكيا',
    line: 'مناطيد وقت الشروق فوق وديان صخرية من عالم تاني.',
    image: { src: '/images/p-cappadocia.webp', alt: 'مناطيد ملوّنة فوق وديان كابادوكيا عند الشروق', focusDesktop: '50% 35%', focusMobile: '40% 40%' },
  },
  {
    destinationId: 'maldives',
    name: 'المالديف',
    label: 'المالديف · المحيط الهندي',
    line: 'فيلات فوق مية فيروزية، وأيام من غير جدول.',
    image: { src: '/images/p-maldives.webp', alt: 'فيلات فوق المية في المالديف', focusDesktop: '50% 50%', focusMobile: '55% 50%' },
  },
]

// English copy, in slide order.
const heroSlidesEn: Overlay<HeroSlide>[] = [
  { name: 'Luxor and Aswan', label: 'Egypt · Nile Valley', line: 'Temples thousands of years old, with the Nile flowing slowly between them.', image: { alt: 'White felucca boats on the Nile in Aswan' } },
  { name: 'Siwa', label: 'Egypt · Western Desert', line: 'Turquoise salt lakes in the middle of a sea of sand.', image: { alt: 'Travellers floating in a turquoise salt lake in Siwa' } },
  { name: 'Sharm El Sheikh', label: 'Egypt · South Sinai', line: 'Clear water and colourful reefs just steps from the shore.', image: { alt: 'A tour boat on turquoise water at Ras Mohammed' } },
  { name: 'Türkiye', label: 'Türkiye · Cappadocia', line: 'Sunrise balloons over rock valleys from another world.', image: { alt: 'Colourful balloons over the valleys of Cappadocia at sunrise' } },
  { name: 'Maldives', label: 'Maldives · Indian Ocean', line: 'Villas over turquoise water, and days without a schedule.', image: { alt: 'Overwater villas in the Maldives' } },
]
heroSlides.forEach((slide, i) => localize(slide, heroSlidesEn[i]))
