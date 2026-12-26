// Illustrative homepage content. Nothing here is a confirmed DreamWay service, trip or fact.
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

export const destinations: Destination[] = [
  { id: 'redsea', name: 'البحر الأحمر', region: 'مصر', scope: 'in', character: 'شعاب وغطس وشواطئ', img: '/images/b-reef.webp', alt: 'غطّاس فوق شعاب مرجانية ملوّنة' },
  { id: 'dahab', name: 'دهب', region: 'جنوب سيناء', scope: 'in', character: 'بحر هادئ وجبال', img: '/images/b-dahab.webp', alt: 'مسافرة تسترخي فوق مياه فيروزية أمام الجبال' },
  { id: 'siwa', name: 'سيوة', region: 'الصحراء الغربية', scope: 'in', character: 'كثبان وواحة', img: '/images/b-dunes.webp', alt: 'أصدقاء يتزلجون على كثبان رملية' },
  { id: 'luxor', name: 'الأقصر', region: 'صعيد مصر', scope: 'in', character: 'معابد ووادي النيل', img: '/images/b-luxor.webp', alt: 'مناطيد ملوّنة فوق وادي النيل والمعابد' },
  { id: 'aswan', name: 'أسوان', region: 'صعيد مصر', scope: 'in', character: 'قرى نوبية والنيل', img: '/images/b-aswan.webp', alt: 'مسافر يمشي بين بيوت نوبية ملوّنة على النيل' },
  { id: 'cairo', name: 'القاهرة', region: 'مصر', scope: 'in', character: 'القاهرة التاريخية', img: '/images/b-cairo.webp', alt: 'مسافرة في شارع تاريخي بالقاهرة أمام مئذنة' },
  { id: 'georgia', name: 'جورجيا', region: 'القوقاز', scope: 'out', character: 'جبال ومشي', img: '/images/b-georgia.webp', alt: 'متنزهان على قمة جبلية خضراء' },
  { id: 'istanbul', name: 'إسطنبول', region: 'تركيا', scope: 'out', character: 'مدينة بين قارتين', img: '/images/b-istanbul.webp', alt: 'مسافرة على عبّارة في البوسفور' },
  { id: 'lisbon', name: 'لشبونة', region: 'البرتغال', scope: 'out', character: 'تلال وترام وأحياء قديمة', img: '/images/b-city.webp', alt: 'مسافرة تعبر شارعًا بجانب ترام أصفر' },
]

export const byId = (id: string) => destinations.find((d) => d.id === id)!

export const feels: { id: FeelId; word: string; line: string; img: string; dests: string[] }[] = [
  { id: 'adventure', word: 'مغامرة', line: 'رمل تنزل عليه بسرعة، وجبال تمشي على قممها، وبحر تغطس تحت سطحه.', img: '/images/b-dunes.webp', dests: ['siwa', 'redsea', 'georgia'] },
  { id: 'relax', word: 'استرخاء', line: 'أيام أبطأ، والمية قريبة منك، ومفيش جدول بيجري وراك.', img: '/images/b-dahab.webp', dests: ['dahab', 'redsea', 'aswan'] },
  { id: 'culture', word: 'ثقافة وتاريخ', line: 'حكايات عمرها آلاف السنين، تشوفها بعينك بدل ما تقرا عنها.', img: '/images/b-luxor.webp', dests: ['luxor', 'cairo', 'istanbul'] },
  { id: 'nature', word: 'طبيعة', line: 'مساحات مفتوحة، وهوا نضيف، وطرق تمشيها على رجليك.', img: '/images/b-georgia.webp', dests: ['georgia', 'siwa', 'dahab'] },
  { id: 'city', word: 'استكشاف المدن', line: 'شوارع تتوه فيها بمزاجك، وأحياء لكل واحد فيها شخصيته.', img: '/images/b-istanbul.webp', dests: ['istanbul', 'lisbon', 'cairo'] },
]

export const heroStops: Record<Scope, string[]> = {
  in: ['luxor', 'redsea', 'siwa'],
  out: ['istanbul', 'georgia', 'lisbon'],
}

export type Trip = {
  id: string
  title: string
  route: string[]
  days: number
  style: string
  who: string
  feels: FeelId[]
  img: string
  outline: [string, string][]
}

export const trips: Trip[] = [
  {
    id: 't1',
    title: 'البحر الأحمر بين الشعاب والجبال',
    route: ['الغردقة', 'مرسى علم'],
    days: 6,
    style: 'بحر ونشاط معتدل',
    who: 'أصدقاء أو أزواج',
    feels: ['adventure', 'relax'],
    img: '/images/b-reef.webp',
    outline: [
      ['الغردقة', '3 ليالٍ'],
      ['مرسى علم', 'ليلتان'],
    ],
  },
  {
    id: 't2',
    title: 'النيل من الأقصر إلى أسوان',
    route: ['الأقصر', 'إسنا', 'أسوان'],
    days: 5,
    style: 'ثقافة بإيقاع هادئ',
    who: 'العائلات',
    feels: ['culture', 'relax'],
    img: '/images/b-luxor.webp',
    outline: [
      ['الأقصر', 'ليلتان'],
      ['إسنا', 'زيارة نهارية'],
      ['أسوان', 'ليلتان'],
    ],
  },
  {
    id: 't3',
    title: 'جورجيا: جبال ومدن قديمة',
    route: ['تبليسي', 'كازبيجي', 'سيغناغي'],
    days: 8,
    style: 'طبيعة ومشي',
    who: 'محبو النشاط',
    feels: ['nature', 'adventure'],
    img: '/images/b-georgia.webp',
    outline: [
      ['تبليسي', '3 ليالٍ'],
      ['كازبيجي', 'ليلتان'],
      ['سيغناغي', 'ليلتان'],
    ],
  },
  {
    id: 't4',
    title: 'إسطنبول: مدينة بين قارتين',
    route: ['الفاتح', 'بيوغلو', 'كاديكوي'],
    days: 5,
    style: 'مدينة ومشي',
    who: 'أصدقاء أو أزواج',
    feels: ['city', 'culture'],
    img: '/images/b-istanbul.webp',
    outline: [
      ['الفاتح', 'ليلتان'],
      ['بيوغلو', 'ليلتان'],
      ['كاديكوي', 'زيارة نهارية'],
    ],
  },
]

/** Fields we intentionally do not fill until real data exists. */
export const pendingFields = ['الإقامة', 'ما تشمله الرحلة', 'السعر والمواعيد']
