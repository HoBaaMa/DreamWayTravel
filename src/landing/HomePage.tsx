import { useCallback, useEffect, useRef, useState } from 'react'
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

/** Supplied DreamWay Travel logo (light-background version). Used only on light surfaces, never recolored. */
function Logo({ className = '' }: { className?: string }) {
  return <img src="/brand/dreamway-travel-logo.png" alt="DreamWay Travel" width={534} height={207} className={`w-auto ${className}`} />
}

function Eyebrow({ n, children, light = false }: { n: string; children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-kufi text-sm font-bold ${light ? 'text-paper' : 'text-charcoal/70'}`}>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-sand text-xs text-charcoal">{n}</span>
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
            className={`relative mx-auto block h-4 w-4 rounded-full border-2 border-current ${i === 0 ? 'bg-sand' : 'bg-white'}`}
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
  const [activeSection, setActiveSection] = useState('')
  const [edges, setEdges] = useState({ start: true, end: true })
  const track = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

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

  // Mobile menu: close on Escape (returning focus to the toggle) and when the desktop nav takes over.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onWide = () => mq.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [menuOpen])

  // Header state: highlight the section currently in view.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Subtle scroll reveal, skipped entirely when the visitor prefers reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Carousel edge state, so the arrows show when there is nothing further to scroll.
  const updateEdges = useCallback(() => {
    const el = track.current
    if (!el) return setEdges({ start: true, end: true })
    const max = el.scrollWidth - el.clientWidth
    const pos = Math.abs(el.scrollLeft) // RTL scrollLeft runs 0 → negative
    const tolerance = 8 // snap points can settle a few pixels short of the edges
    setEdges({ start: pos <= tolerance, end: pos >= max - tolerance })
  }, [])
  // A new filter result starts from the first card.
  useEffect(() => {
    track.current?.scrollTo({ left: 0, behavior: 'instant' })
  }, [scope, feelOnly])
  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [updateEdges, scope, feelOnly, feel])

  // Scroll in reading direction: in RTL, "forward" is negative x.
  const scrollTrack = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const rtl = getComputedStyle(el).direction === 'rtl'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div id="top" className="bg-paper pb-24 font-plex text-charcoal md:pb-0">
      <a
        href="#main"
        className="press sr-only z-50 rounded-xl bg-ocean px-4 py-3 font-kufi text-sm font-bold text-paper focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        تخطَّ إلى المحتوى
      </a>

      {/* ── Navigation ── */}
      <header className="sticky top-0 z-40 px-4 pt-3 md:px-8">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-3xl border border-charcoal/8 bg-paper px-4 py-2 text-charcoal shadow-[0_12px_32px_-22px_rgba(32,41,44,0.45)] md:px-6">
          <a href="#top" className="inline-flex min-h-11 shrink-0 items-center rounded-lg" aria-label="DreamWay Travel — أعلى الصفحة">
            <Logo className="h-11 md:h-14" />
          </a>
          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 text-sm lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={activeSection === l.href.slice(1) ? 'location' : undefined}
                className={`relative inline-flex min-h-11 items-center px-1 transition-colors hover:text-ocean ${
                  activeSection === l.href.slice(1) ? 'font-bold text-ocean' : 'text-charcoal/80'
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-1.5 h-0.5 rounded-full bg-sand transition-transform duration-300 ${
                    activeSection === l.href.slice(1) ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-charcoal/65 xl:inline">
              العربية · <Ltr>English</Ltr> قريبًا
            </span>
            <a
              href="#feel"
              className="press hidden min-h-11 items-center rounded-xl bg-ocean px-5 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep md:inline-flex"
            >
              {PRIMARY_CTA}
            </a>
            <button
              type="button"
              ref={menuButton}
              className="grid h-11 w-11 place-items-center rounded-xl hover:bg-charcoal/5 lg:hidden"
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
          <nav id="site-menu" aria-label="قائمة الجوال" className="animate-rise mx-auto mt-2 max-w-[88rem] rounded-3xl border border-charcoal/8 bg-paper p-3 text-charcoal shadow-[0_12px_32px_-22px_rgba(32,41,44,0.45)] lg:hidden">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="press flex items-center gap-4 rounded-xl px-4 py-4 font-kufi text-lg font-bold hover:bg-sky/20"
              >
                <span className="text-sm text-ocean">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            ))}
            <p className="px-4 py-3 text-xs text-charcoal/65">النسخة الإنجليزية في مرحلة لاحقة</p>
          </nav>
        )}
      </header>

      <main id="main">
        {/* ── Hero ── */}
        <section className="px-4 pt-10 pb-20 md:px-8 md:pt-14" aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="flex flex-col justify-center">
              <h1 id="hero-title" className="animate-rise font-kufi [text-wrap:balance] text-[clamp(2.1rem,6vw,3.4rem)] leading-[1.45] lg:text-[clamp(2.6rem,4.3vw,4.1rem)] font-bold">
                مش كل رحلة بتبدأ من مكان…
                <br />
                <span className="text-ocean">بعضها بيبدأ بإحساس.</span>
              </h1>
              <p className="animate-rise mt-6 max-w-xl text-lg leading-[1.85] text-charcoal/75 [animation-delay:120ms]">
                اختار الإحساس اللي نفسك فيه، وشوف وجهات ورحلات ممكن تناسبه، بمسارها ومدتها وطابعها قدامك بوضوح.
              </p>
              <div className="animate-rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:200ms]">
                <a
                  href="#feel"
                  className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper transition-colors hover:bg-ocean-deep"
                >
                  {PRIMARY_CTA}
                  <Arrow />
                </a>
                <a href="#trips" className="press inline-flex min-h-14 items-center rounded-xl px-5 font-kufi text-base font-bold underline-offset-8 hover:underline">
                  شوف رحلات نموذجية
                </a>
              </div>
              <p className="animate-rise mt-3 text-sm text-charcoal/65 [animation-delay:240ms]">5 أحاسيس، وكل واحد بيقترح عليك وجهات ورحلات.</p>

              <fieldset className="animate-rise mt-10 border-t border-charcoal/12 pt-7 [animation-delay:280ms]">
                <legend className="sr-only">اختار اتجاه السفر (تصنيف مقترح)</legend>
                <div className="mb-4 flex flex-wrap items-center gap-3" aria-hidden="true">
                  <span className="font-kufi text-sm font-bold">عايز تسافر فين؟</span>
                  <DemoTag className="text-charcoal/65">تصنيف مقترح، قيد التأكيد</DemoTag>
                </div>
                <div className="grid max-w-xl grid-cols-2 gap-2">
                  {(['in', 'out'] as const).map((id) => (
                    <label
                      key={id}
                      className={`cursor-pointer rounded-xl border-2 px-4 py-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-charcoal ${
                        path === id ? 'border-ocean bg-ocean text-paper' : 'border-charcoal/15 hover:border-ocean/50'
                      }`}
                    >
                      <input type="radio" name="path" value={id} checked={path === id} onChange={() => choosePath(id)} className="sr-only" />
                      <span className="block font-kufi text-base font-bold">{id === 'in' ? 'أزور مصر' : 'أسافر من مصر'}</span>
                      <span className={`mt-0.5 block text-xs ${path === id ? 'text-paper/90' : 'text-charcoal/65'}`}>
                        {id === 'in' ? 'وجهات داخل مصر' : 'وجهات خارج مصر'}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Route collage: three stops read as one journey */}
            <div className="relative">
              <div key={path} className="grid h-[380px] grid-cols-5 grid-rows-6 gap-2 sm:h-[480px] sm:gap-3 lg:h-[min(74vh,660px)] lg:min-h-[440px]">
                {heroStops[path].map((id, i) => {
                  const d = byId(id)
                  return (
                    <figure
                      key={id}
                      className={`animate-rise relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-3 row-span-6' : 'col-span-2 row-span-3'}`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <img src={d.img} alt={d.alt} className="h-full w-full object-cover" />
                      <figcaption className="absolute start-3 top-3 flex items-center gap-2 rounded-full bg-paper py-1 ps-1 pe-3 font-kufi text-xs font-bold">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-charcoal text-paper">{i + 1}</span>
                        {d.name}
                      </figcaption>
                    </figure>
                  )
                })}
              </div>
              <div className="relative z-10 -mt-12 me-4 ms-8 rounded-2xl bg-paper px-5 pt-4 pb-3 shadow-[0_18px_40px_-20px_rgba(14,27,26,0.55)] sm:ms-24 md:-mt-14">
                <p className="flex items-center justify-between gap-3 text-xs text-charcoal/65">
                  <span className="font-kufi font-bold text-charcoal">فكرة مسار</span>
                  <span>صور توضيحية</span>
                </p>
                <RouteLine key={path} stops={heroStops[path].map((id) => byId(id).name)} className="animate-fade mt-3 text-charcoal" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 01 Emotional discovery ── */}
        <section id="feel" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="feel-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="01">ابدأ بإحساس</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="feel-title" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
                نفسك تحسّ بإيه في رحلتك الجاية؟
              </h2>
              <p className="max-w-sm text-base leading-[1.8] text-charcoal/65">اختيارك هنا بيرتّب الوجهات والرحلات اللي تحت.</p>
            </div>

            <div
              role="group"
              aria-label="اختار إحساسًا"
              data-reveal
              className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:flex md:h-[420px]"
            >
              {feels.map((f) => {
                const active = f.id === feel
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFeel(f.id)}
                    className={`press group relative h-36 overflow-hidden rounded-3xl text-start transition-[flex-grow,box-shadow,transform] duration-500 ease-out last:col-span-2 sm:h-48 md:h-full md:basis-0 ${
                      active ? 'ring-4 ring-ocean ring-offset-4 ring-offset-paper md:flex-[2.6]' : 'md:flex-[1]'
                    }`}
                  >
                    <img
                      src={f.img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${active ? 'scale-100' : 'scale-105 group-hover:scale-100'}`}
                    />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-charcoal/85 to-transparent" />
                    <span className="absolute inset-x-4 bottom-4 text-paper md:inset-x-5 md:bottom-5">
                      <span className="block font-kufi text-xl leading-[1.4] font-bold md:text-2xl">{f.word}</span>
                      {active && <span className="animate-fade mt-2 hidden max-w-sm text-sm leading-[1.7] text-paper/85 md:block">{f.line}</span>}
                    </span>
                    {active && (
                      <span aria-hidden="true" className="absolute start-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-ocean text-paper">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3}>
                          <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <p className="sr-only" aria-live="polite">
              اخترت {activeFeel.word}. {activeFeel.dests.length} وجهات مقترحة و{matching.length} رحلات نموذجية مناسبة.
            </p>
            <div key={feel} className="animate-fade mt-8 grid gap-8 rounded-3xl bg-white p-6 md:mt-10 md:grid-cols-[1fr_1.5fr] md:gap-12 md:p-10">
              <div className="flex flex-col">
                <p className="text-sm text-charcoal/65">اخترت</p>
                <p className="mt-1 font-kufi text-3xl leading-[1.4] font-bold text-ocean-deep">{activeFeel.word}</p>
                <p className="mt-4 text-lg leading-[1.85] text-charcoal/80">{activeFeel.line}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    href="#destinations"
                    onClick={() => setFeelOnly(true)}
                    className="press inline-flex min-h-12 items-center gap-2 rounded-xl bg-ocean px-5 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep"
                  >
                    الوجهات المناسبة
                    <Arrow />
                  </a>
                  <a
                    href="#trips"
                    className="press inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-charcoal/15 px-5 font-kufi text-sm font-bold hover:border-charcoal/40"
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
                        <img src={d.img} alt={d.alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full rounded-2xl object-cover" />
                        <p className="mt-3 font-kufi text-base leading-[1.5] font-bold md:text-lg">{d.name}</p>
                        <p className="text-xs text-charcoal/65 md:text-sm">{d.region}</p>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-4 text-xs text-charcoal/65">اقتراحات توضيحية، ولا تعني توفّر رحلات إليها.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 Destinations ── */}
        <section id="destinations" className="rounded-t-[2.5rem] bg-charcoal px-4 py-20 text-paper [--focus:#F4F1EA] md:px-8 md:py-24" aria-labelledby="dest-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="02" light>
              الوجهات
            </Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 id="dest-title" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
                  وجهات تستاهل تتعرّف عليها
                </h2>
                <p className="mt-3 max-w-md text-paper/65">قلّب بين الوجهات داخل مصر وخارجها، أو اعرض اللي يناسب إحساسك بس.</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  disabled={edges.start}
                  className="press grid h-12 w-12 place-items-center rounded-full border border-paper/25 hover:bg-white/10 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent"
                >
                  <span className="sr-only">الوجهات السابقة</span>
                  <Arrow className="rotate-180 text-xl" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  disabled={edges.end}
                  className="press grid h-12 w-12 place-items-center rounded-full bg-sky text-charcoal hover:bg-paper disabled:cursor-default disabled:opacity-35 disabled:hover:bg-sky"
                >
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
                      scope === s ? 'bg-paper text-charcoal' : 'text-paper/70 hover:text-paper'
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
                  feelOnly ? 'border-sky bg-sky text-charcoal' : 'border-paper/20 hover:border-paper/50'
                }`}
              >
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${feelOnly ? 'bg-charcoal' : 'bg-sky'}`} />
                يناسب {activeFeel.word}
              </button>
              <p className="ms-auto text-sm text-paper/60" aria-live="polite">
                {shown.length === 1 ? 'وجهة واحدة' : shown.length === 2 ? 'وجهتان' : `${shown.length} وجهات`}
              </p>
            </div>

            {shown.length === 0 ? (
              <div className="mt-8 rounded-3xl border-2 border-dashed border-paper/20 p-10 text-center">
                <p className="text-paper/75">مفيش وجهات توضيحية بالاختيار ده.</p>
                <button type="button" onClick={() => {
                    setScope('all')
                    setFeelOnly(false)
                  }} className="press mt-4 min-h-11 rounded-xl px-4 font-kufi text-sm font-bold text-sky underline-offset-4 hover:underline">
                  اعرض كل الوجهات
                </button>
              </div>
            ) : (
              <div
                ref={track}
                onScroll={updateEdges}
                role="region"
                aria-label="قائمة الوجهات، مرّر أفقيًا"
                tabIndex={0}
                className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto scroll-smooth px-4 pt-1 pb-3 [scrollbar-width:none] focus-visible:outline-offset-[-2px] md:-mx-8 md:scroll-px-8 md:px-8"
              >
                {shown.map((d, i) => {
                  const fits = activeFeel.dests.includes(d.id)
                  return (
                    <article key={d.id} className="group animate-fade w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[23%]">
                      <div className={`relative overflow-hidden rounded-3xl ring-offset-4 ring-offset-charcoal ${fits ? 'ring-2 ring-sky' : ''}`}>
                        <img src={d.img} alt={d.alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <span className="absolute start-3 top-3 rounded-full bg-paper px-3 py-1 font-kufi text-xs font-bold text-charcoal">{scopeLabel[d.scope]}</span>
                      </div>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="font-kufi text-sm font-bold text-paper/60" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-kufi text-2xl leading-[1.4] font-bold">{d.name}</h3>
                          <p className="text-sm text-paper/60">{d.region}</p>
                          <p className="mt-2 text-sm text-paper/85">{d.character}</p>
                          {fits && <p className="mt-2 font-kufi text-xs font-bold text-sky">يناسب {activeFeel.word}</p>}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
            <p className="mt-6 text-xs text-paper/60">وجهات توضيحية لاختبار طريقة العرض، ولا تعني توفّر رحلات إليها.</p>
          </div>
        </section>

        {/* ── 03 Trips ── */}
        <section id="trips" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="trips-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="03">الرحلات</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="trips-title" className="max-w-2xl font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
                  كل اللي محتاج تعرفه، في كارت واحد
                </h2>
                <p className="mt-3 text-charcoal/65" aria-live="polite">
                  {matching.length > 0 ? (
                    <>
                      مرتّبة حسب إحساسك: <span className="font-bold text-ocean-deep">{activeFeel.word}</span>
                    </>
                  ) : (
                    <>
                      مفيش رحلة نموذجية لإحساس <span className="font-bold text-ocean-deep">{activeFeel.word}</span> لسه، وده كل المعروض.
                    </>
                  )}
                </p>
              </div>
              <DemoTag className="text-charcoal/65">رحلات نموذجية للتصميم فقط</DemoTag>
            </div>

            <div data-reveal className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
            <p className="sr-only" aria-live="polite">
              {compare.length === 0 ? 'لا توجد رحلات في المقارنة.' : `في المقارنة: ${compare.length} من ${trips.length} رحلات.`}
            </p>
            <div id="compare" className="mt-10 scroll-mt-28 rounded-3xl border-2 border-dashed border-charcoal/15 p-5 md:p-8">
              {compared.length < 2 ? (
                <p className="text-center text-sm leading-[1.8] text-charcoal/65">
                  {compared.length === 0 ? 'اضغط «قارن» على رحلتين أو أكتر علشان تشوفهم جنب بعض.' : 'اختار رحلة كمان علشان تبدأ المقارنة.'}
                </p>
              ) : (
                <div className="animate-fade">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-kufi text-2xl font-bold">{compared.length === 2 ? 'مقارنة رحلتين' : `مقارنة ${compared.length} رحلات`}</h3>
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
                              className="mt-1 min-h-9 text-xs font-medium text-charcoal/65 underline-offset-4 hover:text-charcoal hover:underline"
                            >
                              إزالة<span className="sr-only"> {t.title} من المقارنة</span>
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map(([label, get]) => (
                        <tr key={label} className="border-t border-charcoal/10">
                          <th scope="row" className="py-3.5 text-start font-normal text-charcoal/65">
                            {label}
                          </th>
                          {compared.map((t) => (
                            <td key={t.id} className={`py-3.5 pe-4 ${get ? 'font-medium' : 'text-charcoal/65'}`}>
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
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ocean ps-1.5 pe-4 text-xs font-bold text-paper"
                          >
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-sand text-charcoal">{i + 1}</span>
                            {t.title.split(':')[0]}
                            <span aria-hidden="true" className="opacity-60">×</span>
                            <span className="sr-only">إزالة من المقارنة</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-5 divide-y divide-charcoal/10 border-t border-charcoal/10">
                      {compareRows.map(([label, get]) => (
                        <div key={label} className="py-4">
                          <dt className="text-xs text-charcoal/65">{label}</dt>
                          {get ? (
                            <dd className="mt-2 space-y-1.5">
                              {compared.map((t, i) => (
                                <p key={t.id} className="flex gap-2 text-sm font-medium">
                                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sand text-[10px] font-bold">{i + 1}</span>
                                  {get(t)}
                                </p>
                              ))}
                            </dd>
                          ) : (
                            <dd className="mt-1 text-sm text-charcoal/65">يُضاف عند التأكيد</dd>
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
        <section id="how" className="bg-ocean px-4 py-20 text-paper [--focus:#F4F1EA] md:px-8 md:py-24" aria-labelledby="how-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="04" light>
              إزاي بنخطّط
            </Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="how-title" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
                من الفكرة للخطة، في 3 خطوات
              </h2>
              <DemoTag className="text-paper">رحلة مقترحة للزائر، قيد التأكيد</DemoTag>
            </div>
            <ol data-reveal className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
              {[
                { t: 'اكتشف اللي يناسبك', d: 'ابدأ بإحساس أو بوجهة، وضيّق الاختيارات على مهلك.', href: '#feel', cta: 'ابدأ بإحساس' },
                { t: 'استكشف تفاصيل الرحلة', d: 'المسار والمدة والطابع قدامك بوضوح، وتقدر تقارن بين أكتر من رحلة.', href: '#trips', cta: 'شوف الرحلات' },
                { t: 'تواصل لمناقشة خطتك', d: 'لما تكون جاهز، تتكلم عن التفاصيل قبل أي قرار.', href: null, cta: null },
              ].map((s, i, arr) => (
                <li key={s.t} className="relative flex gap-5 md:block">
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute start-6 top-14 bottom-[-2.5rem] border-s-2 border-dashed border-sand/60 md:start-14 md:end-0 md:top-6 md:bottom-auto md:border-s-0 md:border-t-2"
                    />
                  )}
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sand font-kufi text-lg font-bold text-charcoal">{i + 1}</span>
                  <div className="md:mt-6 md:pe-8">
                    <h3 className="font-kufi text-xl leading-[1.5] font-bold">{s.t}</h3>
                    <p className="mt-2 max-w-sm text-base leading-[1.8] text-paper">{s.d}</p>
                    {s.href && (
                      <a href={s.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold text-paper underline decoration-sand decoration-2 underline-offset-8 hover:decoration-paper">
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
        <section className="px-4 py-16 md:px-8 md:py-24" aria-labelledby="cta-title">
          <div data-reveal className="mx-auto max-w-[88rem] rounded-3xl bg-sky/25 px-6 py-16 text-center md:py-20">
            <h2 id="cta-title" className="font-kufi text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.45] font-bold">
              لسه مش عارف تروح فين؟
              <br />
              <span className="text-ocean">ابدأ بإحساس، والباقي هيوضح.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-[1.8] text-charcoal/80">
              اختار إحساس، وشوف الوجهات والرحلات اللي تناسبه، وقارن بينها قبل ما تقرّر.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="#feel"
                className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-ocean px-8 font-kufi text-base font-bold text-paper hover:bg-ocean-deep"
              >
                {PRIMARY_CTA}
                <Arrow />
              </a>
              <a
                href="#trips"
                className="press inline-flex min-h-14 items-center rounded-xl border-2 border-ocean/40 bg-paper px-7 font-kufi text-base font-bold text-ocean-deep hover:border-ocean"
              >
                قارن بين الرحلات
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="px-4 pb-6 md:px-8">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-8 border-t-2 border-sand px-2 pt-10 pb-4 md:flex-row md:items-end md:justify-between md:px-4">
          <div>
            <a href="#top" className="inline-flex rounded-lg" aria-label="DreamWay Travel — أعلى الصفحة">
              <Logo className="h-16 md:h-20" />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-[1.8] text-charcoal/70">نسخة تجريبية للمراجعة. كل الوجهات والرحلات المعروضة توضيحية.</p>
          </div>
          <nav aria-label="روابط التذييل" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-charcoal/80 hover:text-ocean">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {/* ── One-hand mobile action ── */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-charcoal/10 bg-paper/95 p-3 backdrop-blur md:hidden">
        <a href="#feel" className="press flex min-h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-ocean font-kufi text-base font-bold text-paper">
          {PRIMARY_CTA}
          <Arrow />
        </a>
        {compare.length > 0 && (
          <a href="#compare" className="press animate-fade flex min-h-13 items-center rounded-xl border-2 border-ocean px-4 font-kufi text-sm font-bold text-ocean">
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
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-[box-shadow,transform] duration-300 hover:shadow-[0_22px_44px_-28px_rgba(32,41,44,0.45)] motion-safe:hover:-translate-y-1 ${
        picked ? 'ring-ocean' : 'ring-charcoal/5'
      }`}
    >
      <div className="relative h-44 overflow-hidden">
        <img src={t.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">نموذج توضيحي</span>
          {match && <span className="animate-fade rounded-full bg-ocean px-3 py-1 font-kufi text-xs font-bold text-paper">يناسب {matchWord}</span>}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-kufi text-xl leading-[1.55] font-bold">{t.title}</h3>
          <p className="shrink-0 rounded-2xl bg-paper px-3 py-2 text-center">
            <span className="block font-kufi text-2xl leading-none font-bold">{t.days}</span>
            <span className="mt-1 block text-xs">أيام</span>
          </p>
        </div>

        <RouteLine stops={t.route} className="mt-5 text-charcoal" />

        <dl className="mt-6 space-y-2.5 border-t border-charcoal/10 pt-5 text-sm">
          {[
            ['الطابع', t.style],
            ['يناسب', t.who],
            ['الإحساس', feelWords.join(' · ')],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-2">
              <dt className="text-charcoal/65">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 rounded-xl bg-paper px-3 py-2.5 text-xs leading-[1.8] text-charcoal/65">
          {pendingFields.join('، ')}: <span className="font-medium text-charcoal/75">تُضاف عند التأكيد</span>
        </p>

        {expanded && (
          <ol id={`${t.id}-outline`} className="animate-fade mt-4 rounded-2xl border border-charcoal/10 p-4 text-sm">
            <li className="mb-2 text-xs text-charcoal/65">خط السير المقترح</li>
            {t.outline.map(([place, stay]) => (
              <li key={place} className="flex justify-between border-t border-charcoal/8 py-2">
                <span className="font-medium">{place}</span>
                <span className="text-charcoal/65">{stay}</span>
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
            className="press min-h-12 flex-1 rounded-xl bg-ocean px-4 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep"
          >
            {expanded ? 'إخفاء خط السير' : 'خط السير'}
          </button>
          <button
            type="button"
            aria-pressed={picked}
            onClick={onToggleCompare}
            className={`min-h-12 rounded-xl border-2 px-4 font-kufi text-sm font-bold transition-colors ${
              picked ? 'border-ocean bg-ocean/10' : 'border-charcoal/15 hover:border-charcoal/40'
            }`}
          >
            {picked ? 'في المقارنة' : 'قارن'}
          </button>
        </div>
      </div>
    </article>
  )
}
