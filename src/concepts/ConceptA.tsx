import { useState } from 'react'
import { Arrow, DemoTag, Ltr, MenuIcon, PreviewEnd } from './shared'

// Concept A: "دفتر الرحلة" — luxury editorial. Temporary tokens only.
const moods = [
  {
    id: 'calm',
    word: 'سكينة',
    img: '/images/a-nile.webp',
    alt: 'مركب شراعي على النيل عند الفجر',
    place: 'النيل، قرب أسوان',
    title: 'أن يمضي اليوم على إيقاع الشراع',
    body: 'للمسافر الذي يريد أن يبطئ: ماءٌ واسع، صباحات بلا جدول مزدحم، ومساحة كافية لملاحظة التفاصيل الصغيرة.',
    ideas: ['إبحار هادئ على النيل', 'إقامة مطلّة على الماء', 'أيام قصيرة النشاط وطويلة التأمل'],
  },
  {
    id: 'wonder',
    word: 'دهشة',
    img: '/images/a-redsea.webp',
    alt: 'قارب صغير فوق مياه فيروزية وشعاب مرجانية',
    place: 'ساحل البحر الأحمر',
    title: 'حين يتبدّل لون الماء مع كل ساعة',
    body: 'لمن يبحث عن مشهد يوقفه: جبال تلتقي بالبحر، وشعاب تحت سطح صافٍ، وأيام تبدأ وتنتهي عند الشاطئ.',
    ideas: ['يوم بحري بين الشعاب', 'شواطئ أهدأ بعيدًا عن الزحام', 'غروب فوق الجبال'],
  },
  {
    id: 'stillness',
    word: 'تأمّل',
    img: '/images/a-siwa.webp',
    alt: 'مسافر يمشي على كثيب رملي في صحراء سيوة',
    place: 'صحراء سيوة',
    title: 'مساحةٌ واسعة بما يكفي لتسمع أفكارك',
    body: 'للباحث عن الصمت: كثبان تمتد إلى الأفق، وواحة خضراء في قلبها، وليالٍ تبدو فيها السماء أقرب.',
    ideas: ['مشي عند الغروب على الكثبان', 'إقامة صديقة للبيئة في الواحة', 'ليلة تحت سماء صافية'],
  },
]

const navLinks = [
  { href: '#a-mood', label: 'ابحث بالشعور' },
  { href: '#a-paths', label: 'مسارات السفر' },
  { href: '#a-trip', label: 'رحلة مختارة' },
]

export default function ConceptA() {
  const [mood, setMood] = useState(moods[0])
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="bg-[#F2ECE2] font-plex text-[#1F1A15]">
      {/* Masthead */}
      <header className="relative px-6 pt-6 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#1F1A15]/15 pb-4 text-xs text-[#1F1A15]/60">
          <span>عدد تجريبي — استكشاف بصري</span>
          <span className="hidden sm:inline">
            العربية · <span title="النسخة الإنجليزية في مرحلة لاحقة">English لاحقًا</span>
          </span>
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between py-6 md:justify-center">
          <a href="#a" className="font-amiri text-3xl tracking-wide md:text-5xl" aria-label="DreamWay Travel — الصفحة الرئيسية">
            <Ltr>DreamWay Travel</Ltr>
          </a>
          <button
            type="button"
            className="-me-2 p-2 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="a-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">{menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
            <MenuIcon open={menuOpen} />
          </button>
        </div>
        <nav className="mx-auto hidden max-w-7xl items-center justify-center gap-10 border-y border-[#1F1A15]/15 py-3 text-sm md:flex" aria-label="التنقل الرئيسي">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="underline-offset-8 hover:underline">
              {l.label}
            </a>
          ))}
          <span className="h-4 w-px bg-[#1F1A15]/25" aria-hidden="true" />
          <a href="#a-mood" className="font-medium text-[#7B2D26] underline-offset-8 hover:underline">
            ابدأ التخطيط
          </a>
        </nav>
        {menuOpen && (
          <nav id="a-menu" aria-label="التنقل الرئيسي" className="animate-fade border-y border-[#1F1A15]/15 py-4 md:hidden">
            <ul className="flex flex-col">
              {[...navLinks, { href: '#a-mood', label: 'ابدأ التخطيط' }].map((l, i) => (
                <li key={i}>
                  <a href={l.href} onClick={() => setMenuOpen(false)} className="block py-3 font-amiri text-2xl">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Hero: editorial split, headline overlaps the photograph */}
      <section className="px-6 pt-10 pb-20 md:px-12 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="relative z-10 flex flex-col justify-end lg:col-span-5 lg:pb-16">
            <p className="animate-rise text-sm text-[#7B2D26]">الفصل الأول — عن الشعور</p>
            <h1 className="animate-rise mt-5 font-amiri text-[clamp(3rem,7.2vw,6.75rem)] leading-[1.12] [animation-delay:120ms] lg:-me-28">
              ابدأ رحلتك
              <br />
              من الشعور،
              <br />
              <span className="text-[#7B2D26]">لا من الخريطة.</span>
            </h1>
            <p className="animate-rise mt-8 max-w-md text-lg leading-[1.85] text-[#1F1A15]/75 [animation-delay:240ms]">
              مكانٌ لاكتشاف الوجهات بحسب ما تريد أن تعيشه: سكينة، أو دهشة، أو مساحة للتأمل. ثم نرسم معًا الطريق
              إليها.
            </p>
            <div className="animate-rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:360ms]">
              <a
                href="#a-mood"
                className="inline-flex items-center gap-3 bg-[#1F1A15] px-7 py-4 text-base font-medium text-[#F2ECE2] transition-colors hover:bg-[#7B2D26]"
              >
                اختر شعورك
                <Arrow />
              </a>
              <a href="#a-trip" className="border-b border-[#1F1A15]/40 pb-1 text-base hover:border-[#1F1A15]">
                اقرأ رحلة مختارة
              </a>
            </div>
          </div>
          <figure className="lg:col-span-7">
            <div className="overflow-hidden">
              <img
                src="/images/a-nile.webp"
                alt="مركب شراعي أبيض يبحر على النيل قرب أسوان عند الفجر"
                className="animate-reveal aspect-[4/5] w-full object-cover sm:aspect-[3/2] lg:aspect-auto lg:h-[min(78vh,760px)]"
              />
            </div>
            <figcaption className="mt-3 flex justify-between text-xs text-[#1F1A15]/60">
              <span>النيل قرب أسوان، قبيل الشروق</span>
              <span>صورة توضيحية</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Mood discovery: dark editorial spread */}
      <section id="a-mood" className="bg-[#1F1A15] px-6 py-20 text-[#F2ECE2] md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-[#D9A28F]">الفصل الثاني</p>
              <h2 className="mt-3 font-amiri text-4xl md:text-6xl">ماذا تريد أن تشعر به؟</h2>
            </div>
            <DemoTag className="text-[#F2ECE2]/70">أمثلة توضيحية</DemoTag>
          </div>

          <div role="group" aria-label="اختر شعورًا" className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-[#F2ECE2]/15 pb-6 md:gap-x-12">
            {moods.map((m) => {
              const active = m.id === mood.id
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  aria-controls="a-mood-panel"
                  onClick={() => setMood(m)}
                  className={`relative font-amiri text-5xl leading-[1.4] transition-opacity md:text-7xl ${
                    active ? 'opacity-100' : 'opacity-35 hover:opacity-70'
                  }`}
                >
                  {m.word}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[1.6rem] h-0.5 bg-[#D9A28F] transition-transform duration-500 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <div
            key={mood.id}
            id="a-mood-panel"
            aria-live="polite"
            className="animate-fade mt-14 grid gap-10 md:grid-cols-12 md:gap-14"
          >
            <figure className="md:col-span-5">
              <img src={mood.img} alt={mood.alt} className="aspect-[4/5] w-full object-cover" />
              <figcaption className="mt-3 text-xs text-[#F2ECE2]/55">{mood.place}</figcaption>
            </figure>
            <div className="flex flex-col justify-center md:col-span-7">
              <p className="text-sm text-[#D9A28F]">{mood.place}</p>
              <h3 className="mt-4 font-amiri text-4xl leading-[1.35] md:text-5xl">{mood.title}</h3>
              <p className="mt-6 max-w-xl text-lg leading-[1.9] text-[#F2ECE2]/75">{mood.body}</p>
              <ol className="mt-10 max-w-xl divide-y divide-[#F2ECE2]/15 border-y border-[#F2ECE2]/15">
                {mood.ideas.map((idea, i) => (
                  <li key={idea} className="flex items-baseline gap-6 py-4">
                    <span className="font-amiri text-2xl text-[#D9A28F]">{['١', '٢', '٣'][i]}</span>
                    <span className="text-base">{idea}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs text-[#F2ECE2]/50">أفكار للإلهام فقط، وليست برامج متاحة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pathways as a table of contents */}
      <section id="a-paths" className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-sm text-[#7B2D26]">في هذا العدد</p>
              <h2 className="mt-3 font-amiri text-4xl md:text-5xl">طريقان للبداية</h2>
              <p className="mt-5 max-w-xs text-base leading-[1.8] text-[#1F1A15]/65">
                مساران مقترحان لتنظيم الاكتشاف. يمكن تعديلهما أو حذف أحدهما بعد تأكيد نطاق الخدمة.
              </p>
            </div>
            <ul className="border-t border-[#1F1A15]/20 md:col-span-8">
              {[
                { n: '٠١', t: 'زيارة مصر', d: 'للقادمين إلى مصر: النيل والصحراء والبحر والقاهرة التاريخية.' },
                { n: '٠٢', t: 'السفر من مصر', d: 'للمسافرين من مصر: مدن قريبة، وطبيعة مختلفة، وعطلات قصيرة.' },
              ].map((p) => (
                <li key={p.n} className="grid grid-cols-[auto_1fr] items-baseline gap-x-8 border-b border-[#1F1A15]/20 py-8 md:gap-x-14">
                  <span className="font-amiri text-5xl text-[#7B2D26] md:text-7xl">{p.n}</span>
                  <div>
                    <h3 className="font-amiri text-3xl md:text-4xl">{p.t}</h3>
                    <p className="mt-2 text-base leading-[1.8] text-[#1F1A15]/70">{p.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured trip as editorial feature */}
      <section id="a-trip" className="px-6 pb-12 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 bg-[#E8DFD1] p-6 md:grid-cols-12 md:gap-14 md:p-12">
          <div className="md:col-span-6 md:order-2">
            <img src="/images/a-siwa.webp" alt="كثبان سيوة عند الغروب" className="aspect-[4/5] w-full object-cover md:aspect-[4/5]" />
          </div>
          <div className="flex flex-col md:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-[#7B2D26]">رحلة مختارة</p>
              <DemoTag className="text-[#7B2D26]">رحلة نموذجية</DemoTag>
            </div>
            <h2 className="mt-5 font-amiri text-4xl leading-[1.3] md:text-6xl">سيوة: ملحٌ ورملٌ وسماءٌ واسعة</h2>
            <p className="mt-6 max-w-lg text-lg leading-[1.85] text-[#1F1A15]/75">
              مثال لطريقة عرض رحلة كقصة قصيرة، مع إبقاء التفاصيل العملية واضحة وسهلة المقارنة.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#1F1A15]/20 pt-8 text-base">
              <div className="col-span-2">
                <dt className="text-xs text-[#1F1A15]/55">المسار</dt>
                <dd className="mt-1 font-amiri text-2xl">القاهرة ← مرسى مطروح ← سيوة</dd>
              </div>
              <div>
                <dt className="text-xs text-[#1F1A15]/55">المدة</dt>
                <dd className="mt-1">٥ أيام · ٤ ليالٍ</dd>
              </div>
              <div>
                <dt className="text-xs text-[#1F1A15]/55">الإيقاع</dt>
                <dd className="mt-1">هادئ وبطيء</dd>
              </div>
              <div>
                <dt className="text-xs text-[#1F1A15]/55">يناسب</dt>
                <dd className="mt-1">الأزواج والمسافرين منفردين</dd>
              </div>
              <div>
                <dt className="text-xs text-[#1F1A15]/55">رمز الرحلة</dt>
                <dd className="mt-1 font-mono text-sm">
                  <Ltr>DW-DEMO-A1</Ltr>
                </dd>
              </div>
            </dl>
            <p className="mt-8 border-s-2 border-[#7B2D26] ps-4 text-sm leading-[1.8] text-[#1F1A15]/70">
              لا تُعرض الأسعار أو المواعيد أو مستوى الإقامة إلا بعد توفر بيانات مؤكَّدة.
            </p>
          </div>
        </div>
      </section>

      <PreviewEnd next="#b" nextLabel="المفهوم التالي: المستكشف المعاصر" />
    </div>
  )
}
