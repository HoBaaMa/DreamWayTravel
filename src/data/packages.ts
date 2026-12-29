// Central sample package data. Every record is FICTIONAL demonstration content for frontend
// development: no real prices, availability, services or guarantees. Replace this module (or
// back it with an API that returns the same `TravelPackage` shape) once real inventory exists.
import type { FeelId, Scope } from './landing'
import { enCount, tr } from '../i18n/locale'
import { localize } from '../i18n/localize'
import { durationBucketsEn, packagesEn, priceBucketsEn, tripTypesEn } from './en/packages'

export const DEMO_NOTICE = 'هذه باقات تجريبية لأغراض العرض، وسيتم تحديثها بالرحلات الفعلية قريباً.'
export const DEMO_NOTICE_EN = 'These are sample packages for demonstration and will be replaced with real trips soon.'

export type TripTypeId = 'adventure' | 'beach' | 'culture' | 'family' | 'city' | 'honeymoon'

const tripTypeAr: Record<TripTypeId, string> = {
  adventure: 'مغامرة وطبيعة',
  beach: 'بحر واسترخاء',
  culture: 'ثقافة وتاريخ',
  family: 'عائلي',
  city: 'مدن',
  honeymoon: 'شهر عسل',
}
export const tripTypes: { id: TripTypeId; readonly label: string }[] = (Object.keys(tripTypeAr) as TripTypeId[]).map((id) => ({
  id,
  get label() {
    return tr(tripTypeAr[id], tripTypesEn[id])
  },
}))

export type PackageImage = { src: string; alt: string }

export type ItineraryDay = {
  transport?: 'plane' | 'car' | 'boat' | 'walk'
  title: string
  description: string
  activities: string[]
  image?: PackageImage
}

export type TravelPackage = {
  slug: string
  title: string
  destination: { id: string; name: string; country: string; scope: Scope }
  days: number
  nights: number
  type: TripTypeId
  feels: FeelId[]
  summary: string
  overview: string
  highlights: string[]
  audience: string
  accommodation: string
  activityLevel: 'خفيف' | 'متوسط' | 'نشِط'
  startPoint: string
  route: string[]
  /** Sample "from" price per person in EGP. Illustrative only. */
  samplePrice: number
  itinerary: ItineraryDay[]
  included: string[]
  excluded: string[]
  images: PackageImage[]
  /** Shown in the landing page trip section. */
  featured?: boolean
}

const img = (name: string, alt: string): PackageImage => ({ src: `/images/${name}.webp`, alt })

const baseIncluded = ['الإقامة حسب الباقة', 'وجبة الإفطار يوميًا', 'التنقلات المذكورة في البرنامج', 'مرشد محلي في الجولات الأساسية']
const baseExcluded = ['الوجبات غير المذكورة في البرنامج', 'الإكراميات والمصروفات الشخصية', 'الأنشطة الاختيارية']
const outboundExcluded = ['تذاكر الطيران الدولي', 'رسوم التأشيرة إن وُجدت', ...baseExcluded]

export const packages: TravelPackage[] = [
  {
    slug: 'siwa-salt-and-sand',
    title: 'سيوة: واحة الملح والرمل',
    destination: { id: 'siwa', name: 'سيوة', country: 'مصر', scope: 'in' },
    days: 4,
    nights: 3,
    type: 'adventure',
    feels: ['adventure', 'nature', 'relax'],
    summary: 'بحيرات ملح تطفو فيها، وكثبان تتزحلق عليها، وليالٍ هادية في واحة بعيدة عن الزحمة.',
    overview:
      'رحلة قصيرة لقلب الصحراء الغربية، بتجمع بين المغامرة والهدوء: يوم على الكثبان، ويوم في بحيرات الملح، ووقت كافي تتمشّى فيه بين النخيل وبيوت الطين القديمة.',
    highlights: ['سباحة في بحيرات الملح', 'سفاري وغروب على الكثبان', 'جولة في قلعة شالي القديمة', 'عين كليوباترا'],
    audience: 'الأصدقاء ومحبو الصحراء',
    accommodation: 'نُزل بيئي من الطين والحجر',
    activityLevel: 'متوسط',
    startPoint: 'القاهرة',
    route: ['القاهرة', 'مرسى مطروح', 'سيوة'],
    samplePrice: 9800,
    itinerary: [
      { title: 'الطريق إلى الواحة', description: 'انطلاق من القاهرة مرورًا بمرسى مطروح، والوصول لسيوة قبل الغروب.', activities: ['استراحة على الطريق', 'تسجيل الوصول في النُّزل', 'عشاء خفيف'] },
      { title: 'الملح والمية', description: 'يوم هادي بين بحيرات الملح وعين كليوباترا.', activities: ['سباحة في بحيرات الملح', 'عين كليوباترا', 'جولة في بساتين النخيل'], image: img('p-siwa-salt', 'مسافرون يطفون في بحيرة ملح فيروزية في سيوة') },
      { title: 'يوم الصحراء', description: 'سفاري على الكثبان وتزحلق على الرمل، وغروب في بحر الرمال.', activities: ['سفاري بسيارات الدفع الرباعي', 'تزحلق على الرمل', 'غروب في الصحراء'], image: img('b-dunes', 'أصدقاء يتزلجون على كثبان سيوة') },
      { title: 'شالي والعودة', description: 'جولة صباحية في قلعة شالي القديمة، ثم طريق العودة.', activities: ['قلعة شالي', 'سوق سيوة', 'العودة إلى القاهرة'] },
    ],
    included: [...baseIncluded, 'سفاري الصحراء'],
    excluded: baseExcluded,
    images: [img('p-siwa-salt', 'مسافرون يطفون في بحيرة ملح فيروزية في سيوة'), img('b-dunes', 'أصدقاء يتزلجون على كثبان سيوة'), img('p-siwa-shali', 'أطلال قلعة شالي الطينية في سيوة عند الغروب')],
  },
  {
    slug: 'dahab-slow-days',
    title: 'دهب على مهل',
    destination: { id: 'dahab', name: 'دهب', country: 'مصر', scope: 'in' },
    days: 5,
    nights: 4,
    type: 'beach',
    feels: ['relax', 'adventure', 'nature'],
    summary: 'أيام بطيئة على خليج العقبة: سنوركل الصبح، وقعدة على البحر بالليل.',
    overview:
      'باقة للي عايز يفصل: إقامة قريبة من البحر، وأنشطة خفيفة تختارها بمزاجك، من السنوركل في الشعاب للمشي في الجبال اللي حوالين المدينة.',
    highlights: ['سنوركل في شعاب دهب', 'رحلة إلى محمية رأس أبو جالوم', 'غروب على الممشى', 'يوم حر بالكامل'],
    audience: 'الأزواج والمسافرون منفردين',
    accommodation: 'بيت ضيافة على البحر',
    activityLevel: 'خفيف',
    startPoint: 'شرم الشيخ',
    route: ['شرم الشيخ', 'دهب', 'رأس أبو جالوم'],
    samplePrice: 11500,
    itinerary: [
      { title: 'الوصول إلى دهب', description: 'انتقال من شرم الشيخ إلى دهب وتسجيل الوصول.', activities: ['انتقال برّي', 'تمشية على الممشى'] },
      { title: 'تحت السطح', description: 'يوم سنوركل في الشعاب القريبة من الشاطئ.', activities: ['سنوركل مع مرشد', 'غداء على البحر'], image: img('p-dahab-snorkel', 'سبّاحة بجوار جدار مرجاني في دهب') },
      { title: 'رأس أبو جالوم', description: 'رحلة نصف يوم للمحمية ومشي على الساحل.', activities: ['مشي ساحلي', 'سباحة في المحمية'] },
      { title: 'يوم حر', description: 'يوم مفتوح من غير برنامج.', activities: ['استرخاء', 'أنشطة اختيارية'] },
      { title: 'العودة', description: 'انتقال إلى شرم الشيخ.', activities: ['إفطار', 'انتقال برّي'] },
    ],
    included: [...baseIncluded, 'معدات السنوركل'],
    excluded: baseExcluded,
    images: [img('b-dahab', 'مسافرة تسترخي فوق مياه دهب الفيروزية'), img('p-dahab-snorkel', 'سبّاحة بجوار جدار مرجاني في دهب'), img('b-reef', 'غطّاس فوق شعاب مرجانية ملوّنة')],
  },
  {
    slug: 'sharm-ras-mohammed',
    title: 'شرم الشيخ: بحر ورأس محمد',
    destination: { id: 'sharm', name: 'شرم الشيخ', country: 'مصر', scope: 'in' },
    days: 6,
    nights: 5,
    type: 'beach',
    feels: ['relax', 'adventure'],
    summary: 'منتجع على البحر، ويوم بالمركب في محمية رأس محمد، ووقت كفاية للراحة.',
    overview: 'باقة بحرية متوازنة: أيام استرخاء في المنتجع، ورحلة بحرية ليوم كامل لمحمية رأس محمد، وسهرة في خليج نعمة.',
    highlights: ['رحلة بحرية لمحمية رأس محمد', 'سنوركل في الشعاب', 'سهرة في خليج نعمة', 'إقامة على الشاطئ'],
    audience: 'العائلات والأصدقاء',
    accommodation: 'منتجع على الشاطئ',
    activityLevel: 'خفيف',
    startPoint: 'شرم الشيخ',
    route: ['شرم الشيخ', 'رأس محمد', 'خليج نعمة'],
    samplePrice: 18900,
    featured: true,
    itinerary: [
      { transport: 'car', title: 'الوصول', description: 'الوصول وتسجيل الدخول في المنتجع.', activities: ['استقبال', 'وقت حر على الشاطئ'] },
      { title: 'يوم في المنتجع', description: 'راحة كاملة على البحر.', activities: ['سباحة', 'استرخاء'] },
      { transport: 'boat', title: 'رأس محمد بالمركب', description: 'رحلة بحرية ليوم كامل مع محطات سنوركل.', activities: ['رحلة بحرية', 'سنوركل', 'غداء على المركب'], image: img('p-sharm-boat', 'مركب رحلات فوق مياه فيروزية في رأس محمد') },
      { transport: 'car', title: 'خليج نعمة', description: 'نهار هادي وسهرة في الخليج.', activities: ['وقت حر', 'سهرة في خليج نعمة'] },
      { title: 'يوم حر', description: 'يوم مفتوح لأنشطة اختيارية.', activities: ['أنشطة اختيارية'] },
      { transport: 'car', title: 'المغادرة', description: 'تسجيل الخروج والمغادرة.', activities: ['إفطار', 'انتقال'] },
    ],
    included: [...baseIncluded, 'رحلة رأس محمد البحرية'],
    excluded: baseExcluded,
    images: [img('p-sharm-boat', 'مركب رحلات فوق مياه فيروزية في رأس محمد'), img('b-reef', 'غطّاس فوق شعاب مرجانية ملوّنة'), img('p-dahab-snorkel', 'سبّاحة بجوار جدار مرجاني')],
  },
  {
    slug: 'nile-luxor-to-aswan',
    title: 'النيل من الأقصر إلى أسوان',
    destination: { id: 'luxor-aswan', name: 'الأقصر وأسوان', country: 'مصر', scope: 'in' },
    days: 6,
    nights: 5,
    type: 'culture',
    feels: ['culture', 'relax'],
    summary: 'معابد عمرها آلاف السنين، وإبحار هادي على النيل، وقرى نوبية ملوّنة.',
    overview: 'رحلة ثقافية على إيقاع النيل: من معابد الأقصر الكبيرة، مرورًا بإسنا وإدفو، لحد أسوان والقرى النوبية والفلوكة وقت الغروب.',
    highlights: ['معبد الكرنك ووادي الملوك', 'إبحار بين الأقصر وأسوان', 'فلوكة وقت الغروب', 'زيارة قرية نوبية'],
    audience: 'العائلات ومحبو التاريخ',
    accommodation: 'باخرة نيلية',
    activityLevel: 'متوسط',
    startPoint: 'الأقصر',
    route: ['الأقصر', 'إسنا', 'إدفو', 'أسوان'],
    samplePrice: 21500,
    featured: true,
    itinerary: [
      { transport: 'boat', title: 'الأقصر: الضفة الشرقية', description: 'الصعود للباخرة وزيارة معبدي الكرنك والأقصر.', activities: ['معبد الكرنك', 'معبد الأقصر'], image: img('p-karnak', 'مسافر بين أعمدة معبد الكرنك') },
      { transport: 'boat', title: 'الأقصر: الضفة الغربية', description: 'وادي الملوك ومعبد حتشبسوت، ثم الإبحار جنوبًا.', activities: ['وادي الملوك', 'معبد حتشبسوت', 'إبحار إلى إسنا'] },
      { transport: 'boat', title: 'إسنا وإدفو', description: 'المرور بهويس إسنا وزيارة معبد إدفو.', activities: ['هويس إسنا', 'معبد إدفو'] },
      { transport: 'boat', title: 'الوصول إلى أسوان', description: 'الوصول لأسوان وفلوكة وقت الغروب.', activities: ['فلوكة على النيل', 'غروب'], image: img('p-aswan-felucca', 'مراكب فلوكة على النيل في أسوان') },
      { transport: 'boat', title: 'النوبة', description: 'زيارة قرية نوبية على الضفة الغربية.', activities: ['قرية نوبية', 'غداء نوبي'] },
      { transport: 'car', title: 'المغادرة', description: 'إفطار ومغادرة الباخرة.', activities: ['إفطار', 'انتقال'] },
    ],
    included: [...baseIncluded, 'الإقامة الكاملة على الباخرة', 'رسوم دخول المزارات المذكورة'],
    excluded: baseExcluded,
    images: [img('p-karnak', 'مسافر بين أعمدة معبد الكرنك'), img('b-luxor', 'مناطيد ملوّنة فوق وادي النيل'), img('p-aswan-felucca', 'مراكب فلوكة على النيل في أسوان'), img('b-aswan', 'بيوت نوبية ملوّنة على النيل')],
  },
  {
    slug: 'hurghada-family-days',
    title: 'الغردقة للعيلة',
    destination: { id: 'hurghada', name: 'الغردقة', country: 'مصر', scope: 'in' },
    days: 5,
    nights: 4,
    type: 'family',
    feels: ['relax'],
    summary: 'شاطئ آمن للأطفال، ورحلة لجزيرة الجفتون، ووقت للعيلة كلها.',
    overview: 'باقة عائلية بإيقاع مريح: منتجع فيه أنشطة للأطفال، ويوم بحري لجزيرة الجفتون، وباقي الأيام على الشاطئ.',
    highlights: ['منتجع مناسب للأطفال', 'رحلة لجزيرة الجفتون', 'شاطئ رملي هادي', 'أنشطة عائلية'],
    audience: 'العائلات مع الأطفال',
    accommodation: 'منتجع عائلي',
    activityLevel: 'خفيف',
    startPoint: 'الغردقة',
    route: ['الغردقة', 'جزيرة الجفتون'],
    samplePrice: 14200,
    itinerary: [
      { title: 'الوصول', description: 'الوصول للمنتجع وتسجيل الدخول.', activities: ['استقبال', 'وقت على الشاطئ'] },
      { title: 'يوم الشاطئ', description: 'يوم عائلي على الشاطئ وأنشطة للأطفال.', activities: ['سباحة', 'أنشطة للأطفال'], image: img('p-hurghada-family', 'عائلة تلعب على شاطئ الغردقة') },
      { title: 'جزيرة الجفتون', description: 'رحلة بحرية للجزيرة وسنوركل خفيف.', activities: ['رحلة بحرية', 'سنوركل'] },
      { title: 'يوم حر', description: 'يوم مفتوح للعيلة.', activities: ['استرخاء', 'أنشطة اختيارية'] },
      { title: 'المغادرة', description: 'إفطار ومغادرة.', activities: ['إفطار', 'انتقال'] },
    ],
    included: [...baseIncluded, 'رحلة جزيرة الجفتون'],
    excluded: baseExcluded,
    images: [img('p-hurghada-family', 'عائلة تلعب على شاطئ الغردقة'), img('b-reef', 'غطّاس فوق شعاب مرجانية ملوّنة'), img('p-sharm-boat', 'مركب رحلات فوق مياه فيروزية')],
  },
  {
    slug: 'istanbul-and-cappadocia',
    title: 'إسطنبول وكابادوكيا',
    destination: { id: 'turkey', name: 'تركيا', country: 'تركيا', scope: 'out' },
    days: 7,
    nights: 6,
    type: 'city',
    feels: ['city', 'culture', 'adventure'],
    summary: 'مدينة بين قارتين، وبعدها وديان كابادوكيا والمناطيد وقت الشروق.',
    overview: 'تبدأ الرحلة في إسطنبول بين الأحياء القديمة والبوسفور، وبعدين رحلة داخلية لكابادوكيا ووديانها الصخرية الغريبة.',
    highlights: ['جولة في الأحياء التاريخية', 'رحلة بالعبّارة في البوسفور', 'وديان كابادوكيا', 'إقامة في فندق كهفي'],
    audience: 'الأزواج والأصدقاء',
    accommodation: 'فنادق بوتيك وفندق كهفي',
    activityLevel: 'متوسط',
    startPoint: 'القاهرة',
    route: ['إسطنبول', 'كابادوكيا'],
    samplePrice: 42000,
    featured: true,
    itinerary: [
      { transport: 'plane', title: 'الوصول إلى إسطنبول', description: 'الوصول وتسجيل الدخول وتمشية مسائية.', activities: ['استقبال', 'تمشية مسائية'] },
      { transport: 'walk', title: 'المدينة القديمة', description: 'جولة في الأحياء التاريخية والأسواق.', activities: ['جولة مع مرشد', 'السوق المسقوف'] },
      { transport: 'boat', title: 'البوسفور', description: 'عبّارة بين الضفتين وحي على الجانب الآسيوي.', activities: ['رحلة بالعبّارة', 'وقت حر'], image: img('b-istanbul', 'مسافرة على عبّارة في البوسفور') },
      { transport: 'plane', title: 'إلى كابادوكيا', description: 'رحلة داخلية لكابادوكيا وتسجيل الدخول في فندق كهفي.', activities: ['انتقال داخلي', 'فندق كهفي'] },
      { transport: 'walk', title: 'الوديان', description: 'جولة في الوديان والمدن المحفورة في الصخر.', activities: ['جولة الوديان', 'مشي خفيف'], image: img('p-cappadocia', 'مناطيد فوق وديان كابادوكيا عند الشروق') },
      { title: 'يوم حر', description: 'يوم مفتوح لأنشطة اختيارية مثل المناطيد.', activities: ['أنشطة اختيارية'] },
      { transport: 'plane', title: 'العودة', description: 'رحلة العودة.', activities: ['إفطار', 'انتقال للمطار'] },
    ],
    included: [...baseIncluded, 'الرحلة الداخلية بين إسطنبول وكابادوكيا'],
    excluded: [...outboundExcluded, 'رحلة المنطاد'],
    images: [img('p-cappadocia', 'مناطيد فوق وديان كابادوكيا عند الشروق'), img('b-istanbul', 'مسافرة على عبّارة في البوسفور')],
  },
  {
    slug: 'dubai-city-and-desert',
    title: 'دبي: مدينة وصحراء',
    destination: { id: 'dubai', name: 'دبي', country: 'الإمارات', scope: 'out' },
    days: 5,
    nights: 4,
    type: 'city',
    feels: ['city', 'adventure'],
    summary: 'أبراج ومراكب العبرة في الخور، وبعدين سفاري على الكثبان الحمرا.',
    overview: 'باقة قصيرة بتجمع وجهين لدبي: المدينة الحديثة ودبي القديمة على الخور، وسفاري في الصحراء وقت العصر.',
    highlights: ['عبرة في خور دبي', 'جولة في وسط المدينة', 'سفاري الصحراء', 'سوق الذهب والتوابل'],
    audience: 'العائلات والأصدقاء',
    accommodation: 'فندق في وسط المدينة',
    activityLevel: 'خفيف',
    startPoint: 'القاهرة',
    route: ['دبي القديمة', 'وسط دبي', 'صحراء دبي'],
    samplePrice: 38500,
    itinerary: [
      { title: 'الوصول', description: 'الوصول وتسجيل الدخول.', activities: ['استقبال', 'وقت حر'] },
      { title: 'دبي القديمة', description: 'الخور والعبرة والأسواق القديمة.', activities: ['عبرة في الخور', 'الأسواق القديمة'], image: img('p-dubai-creek', 'مسافرة على عبرة في خور دبي أمام الأبراج') },
      { title: 'وسط المدينة', description: 'جولة في وسط دبي الحديث.', activities: ['جولة المدينة', 'وقت حر'] },
      { title: 'سفاري الصحراء', description: 'سفاري على الكثبان وعشاء في مخيم.', activities: ['سفاري', 'عشاء في مخيم'], image: img('p-dubai-desert', 'سيارة دفع رباعي فوق كثبان دبي') },
      { title: 'العودة', description: 'رحلة العودة.', activities: ['إفطار', 'انتقال للمطار'] },
    ],
    included: [...baseIncluded, 'سفاري الصحراء'],
    excluded: outboundExcluded,
    images: [img('p-dubai-creek', 'مسافرة على عبرة في خور دبي أمام الأبراج'), img('p-dubai-desert', 'سيارة دفع رباعي فوق كثبان دبي')],
  },
  {
    slug: 'georgia-mountains-and-old-towns',
    title: 'جورجيا: جبال ومدن قديمة',
    destination: { id: 'georgia', name: 'جورجيا', country: 'جورجيا', scope: 'out' },
    days: 8,
    nights: 7,
    type: 'adventure',
    feels: ['nature', 'adventure'],
    summary: 'تبليسي القديمة، وطرق جبلية في كازبيجي، وكروم سيغناغي.',
    overview: 'رحلة طبيعة ومشي: تبدأ من شوارع تبليسي الملوّنة، وتطلع لجبال كازبيجي، وتنتهي بين كروم سيغناغي الهادية.',
    highlights: ['المدينة القديمة في تبليسي', 'مشي جبلي في كازبيجي', 'قرى ومزارع سيغناغي', 'إقامة في بيوت ضيافة'],
    audience: 'محبو المشي والطبيعة',
    accommodation: 'فنادق صغيرة وبيوت ضيافة',
    activityLevel: 'نشِط',
    startPoint: 'القاهرة',
    route: ['تبليسي', 'كازبيجي', 'سيغناغي'],
    samplePrice: 46000,
    featured: true,
    itinerary: [
      { transport: 'plane', title: 'الوصول إلى تبليسي', description: 'الوصول وتمشية في المدينة القديمة.', activities: ['استقبال', 'تمشية مسائية'] },
      { transport: 'walk', title: 'تبليسي', description: 'جولة في الأحياء القديمة والقلعة.', activities: ['جولة مع مرشد', 'القلعة'], image: img('p-tbilisi', 'شرفات خشبية ملوّنة في تبليسي القديمة') },
      { transport: 'car', title: 'الطريق إلى كازبيجي', description: 'طريق جبلي بمحطات تصوير.', activities: ['طريق جبلي', 'محطات تصوير'] },
      { transport: 'walk', title: 'مشي في الجبال', description: 'مشي في المرتفعات حول كازبيجي.', activities: ['مشي جبلي', 'غداء ريفي'], image: img('b-georgia', 'متنزهان على قمة جبلية خضراء') },
      { title: 'يوم حر في كازبيجي', description: 'يوم مفتوح للراحة أو مشي إضافي.', activities: ['أنشطة اختيارية'] },
      { transport: 'car', title: 'إلى سيغناغي', description: 'الانتقال لسيغناغي والكروم.', activities: ['انتقال', 'جولة في البلدة'] },
      { transport: 'walk', title: 'سيغناغي', description: 'يوم بين القرى والمزارع.', activities: ['قرى ومزارع', 'وقت حر'] },
      { transport: 'car', title: 'العودة', description: 'الرجوع لتبليسي والمغادرة.', activities: ['انتقال للمطار'] },
    ],
    included: baseIncluded,
    excluded: outboundExcluded,
    images: [img('b-georgia', 'متنزهان على قمة جبلية خضراء في جورجيا'), img('p-tbilisi', 'شرفات خشبية ملوّنة في تبليسي القديمة')],
  },
  {
    slug: 'alula-rocks-and-history',
    title: 'العُلا: صخور وتاريخ',
    destination: { id: 'saudi', name: 'العُلا', country: 'السعودية', scope: 'out' },
    days: 4,
    nights: 3,
    type: 'culture',
    feels: ['culture', 'adventure'],
    summary: 'تكوينات صخرية ضخمة ومقابر نبطية محفورة في الجبال.',
    overview: 'رحلة قصيرة للعُلا، بين التكوينات الصخرية والمواقع الأثرية النبطية، بإيقاع مناسب لمحبي التاريخ والتصوير.',
    highlights: ['المواقع النبطية', 'التكوينات الصخرية', 'جولة وقت الغروب', 'إقامة في منتجع صحراوي'],
    audience: 'محبو التاريخ والتصوير',
    accommodation: 'منتجع صحراوي',
    activityLevel: 'متوسط',
    startPoint: 'القاهرة',
    route: ['العُلا', 'الحِجر'],
    samplePrice: 52000,
    itinerary: [
      { title: 'الوصول', description: 'الوصول للعُلا وتسجيل الدخول.', activities: ['استقبال', 'وقت حر'] },
      { title: 'الحِجر', description: 'جولة في المواقع الأثرية النبطية.', activities: ['جولة مع مرشد'], image: img('p-alula', 'مقابر نبطية محفورة في الصخر بالعُلا') },
      { title: 'الصخور والغروب', description: 'جولة بين التكوينات الصخرية وغروب في الصحراء.', activities: ['جولة الصخور', 'غروب'] },
      { title: 'العودة', description: 'رحلة العودة.', activities: ['إفطار', 'انتقال للمطار'] },
    ],
    included: [...baseIncluded, 'رسوم دخول المواقع المذكورة'],
    excluded: outboundExcluded,
    images: [img('p-alula', 'مقابر نبطية محفورة في الصخر بالعُلا')],
  },
  {
    slug: 'maldives-overwater-honeymoon',
    title: 'المالديف: شهر عسل فوق المية',
    destination: { id: 'maldives', name: 'المالديف', country: 'المالديف', scope: 'out' },
    days: 6,
    nights: 5,
    type: 'honeymoon',
    feels: ['relax'],
    summary: 'فيلا فوق بحيرة فيروزية، وأيام هادية ليكم انتوا الاتنين بس.',
    overview: 'باقة استرخاء كاملة في منتجع على جزيرة: فيلا فوق المية، وسنوركل من البلكونة، ووقت كتير من غير جدول.',
    highlights: ['فيلا فوق المية', 'سنوركل في البحيرة', 'عشاء على الشاطئ', 'انتقال للمنتجع'],
    audience: 'العروسان والأزواج',
    accommodation: 'فيلا فوق المية',
    activityLevel: 'خفيف',
    startPoint: 'القاهرة',
    route: ['ماليه', 'المنتجع'],
    samplePrice: 115000,
    itinerary: [
      { title: 'الوصول', description: 'الوصول لماليه والانتقال للمنتجع.', activities: ['انتقال للمنتجع', 'تسجيل الدخول'] },
      { title: 'البحيرة', description: 'يوم سنوركل واسترخاء.', activities: ['سنوركل', 'استرخاء'], image: img('p-maldives', 'فيلات فوق المية في المالديف') },
      { title: 'يوم حر', description: 'يوم مفتوح.', activities: ['استرخاء'] },
      { title: 'عشاء على الشاطئ', description: 'نهار هادي وعشاء على الشاطئ.', activities: ['عشاء على الشاطئ'] },
      { title: 'يوم حر', description: 'يوم مفتوح لأنشطة اختيارية.', activities: ['أنشطة اختيارية'] },
      { title: 'العودة', description: 'الانتقال لماليه والعودة.', activities: ['انتقال', 'رحلة العودة'] },
    ],
    included: [...baseIncluded, 'الانتقال بين المطار والمنتجع'],
    excluded: outboundExcluded,
    images: [img('p-maldives', 'فيلات فوق المية في المالديف')],
  },
]

// English copy is layered onto the same records; see ./en/packages.
packages.forEach((p) => localize(p, packagesEn[p.slug]))

// ── Lookups and derived taxonomies ────────────────────────────────────────────

export const getPackage = (slug: string | undefined) => packages.find((p) => p.slug === slug)
export const typeLabel = (id: TripTypeId) => tripTypes.find((t) => t.id === id)!.label
export const featuredPackages = packages.filter((p) => p.featured)

/** Filterable destinations, derived from the data so new records appear automatically. */
export const packageDestinations = packages
  .map((p) => p.destination)
  .filter((d, i, all) => all.findIndex((x) => x.id === d.id) === i)

export const durationBuckets = [
  { id: 'short', get label() { return tr('3–4 أيام', durationBucketsEn.short) }, min: 1, max: 4 },
  { id: 'mid', get label() { return tr('5–6 أيام', durationBucketsEn.mid) }, min: 5, max: 6 },
  { id: 'long', get label() { return tr('7 أيام أو أكتر', durationBucketsEn.long) }, min: 7, max: Infinity },
] as const

export const priceBuckets = [
  { id: 'under15', get label() { return tr('أقل من 15,000 ج.م', priceBucketsEn.under15) }, min: 0, max: 14_999 },
  { id: '15to30', get label() { return tr('15,000 – 30,000 ج.م', priceBucketsEn['15to30']) }, min: 15_000, max: 30_000 },
  { id: '30to60', get label() { return tr('30,000 – 60,000 ج.م', priceBucketsEn['30to60']) }, min: 30_001, max: 60_000 },
  { id: 'over60', get label() { return tr('أكتر من 60,000 ج.م', priceBucketsEn.over60) }, min: 60_001, max: Infinity },
] as const

/** Ranks related packages: same destination, then same trip type, then shared feelings, then same scope. */
export function relatedPackages(pkg: TravelPackage, limit = 3) {
  return packages
    .filter((p) => p.slug !== pkg.slug)
    .map((p) => ({
      p,
      score:
        (p.destination.id === pkg.destination.id ? 8 : 0) +
        (p.type === pkg.type ? 4 : 0) +
        p.feels.filter((f) => pkg.feels.includes(f)).length +
        (p.destination.scope === pkg.destination.scope ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p)
}

// ── Formatting ────────────────────────────────────────────────────────────────

export const formatPrice = (n: number) => tr(`${n.toLocaleString('en-US')} ج.م`, `EGP ${n.toLocaleString('en-US')}`)

/** Arabic count phrases: [one, two, few (3–10), many (11+)]. */
export function arCount(n: number, [one, two, few, many]: [string, string, string, string]) {
  if (n === 1) return one
  if (n === 2) return two
  return `${n} ${n >= 3 && n <= 10 ? few : many}`
}
export const daysLabel = (n: number) => tr(arCount(n, ['يوم واحد', 'يومان', 'أيام', 'يومًا']), enCount(n, 'day'))
export const nightsLabel = (n: number) => tr(arCount(n, ['ليلة واحدة', 'ليلتان', 'ليالٍ', 'ليلة']), enCount(n, 'night'))
export const packagesLabel = (n: number) =>
  n === 0 ? tr('لا توجد باقات', 'No packages yet') : tr(arCount(n, ['باقة واحدة', 'باقتان', 'باقات', 'باقة']), enCount(n, 'package'))
export const destinationsLabel = (n: number) =>
  n === 0 ? tr('لا توجد وجهات', 'No destinations') : tr(arCount(n, ['وجهة واحدة', 'وجهتان', 'وجهات', 'وجهة']), enCount(n, 'destination'))

/** Loose Arabic matching for search: strips diacritics, unifies common letter variants and collapses whitespace. */
export function normalizeArabic(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()
}
