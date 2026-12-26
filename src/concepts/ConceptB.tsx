import { useRef, useState } from 'react'
import { Arrow, DemoTag, Ltr, MenuIcon, PreviewEnd } from './shared'

// Concept B: "خطوط الطريق" — modern explorer. Temporary tokens only.
type Path = 'in' | 'out'

const stops: Record<Path, { name: string; img: string; alt: string }[]> = {
  in: [
    { name: 'البحر الأحمر', img: '/images/b-reef.webp', alt: 'غطّاس فوق شعاب مرجانية ملوّنة' },
    { name: 'الأقصر', img: '/images/b-luxor.webp', alt: 'مناطيد ملوّنة فوق وادي النيل' },
    { name: 'سيوة', img: '/images/b-dunes.webp', alt: 'أصدقاء يتزلجون على كثبان رملية' },
  ],
  out: [
    { name: 'جورجيا', img: '/images/b-georgia.webp', alt: 'متنزهان على قمة جبلية خضراء' },
    { name: 'إسطنبول', img: '/images/b-istanbul.webp', alt: 'مسافرة على عبّارة في البوسفور' },
    { name: 'لشبونة', img: '/images/b-city.webp', alt: 'مسافرة تعبر شارعًا بجانب ترام أصفر' },
  ],
}

const intents = ['الكل', 'مغامرة', 'بحر', 'ثقافة', 'مدن'] as const
type Intent = (typeof intents)[number]

const destinations: { name: string; region: string; tags: Intent[]; img: string; tone: string }[] = [
  { name: 'البحر الأحمر', region: 'مصر', tags: ['بحر', 'مغامرة'], img: '/images/b-reef.webp', tone: 'bg-[#0F4C45]' },
  { name: 'الأقصر', region: 'مصر', tags: ['ثقافة'], img: '/images/b-luxor.webp', tone: 'bg-[#FF5A1F]' },
  { name: 'سيوة', region: 'مصر', tags: ['مغامرة'], img: '/images/b-dunes.webp', tone: 'bg-[#C98A1B]' },
  { name: 'جورجيا', region: 'القوقاز', tags: ['مغامرة'], img: '/images/b-georgia.webp', tone: 'bg-[#2E6B3A]' },
  { name: 'إسطنبول', region: 'تركيا', tags: ['مدن', 'ثقافة', 'بحر'], img: '/images/b-istanbul.webp', tone: 'bg-[#1F3F8A]' },
  { name: 'لشبونة', region: 'البرتغال', tags: ['مدن', 'ثقافة'], img: '/images/b-city.webp', tone: 'bg-[#B8321C]' },
]

const tiers = ['أساسي', 'قياسي', 'مريح', 'مميّز']

const trips = [
  {
    code: 'DW-DEMO-B1',
    title: 'البحر الأحمر: غوص وسكون',
    route: ['الغردقة', 'مرسى علم'],
    days: 6,
    style: ['بحر', 'نشاط معتدل'],
    who: 'للأصدقاء والأزواج',
    tier: 3,
    img: '/images/b-reef.webp',
  },
  {
    code: 'DW-DEMO-B2',
    title: 'وادي النيل من الأعلى',
    route: ['الأقصر', 'إسنا', 'أسوان'],
    days: 5,
    style: ['ثقافة', 'إيقاع هادئ'],
    who: 'للعائلات',
    tier: 2,
    img: '/images/b-luxor.webp',
  },
  {
    code: 'DW-DEMO-B3',
    title: 'جورجيا: جبال ومدن قديمة',
    route: ['تبليسي', 'كازبيجي', 'سيغناغي'],
    days: 8,
    style: ['طبيعة', 'مشي'],
    who: 'لمحبي النشاط',
    tier: 3,
    img: '/images/b-georgia.webp',
  },
]

const navLinks = [
  { href: '#b-intent', label: 'الوجهات' },
  { href: '#b-trips', label: 'رحلات نموذجية' },
]

export default function ConceptB() {
  const [path, setPath] = useState<Path>('in')
  const [intent, setIntent] = useState<Intent>('الكل')
  const [compare, setCompare] = useState<string[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const track = useRef<HTMLDivElement>(null)

  const shown = destinations.filter((d) => intent === 'الكل' || d.tags.includes(intent))
  const s = stops[path]

  // Scroll the track in reading direction: negative x is "forward" in RTL.
  const scrollTrack = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const rtl = getComputedStyle(el).direction === 'rtl'
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#F4F1EA] pb-24 font-plex text-[#0E1B1A] md:pb-0">
      <header className="px-4 pt-4 md:px-8">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-2xl bg-[#0E1B1A] px-5 py-3 text-[#F4F1EA] md:px-7">
          <a href="#b" className="font-kufi text-lg font-extrabold md:text-xl" aria-label="DreamWay Travel — الصفحة الرئيسية">
            <Ltr>
              DreamWay<span className="text-[#FF5A1F]">.</span>
              <span className="ms-1 font-medium opacity-70">Travel</span>
            </Ltr>
          </a>
          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 text-sm md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="opacity-80 hover:opacity-100">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs opacity-60 lg:inline" title="النسخة الإنجليزية في مرحلة لاحقة">
              ع · <Ltr>EN</Ltr> لاحقًا
            </span>
            <a
              href="#b-intent"
              className="hidden rounded-xl bg-[#FF5A1F] px-5 py-2.5 font-kufi text-sm font-bold text-[#0E1B1A] transition-transform hover:-translate-y-0.5 md:inline-block"
            >
              خطّط رحلتك
            </a>
            <button
              type="button"
              className="p-1 md:hidden"
              aria-expanded={menuOpen}
              aria-controls="b-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">{menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="b-menu" aria-label="التنقل الرئيسي" className="animate-rise mx-auto mt-2 rounded-2xl bg-[#0E1B1A] p-3 text-[#F4F1EA] md:hidden">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-4 font-kufi text-xl font-bold hover:bg-white/10">
                {l.label}
              </a>
            ))}
            <p className="px-4 py-3 text-xs opacity-60">النسخة الإنجليزية في مرحلة لاحقة</p>
          </nav>
        )}
      </header>

      {/* Hero: headline + path switch, with a route collage */}
      <section className="px-4 pt-10 pb-16 md:px-8 md:pt-14">
        <div className="mx-auto grid max-w-[88rem] gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="flex flex-col justify-center">
            <h1 className="font-kufi text-[clamp(2.9rem,7.5vw,7rem)] leading-[1.2] font-black">
              إلى أين
              <br />
              <span className="text-[#FF5A1F]">هذه المرّة؟</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-[1.8] text-[#0E1B1A]/75">
              ابدأ من الاتجاه، ثم اختر المحطات. رحلات تُعرض بمسارها ومدتها وطابعها، لتعرف ما ينتظرك قبل أن تسأل.
            </p>

            <fieldset className="mt-10">
              <legend className="mb-3 flex items-center gap-3 text-sm font-medium">
                اختر مسارك
                <DemoTag className="text-[#0E1B1A]/60">مساران مقترحان</DemoTag>
              </legend>
              <div className="inline-grid grid-cols-2 rounded-2xl bg-[#0E1B1A]/8 p-1.5">
                {(
                  [
                    ['in', 'أزور مصر'],
                    ['out', 'أسافر من مصر'],
                  ] as const
                ).map(([id, label]) => (
                  <label
                    key={id}
                    className={`cursor-pointer rounded-xl px-5 py-3 text-center font-kufi text-base font-bold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#0E1B1A] md:px-8 ${
                      path === id ? 'bg-[#0E1B1A] text-[#F4F1EA]' : 'text-[#0E1B1A]/70 hover:text-[#0E1B1A]'
                    }`}
                  >
                    <input type="radio" name="b-path" value={id} checked={path === id} onChange={() => setPath(id)} className="sr-only" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <ol className="mt-8 flex flex-wrap items-center gap-2 font-kufi text-sm font-semibold" aria-label="محطات مقترحة">
              {s.map((st, i) => (
                <li key={st.name} className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#FF5A1F] text-xs text-[#0E1B1A]">{i + 1}</span>
                  {st.name}
                  {i < s.length - 1 && <span className="mx-1 h-px w-6 border-t-2 border-dashed border-[#0E1B1A]/40" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>

          <div key={path} className="relative grid h-[min(78vh,680px)] min-h-[460px] grid-cols-5 grid-rows-6 gap-3">
            {s.map((st, i) => (
              <figure
                key={st.name}
                className={`animate-rise relative overflow-hidden rounded-3xl ${
                  i === 0 ? 'col-span-3 row-span-6' : i === 1 ? 'col-span-2 row-span-3' : 'col-span-2 row-span-3'
                }`}
                style={{ animationDelay: `${i * 110}ms` }}
              >
                <img src={st.img} alt={st.alt} className="h-full w-full object-cover" />
                <figcaption className="absolute start-3 top-3 flex items-center gap-2 rounded-full bg-[#F4F1EA] py-1 ps-1 pe-3 font-kufi text-xs font-bold">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0E1B1A] text-[#F4F1EA]">{i + 1}</span>
                  {st.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Intent filter + destination track */}
      <section id="b-intent" className="rounded-t-[2.5rem] bg-[#0E1B1A] px-4 py-16 text-[#F4F1EA] md:px-8 md:py-24">
        <div className="mx-auto max-w-[88rem]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-kufi text-4xl leading-[1.3] font-black md:text-6xl">ما نوع رحلتك؟</h2>
              <p className="mt-3 max-w-md text-[#F4F1EA]/70">اختر ما يشدّك، وسنضيّق الاحتمالات.</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollTrack(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-[#F4F1EA]/25 hover:bg-white/10">
                <span className="sr-only">السابق</span>
                <Arrow className="rotate-180 text-xl" />
              </button>
              <button type="button" onClick={() => scrollTrack(1)} className="grid h-12 w-12 place-items-center rounded-full bg-[#FF5A1F] text-[#0E1B1A]">
                <span className="sr-only">التالي</span>
                <Arrow className="text-xl" />
              </button>
            </div>
          </div>

          <div role="group" aria-label="تصفية حسب نوع الرحلة" className="mt-10 flex flex-wrap gap-2">
            {intents.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={intent === t}
                onClick={() => setIntent(t)}
                className={`rounded-full px-5 py-2.5 font-kufi text-sm font-bold transition-colors ${
                  intent === t ? 'bg-[#F4F1EA] text-[#0E1B1A]' : 'border border-[#F4F1EA]/25 hover:border-[#F4F1EA]/60'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div ref={track} className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] md:-mx-8 md:px-8" aria-live="polite">
            {shown.map((d) => (
              <article key={d.name} className="group animate-fade w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl sm:w-[46%] lg:w-[31%]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={d.img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className={`${d.tone} p-5`}>
                  <p className="text-xs opacity-80">{d.region}</p>
                  <h3 className="mt-1 font-kufi text-2xl font-black">{d.name}</h3>
                  <p className="mt-3 flex flex-wrap gap-1.5">
                    {d.tags.map((t) => (
                      <span key={t} className="rounded-full bg-black/20 px-3 py-1 text-xs">
                        {t}
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#F4F1EA]/50">وجهات توضيحية لاختبار طريقة العرض؛ لا تعني توفّر رحلات إليها.</p>
        </div>
      </section>

      {/* Information-rich trip cards */}
      <section id="b-trips" className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[88rem]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl font-kufi text-4xl leading-[1.3] font-black md:text-5xl">رحلات بتفاصيل تكفي للمقارنة</h2>
            <p className="font-kufi text-sm font-bold" aria-live="polite">
              في المقارنة: <span className="text-[#FF5A1F]">{compare.length}</span> من {trips.length}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trips.map((t) => {
              const picked = compare.includes(t.code)
              return (
                <article key={t.code} className={`flex flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-shadow ${picked ? 'ring-[#FF5A1F]' : 'ring-transparent'}`}>
                  <div className="relative h-44">
                    <img src={t.img} alt="" className="h-full w-full object-cover" />
                    <DemoTag className="absolute start-3 top-3 bg-white/90 text-[#0E1B1A]">رحلة نموذجية</DemoTag>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs text-[#0E1B1A]/50">
                      <Ltr>{t.code}</Ltr>
                    </p>
                    <h3 className="mt-1 font-kufi text-xl leading-[1.5] font-extrabold">{t.title}</h3>

                    <ol className="mt-5 flex items-start" aria-label="المسار">
                      {t.route.map((r, i) => (
                        <li key={r} className="relative flex-1 text-center text-xs">
                          {i < t.route.length - 1 && (
                            <span aria-hidden="true" className="absolute top-[7px] start-1/2 w-full border-t-2 border-dashed border-[#0E1B1A]/25" />
                          )}
                          <span className={`relative mx-auto block h-4 w-4 rounded-full border-2 border-[#0E1B1A] ${i === 0 ? 'bg-[#FF5A1F]' : 'bg-white'}`} />
                          <span className="mt-2 block">{r}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-6 grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 border-t border-[#0E1B1A]/10 pt-5">
                      <p className="row-span-2 font-kufi text-5xl leading-none font-black">{t.days}</p>
                      <p className="text-sm font-semibold">أيام</p>
                      <p className="text-sm text-[#0E1B1A]/60">{t.who}</p>
                    </div>
                    <p className="mt-4 flex flex-wrap gap-1.5">
                      {t.style.map((x) => (
                        <span key={x} className="rounded-full bg-[#0E1B1A]/6 px-3 py-1 text-xs font-medium">
                          {x}
                        </span>
                      ))}
                    </p>

                    <div className="mt-5">
                      <p className="flex justify-between text-xs text-[#0E1B1A]/60">
                        <span>مستوى الراحة</span>
                        <span className="font-semibold text-[#0E1B1A]">{tiers[t.tier - 1]}</span>
                      </p>
                      <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
                        {tiers.map((_, i) => (
                          <span key={i} className={`h-1.5 rounded-full ${i < t.tier ? 'bg-[#0E1B1A]' : 'bg-[#0E1B1A]/12'}`} />
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 rounded-xl border border-dashed border-[#0E1B1A]/25 px-4 py-3 text-xs leading-[1.7] text-[#0E1B1A]/65">
                      السعر وتاريخ الانطلاق يُعلنان معًا عند التأكيد.
                    </p>

                    <button
                      type="button"
                      aria-pressed={picked}
                      onClick={() => setCompare((c) => (picked ? c.filter((x) => x !== t.code) : [...c, t.code]))}
                      className={`mt-auto pt-5 text-start font-kufi text-sm font-bold`}
                    >
                      <span className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 ${picked ? 'bg-[#FF5A1F] text-[#0E1B1A]' : 'bg-[#0E1B1A] text-[#F4F1EA]'}`}>
                        {picked ? 'أُضيفت إلى المقارنة ✓' : 'أضف إلى المقارنة'}
                      </span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <PreviewEnd next="#c" nextLabel="المفهوم التالي: بساطة معاصرة" />

      {/* One-hand mobile action */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0E1B1A]/10 bg-[#F4F1EA]/95 p-3 backdrop-blur md:hidden">
        <a href="#b-intent" className="flex items-center justify-center gap-2 rounded-2xl bg-[#FF5A1F] py-4 font-kufi text-base font-bold text-[#0E1B1A]">
          خطّط رحلتك
          <Arrow />
        </a>
      </div>
    </div>
  )
}
