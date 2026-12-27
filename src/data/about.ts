// About Us content: the single source for /about.
// PROVISIONAL copy written for Phase 4 so the page can be designed before final company information
// exists. Replace the strings here; the page component reads everything from this module.
// Rules kept on purpose: no founding dates, addresses, licences, partners, team members,
// testimonials or business metrics. Counts on the page are derived from the sample site data.

/** A run of text; `mark` renders it as a highlighted phrase. */
export type Segment = { text: string; mark?: boolean }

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
