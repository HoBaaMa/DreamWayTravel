import TripPreview from '../components/TripPreview'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useViewTransitionState } from 'react-router'
import { useCompare } from '../compare/useCompare'
import ComparePanel from '../components/ComparePanel'
import ClosingCard from '../components/ClosingCard'
import HeroShowcase from '../components/HeroShowcase'
import { Arrow, DemoNotice, DemoTag, Eyebrow, useDocumentTitle } from '../components/ui'
import { tiltHandlers } from '../motion/motion'
import { byId, destinations, feels, type FeelId, type Scope } from '../data/landing'
import { daysLabel, featuredPackages, formatPrice, typeLabel, type TravelPackage } from '../data/packages'

// DreamWay Travel landing page — "Route Lines" direction with the approved brand palette.
// Radii: cards rounded-3xl · controls rounded-xl · chips rounded-full.

const scopeLabel: Record<Scope, string> = { in: 'داخل مصر', out: 'خارج مصر' }

export default function HomePage() {
  useDocumentTitle('')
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
    <div>
        <HeroShowcase />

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
                        <p className="mt-3 font-kufi text-base leading-[1.5] font-bold md:text-lg">
                          <Link to={`/destinations/${d.id}`} viewTransition className="underline-offset-4 hover:text-ocean hover:underline">
                            {d.name}
                          </Link>
                        </p>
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
              <div className="flex items-center gap-2">
                <Link
                  to="/destinations"
                  viewTransition
                  className="press me-2 inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-paper/25 px-5 font-kufi text-sm font-bold hover:border-paper/60"
                >
                  كل الوجهات
                  <Arrow />
                </Link>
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
                      {/* The image repeats the name link for pointer users; keyboard and screen readers use the heading link. */}
                      <Link to={`/destinations/${d.id}`} viewTransition tabIndex={-1} aria-hidden="true" className="block rounded-3xl">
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
                      </Link>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="font-kufi text-sm font-bold text-paper/60" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-kufi text-2xl leading-[1.4] font-bold transition-[translate,color] duration-[var(--dur-card)] ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:text-sky">
                            <Link to={`/destinations/${d.id}`} viewTransition className="rounded-sm">
                              {d.name}
                            </Link>
                          </h3>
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
            <p className="mt-4 text-xs text-paper/60">وجهات توضيحية لاختبار طريقة العرض. اضغط على أي وجهة لتفاصيلها والباقات المرتبطة بيها.</p>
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
        <section id="how" aria-labelledby="how-title" className="group/how relative isolate overflow-hidden bg-ocean px-4 py-12 text-paper transition-colors duration-300 [--focus:var(--color-paper)] has-[#how-cards:checked]:bg-paper has-[#how-cards:checked]:text-ocean has-[#how-cards:checked]:[--focus:var(--color-ocean)] md:px-8 md:py-20">
          {(() => {
            const steps = [
              { title: 'اختار إحساسك', text: 'نفسك في مغامرة، ولا كام يوم هدوء بعيد عن الزحمة؟', icon: <><circle cx="12" cy="12" r="10" /><path d="m17 7-3 7-7 3 3-7z" /></>, href: '#feel', action: 'ابدأ بإحساس' },
              { title: 'اكتشف وجهتك', text: 'شوف الوجهات اللي تناسبك، جوّه مصر أو برّه.', icon: <><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>, href: '#destinations', action: 'استكشف الوجهات' },
              { title: 'قارن واختار', text: 'قارن الأسعار والمدة وبرنامج كل رحلة على مهلك.', icon: <path d="M3 7h17l-4-4m5 14H4l4 4M3 7v5m18 5v-5" />, href: '#trips', action: 'شوف الرحلات' },
              { title: 'ظبّط خطتك معانا', text: 'نتكلم سوا ونرتّب تفاصيل رحلتك قبل ما تقرّر.', icon: <path d="M4 16a9 9 0 1 1 4 4l-6 2zM8 10h8m-8 4h5" /> },
            ]
            const symbol = (step: typeof steps[number]) => (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-7">{step.icon}</svg>
            )
            const start = <a href="#feel" className="press inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-xl bg-accent px-7 font-kufi font-bold text-charcoal hover:bg-[#ff8476] sm:w-auto">ابدأ تخطيط رحلتك <Arrow className="text-xl" /></a>
            const contact = <Link to="/contact" viewTransition className="press inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-xl bg-accent px-7 font-kufi font-bold text-charcoal hover:bg-[#ff8476] sm:w-auto">تواصل معانا <Arrow className="text-xl" /></Link>
            // Measure untransformed stops so the animation never changes its own scroll progress.
            const followJourney = (root: HTMLDivElement | null) => {
              if (!root) return
              const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
              const stops = [...root.querySelectorAll<HTMLElement>('[data-stop]')]
              const flight = root.querySelector<SVGPathElement>('[data-flight]')!
              const plane = root.querySelector<SVGGElement>('[data-plane]')!
              const clamp = (value: number) => Math.max(0, Math.min(1, value))
              let frame = 0
              let visible = false
              const draw = () => {
                frame = 0
                const height = window.innerHeight
                const boxes = stops.map(stop => stop.getBoundingClientRect())
                const length = flight.getClientRects().length ? flight.getTotalLength() : 0
                stops.forEach((stop, i) => {
                  const box = boxes[i]
                  if (!box.width) return
                  const next = boxes[i + 1]
                  const row = next?.top === box.top || boxes[i - 1]?.top === box.top
                  const delay = row ? Number(stop.dataset.stop) * 0.07 : 0
                  const progress = clamp((0.98 - delay - box.top / height) / 0.32)
                  stop.style.setProperty('--arrival', progress.toFixed(3))
                  if (stop.hasAttribute('data-route') && next) {
                    const distance = row ? height * 0.07 : next.top - box.top
                    const travel = clamp((height * (0.66 - delay) - box.top) / distance)
                    stop.style.setProperty('--travel', travel.toFixed(3))
                  }
                  if (length && stop.hasAttribute('data-scene')) {
                    const t = clamp((height - box.top) / (height * 0.68 + box.height))
                    const point = flight.getPointAtLength(t * length)
                    const ahead = flight.getPointAtLength(Math.min(length, t * length + 2))
                    const angle = t === 1 ? -24 : Math.atan2(point.y - ahead.y, point.x - ahead.x) * 180 / Math.PI
                    plane.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`)
                  }
                })
              }
              const schedule = () => {
                if (visible && !motion.matches && !frame) frame = requestAnimationFrame(draw)
              }
              const syncMotion = () => {
                if (motion.matches) {
                  cancelAnimationFrame(frame)
                  frame = 0
                  plane.setAttribute('transform', 'translate(82 68) rotate(-24)')
                } else schedule()
              }
              const observer = new IntersectionObserver(([entry]) => {
                visible = entry.isIntersecting
                schedule()
              }, { rootMargin: '200px' })
              observer.observe(root)
              const resize = new ResizeObserver(schedule)
              resize.observe(root)
              window.addEventListener('scroll', schedule, { passive: true })
              window.addEventListener('resize', schedule)
              root.addEventListener('change', schedule)
              root.addEventListener('toggle', schedule, true)
              motion.addEventListener('change', syncMotion)
              return () => {
                cancelAnimationFrame(frame)
                observer.disconnect()
                resize.disconnect()
                window.removeEventListener('scroll', schedule)
                window.removeEventListener('resize', schedule)
                root.removeEventListener('change', schedule)
                root.removeEventListener('toggle', schedule, true)
                motion.removeEventListener('change', syncMotion)
              }
            }
            return (
              <div ref={followJourney} className="mx-auto max-w-7xl">
                <style>{`
                  @media (prefers-reduced-motion: no-preference) {
                    #how [data-stop] {
                      --remaining: calc(1 - var(--arrival, 1));
                    }
                    #how [data-stop]:focus-within { --remaining: 0; }
                    #how .journey-panel, #how .journey-card, #how details, #how .journey-start {
                      opacity: calc(1 - .76 * var(--remaining));
                      transform: translateY(calc(44px * var(--remaining))) scale(calc(1 - .06 * var(--remaining)));
                    }
                    #how .journey-node {
                      transform: scale(calc(1 - .32 * var(--remaining)));
                      box-shadow: 0 0 0 calc(6px * var(--arrival, 1)) #7cc0e622;
                    }
                    #how .journey-leg::before {
                      content: ''; position: absolute; inset: 0; background: var(--color-sky);
                      transform-origin: top; transform: scaleY(var(--travel, 1));
                    }
                    #how .journey-leg svg {
                      position: absolute; left: 50%; top: calc(100% * var(--travel, 1));
                      transform: translate(-50%, -50%);
                      opacity: clamp(0, min(var(--travel, 1), 1 - var(--travel, 1)) * 9, 1);
                    }
                    @media (min-width: 64rem) {
                      #how .journey-leg::before { transform-origin: right; transform: scaleX(var(--travel, 1)); }
                      #how .journey-leg svg {
                        top: 50%; left: calc(100% - 100% * var(--travel, 1));
                        transform: translate(-50%, -50%) rotate(90deg);
                      }
                    }
                    #how .journey-card {
                      transform-origin: bottom center;
                      transform: translateY(calc(64px * var(--remaining))) rotate(calc(var(--tilt) * var(--remaining)));
                    }
                    #how .journey-stamp {
                      opacity: clamp(0, 1 - 2 * var(--remaining), 1);
                      transform: rotate(calc(-24deg * var(--remaining))) scale(calc(1 + .65 * var(--remaining)));
                    }
                    #how details {
                      transform: translateX(calc(-52px * var(--remaining))) rotate(calc(-3deg * var(--remaining)));
                    }
                    #how [data-scene] circle + circle { transform: translateY(calc(48px * var(--remaining))); }
                  }
                `}</style>
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="group-has-[#how-cards:checked]/how:[&>p]:text-ocean">
                    <Eyebrow n="04" light>إزاي بنخطّط</Eyebrow>
                    <h2 id="how-title" className="mt-4 font-kufi text-[clamp(1.65rem,4vw,3rem)] leading-relaxed font-bold">
                      <span className="group-has-[#how-cards:checked]/how:hidden group-has-[#how-pass:checked]/how:hidden">رحلتك بتبدأ من هنا</span>
                      <span className="hidden group-has-[#how-cards:checked]/how:inline">من الفكرة لرحلتك في ٣ خطوات</span>
                      <span className="hidden group-has-[#how-pass:checked]/how:inline">جاهز تبدأ رحلتك؟</span>
                    </h2>
                  </div>
                  <fieldset className="grid w-full max-w-sm shrink-0 grid-cols-3 rounded-2xl border border-current/20 bg-current/5 p-1 md:w-80">
                    <legend className="sr-only">اختار تصميم خطوات الرحلة</legend>
                    {['المسار', 'البطاقات', 'التذكرة'].map((label, i) => (
                      <label key={label} className="flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl font-kufi text-xs font-bold hover:bg-current/5 has-checked:bg-white has-checked:text-ocean has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--focus)]">
                        <input type="radio" name="how-layout" id={`how-${['route', 'cards', 'pass'][i]}`} defaultChecked={!i} className="sr-only" />
                        <bdi className="font-plex text-sm">{'ABC'[i]}</bdi>{label}
                      </label>
                    ))}
                  </fieldset>
                </div>

                <div className="mt-8 group-has-[#how-cards:checked]/how:hidden group-has-[#how-pass:checked]/how:hidden md:mt-12">
                  <ol className="grid gap-7 lg:grid-cols-4 lg:gap-6">
                    {steps.map((step, i) => (
                      <li key={step.title} data-stop={i} data-route className="relative flex gap-3 lg:flex-col lg:gap-5">
                        {i < 3 && <span aria-hidden="true" className="journey-leg absolute start-[19px] top-12 -bottom-5 w-0.5 bg-sky/30 lg:start-12 lg:-end-4 lg:top-[19px] lg:bottom-auto lg:h-0.5 lg:w-auto">
                          <svg viewBox="0 0 24 24" className="size-6 fill-paper motion-reduce:hidden"><path d="M10.5 21q1.5 4 3 0l.5-7 8-5V6l-8 3-.5-5L17 2V0l-5 1-5-1v2l3.5 2-.5 5-8-3v3l8 5Z" /></svg>
                        </span>}
                        <span className="journey-node grid size-10 shrink-0 place-items-center rounded-full bg-sky font-kufi text-sm font-bold text-ocean-deep">0{i+1}</span>
                        <div className="journey-panel flex-1 rounded-3xl border border-white/15 bg-linear-to-bl from-white/12 to-white/5 p-5 lg:p-6">
                          <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-start lg:gap-5">
                            <span className="text-sky">{symbol(step)}</span>
                            <h3 className="font-kufi text-lg font-bold lg:text-xl">{step.title}</h3>
                          </div>
                          <p className="mt-2 leading-7 text-paper/90">{step.text}</p>
                          {i > 0 && step.href && <a href={step.href} className="mt-2 inline-flex min-h-12 items-center gap-2 font-kufi text-sm font-bold text-sky hover:underline">{step.action}<Arrow /></a>}
                          {i === 3 && <Link to="/contact" viewTransition className="mt-2 inline-flex min-h-12 items-center gap-2 font-kufi text-sm font-bold text-sky hover:underline">تواصل معانا <Arrow /></Link>}
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div data-stop="0" className="mt-7 text-center md:mt-10"><div className="journey-start">{start}</div></div>
                </div>

                <ol className="mt-8 hidden gap-5 group-has-[#how-cards:checked]/how:grid md:mt-12 md:grid-cols-3">
                  {[{ ...steps[0], title: 'اكتشف اللي يناسبك', text: 'ابدأ بإحساس أو وجهة وشوف الاختيارات المناسبة ليك.' }, steps[2], steps[3]].map((step, i) => (
                    <li key={step.title} data-stop={i} className="odd:[--tilt:-5deg] even:[--tilt:5deg]">
                      <div className="journey-card flex h-full flex-col rounded-3xl border border-sand/60 bg-white p-6 shadow-[0_12px_36px_#2b2d6e09] lg:p-8">
                      <div className="flex items-center justify-between">
                        <span className="grid size-14 place-items-center rounded-2xl bg-sky/20">{symbol(step)}</span>
                        <span aria-hidden="true" className="journey-stamp text-6xl leading-none font-bold text-sand/65">0{i+1}</span>
                      </div>
                      <h3 className="mt-7 font-kufi text-xl font-bold">{step.title}</h3>
                      <p className="mt-3 mb-4 text-lg text-charcoal/80">{step.text}</p>
                      {step.href && <a href={step.href} className="mt-auto inline-flex min-h-12 items-center gap-3 self-start font-kufi text-sm font-bold hover:underline">{step.action}<Arrow /></a>}
                      {i === 2 && <Link to="/contact" viewTransition className="mt-auto inline-flex min-h-12 items-center gap-3 self-start font-kufi text-sm font-bold">تواصل معانا <Arrow /></Link>}
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 hidden gap-6 group-has-[#how-pass:checked]/how:grid md:grid-cols-2 md:items-center lg:gap-16">
                  <svg data-stop="0" data-scene aria-hidden="true" viewBox="0 0 420 270" className="mx-auto h-44 max-w-full overflow-visible md:h-auto md:w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="208" cy="132" r="103" fill="var(--color-sky)" />
                    <circle cx="252" cy="105" r="41" fill="var(--color-accent)" />
                    <path d="M66 206 172 78l57 73 30-30 94 85Z" fill="var(--color-paper)" />
                    <path d="m66 206 77-93 4 28 23-13 12 18 12-40 35 45 30-30-17 42 48-5 63 48Z" fill="var(--color-sand)" />
                    <path d="M30 227q75-57 169-34t191-9M107 246q57-29 103-18t111-2" stroke="var(--color-sky)" strokeWidth="4" />
                    <path data-flight d="M403 111C344 37 280 32 299 62S240-15 82 68" stroke="white" strokeWidth="2" strokeDasharray="5 7" />
                    <g data-plane transform="translate(82 68) rotate(-24)">
                      <path d="M-34 0Q-31-5-20-5L-9-5 10-29H17L9-5 26-4 33-13H37L34 0 37 13H33L26 4 9 5 17 29H10L-9 5H-20Q-31 5-34 0Z" fill="white" />
                    </g>
                  </svg>
                  <div className="space-y-3">
                    {steps.map((step, i) => (
                      <div key={step.title} data-stop={i}>
                      <details name="how-ticket" open={i===0} className="group/ticket rounded-2xl border border-white/25 open:bg-paper open:text-ocean open:[--focus:var(--color-ocean)]">
                        <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 font-kufi text-sm font-bold sm:text-base [&::-webkit-details-marker]:hidden">
                          <span className="font-plex text-lg">0{i+1}</span>{step.title}
                          <svg aria-hidden="true" viewBox="0 0 20 20" className="ms-auto size-5" stroke="currentColor" strokeWidth="2"><path d="M3 10h14"/><path className="group-open/ticket:hidden" d="M10 3v14"/></svg>
                        </summary>
                        <div className="animate-fade px-5 pb-5">
                          <div className="mb-4 flex gap-1.5" aria-hidden="true">{steps.map((s,j) => <span key={s.title} className={`h-1 flex-1 rounded-full ${j<=i ? 'bg-ocean' : 'bg-sand'}`} />)}</div>
                          <p className="text-lg text-charcoal">{step.text}</p>
                          <div className="relative mt-5 flex justify-center border-t-2 border-dashed border-sand pt-4 before:absolute before:-start-8 before:-top-3 before:size-6 before:rounded-full before:bg-ocean after:absolute after:-end-8 after:-top-3 after:size-6 after:rounded-full after:bg-ocean">
                            {i===3 ? contact : <button type="button" className="press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-ocean font-kufi text-sm font-bold text-white hover:bg-ocean-deep" onClick={(event) => {
                              const next = event.currentTarget.closest('[data-stop]')?.nextElementSibling?.querySelector('details')
                              if (next instanceof HTMLDetailsElement) {
                                next.open = true
                                next.querySelector('summary')?.focus()
                              }
                            }}>الخطوة التالية <Arrow /></button>}
                          </div>
                        </div>
                      </details>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 text-center"><DemoTag>رحلة مقترحة للزائر، قيد التأكيد</DemoTag></div>
              </div>
            )
          })()}
        </section>

        <ClosingCard />
      {/* ── One-hand mobile action ── */}
      {compare.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-charcoal/10 bg-paper/95 p-3 backdrop-blur md:hidden">
          <a href="#compare" className="press animate-fade flex min-h-13 flex-1 items-center justify-center rounded-xl border-2 border-ocean px-4 font-kufi text-sm font-bold text-ocean">
            المقارنة ({compare.length})
          </a>
        </div>
      )}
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
  const trigger = useRef<HTMLButtonElement>(null)
  const closePreview = () => {
    onToggleDetails()
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  const href = `/trips/${t.slug}`
  const morphing = useViewTransitionState(href)
  return (
    <article
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-[box-shadow,transform] duration-300 hover:shadow-[0_22px_44px_-28px_rgba(32,41,44,0.45)] motion-safe:hover:-translate-y-1 ${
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
        <div className="mt-auto flex gap-2 pt-6">
          <button
            type="button"
            aria-expanded={expanded}
            ref={trigger}
            aria-haspopup="dialog"
            onClick={onToggleDetails}
            className="press min-h-12 flex-1 rounded-xl bg-ocean px-4 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep"
          >
            خط السير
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
      {expanded && <TripPreview trip={t} close={closePreview} />}
    </article>
  )
}
