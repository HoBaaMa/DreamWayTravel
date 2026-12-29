// Destination content: the single source for /destinations, the homepage carousel and footer links.
// ILLUSTRATIVE content for frontend development. Descriptions and highlights summarise what the
// sample packages and homepage already say; they are not verified travel facts or DreamWay services.
// Replace this module (or back it with an API returning the same `Destination` shape) once real
// content exists. Trips are never copied here: they are derived from ./packages via `tripMatch`.
import { packages, type PackageImage, type TravelPackage } from './packages'
import type { Scope } from './landing'
import { localize } from '../i18n/localize'
import { destinationsEn } from './en/destinations'

export type DestinationImage = PackageImage & {
  /** CSS object-position for cropping, e.g. '50% 40%'. */
  focus?: string
}

export type Destination = {
  /** Stable, unique URL key: /destinations/:slug. */
  slug: string
  name: string
  country: string
  /** Location label shown under the name. */
  region: string
  scope: Scope
  /** Two-to-four word character line (homepage carousel). */
  tagline: string
  shortDescription: string
  /** Editorial paragraphs for the detail page. */
  description: string[]
  highlights?: { title: string; text: string }[]
  /** First image is the cover. */
  images: DestinationImage[]
  /**
   * How trips are linked. A package belongs to this destination when its `destination.id` is listed
   * in `destinationIds`, or one of its route stops exactly equals an entry in `stops`.
   */
  tripMatch: { destinationIds?: string[]; stops?: string[] }
  /** Destinations sharing an area key are shown to each other as "in the same area". */
  area?: string
}

const img = (name: string, alt: string, focus?: string): DestinationImage => ({ src: `/images/${name}.webp`, alt, focus })

export const destinations: Destination[] = [
  {
    slug: 'red-sea',
    name: 'البحر الأحمر',
    country: 'مصر',
    region: 'مصر',
    scope: 'in',
    tagline: 'شعاب وغطس وشواطئ',
    shortDescription: 'ساحل طويل من المية الصافية والشعاب الملوّنة، من الغردقة لشرم الشيخ ودهب.',
    description: [
      'البحر الأحمر هو الاسم اللي بيجمع أشهر شواطئ مصر: الغردقة على الساحل الغربي، وشرم الشيخ ودهب في جنوب سيناء.',
      'الصفحة دي بتجمع كل الباقات التجريبية على الساحل في مكان واحد، سواء بتدوّر على منتجع للعيلة أو أيام هادية على البحر أو رحلة بالمركب.',
    ],
    highlights: [
      { title: 'سنوركل في الشعاب', text: 'نشاط متكرر في باقات دهب وشرم الشيخ والغردقة.' },
      { title: 'رحلات بحرية', text: 'يوم بالمركب لرأس محمد أو جزيرة الجفتون حسب الباقة.' },
      { title: 'إقامة على الشاطئ', text: 'من بيوت الضيافة الصغيرة للمنتجعات العائلية.' },
    ],
    images: [img('b-reef', 'غطّاس فوق شعاب مرجانية ملوّنة'), img('p-sharm-boat', 'مركب رحلات فوق مياه فيروزية في رأس محمد'), img('p-dahab-snorkel', 'سبّاحة بجوار جدار مرجاني في دهب')],
    tripMatch: { destinationIds: ['sharm', 'dahab', 'hurghada'] },
    area: 'red-sea',
  },
  {
    slug: 'dahab',
    name: 'دهب',
    country: 'مصر',
    region: 'جنوب سيناء',
    scope: 'in',
    tagline: 'بحر هادئ وجبال',
    shortDescription: 'بلدة صغيرة على خليج العقبة، إيقاعها بطيء والبحر على بعد خطوات.',
    description: [
      'دهب مكان للي عايز يفصل: ممشى على البحر، وشعاب قريبة من الشط، وجبال سيناء في الخلفية.',
      'الأيام هنا مش محتاجة جدول مزدحم. سنوركل الصبح، وقعدة على البحر بالليل، ومشي على الساحل لو حابب تتحرك.',
    ],
    highlights: [
      { title: 'شعاب قريبة من الشط', text: 'سنوركل من غير ما تحتاج رحلة طويلة بالمركب.' },
      { title: 'رأس أبو جالوم', text: 'محمية على الساحل، ضمن برنامج الباقة التجريبية.' },
      { title: 'غروب على الممشى', text: 'نهاية هادية لكل يوم.' },
    ],
    images: [img('b-dahab', 'مسافرة تسترخي فوق مياه دهب الفيروزية أمام الجبال', '50% 45%'), img('p-dahab-snorkel', 'سبّاحة بجوار جدار مرجاني في دهب')],
    tripMatch: { destinationIds: ['dahab'] },
    area: 'red-sea',
  },
  {
    slug: 'sharm-el-sheikh',
    name: 'شرم الشيخ',
    country: 'مصر',
    region: 'جنوب سيناء',
    scope: 'in',
    tagline: 'منتجعات ومحمية رأس محمد',
    shortDescription: 'مية صافية وشعاب ملوّنة على بعد خطوات من الشط، ومحمية رأس محمد قريبة.',
    description: [
      'شرم الشيخ وجهة بحرية متوازنة: منتجعات على الشاطئ، ورحلات بالمركب، وسهرات في خليج نعمة.',
      'مناسبة للعائلات والأصدقاء اللي عايزين يجمعوا بين الراحة ويوم أو اتنين من الأنشطة البحرية.',
    ],
    highlights: [
      { title: 'محمية رأس محمد', text: 'رحلة بحرية ليوم كامل مع محطات سنوركل.' },
      { title: 'خليج نعمة', text: 'نهار هادي وسهرة على الخليج.' },
    ],
    images: [img('p-sharm-boat', 'مركب رحلات فوق مياه فيروزية في رأس محمد', '50% 55%'), img('b-reef', 'غطّاس فوق شعاب مرجانية ملوّنة')],
    tripMatch: { destinationIds: ['sharm'] },
    area: 'red-sea',
  },
  {
    slug: 'hurghada',
    name: 'الغردقة',
    country: 'مصر',
    region: 'ساحل البحر الأحمر',
    scope: 'in',
    tagline: 'شواطئ للعيلة وجزر',
    shortDescription: 'شواطئ رملية هادية ورحلات بحرية لجزيرة الجفتون، بإيقاع مريح للعيلة.',
    description: [
      'الغردقة على الساحل الغربي للبحر الأحمر، وبتناسب اللي مسافر مع أطفال ومحتاج شاطئ هادي وأنشطة بسيطة.',
      'الباقة التجريبية هنا بتجمع بين أيام على الشاطئ ويوم بحري لجزيرة الجفتون.',
    ],
    highlights: [
      { title: 'جزيرة الجفتون', text: 'رحلة بحرية وسنوركل خفيف.' },
      { title: 'أنشطة للأطفال', text: 'منتجع عائلي ضمن الباقة التجريبية.' },
    ],
    images: [img('p-hurghada-family', 'عائلة تلعب على شاطئ الغردقة')],
    tripMatch: { destinationIds: ['hurghada'] },
    area: 'red-sea',
  },
  {
    slug: 'siwa',
    name: 'سيوة',
    country: 'مصر',
    region: 'الصحراء الغربية',
    scope: 'in',
    tagline: 'كثبان وواحة',
    shortDescription: 'بحيرات ملح فيروزية في قلب بحر من الرمل، وليالٍ هادية بعيد عن الزحمة.',
    description: [
      'سيوة واحة في الصحراء الغربية، بتجمع بين المغامرة والهدوء: كثبان تتزحلق عليها، وبحيرات ملح تطفو فيها، ونخيل وبيوت طين قديمة.',
      'الطريق من القاهرة طويل، وعشان كده الرحلة بتتحسب على مهلها ومن غير استعجال.',
    ],
    highlights: [
      { title: 'بحيرات الملح', text: 'سباحة وطفو في مية فيروزية.' },
      { title: 'سفاري الكثبان', text: 'تزحلق على الرمل وغروب في الصحراء.' },
      { title: 'قلعة شالي', text: 'جولة في البلدة القديمة المبنية من الطين.' },
    ],
    images: [img('b-dunes', 'أصدقاء يتزلجون على كثبان رملية في سيوة'), img('p-siwa-salt', 'مسافرون يطفون في بحيرة ملح فيروزية في سيوة'), img('p-siwa-shali', 'أطلال قلعة شالي الطينية في سيوة عند الغروب')],
    tripMatch: { destinationIds: ['siwa'] },
  },
  {
    slug: 'luxor',
    name: 'الأقصر',
    country: 'مصر',
    region: 'صعيد مصر',
    scope: 'in',
    tagline: 'معابد ووادي النيل',
    shortDescription: 'معابد عمرها آلاف السنين على ضفتي النيل، والمناطيد فوق الوادي وقت الشروق.',
    description: [
      'الأقصر بتحكي التاريخ بعينك بدل ما تقرا عنه: معبد الكرنك ومعبد الأقصر على الضفة الشرقية، ووادي الملوك على الضفة الغربية.',
      'في الباقات التجريبية، الأقصر هي نقطة البداية لإبحار جنوبًا على النيل لحد أسوان.',
    ],
    highlights: [
      { title: 'الضفة الشرقية', text: 'معبد الكرنك ومعبد الأقصر.' },
      { title: 'الضفة الغربية', text: 'وادي الملوك ومعبد حتشبسوت.' },
      { title: 'بداية الإبحار', text: 'الصعود للباخرة والإبحار جنوبًا.' },
    ],
    images: [img('b-luxor', 'مناطيد ملوّنة فوق وادي النيل والمعابد'), img('p-karnak', 'مسافر بين أعمدة معبد الكرنك')],
    tripMatch: { stops: ['الأقصر'] },
    area: 'upper-egypt',
  },
  {
    slug: 'aswan',
    name: 'أسوان',
    country: 'مصر',
    region: 'صعيد مصر',
    scope: 'in',
    tagline: 'قرى نوبية والنيل',
    shortDescription: 'النيل في أهدى حالاته، وفلوكة وقت الغروب، وبيوت نوبية ملوّنة على الضفة.',
    description: [
      'أسوان آخر محطة في رحلة النيل جنوبًا. الإيقاع هنا أبطأ، والمراكب الشراعية بتتحرك بين الجزر.',
      'الزيارة لقرية نوبية على الضفة الغربية بتدّيك لمحة عن ثقافة المكان وألوانه.',
    ],
    highlights: [
      { title: 'فلوكة على النيل', text: 'إبحار شراعي وقت الغروب.' },
      { title: 'قرية نوبية', text: 'زيارة وغداء نوبي ضمن البرنامج التجريبي.' },
    ],
    images: [img('b-aswan', 'مسافر يمشي بين بيوت نوبية ملوّنة على النيل'), img('p-aswan-felucca', 'مراكب فلوكة بيضاء على النيل في أسوان')],
    tripMatch: { stops: ['أسوان'] },
    area: 'upper-egypt',
  },
  {
    slug: 'cairo',
    name: 'القاهرة',
    country: 'مصر',
    region: 'مصر',
    scope: 'in',
    tagline: 'القاهرة التاريخية',
    shortDescription: 'شوارع قديمة ومآذن وأسواق، ومدينة كل حي فيها له شخصيته.',
    description: [
      'القاهرة مدينة تتوه فيها بمزاجك، بين الشوارع التاريخية والأسواق والأحياء اللي لكل واحد فيها حكاية.',
      'لسه مفيش باقة تجريبية مخصصة للقاهرة، لكنها نقطة الانطلاق لأغلب الرحلات المعروضة.',
    ],
    images: [img('b-cairo', 'مسافرة في شارع تاريخي بالقاهرة أمام مئذنة', '50% 40%')],
    tripMatch: {},
  },
  {
    slug: 'istanbul',
    name: 'إسطنبول',
    country: 'تركيا',
    region: 'تركيا',
    scope: 'out',
    tagline: 'مدينة بين قارتين',
    shortDescription: 'أحياء تاريخية وأسواق، وعبّارة بين ضفتي البوسفور.',
    description: [
      'إسطنبول مدينة على قارتين، والبوسفور بيفصل بينهم. العبّارة بين الضفتين جزء من يومك هنا.',
      'في الباقة التجريبية، إسطنبول هي المحطة الأولى قبل رحلة داخلية لكابادوكيا.',
    ],
    highlights: [
      { title: 'المدينة القديمة', text: 'جولة في الأحياء التاريخية والسوق المسقوف.' },
      { title: 'البوسفور', text: 'عبّارة بين الضفتين وحي على الجانب الآسيوي.' },
    ],
    images: [img('b-istanbul', 'مسافرة على عبّارة في البوسفور')],
    tripMatch: { stops: ['إسطنبول'] },
    area: 'turkey',
  },
  {
    slug: 'cappadocia',
    name: 'كابادوكيا',
    country: 'تركيا',
    region: 'وسط الأناضول',
    scope: 'out',
    tagline: 'وديان صخرية ومناطيد',
    shortDescription: 'مناطيد وقت الشروق فوق وديان صخرية من عالم تاني، وفنادق محفورة في الصخر.',
    description: [
      'كابادوكيا معروفة بوديانها وتكويناتها الصخرية الغريبة، والمدن المحفورة في الصخر.',
      'الإقامة في فندق كهفي جزء من التجربة، والمنطاد نشاط اختياري مش مشمول في الباقة التجريبية.',
    ],
    highlights: [
      { title: 'جولة الوديان', text: 'مشي خفيف بين التكوينات الصخرية.' },
      { title: 'فندق كهفي', text: 'إقامة محفورة في الصخر.' },
    ],
    images: [img('p-cappadocia', 'مناطيد ملوّنة فوق وديان كابادوكيا عند الشروق', '50% 35%')],
    tripMatch: { stops: ['كابادوكيا'] },
    area: 'turkey',
  },
  {
    slug: 'georgia',
    name: 'جورجيا',
    country: 'جورجيا',
    region: 'القوقاز',
    scope: 'out',
    tagline: 'جبال ومشي',
    shortDescription: 'شوارع تبليسي الملوّنة، وطرق جبلية في كازبيجي، وكروم سيغناغي الهادية.',
    description: [
      'جورجيا للي بيحب الطبيعة والمشي: مدينة قديمة بشرفات خشبية ملوّنة، وبعدها جبال القوقاز.',
      'الباقة التجريبية مستوى نشاطها أعلى من غيرها، فيها مشي في المرتفعات وإقامة في بيوت ضيافة.',
    ],
    highlights: [
      { title: 'تبليسي القديمة', text: 'جولة في الأحياء القديمة والقلعة.' },
      { title: 'كازبيجي', text: 'مشي جبلي وغداء ريفي.' },
      { title: 'سيغناغي', text: 'قرى ومزارع وكروم.' },
    ],
    images: [img('b-georgia', 'متنزهان على قمة جبلية خضراء في جورجيا'), img('p-tbilisi', 'شرفات خشبية ملوّنة في تبليسي القديمة')],
    tripMatch: { destinationIds: ['georgia'] },
  },
  {
    slug: 'dubai',
    name: 'دبي',
    country: 'الإمارات',
    region: 'الإمارات',
    scope: 'out',
    tagline: 'مدينة وصحراء',
    shortDescription: 'أبراج ومراكب العبرة في الخور، وسفاري على الكثبان وقت العصر.',
    description: [
      'دبي ليها وشّين: المدينة الحديثة بأبراجها، ودبي القديمة على الخور بأسواقها ومراكب العبرة.',
      'وعلى بعد مسافة قصيرة، الصحراء وسفاري الكثبان وعشاء في مخيم.',
    ],
    highlights: [
      { title: 'خور دبي', text: 'عبرة في الخور والأسواق القديمة.' },
      { title: 'سفاري الصحراء', text: 'كثبان وعشاء في مخيم.' },
    ],
    images: [img('p-dubai-creek', 'مسافرة على عبرة في خور دبي أمام الأبراج'), img('p-dubai-desert', 'سيارة دفع رباعي فوق كثبان دبي')],
    tripMatch: { destinationIds: ['dubai'] },
  },
  {
    slug: 'alula',
    name: 'العُلا',
    country: 'السعودية',
    region: 'السعودية',
    scope: 'out',
    tagline: 'صخور وتاريخ نبطي',
    shortDescription: 'تكوينات صخرية ضخمة، ومقابر نبطية محفورة في الجبال.',
    description: [
      'العُلا وجهة لمحبي التاريخ والتصوير، بين التكوينات الصخرية والمواقع الأثرية النبطية في الحِجر.',
      'الباقة التجريبية قصيرة، بإيقاع مناسب للجولات وقت الغروب.',
    ],
    highlights: [
      { title: 'الحِجر', text: 'جولة في المواقع الأثرية النبطية.' },
      { title: 'الصخور والغروب', text: 'جولة بين التكوينات الصخرية.' },
    ],
    images: [img('p-alula', 'مقابر نبطية محفورة في الصخر بالعُلا')],
    tripMatch: { destinationIds: ['saudi'] },
  },
  {
    slug: 'maldives',
    name: 'المالديف',
    country: 'المالديف',
    region: 'المحيط الهندي',
    scope: 'out',
    tagline: 'فيلات فوق المية',
    shortDescription: 'فيلات فوق بحيرات فيروزية، وأيام هادية من غير جدول.',
    description: [
      'المالديف جزر في المحيط الهندي، والإقامة فيها بتكون غالبًا في منتجع على جزيرة.',
      'الباقة التجريبية مصممة كشهر عسل: فيلا فوق المية، وسنوركل في البحيرة، ووقت كتير للراحة.',
    ],
    highlights: [
      { title: 'فيلا فوق المية', text: 'إقامة ضمن الباقة التجريبية.' },
      { title: 'سنوركل في البحيرة', text: 'من غير ما تبعد عن المنتجع.' },
    ],
    images: [img('p-maldives', 'فيلات فوق المية في المالديف')],
    tripMatch: { destinationIds: ['maldives'] },
  },
  {
    slug: 'lisbon',
    name: 'لشبونة',
    country: 'البرتغال',
    region: 'البرتغال',
    scope: 'out',
    tagline: 'تلال وترام وأحياء قديمة',
    shortDescription: 'مدينة على التلال، بترامها الأصفر وأحيائها القديمة.',
    description: ['لشبونة مدينة تتمشّى فيها طلوع ونزول، والترام الأصفر بيعدّي بين الأحياء القديمة.', 'لسه مفيش باقة تجريبية للشبونة، والصفحة دي معروضة لاختبار طريقة العرض.'],
    images: [img('b-city', 'مسافرة تعبر شارعًا بجانب ترام أصفر')],
    tripMatch: {},
  },
]

// English copy is layered onto the same records; see ./en/destinations.
destinations.forEach((d) => localize(d, destinationsEn[d.slug]))

// ── Lookups and relationships ─────────────────────────────────────────────────

export const getDestination = (slug: string | undefined) => destinations.find((d) => d.slug === slug)

const matches = (d: Destination, p: TravelPackage) =>
  !!d.tripMatch.destinationIds?.includes(p.destination.id) || !!d.tripMatch.stops?.some((s) => p.route.includes(s))

/** Packages for a destination, derived from the package data (never stored here). */
export const tripsFor = (d: Destination) => packages.filter((p) => matches(d, p))

/** Single-place destinations a package visits (regional groupings such as "البحر الأحمر" excluded). */
export const destinationsForPackage = (p: TravelPackage) => destinations.filter((d) => d.slug !== 'red-sea' && matches(d, p))

/** Other destinations in the same area. Empty when the destination has no area. */
export const relatedDestinations = (d: Destination) => (d.area ? destinations.filter((x) => x.area === d.area && x.slug !== d.slug) : [])
