// About Us content: the single source for /about.
// PROVISIONAL copy written for Phase 4 so the page can be designed before final company information
// exists. Replace the strings here; the page component reads everything from this module.
// Rules kept on purpose: no founding dates, addresses, licences, partners, team members,
// testimonials or business metrics. Counts on the page are derived from the sample site data.

/** A run of text; `mark` renders it as a highlighted phrase. */
export type Segment = { text: string; mark?: boolean }

import { localize, type Overlay } from '../i18n/localize'

const img = (name: string) => `/images/${name}.webp`

export const about = {
  meta: {
    title: 'من نحن',
    description: 'تعرّف على DreamWay Travel: رسالتنا ورؤيتنا وقيمنا، وإزاي بنساعدك تكتشف وجهات وتجارب سفر تشبهك.',
  },

  hero: {
    eyebrow: 'من نحن',
    lines: ['رحلتك تبدأ من هنا...', 'والعالم ينتظرك'],
    text: 'نحن في DreamWay نؤمن أن السفر ليس مجرد الانتقال من مكان إلى آخر، بل تجربة مليئة بالاكتشاف والذكريات التي تدوم.',
    image: { src: img('about-hero'), alt: 'مسافر يقف على قمة جبلية عند الفجر ويطل على سلاسل جبال وبحر بعيد' },
    scrollCue: 'اكتشف قصتنا',
  },

  who: {
    eyebrow: 'من نحن',
    title: 'رحلة تشبهك، من أول فكرة لآخر ذكرى.',
    statement: [
      { text: 'DreamWay هي وجهتك لاكتشاف ' },
      { text: 'تجارب سفر مختلفة', mark: true },
      { text: '، حيث نساعدك على استكشاف أماكن جديدة والاستمتاع برحلات تجمع بين ' },
      { text: 'الراحة والمغامرة', mark: true },
      { text: ' و' },
      { text: 'الذكريات الجميلة', mark: true },
      { text: '.' },
    ] satisfies Segment[],
    support: 'بنحب نبدأ من السؤال الأهم: نفسك تحسّ بإيه في رحلتك؟ ومن هناك نرتّب لك الوجهات والباقات اللي تناسبك، بوضوح ومن غير تعقيد.',
    images: {
      main: { src: img('about-map'), alt: 'يدان تفتحان خريطة ورقية على طاولة خشبية أمام نافذة تطل على النيل' },
      inset: { src: img('p-aswan-felucca'), alt: 'مراكب فلوكة بيضاء على النيل في أسوان' },
    },
  },

  mission: {
    label: 'نقطة الانطلاق',
    title: 'مهمتنا',
    text: 'نسعى إلى جعل تجربة السفر أكثر سهولة ومتعة، من خلال تقديم خيارات متنوعة وتجارب تساعد كل مسافر على اكتشاف العالم بطريقته الخاصة.',
  },
  vision: {
    label: 'الوجهة',
    title: 'رؤيتنا',
    text: 'أن نصبح الخيار المفضل للمسافرين الباحثين عن تجارب سفر مميزة، وأن نساهم في جعل اكتشاف العالم تجربة أقرب وأسهل للجميع.',
  },

  values: {
    eyebrow: 'قيمنا',
    title: 'خمس قيم ترسم طريقنا',
    intro: 'هي اللي بنرجع لها في كل اختيار، من شكل الوجهة على الصفحة لتفاصيل الباقة.',
    items: [
      { title: 'الشغف بالسفر', text: 'نؤمن بقيمة اكتشاف أماكن وثقافات جديدة.', image: { src: img('b-georgia'), alt: 'متنزهان على قمة جبلية خضراء' } },
      { title: 'الثقة والشفافية', text: 'نضع الوضوح والاهتمام بالمسافر في مقدمة أولوياتنا.', image: { src: img('p-aswan-felucca'), alt: 'مراكب فلوكة على النيل' } },
      { title: 'الجودة والاهتمام بالتفاصيل', text: 'نهتم بتفاصيل التجربة من البداية إلى النهاية.', image: { src: img('p-karnak'), alt: 'مسافر بين أعمدة معبد الكرنك' } },
      { title: 'التنوع والاكتشاف', text: 'نحتفي باختلاف الوجهات والتجارب.', image: { src: img('b-istanbul'), alt: 'مسافرة على عبّارة في البوسفور' } },
      { title: 'راحة المسافر', text: 'نسعى إلى جعل كل خطوة في الرحلة أكثر سهولة.', image: { src: img('b-dahab'), alt: 'مسافرة تسترخي فوق مياه دهب الفيروزية' } },
    ],
  },

  experience: {
    eyebrow: 'تجربة DreamWay',
    title: 'من الإلهام للخطة، في مكان واحد',
    intro: 'كل خطوة هنا موجودة فعلًا على الموقع، وتقدر تجرّبها دلوقتي.',
    // Every `to` must be an existing route or landing anchor.
    steps: [
      { title: 'اكتشف الوجهات', text: 'وجهات داخل مصر وخارجها، لكل واحدة حكايتها وصورها والباقات المرتبطة بيها.', to: '/destinations', cta: 'تصفّح الوجهات', image: { src: img('b-luxor'), alt: 'مناطيد ملوّنة فوق وادي النيل' }, stat: 'destinations' },
      { title: 'ابدأ بإحساس', text: 'مغامرة أو استرخاء أو ثقافة وتاريخ؛ اختار الإحساس وإحنا نرتّب لك الاختيارات.', to: '/#feel', cta: 'اختار إحساسك', image: { src: img('b-dunes'), alt: 'أصدقاء يتزلجون على كثبان رملية' } },
      { title: 'لاقي الباقة المناسبة', text: 'صفّي الباقات حسب الوجهة والمدة والنوع، وشوف خط السير يوم بيوم.', to: '/trips', cta: 'تصفّح الباقات', image: { src: img('p-sharm-boat'), alt: 'مركب رحلات فوق مياه فيروزية' }, stat: 'packages' },
      { title: 'خطّط على مهلك', text: 'قارن بين أكتر من باقة جنب بعض قبل ما تقرّر، من غير أي التزام.', to: '/trips', cta: 'جرّب المقارنة', image: { src: img('p-cappadocia'), alt: 'مناطيد فوق وديان كابادوكيا عند الشروق' } },
    ] as { title: string; text: string; to: string; cta: string; image: { src: string; alt: string }; stat?: 'destinations' | 'packages' }[],
  },

  closing: {
    title: 'العالم مليان حكايات... اختار حكايتك القادمة',
    text: 'ابدأ اكتشاف وجهتك القادمة ودعنا نكون جزءاً من رحلتك.',
    action: { to: '/destinations', label: 'اكتشف وجهاتنا' },
    secondary: { to: '/trips', label: 'تصفّح الباقات' },
  },
}

// ── English ───────────────────────────────────────────────────────────────────
// Same provisional copy in English, layered onto `about` so the page reads one object.
const aboutEn: Overlay<typeof about> = {
  meta: {
    title: 'About us',
    description: 'Meet DreamWay Travel: our mission, vision and values, and how we help you discover destinations and travel experiences that feel like you.',
  },
  hero: {
    eyebrow: 'About us',
    lines: ['Your journey starts here...', 'and the world is waiting'],
    text: "At DreamWay we believe travel isn't just moving from one place to another. It's an experience full of discovery and memories that last.",
    image: { alt: 'A traveller standing on a mountain summit at dawn, looking out over ridges and a distant sea' },
    scrollCue: 'Discover our story',
  },
  who: {
    eyebrow: 'Who we are',
    title: 'A trip that feels like you, from the first idea to the last memory.',
    statement: [
      { text: 'DreamWay is your place to discover ' },
      { text: 'different travel experiences' },
      { text: '. We help you explore new places and enjoy trips that combine ' },
      { text: 'comfort, adventure' },
      { text: ' and ' },
      { text: 'beautiful memories' },
      { text: '.' },
    ],
    support: 'We like to start with the most important question: how do you want to feel on your trip? From there we line up the destinations and packages that suit you, clearly and without the hassle.',
    images: {
      main: { alt: 'Hands unfolding a paper map on a wooden table by a window overlooking the Nile' },
      inset: { alt: 'White felucca boats on the Nile in Aswan' },
    },
  },
  mission: {
    label: 'Point of departure',
    title: 'Our mission',
    text: 'We aim to make travel easier and more enjoyable by offering varied choices and experiences that help every traveller discover the world in their own way.',
  },
  vision: {
    label: 'Destination',
    title: 'Our vision',
    text: 'To become the first choice for travellers looking for memorable experiences, and to help make discovering the world closer and easier for everyone.',
  },
  values: {
    eyebrow: 'Our values',
    title: 'Five values that guide our way',
    intro: 'They are what we come back to in every choice, from how a destination looks on the page to the details of a package.',
    items: [
      { title: 'A passion for travel', text: 'We believe in the value of discovering new places and cultures.', image: { alt: 'Two hikers on a green mountain summit' } },
      { title: 'Trust and transparency', text: 'Clarity and care for the traveller come first.', image: { alt: 'Felucca boats on the Nile' } },
      { title: 'Quality and attention to detail', text: 'We care about every detail of the experience, from start to finish.', image: { alt: 'A traveller among the columns of Karnak Temple' } },
      { title: 'Diversity and discovery', text: 'We celebrate the variety of destinations and experiences.', image: { alt: 'A traveller on a Bosphorus ferry' } },
      { title: 'Traveller comfort', text: 'We work to make every step of the trip easier.', image: { alt: "A traveller relaxing in Dahab's turquoise water" } },
    ],
  },
  experience: {
    eyebrow: 'The DreamWay experience',
    title: 'From inspiration to plan, in one place',
    intro: 'Every step here already exists on the site, and you can try it right now.',
    steps: [
      { title: 'Discover destinations', text: 'Destinations in Egypt and abroad, each with its own story, photos and related packages.', cta: 'Browse destinations', image: { alt: 'Colourful balloons over the Nile Valley' } },
      { title: 'Start with a feeling', text: "Adventure, relaxation or culture and history: pick a feeling and we'll line up the options for you.", cta: 'Choose your mood', image: { alt: 'Friends sandboarding on the dunes' } },
      { title: 'Find the right package', text: 'Filter packages by destination, length and type, and see the itinerary day by day.', cta: 'Browse packages', image: { alt: 'A tour boat on turquoise water' } },
      { title: 'Plan at your own pace', text: 'Compare several packages side by side before you decide, with no commitment.', cta: 'Try the comparison', image: { alt: 'Balloons over the valleys of Cappadocia at sunrise' } },
    ],
  },
  closing: {
    title: 'The world is full of stories... choose your next one',
    text: 'Start discovering your next destination and let us be part of your journey.',
    action: { label: 'Explore our destinations' },
    secondary: { label: 'Browse packages' },
  },
}
localize(about, aboutEn)
