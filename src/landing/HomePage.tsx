import { useRef, useState } from 'react'
import { Arrow, DemoTag, Ltr, MenuIcon } from './ui'
import { byId, destinations, feels, heroStops, pendingFields, trips, type FeelId, type Scope, type Trip } from './data'

// DreamWay Travel homepage — "Route Lines" direction.
// Provisional tokens: ink #0E1B1A · bone #F4F1EA · green #0F4C45 · signal #FF5A1F.
// Radii: cards rounded-3xl · controls rounded-xl · chips rounded-full.

const navLinks = [
  { href: '#feel', label: 'ابدأ بإحساس' },
  { href: '#destinations', label: 'الوجهات' },
  { href: '#trips', label: 'الرحلات' },
  { href: '#how', label: 'إزاي بنخطّط' },
]

const PRIMARY_CTA = 'اختار إحساس رحلتك'
const scopeLabel: Record<Scope, string> = { in: 'داخل مصر', out: 'خارج مصر' }

const compareRows: [string, ((t: Trip) => string) | null][] = [
  ['المسار', (t) => t.route.join(' ← ')],
  ['المدة', (t) => `${t.days} أيام`],
  ['الطابع', (t) => t.style],
  ['يناسب', (t) => t.who],
  ...pendingFields.map((f): [string, null] => [f, null]),
]

function Wordmark({ className = '' }: { className?: string }) {
  return (
    <Ltr className={className}>
      DreamWay<span className="text-[#FF5A1F]">.</span>
      <span className="ms-1 font-medium opacity-70">Travel</span>
    </Ltr>
  )
}

function Eyebrow({ n, children, light = false }: { n: string; children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-kufi text-sm font-bold ${light ? 'text-[#F4F1EA]/70' : 'text-[#0E1B1A]/60'}`}>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#FF5A1F] text-xs text-[#0E1B1A]">{n}</span>
      {children}
    </p>
  )
}

function RouteLine({ stops, className = '' }: { stops: string[]; className?: string }) {
  return (
    <ol className={`flex items-start ${className}`} aria-label={`المسار: ${stops.join('، ثم ')}`}>
      {stops.map((r, i) => (
        <li key={r} className="relative flex-1 text-center text-xs font-medium">
          {i < stops.length - 1 && (
            <span aria-hidden="true" className="absolute start-1/2 top-[7px] w-full border-t-2 border-dashed border-current/30" />
          )}
          <span
            aria-hidden="true"
            className={`relative mx-auto block h-4 w-4 rounded-full border-2 border-current ${i === 0 ? 'bg-[#FF5A1F]' : 'bg-white'}`}
          />
          <span className="mt-2 block">{r}</span>
        </li>
      ))}
    </ol>
  )
}

export default function HomePage() {
  const [path, setPath] = useState<Scope>('in')
  const [scope, setScope] = useState<Scope | 'all'>('all')
  const [feel, setFeel] = useState<FeelId>('adventure')
  const [feelOnly, setFeelOnly] = useState(false)
  const [compare, setCompare] = useState<string[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const track = useRef<HTMLDivElement>(null)

  const activeFeel = feels.find((f) => f.id === feel)!
  const feelWord = (id: FeelId) => feels.find((f) => f.id === id)!.word
  const shown = destinations.filter((d) => (scope === 'all' || d.scope === scope) && (!feelOnly || activeFeel.dests.includes(d.id)))
  const matching = trips.filter((t) => t.feels.includes(feel))
  const orderedTrips = [...matching, ...trips.filter((t) => !t.feels.includes(feel))]
  const compared = trips.filter((t) => compare.includes(t.id))

  const choosePath = (p: Scope) => {
    setPath(p)
    setScope(p) // the hero choice carries into destination browsing
  }
  const toggleCompare = (id: string) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  // Scroll in reading direction: in RTL, "forward" is negative x.
  const scrollTrack = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const rtl = getComputedStyle(el).direction === 'rtl'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div id="top" className="bg-[#F4F1EA] pb-24 font-plex text-[#0E1B1A] md:pb-0">
      <a
        href="#main"
        className="sr-only z-50 rounded-xl bg-[#FF5A1F] px-4 py-3 font-kufi text-sm font-bold focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        تخطَّ إلى المحتوى
      </a>

      {/* ── Navigation ── */}
      <header className="sticky top-0 z-40 px-4 pt-3 md:px-8">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-3xl bg-[#0E1B1A] px-5 py-3 text-[#F4F1EA] [--focus:#F4F1EA] shadow-[0_10px_30px_-18px_rgba(14,27,26,0.7)] md:px-7">
          <a href="#top" className="inline-flex min-h-11 items-center font-kufi text-lg font-extrabold md:text-xl" aria-label="DreamWay Travel — أعلى الصفحة">
            <Wordmark />
          </a>
          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 text-sm lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="opacity-80 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs opacity-60 xl:inline">
              العربية · <Ltr>English</Ltr> قريبًا
            </span>
            <a
              href="#feel"
              className="hidden rounded-xl bg-[#FF5A1F] px-5 py-2.5 font-kufi text-sm font-bold text-[#0E1B1A] transition-transform hover:-translate-y-0.5 md:inline-block"
            >
              {PRIMARY_CTA}
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl hover:bg-white/10 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">{menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="site-menu" aria-label="قائمة الجوال" className="animate-rise mx-auto mt-2 max-w-[88rem] rounded-3xl bg-[#0E1B1A] p-3 text-[#F4F1EA] [--focus:#F4F1EA] lg:hidden">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-4 rounded-xl px-4 py-4 font-kufi text-lg font-bold hover:bg-white/10"
              >
                <span className="text-sm text-[#FF5A1F]">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            ))}
            <p className="px-4 py-3 text-xs opacity-60">النسخة الإنجليزية في مرحلة لاحقة</p>
          </nav>
        )}
      </header>

      <main id="main">
        {/* ── Hero ── */}
        <section className="px-4 pt-10 pb-20 md:px-8 md:pt-14" aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="flex flex-col justify-center">
              <h1 id="hero-title" className="animate-rise font-kufi [text-wrap:balance] text-[clamp(2.1rem,4.3vw,4.1rem)] leading-[1.45] font-black">
                مش كل رحلة بتبدأ من مكان…
                <br />
                <span className="text-[#FF5A1F]">بعضها بيبدأ بإحساس.</span>
              </h1>
              <p className="animate-rise mt-6 max-w-xl text-lg leading-[1.85] text-[#0E1B1A]/75 [animation-delay:120ms]">
                اختار الإحساس اللي نفسك فيه، وشوف وجهات ورحلات ممكن تناسبه، بمسارها ومدتها وطابعها قدامك بوضوح.
              </p>
              <div className="animate-rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:200ms]">
                <a
                  href="#feel"
                  className="inline-flex min-h-14 items-center gap-3 rounded-xl bg-[#0E1B1A] px-7 font-kufi text-base font-bold text-[#F4F1EA] transition-colors hover:bg-[#0F4C45]"
                >
                  {PRIMARY_CTA}
                  <Arrow />
                </a>
                <a href="#trips" className="inline-flex min-h-14 items-center rounded-xl px-5 font-kufi text-base font-bold underline-offset-8 hover:underline">
                  شوف رحلات نموذجية
                </a>
              </div>
              <p className="animate-rise mt-3 text-sm text-[#0E1B1A]/55 [animation-delay:240ms]">5 أحاسيس، وكل واحد بيقترح عليك وجهات ورحلات.</p>

              <fieldset className="animate-rise mt-10 border-t border-[#0E1B1A]/12 pt-7 [animation-delay:280ms]">
                <legend className="sr-only">اختار اتجاه السفر (تصنيف مقترح)</legend>
                <div className="mb-4 flex flex-wrap items-center gap-3" aria-hidden="true">
                  <span className="font-kufi text-sm font-bold">عايز تسافر فين؟</span>
                  <DemoTag className="text-[#0E1B1A]/55">تصنيف مقترح، قيد التأكيد</DemoTag>
                </div>
                <div className="grid max-w-xl grid-cols-2 gap-2">
                  {(['in', 'out'] as const).map((id) => (
                    <label
                      key={id}
                      className={`cursor-pointer rounded-xl border-2 px-4 py-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0E1B1A] ${
                        path === id ? 'border-[#0E1B1A] bg-[#0E1B1A] text-[#F4F1EA]' : 'border-[#0E1B1A]/15 hover:border-[#0E1B1A]/40'
                      }`}
                    >
                      <input type="radio" name="path" value={id} checked={path === id} onChange={() => choosePath(id)} className="sr-only" />
                      <span className="block font-kufi text-base font-bold">{id === 'in' ? 'أزور مصر' : 'أسافر من مصر'}</span>
                      <span className={`mt-0.5 block text-xs ${path === id ? 'text-[#F4F1EA]/70' : 'text-[#0E1B1A]/55'}`}>
                        {id === 'in' ? 'وجهات داخل مصر' : 'وجهات خارج مصر'}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Route collage: three stops read as one journey */}
            <div className="relative">
              <div key={path} className="grid h-[min(74vh,660px)] min-h-[440px] grid-cols-5 grid-rows-6 gap-3">
                {heroStops[path].map((id, i) => {
                  const d = byId(id)
                  return (
                    <figure
                      key={id}
                      className={`animate-rise relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-3 row-span-6' : 'col-span-2 row-span-3'}`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <img src={d.img} alt={d.alt} className="h-full w-full object-cover" />
                      <figcaption className="absolute start-3 top-3 flex items-center gap-2 rounded-full bg-[#F4F1EA] py-1 ps-1 pe-3 font-kufi text-xs font-bold">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0E1B1A] text-[#F4F1EA]">{i + 1}</span>
                        {d.name}
                      </figcaption>
                    </figure>
                  )
                })}
              </div>
              <div className="relative z-10 -mt-12 me-4 ms-8 rounded-2xl bg-[#F4F1EA] px-5 pt-4 pb-3 shadow-[0_18px_40px_-20px_rgba(14,27,26,0.55)] sm:ms-24 md:-mt-14">
                <p className="flex items-center justify-between gap-3 text-xs text-[#0E1B1A]/55">
                  <span className="font-kufi font-bold text-[#0E1B1A]">فكرة مسار</span>
                  <span>صور توضيحية</span>
                </p>
                <RouteLine key={path} stops={heroStops[path].map((id) => byId(id).name)} className="animate-fade mt-3 text-[#0E1B1A]" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 01 Emotional discovery ── */}
        <section id="feel" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="feel-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="01">ابدأ بإحساس</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="feel-title" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-black">
                نفسك تحسّ بإيه في رحلتك الجاية؟
              </h2>
              <p className="max-w-sm text-base leading-[1.8] text-[#0E1B1A]/65">اختيارك هنا بيرتّب الوجهات والرحلات اللي تحت.</p>
            </div>

            <div
              role="group"
              aria-label="اختار إحساسًا"
              className="-mx-4 mt-8 flex snap-x gap-3 overflow-x-auto px-4 py-3 [scrollbar-width:none] md:mx-0 md:mt-10 md:h-[420px] md:overflow-visible md:px-0 md:py-0"
            >
              {feels.map((f) => {
                const active = f.id === feel
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFeel(f.id)}
                    className={`group relative h-60 w-[44%] shrink-0 snap-start overflow-hidden rounded-3xl text-start transition-[flex-grow,box-shadow] duration-500 ease-out sm:w-[30%] md:h-full md:w-auto md:shrink md:basis-0 ${
                      active ? 'ring-4 ring-[#FF5A1F] ring-offset-4 ring-offset-[#F4F1EA] md:flex-[2.6]' : 'md:flex-[1]'
                    }`}
                  >
                    <img
                      src={f.img}
                      alt=""
                      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${active ? 'scale-100' : 'scale-105 group-hover:scale-100'}`}
                    />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0E1B1A]/85 to-transparent" />
                    <span className="absolute inset-x-4 bottom-4 text-[#F4F1EA] md:inset-x-5 md:bottom-5">
                      <span className="block font-kufi text-xl leading-[1.4] font-black md:text-2xl">{f.word}</span>
                      {active && <span className="animate-fade mt-2 hidden max-w-sm text-sm leading-[1.7] text-[#F4F1EA]/85 md:block">{f.line}</span>}
                    </span>
                    {active && (
                      <span aria-hidden="true" className="absolute start-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[#FF5A1F] text-[#0E1B1A]">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3}>
                          <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div key={feel} className="animate-fade mt-8 grid gap-8 rounded-3xl bg-white p-6 md:mt-10 md:grid-cols-[1fr_1.5fr] md:gap-12 md:p-10" aria-live="polite">
              <div className="flex flex-col">
                <p className="text-sm text-[#0E1B1A]/55">اخترت</p>
                <p className="mt-1 font-kufi text-3xl leading-[1.4] font-black text-[#0F4C45]">{activeFeel.word}</p>
                <p className="mt-4 text-lg leading-[1.85] text-[#0E1B1A]/80">{activeFeel.line}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    href="#destinations"
                    onClick={() => setFeelOnly(true)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0E1B1A] px-5 font-kufi text-sm font-bold text-[#F4F1EA] hover:bg-[#0F4C45]"
                  >
                    الوجهات المناسبة
                    <Arrow />
                  </a>
                  <a
                    href="#trips"
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-[#0E1B1A]/15 px-5 font-kufi text-sm font-bold hover:border-[#0E1B1A]/40"
                  >
                    {matching.length === 0 ? 'شوف كل الرحلات' : matching.length === 1 ? 'رحلة نموذجية مناسبة' : matching.length === 2 ? 'رحلتان مناسبتان' : `${matching.length} رحلات مناسبة`}
                  </a>
                </div>
              </div>
              <div>
                <ul className="grid grid-cols-3 gap-3 md:gap-4" aria-label={`وجهات تناسب ${activeFeel.word}`}>
                  {activeFeel.dests.map((id) => {
                    const d = byId(id)
                    return (
                      <li key={id}>
                        <img src={d.img} alt={d.alt} className="aspect-[3/4] w-full rounded-2xl object-cover" />
                        <p className="mt-3 font-kufi text-base leading-[1.5] font-bold md:text-lg">{d.name}</p>
                        <p className="text-xs text-[#0E1B1A]/55 md:text-sm">{d.region}</p>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-4 text-xs text-[#0E1B1A]/45">اقتراحات توضيحية، ولا تعني توفّر رحلات إليها.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 Destinations ── */}
        <section id="destinations" className="rounded-t-[2.5rem] bg-[#0E1B1A] px-4 py-20 text-[#F4F1EA] [--focus:#F4F1EA] md:px-8 md:py-24" aria-labelledby="dest-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="02" light>
              الوجهات
            </Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 id="dest-title" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-black">
                  وجهات تستاهل تتعرّف عليها
                </h2>
                <p className="mt-3 max-w-md text-[#F4F1EA]/65">قلّب بين الوجهات داخل مصر وخارجها، أو اعرض اللي يناسب إحساسك بس.</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => scrollTrack(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-[#F4F1EA]/25 hover:bg-white/10">
                  <span className="sr-only">الوجهات السابقة</span>
                  <Arrow className="rotate-180 text-xl" />
                </button>
                <button type="button" onClick={() => scrollTrack(1)} className="grid h-12 w-12 place-items-center rounded-full bg-[#FF5A1F] text-[#0E1B1A] hover:brightness-110">
                  <span className="sr-only">الوجهات التالية</span>
                  <Arrow className="text-xl" />
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <div role="group" aria-label="تصفية حسب الاتجاه" className="inline-flex rounded-full bg-white/8 p-1">
                {(['all', 'in', 'out'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={scope === s}
                    onClick={() => setScope(s)}
                    className={`min-h-11 rounded-full px-5 font-kufi text-sm font-bold transition-colors ${
                      scope === s ? 'bg-[#F4F1EA] text-[#0E1B1A]' : 'text-[#F4F1EA]/70 hover:text-[#F4F1EA]'
                    }`}
                  >
                    {s === 'all' ? 'الكل' : scopeLabel[s]}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-pressed={feelOnly}
                onClick={() => setFeelOnly((v) => !v)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-5 font-kufi text-sm font-bold transition-colors ${
                  feelOnly ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#0E1B1A]' : 'border-[#F4F1EA]/20 hover:border-[#F4F1EA]/50'
                }`}
              >
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${feelOnly ? 'bg-[#0E1B1A]' : 'bg-[#FF5A1F]'}`} />
                يناسب {activeFeel.word}
              </button>
              <p className="ms-auto text-sm text-[#F4F1EA]/55" aria-live="polite">
                {shown.length === 1 ? 'وجهة واحدة' : shown.length === 2 ? 'وجهتان' : `${shown.length} وجهات`}
              </p>
            </div>

            {shown.length === 0 ? (
              <div className="mt-8 rounded-3xl border-2 border-dashed border-[#F4F1EA]/20 p-10 text-center">
                <p className="text-[#F4F1EA]/75">مفيش وجهات توضيحية بالاختيار ده.</p>
                <button type="button" onClick={() => {
                    setScope('all')
                    setFeelOnly(false)
                  }} className="mt-4 min-h-11 rounded-xl px-4 font-kufi text-sm font-bold text-[#FFB08F] underline-offset-4 hover:underline">
                  اعرض كل الوجهات
                </button>
              </div>
            ) : (
              <div ref={track} className="-mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] md:-mx-8 md:px-8">
                {shown.map((d, i) => {
                  const fits = activeFeel.dests.includes(d.id)
                  return (
                    <article key={d.id} className="group animate-fade w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[23%]">
                      <div className={`relative overflow-hidden rounded-3xl ring-offset-4 ring-offset-[#0E1B1A] ${fits ? 'ring-2 ring-[#FF5A1F]' : ''}`}>
                        <img src={d.img} alt={d.alt} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <span className="absolute start-3 top-3 rounded-full bg-[#F4F1EA] px-3 py-1 font-kufi text-xs font-bold text-[#0E1B1A]">{scopeLabel[d.scope]}</span>
                      </div>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="font-kufi text-sm font-bold text-[#F4F1EA]/35" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-kufi text-2xl leading-[1.4] font-black">{d.name}</h3>
                          <p className="text-sm text-[#F4F1EA]/55">{d.region}</p>
                          <p className="mt-2 text-sm text-[#F4F1EA]/85">{d.character}</p>
                          {fits && <p className="mt-2 font-kufi text-xs font-bold text-[#FF8A5C]">يناسب {activeFeel.word}</p>}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
            <p className="mt-6 text-xs text-[#F4F1EA]/45">وجهات توضيحية لاختبار طريقة العرض، ولا تعني توفّر رحلات إليها.</p>
          </div>
        </section>

        {/* ── 03 Trips ── */}
        <section id="trips" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="trips-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="03">الرحلات</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="trips-title" className="max-w-2xl font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-black">
                  كل اللي محتاج تعرفه، في كارت واحد
                </h2>
                <p className="mt-3 text-[#0E1B1A]/65" aria-live="polite">
                  {matching.length > 0 ? (
                    <>
                      مرتّبة حسب إحساسك: <span className="font-bold text-[#0F4C45]">{activeFeel.word}</span>
                    </>
                  ) : (
                    <>
                      مفيش رحلة نموذجية لإحساس <span className="font-bold text-[#0F4C45]">{activeFeel.word}</span> لسه، وده كل المعروض.
                    </>
                  )}
                </p>
              </div>
              <DemoTag className="text-[#0E1B1A]/55">رحلات نموذجية للتصميم فقط</DemoTag>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {orderedTrips.map((t) => (
                <TripCard
                  key={t.id}
                  trip={t}
                  match={t.feels.includes(feel)}
                  matchWord={activeFeel.word}
                  feelWords={t.feels.map(feelWord)}
                  picked={compare.includes(t.id)}
                  expanded={open === t.id}
                  onToggleCompare={() => toggleCompare(t.id)}
                  onToggleDetails={() => setOpen((o) => (o === t.id ? null : t.id))}
                />
              ))}
            </div>

            {/* Comparison */}
            <div id="compare" className="mt-10 scroll-mt-28 rounded-3xl border-2 border-dashed border-[#0E1B1A]/15 p-5 md:p-8" aria-live="polite">
              {compared.length < 2 ? (
                <p className="text-center text-sm leading-[1.8] text-[#0E1B1A]/60">
                  {compared.length === 0 ? 'اضغط «قارن» على رحلتين أو أكتر علشان تشوفهم جنب بعض.' : 'اختار رحلة كمان علشان تبدأ المقارنة.'}
                </p>
              ) : (
                <div className="animate-fade">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-kufi text-2xl font-black">{compared.length === 2 ? 'مقارنة رحلتين' : `مقارنة ${compared.length} رحلات`}</h3>
                    <button type="button" onClick={() => setCompare([])} className="min-h-11 rounded-xl px-3 text-sm font-bold underline-offset-4 hover:underline">
                      مسح المقارنة
                    </button>
                  </div>

                  {/* Desktop/tablet: side-by-side table */}
                  <table className="mt-6 hidden w-full table-fixed border-collapse text-sm md:table">
                    <thead>
                      <tr>
                        <th scope="col" className="w-32 pb-4 text-start font-normal">
                          <span className="sr-only">البند</span>
                        </th>
                        {compared.map((t) => (
                          <th key={t.id} scope="col" className="pb-4 pe-4 text-start align-bottom">
                            <span className="block font-kufi text-base leading-[1.5] font-bold">{t.title}</span>
                            <button
                              type="button"
                              onClick={() => toggleCompare(t.id)}
                              className="mt-1 min-h-9 text-xs font-medium text-[#0E1B1A]/55 underline-offset-4 hover:text-[#0E1B1A] hover:underline"
                            >
                              إزالة<span className="sr-only"> {t.title} من المقارنة</span>
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map(([label, get]) => (
                        <tr key={label} className="border-t border-[#0E1B1A]/10">
                          <th scope="row" className="py-3.5 text-start font-normal text-[#0E1B1A]/55">
                            {label}
                          </th>
                          {compared.map((t) => (
                            <td key={t.id} className={`py-3.5 pe-4 ${get ? 'font-medium' : 'text-[#0E1B1A]/40'}`}>
                              {get ? get(t) : 'يُضاف عند التأكيد'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Mobile: attribute-first list so values stay comparable without sideways scrolling */}
                  <div className="mt-5 md:hidden">
                    <ul className="flex flex-wrap gap-2" aria-label="الرحلات في المقارنة">
                      {compared.map((t, i) => (
                        <li key={t.id}>
                          <button
                            type="button"
                            onClick={() => toggleCompare(t.id)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0E1B1A] ps-1.5 pe-4 text-xs font-bold text-[#F4F1EA]"
                          >
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#FF5A1F] text-[#0E1B1A]">{i + 1}</span>
                            {t.title.split(':')[0]}
                            <span aria-hidden="true" className="opacity-60">×</span>
                            <span className="sr-only">إزالة من المقارنة</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-5 divide-y divide-[#0E1B1A]/10 border-t border-[#0E1B1A]/10">
                      {compareRows.map(([label, get]) => (
                        <div key={label} className="py-4">
                          <dt className="text-xs text-[#0E1B1A]/55">{label}</dt>
                          {get ? (
                            <dd className="mt-2 space-y-1.5">
                              {compared.map((t, i) => (
                                <p key={t.id} className="flex gap-2 text-sm font-medium">
                                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#FF5A1F] text-[10px] font-bold">{i + 1}</span>
                                  {get(t)}
                                </p>
                              ))}
                            </dd>
                          ) : (
                            <dd className="mt-1 text-sm text-[#0E1B1A]/40">يُضاف عند التأكيد</dd>
                          )}
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── 04 Suggested planning journey ── */}
        <section id="how" className="bg-[#0F4C45] px-4 py-20 text-[#F4F1EA] [--focus:#F4F1EA] md:px-8 md:py-24" aria-labelledby="how-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="04" light>
              إزاي بنخطّط
            </Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="how-title" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-black">
                من الفكرة للخطة، في 3 خطوات
              </h2>
              <DemoTag className="text-[#F4F1EA]/60">رحلة مقترحة للزائر، قيد التأكيد</DemoTag>
            </div>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
              {[
                { t: 'اكتشف اللي يناسبك', d: 'ابدأ بإحساس أو بوجهة، وضيّق الاختيارات على مهلك.', href: '#feel', cta: 'ابدأ بإحساس' },
                { t: 'استكشف تفاصيل الرحلة', d: 'المسار والمدة والطابع قدامك بوضوح، وتقدر تقارن بين أكتر من رحلة.', href: '#trips', cta: 'شوف الرحلات' },
                { t: 'تواصل لمناقشة خطتك', d: 'لما تكون جاهز، تتكلم عن التفاصيل قبل أي قرار.', href: null, cta: null },
              ].map((s, i, arr) => (
                <li key={s.t} className="relative flex gap-5 md:block">
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute start-6 top-14 bottom-[-2.5rem] border-s-2 border-dashed border-[#F4F1EA]/25 md:start-14 md:end-0 md:top-6 md:bottom-auto md:border-s-0 md:border-t-2"
                    />
                  )}
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#FF5A1F] font-kufi text-lg font-black text-[#0E1B1A]">{i + 1}</span>
                  <div className="md:mt-6 md:pe-8">
                    <h3 className="font-kufi text-xl leading-[1.5] font-bold">{s.t}</h3>
                    <p className="mt-2 max-w-sm text-base leading-[1.8] text-[#F4F1EA]/75">{s.d}</p>
                    {s.href && (
                      <a href={s.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold text-[#FFB08F] underline-offset-4 hover:underline">
                        {s.cta}
                        <Arrow />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Closing CTA ── */}
        <section className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="cta-title">
          <div className="mx-auto max-w-[88rem] text-center">
            <h2 id="cta-title" className="font-kufi text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.45] font-black">
              لسه مش عارف تروح فين؟
              <br />
              <span className="text-[#FF5A1F]">ابدأ بإحساس، والباقي هيوضح.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-[1.8] text-[#0E1B1A]/65">
              اختار إحساس، وشوف الوجهات والرحلات اللي تناسبه، وقارن بينها قبل ما تقرّر.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="#feel"
                className="inline-flex min-h-14 items-center gap-3 rounded-xl bg-[#0E1B1A] px-8 font-kufi text-base font-bold text-[#F4F1EA] hover:bg-[#0F4C45]"
              >
                {PRIMARY_CTA}
                <Arrow />
              </a>
              <a
                href="#trips"
                className="inline-flex min-h-14 items-center rounded-xl border-2 border-[#0E1B1A]/15 px-7 font-kufi text-base font-bold hover:border-[#0E1B1A]/40"
              >
                قارن بين الرحلات
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="px-4 pb-6 md:px-8">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-8 rounded-3xl bg-[#0E1B1A] px-6 py-10 text-[#F4F1EA] [--focus:#F4F1EA] md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="font-kufi text-2xl font-extrabold">
              <Wordmark />
            </p>
            <p className="mt-3 max-w-sm text-sm leading-[1.8] text-[#F4F1EA]/55">نسخة تجريبية للمراجعة. كل الوجهات والرحلات المعروضة توضيحية.</p>
          </div>
          <nav aria-label="روابط التذييل" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-[#F4F1EA]/75 hover:text-[#F4F1EA]">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {/* ── One-hand mobile action ── */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[#0E1B1A]/10 bg-[#F4F1EA] p-3 md:hidden">
        <a href="#feel" className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF5A1F] font-kufi text-base font-bold text-[#0E1B1A]">
          {PRIMARY_CTA}
          <Arrow />
        </a>
        {compare.length > 0 && (
          <a href="#compare" className="animate-fade flex min-h-13 items-center rounded-xl bg-[#0E1B1A] px-4 font-kufi text-sm font-bold text-[#F4F1EA]">
            المقارنة ({compare.length})
          </a>
        )}
      </div>
    </div>
  )
}

function TripCard({
  trip: t,
  match,
  matchWord,
  feelWords,
  picked,
  expanded,
  onToggleCompare,
  onToggleDetails,
}: {
  trip: Trip
  match: boolean
  matchWord: string
  feelWords: string[]
  picked: boolean
  expanded: boolean
  onToggleCompare: () => void
  onToggleDetails: () => void
}) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-shadow ${picked ? 'ring-[#FF5A1F]' : 'ring-[#0E1B1A]/5'}`}>
      <div className="relative h-44">
        <img src={t.img} alt="" className="h-full w-full object-cover" />
        <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">نموذج توضيحي</span>
          {match && <span className="animate-fade rounded-full bg-[#FF5A1F] px-3 py-1 font-kufi text-xs font-bold">يناسب {matchWord}</span>}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-kufi text-xl leading-[1.55] font-extrabold">{t.title}</h3>
          <p className="shrink-0 rounded-2xl bg-[#F4F1EA] px-3 py-2 text-center">
            <span className="block font-kufi text-2xl leading-none font-black">{t.days}</span>
            <span className="mt-1 block text-xs">أيام</span>
          </p>
        </div>

        <RouteLine stops={t.route} className="mt-5 text-[#0E1B1A]" />

        <dl className="mt-6 space-y-2.5 border-t border-[#0E1B1A]/10 pt-5 text-sm">
          {[
            ['الطابع', t.style],
            ['يناسب', t.who],
            ['الإحساس', feelWords.join(' · ')],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-2">
              <dt className="text-[#0E1B1A]/50">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 rounded-xl bg-[#F4F1EA] px-3 py-2.5 text-xs leading-[1.8] text-[#0E1B1A]/55">
          {pendingFields.join('، ')}: <span className="font-medium text-[#0E1B1A]/75">تُضاف عند التأكيد</span>
        </p>

        {expanded && (
          <ol id={`${t.id}-outline`} className="animate-fade mt-4 rounded-2xl border border-[#0E1B1A]/10 p-4 text-sm">
            <li className="mb-2 text-xs text-[#0E1B1A]/50">خط السير المقترح</li>
            {t.outline.map(([place, stay]) => (
              <li key={place} className="flex justify-between border-t border-[#0E1B1A]/8 py-2">
                <span className="font-medium">{place}</span>
                <span className="text-[#0E1B1A]/60">{stay}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-auto flex gap-2 pt-6">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`${t.id}-outline`}
            onClick={onToggleDetails}
            className="min-h-12 flex-1 rounded-xl bg-[#0E1B1A] px-4 font-kufi text-sm font-bold text-[#F4F1EA] hover:bg-[#0F4C45]"
          >
            {expanded ? 'إخفاء خط السير' : 'خط السير'}
          </button>
          <button
            type="button"
            aria-pressed={picked}
            onClick={onToggleCompare}
            className={`min-h-12 rounded-xl border-2 px-4 font-kufi text-sm font-bold transition-colors ${
              picked ? 'border-[#FF5A1F] bg-[#FF5A1F]/10' : 'border-[#0E1B1A]/15 hover:border-[#0E1B1A]/40'
            }`}
          >
            {picked ? 'في المقارنة' : 'قارن'}
          </button>
        </div>
      </div>
    </article>
  )
}
