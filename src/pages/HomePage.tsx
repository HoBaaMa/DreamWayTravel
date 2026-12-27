import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useViewTransitionState } from 'react-router'
import { useCompare } from '../compare/useCompare'
import ComparePanel from '../components/ComparePanel'
import { PRIMARY_CTA as CTA } from '../components/siteNav'
import { Arrow, DemoNotice, DemoTag, Eyebrow, HeroLines, RouteLine, delay, useDocumentTitle } from '../components/ui'
import { tiltHandlers } from '../motion/motion'
import { byId, destinations, feels, heroStops, type FeelId, type Scope } from '../data/landing'
import { daysLabel, featuredPackages, formatPrice, typeLabel, type TravelPackage } from '../data/packages'

// DreamWay Travel landing page — "Route Lines" direction with the approved brand palette.
// Radii: cards rounded-3xl · controls rounded-xl · chips rounded-full.

const PRIMARY_CTA = CTA.label
const scopeLabel: Record<Scope, string> = { in: 'داخل مصر', out: 'خارج مصر' }

export default function HomePage() {
  useDocumentTitle('')
  const [path, setPath] = useState<Scope>('in')
  const [scope, setScope] = useState<Scope | 'all'>('all')
  const [feel, setFeel] = useState<FeelId>('adventure')
  const [feelOnly, setFeelOnly] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const { ids: compare, has, toggle, isFull } = useCompare()
  const [edges, setEdges] = useState({ start: true, end: true })
  const track = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  const activeFeel = feels.find((f) => f.id === feel)!
  const feelWord = (id: FeelId) => feels.find((f) => f.id === id)!.word
  const shown = destinations.filter((d) => (scope === 'all' || d.scope === scope) && (!feelOnly || activeFeel.dests.includes(d.id)))
  const matching = featuredPackages.filter((t) => t.feels.includes(feel))
  const orderedTrips = [...matching, ...featuredPackages.filter((t) => !t.feels.includes(feel))]

  const choosePath = (p: Scope) => {
    setPath(p)
    setScope(p) // the hero choice carries into destination browsing
  }

  // Carousel edge state, so the arrows show when there is nothing further to scroll.
  const updateEdges = useCallback(() => {
    const el = track.current
    if (!el) return setEdges({ start: true, end: true })
    const max = el.scrollWidth - el.clientWidth
    const pos = Math.abs(el.scrollLeft) // RTL scrollLeft runs 0 → negative
    const tolerance = 8 // snap points can settle a few pixels short of the edges
    progressRef.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, pos / max) : 1))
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
    <div className="pb-24 md:pb-0">
        {/* ── Hero ── */}
        <section className="px-4 pt-10 pb-20 md:px-8 md:pt-14" aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="flex flex-col justify-center">
              <h1 id="hero-title" className="font-kufi [text-wrap:balance] text-[clamp(2.1rem,6vw,3.4rem)] leading-[1.45] lg:text-[clamp(2.6rem,4.3vw,4.1rem)] font-bold">
                <HeroLines lines={['مش كل رحلة بتبدأ من مكان…', <span className="text-ocean">بعضها بيبدأ بإحساس.</span>]} start={150} step={160} />
              </h1>
              <p className="hero-in mt-6 max-w-xl text-lg leading-[1.85] text-charcoal/75" style={delay(520)}>
                اختار الإحساس اللي نفسك فيه، وشوف وجهات ورحلات ممكن تناسبه، بمسارها ومدتها وطابعها قدامك بوضوح.
              </p>
              <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={delay(660)}>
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
              <p className="hero-in mt-3 text-sm text-charcoal/65" style={delay(740)}>5 أحاسيس، وكل واحد بيقترح عليك وجهات ورحلات.</p>

              <fieldset className="hero-in mt-10 border-t border-charcoal/12 pt-7" style={delay(840)}>
                <legend className="sr-only">اختار اتجاه السفر (تصنيف مقترح)</legend>
                <div className="mb-4 flex flex-wrap items-center gap-3" aria-hidden="true">
                  <span className="font-kufi text-sm font-bold">عايز تسافر فين؟</span>
                  <DemoTag className="text-charcoal/65">تصنيف مقترح، قيد التأكيد</DemoTag>
                </div>
                <div className="grid max-w-xl grid-cols-2 gap-2">
                  {(['in', 'out'] as const).map((id) => (
                    <label
                      key={id}
                      className={`press cursor-pointer rounded-xl border-2 px-4 py-3.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-charcoal ${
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
                      className={`relative overflow-hidden rounded-3xl ${i === 0 ? 'hero-clip col-span-3 row-span-6' : 'hero-clip-start col-span-2 row-span-3'}`}
                      style={delay(120 + i * 160)}
                    >
                      <img
                        src={d.img}
                        alt={d.alt}
                        data-parallax={i === 0 ? '0.06' : undefined}
                        className={`hero-settle h-full w-full object-cover ${i === 0 ? 'hero-drift scale-[1.08]' : ''}`}
                        style={delay(180 + i * 160)}
                      />
                      <figcaption style={delay(700 + i * 140)} className="hero-in absolute start-3 top-3 flex items-center gap-2 rounded-full bg-paper py-1 ps-1 pe-3 font-kufi text-xs font-bold">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-charcoal text-paper">{i + 1}</span>
                        {d.name}
                      </figcaption>
                    </figure>
                  )
                })}
              </div>
              <div className="hero-in relative z-10 -mt-12 me-4 ms-8 rounded-2xl bg-paper px-5 pt-4 pb-3 shadow-[0_18px_40px_-20px_rgba(14,27,26,0.55)] sm:ms-24 md:-mt-14" style={delay(900)}>
                <p className="flex items-center justify-between gap-3 text-xs text-charcoal/65">
                  <span className="font-kufi font-bold text-charcoal">فكرة مسار</span>
                  <span>صور توضيحية</span>
                </p>
                <RouteLine key={path} stops={heroStops[path].map((id) => byId(id).name)} className="mt-3 text-charcoal" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 01 Emotional discovery ── */}
        <section id="feel" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="feel-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="01">ابدأ بإحساس</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="feel-title" data-reveal="mask" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
                نفسك تحسّ بإيه في رحلتك الجاية؟
              </h2>
              <p className="max-w-sm text-base leading-[1.8] text-charcoal/65">اختيارك هنا بيرتّب الوجهات والرحلات اللي تحت.</p>
            </div>

            <div
              role="group"
              aria-label="اختار إحساسًا"
              data-reveal="stagger"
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
                <h2 id="dest-title" data-reveal="mask" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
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
                className="spotlight -mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto scroll-smooth px-4 pt-2 pb-3 [scrollbar-width:none] focus-visible:outline-offset-[-2px] md:-mx-8 md:scroll-px-8 md:px-8"
              >
                {shown.map((d, i) => {
                  const fits = activeFeel.dests.includes(d.id)
                  return (
                    <article key={d.id} className="spot group card-in w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[23%]" style={{ '--i': i } as CSSProperties}>
                      <div
                        {...tiltHandlers}
                        className={`tilt relative overflow-hidden rounded-3xl ring-offset-4 ring-offset-charcoal ${fits ? 'ring-2 ring-sky' : ''} group-hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]`}
                      >
                        <img
                          src={d.img}
                          alt={d.alt}
                          loading="lazy"
                          decoding="async"
                          className="tilt-depth aspect-[3/4] w-full scale-[1.08] object-cover group-hover:scale-[1.14]"
                        />
                        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <span className="absolute start-3 top-3 rounded-full bg-paper px-3 py-1 font-kufi text-xs font-bold text-charcoal">{scopeLabel[d.scope]}</span>
                      </div>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="font-kufi text-sm font-bold text-paper/60" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-kufi text-2xl leading-[1.4] font-bold transition-[translate,color] duration-[var(--dur-card)] ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:text-sky">{d.name}</h3>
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
            {shown.length > 0 && (
              /* Carousel progress as a flight path: the plane travels as you browse. */
              <div ref={progressRef} aria-hidden="true" className="relative mt-6 h-6 [--p:0]">
                <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-paper/20" />
                <span className="absolute start-0 top-1/2 h-0.5 w-[calc(var(--p)*100%)] -translate-y-1/2 rounded-full bg-sand transition-[width] duration-300 ease-[var(--ease-out)]" />
                <span className="absolute top-1/2 -translate-y-1/2 text-sand transition-[inset-inline-start] duration-300 ease-[var(--ease-out)] [inset-inline-start:calc(var(--p)*100%_-_12px)]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 rotate-90 rtl:-rotate-90" fill="currentColor">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                </span>
              </div>
            )}
            <p className="mt-4 text-xs text-paper/60">وجهات توضيحية لاختبار طريقة العرض، ولا تعني توفّر رحلات إليها.</p>
          </div>
        </section>

        {/* ── 03 Trips ── */}
        <section id="trips" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="trips-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n="03">الرحلات</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="trips-title" data-reveal="mask" className="max-w-2xl font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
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
              <Link
                to="/trips"
                viewTransition
                className="press inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-ocean/40 px-5 font-kufi text-sm font-bold text-ocean-deep hover:border-ocean"
              >
                تصفّح كل الباقات
                <Arrow />
              </Link>
            </div>
            <DemoNotice className="mt-6 max-w-3xl" />

            <div data-reveal="stagger" className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {orderedTrips.map((t) => (
                <TripCard
                  key={t.slug}
                  trip={t}
                  match={t.feels.includes(feel)}
                  matchWord={activeFeel.word}
                  feelWords={t.feels.map(feelWord)}
                  picked={has(t.slug)}
                  compareFull={isFull}
                  expanded={open === t.slug}
                  onToggleCompare={() => toggle(t.slug)}
                  onToggleDetails={() => setOpen((o) => (o === t.slug ? null : t.slug))}
                />
              ))}
            </div>

            {/* Comparison */}
            <p className="sr-only" aria-live="polite">
              {compare.length === 0 ? 'لا توجد باقات في المقارنة.' : `في المقارنة: ${compare.length} من 4 باقات كحد أقصى.`}
            </p>
            <div id="compare" className="mt-10 scroll-mt-28 rounded-3xl border-2 border-dashed border-charcoal/15 p-5 md:p-8">
              <ComparePanel />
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
              <h2 id="how-title" data-reveal="mask" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
                من الفكرة للخطة، في 3 خطوات
              </h2>
              <DemoTag className="text-paper">رحلة مقترحة للزائر، قيد التأكيد</DemoTag>
            </div>
            <ol data-reveal="stagger" className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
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
          <div data-reveal="clip" className="mx-auto max-w-[88rem] rounded-3xl bg-sky/25 px-6 py-16 text-center md:py-20">
            <h2 id="cta-title" data-reveal="mask" className="font-kufi text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.45] font-bold">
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
              <Link
                to="/trips"
                viewTransition
                className="press inline-flex min-h-14 items-center rounded-xl border-2 border-ocean/40 bg-paper px-7 font-kufi text-base font-bold text-ocean-deep hover:border-ocean"
              >
                تصفّح كل الباقات
              </Link>
            </div>
          </div>
        </section>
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
  compareFull,
  expanded,
  onToggleCompare,
  onToggleDetails,
}: {
  trip: TravelPackage
  match: boolean
  matchWord: string
  feelWords: string[]
  picked: boolean
  compareFull: boolean
  expanded: boolean
  onToggleCompare: () => void
  onToggleDetails: () => void
}) {
  const href = `/trips/${t.slug}`
  const morphing = useViewTransitionState(href)
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-[box-shadow,transform] duration-300 hover:shadow-[0_22px_44px_-28px_rgba(32,41,44,0.45)] motion-safe:hover:-translate-y-1 ${
        picked ? 'ring-ocean' : 'ring-charcoal/5'
      }`}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={t.images[0].src}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ viewTransitionName: morphing ? `trip-${t.slug}` : undefined }}
          className="h-full w-full object-cover transition-[scale] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.07]"
        />
        <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">باقة تجريبية</span>
          {match && <span className="animate-fade rounded-full bg-ocean px-3 py-1 font-kufi text-xs font-bold text-paper">يناسب {matchWord}</span>}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-kufi text-xl leading-[1.55] font-bold">
            <Link to={href} viewTransition className="hover:text-ocean">
              {t.title}
            </Link>
          </h3>
          <p className="shrink-0 rounded-2xl bg-paper px-3 py-2 text-center">
            <span className="block font-kufi text-2xl leading-none font-bold">{t.days}</span>
            <span className="mt-1 block text-xs">أيام</span>
            <span className="sr-only">المدة {daysLabel(t.days)}</span>
          </p>
        </div>

        <RouteLine stops={t.route} className="mt-5 text-charcoal" />

        <dl className="mt-6 space-y-2.5 border-t border-charcoal/10 pt-5 text-sm">
          {[
            ['النوع', typeLabel(t.type)],
            ['يناسب', t.audience],
            ['الإحساس', feelWords.join(' · ')],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-2">
              <dt className="text-charcoal/65">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 rounded-xl bg-paper px-3 py-2.5 text-xs leading-[1.8] text-charcoal/70">
          يبدأ من <span className="font-kufi text-sm font-bold text-ocean-deep">{formatPrice(t.samplePrice)}</span> للفرد · سعر تجريبي
        </p>

        {expanded && (
          <ol id={`${t.slug}-outline`} className="animate-fade mt-4 rounded-2xl border border-charcoal/10 p-4 text-sm">
            <li className="mb-2 text-xs text-charcoal/65">خط السير المقترح</li>
            {t.itinerary.map((d, i) => (
              <li key={i} className="flex justify-between gap-3 border-t border-charcoal/8 py-2">
                <span className="text-charcoal/65">اليوم {i + 1}</span>
                <span className="text-end font-medium">{d.title}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-auto flex gap-2 pt-6">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`${t.slug}-outline`}
            onClick={onToggleDetails}
            className="press min-h-12 flex-1 rounded-xl bg-ocean px-4 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep"
          >
            {expanded ? 'إخفاء خط السير' : 'خط السير'}
          </button>
          <button
            type="button"
            aria-pressed={picked}
            disabled={!picked && compareFull}
            onClick={onToggleCompare}
            className={`press min-h-12 rounded-xl border-2 px-4 font-kufi text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              picked ? 'border-ocean bg-ocean/10' : 'border-charcoal/15 hover:border-charcoal/40'
            }`}
          >
            {picked ? 'في المقارنة' : 'قارن'}
          </button>
        </div>
        <Link
          to={href}
          viewTransition
          className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 font-kufi text-sm font-bold text-ocean underline-offset-4 hover:underline"
        >
          تفاصيل الباقة كاملة
          <Arrow />
        </Link>
      </div>
    </article>
  )
}
