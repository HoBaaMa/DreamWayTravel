import PaperEdge from './PaperEdge'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from '../i18n/Link'
import { heroSlides } from '../data/heroShowcase'
import { packageDestinations } from '../data/packages'
import { prefersReducedMotion } from '../motion/motion'
import { Arrow, HeroLines, delay } from './ui'
import { tr } from '../i18n/locale'

/**
 * Full-screen cinematic hero (mobile-first). Layout follows the approved reference:
 * centred headline over full-bleed scenery, a row of destination cards bleeding off the
 * start edge with the active card largest and captioned, a planning block with the CTA,
 * and a slider progress bar. Selecting a card swaps the background scene.
 */
/** Time each destination stays on screen before the hero advances. */
const AUTO_ADVANCE_MS = 6000

export default function HeroShowcase() {
  const [active, setActive] = useState(0)
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]))
  const [videoFailed, setVideoFailed] = useState<Set<number>>(() => new Set())
  const [allowVideo, setAllowVideo] = useState(false)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [hovering, setHovering] = useState(false)
  const [focusInside, setFocusInside] = useState(false)
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const [cycle, setCycle] = useState(0) // restarts the countdown after any change
  const [announcement, setAnnouncement] = useState('') // manual picks only; auto-advance stays silent
  const rootRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const count = heroSlides.length
  const slide = heroSlides[active]
  const destinationExists = packageDestinations.some((d) => d.id === slide.destinationId)

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      setPlaying(!motion.matches)
      setAllowVideo(!motion.matches && window.matchMedia('(min-width: 768px)').matches && !conn?.saveData)
    }
    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => motion.removeEventListener('change', syncMotion)
  }, [])

  // Play an optional loop only while the hero is visible.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      const v = videoRef.current
      if (!v) return
      if (e.isIntersecting) v.play().catch(() => undefined)
      else v.pause()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [active])

  const preload = (i: number) => setLoaded((s) => (s.has(i) ? s : new Set(s).add(i)))
  const select = (i: number) => {
    preload(i)
    setActive(i)
    setCycle((c) => c + 1)
    setAnnouncement(tr(`الوجهة المختارة: ${heroSlides[i].name}. ${heroSlides[i].line}`, `Selected destination: ${heroSlides[i].name}. ${heroSlides[i].line}`))
  }
  const running = playing && !hovering && !focusInside && inView && pageVisible

  // Pause when the hero leaves the screen or the tab is hidden.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    const onVis = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  // Each new slide gets a full interval; pausing keeps whatever time is left so the
  // countdown stays in step with the progress fill.
  const remaining = useRef(AUTO_ADVANCE_MS)
  useEffect(() => {
    remaining.current = AUTO_ADVANCE_MS
  }, [active, cycle])

  // Advance to the next destination every AUTO_ADVANCE_MS while running.
  useEffect(() => {
    if (!running) return
    const next = (active + 1) % count
    preload(next) // fetch the upcoming scene ahead of the crossfade
    const startedAt = performance.now()
    const t = window.setTimeout(() => {
      setActive(next)
      setCycle((c) => c + 1)
      setAnnouncement('')
    }, remaining.current)
    return () => {
      window.clearTimeout(t)
      remaining.current = Math.max(0, remaining.current - (performance.now() - startedAt))
    }
  }, [running, active, cycle, count])
  // The active card always sits last in the row (nearest the copy), like a carousel advancing.
  const orderOf = (i: number) => (i - active - 1 + count) % count

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-title"
      aria-roledescription={tr('عرض متحرك', 'carousel')}
      className="relative isolate -mt-[74px] flex min-h-[100svh] flex-col overflow-hidden bg-charcoal pt-[74px] pb-[clamp(1.75rem,3.5vw,3.75rem)] text-paper [--focus:#F8F8F5] md:-mt-[86px] md:pt-[86px]"
    >
      {/* ── Scene ── */}
      <div className="absolute inset-0 -z-10 scale-[1.06]" data-parallax="0.05" aria-hidden="true">
        {heroSlides.map((s, i) => {
          if (!loaded.has(i)) return null
          const isActive = i === active
          return (
            <div key={s.destinationId} className={`absolute inset-0 transition-opacity duration-[1100ms] ease-[var(--ease-inout)] ${isActive ? 'opacity-100' : 'opacity-0'}`}>
              <img
                src={s.image.src}
                alt=""
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
                style={{ '--pos-m': s.image.focusMobile, '--pos-d': s.image.focusDesktop } as CSSProperties}
                className={`h-full w-full object-cover object-[var(--pos-m)] transition-[scale] duration-[2600ms] ease-[var(--ease-out)] md:object-[var(--pos-d)] ${isActive ? 'scale-100' : 'scale-[1.08]'}`}
              />
              {s.video && allowVideo && isActive && !videoFailed.has(i) && (
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full object-cover"
                  poster={s.video.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setVideoFailed((f) => new Set(f).add(i))}
                >
                  <source src={s.video.src} type={s.video.type} onError={() => setVideoFailed((f) => new Set(f).add(i))} />
                </video>
              )}
            </div>
          )
        })}
      </div>
      {/* Deep blue-teal grade like the reference, darker at top and bottom for legibility. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ocean-deep/40 mix-blend-multiply" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/85 via-charcoal/25 to-charcoal/90" />

      {/* ── Headline ── */}
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:py-10 lg:py-4 max-lg:[@media(max-height:700px)]:py-2">
        <h1
          id="hero-title"
          className="relative mx-auto max-w-4xl font-display text-[clamp(2.6rem,min(11vw,7.5svh),5.5rem)] leading-[1.25] font-bold [text-shadow:0_4px_36px_rgba(0,0,0,0.4)] max-lg:[@media(max-height:700px)]:text-[2.2rem]"
        >
          <svg aria-hidden="true" viewBox="0 0 250 124" className="pointer-events-none absolute top-[4%] start-[104%] w-[min(20vw,16rem)] overflow-visible ltr:-scale-x-100 max-sm:hidden" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M245 85C173 144 88 106 114 65C138 27 183 83 125 86Q84 88 49 42" stroke="currentColor" strokeWidth="2" strokeDasharray="5 8" />
            <g className="flight-sketch" stroke="currentColor" strokeWidth="2">
              <path d="M3 5 69 19 44 32 37 51Z" fill="var(--color-sky)" />
              <path d="M3 5 44 32 37 51 33 31Z" fill="var(--color-ocean)" />
              <path d="M3 5 33 31 37 51Z" fill="currentColor" />
            </g>
          </svg>
          <svg aria-hidden="true" viewBox="0 0 60 56" className="absolute top-[6%] end-[102%] w-[16%] text-sky ltr:-scale-x-100" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M6 24Q9 12 16 4M18 32l23-18M26 44l26-3" />
          </svg>
          <HeroLines
            lines={[
              tr('اكتشف العالم', 'Discover the world'),
              <span
                className="block font-display text-[1.12em] leading-[1.3] font-bold text-sky italic"
                // English uses an elegant serif italic for this phrase (inline so it overrides the upright Sora display rule).
                style={tr(undefined, { fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.01em' })}
              >
                {tr('بلا حــدود', 'without limits')}
              </span>,
            ]}
            start={200}
            step={150}
          />
        </h1>
        <p className="hero-in mx-auto mt-5 max-w-lg text-base leading-[1.8] text-paper/85 sm:text-lg [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-sm" style={delay(480)}>
          {tr('وجهات مختارة بعناية ورحلات بتفاصيل واضحة، كلها في مكان واحد.', 'Carefully chosen destinations and clearly detailed trips, all in one place.')}
        </p>
      </div>

      {/* ── Showcase ── */}
      <div className="mt-auto grid gap-5 pt-8 pb-6 [@media(max-height:700px)]:gap-3 [@media(max-height:700px)]:pt-4 [@media(max-height:700px)]:pb-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:items-center lg:gap-14 lg:pe-12 lg:pb-10 xl:pe-20">
        {/* Cards row: bleeds off the start edge; the active card is largest and captioned. */}
        <div className="hero-in min-w-0" style={delay(620)}>
          <ul
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
                onPointerLeave={() => setHovering(false)}
                onFocus={(e) => e.target.matches(':focus-visible') && setFocusInside(true)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocusInside(false)}
                role="group" aria-label={tr('اختار وجهة', 'Choose a destination')} className="flex items-end justify-end gap-2.5 pe-5 sm:gap-3 lg:pe-0">
            {heroSlides.map((s, i) => {
              const isActive = i === active
              return (
                <li
                  key={s.destinationId}
                  style={{ order: orderOf(i) }}
                  className={`shrink-0 transition-[width] duration-500 ease-[var(--ease-out)] ${isActive ? 'w-[44%] sm:w-[36%] lg:w-[32%]' : 'w-[19%] sm:w-[17%] lg:w-[17%]'}`}
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${s.name}: ${s.label}`}
                    onClick={() => select(i)}
                    onPointerEnter={() => preload(i)}
                    onFocus={() => preload(i)}
                    className={`press group relative block w-full overflow-hidden rounded-[1.25rem] ring-2 transition-[height,box-shadow] duration-500 ease-[var(--ease-out)] ${
                      isActive ? 'h-32 ring-paper sm:h-44 lg:h-48 [@media(max-height:700px)]:h-24' : 'h-40 ring-paper/25 hover:ring-paper/60 sm:h-56 lg:h-60 [@media(max-height:700px)]:h-28'
                    }`}
                  >
                    <img
                      src={s.image.src}
                      alt=""
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover transition-[scale] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.08]"
                    />
                    {!isActive && (
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-2 pt-10 pb-3 text-sm font-bold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:hidden">{s.name}</span>
                    )}
                  </button>
                  {isActive && (
                    <div key={`cap-${active}`} className="mt-3 pe-1" style={{ animation: 'rise 600ms var(--ease-out) both' }}>
                      <p className="font-kufi text-lg leading-[1.5] font-bold sm:text-xl">{s.name}</p>
                      <p className="mt-0.5 line-clamp-2 text-[13px] [@media(max-height:700px)]:hidden leading-[1.7] text-paper/80 sm:text-sm">{s.line}</p>
                      <Link
                        to={destinationExists ? `/trips?dest=${s.destinationId}` : '/trips'}
                        viewTransition
                        className="mt-0.5 inline-flex min-h-11 items-center gap-1.5 font-kufi text-[13px] font-bold text-sky hover:text-paper"
                      >
                        {tr(`رحلات ${s.name}`, `${s.name} trips`)}
                        <Arrow />
                      </Link>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          {/* Slider progress */}
          <div className="me-5 ms-auto mt-4 w-fit lg:me-0">
            <div aria-hidden="true" className="relative h-1 w-32 overflow-hidden rounded-full bg-paper/25 sm:w-40">
              <span
                className="absolute inset-y-0 start-0 w-1/5 overflow-hidden rounded-full bg-paper/45 transition-transform duration-500 ease-[var(--ease-out)]"
                style={{ transform: `translateX(calc(${active} * var(--fwd) * 100%))` }}
              >
                {/* Fills over the auto-advance interval; freezes while paused. */}
                <span
                  key={`${active}-${cycle}`}
                  className="absolute inset-y-0 start-0 w-full origin-right rounded-full bg-paper ltr:origin-left"
                  style={{
                    animation: `draw ${AUTO_ADVANCE_MS}ms linear both`,
                    animationPlayState: running ? 'running' : 'paused',
                  }}
                />
              </span>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </div>

        {/* Planning block */}
        <div className="hero-in flex items-center justify-between gap-4 px-5 lg:block lg:px-0" style={delay(760)}>
          <h2 className="hidden font-kufi text-2xl leading-[1.5] font-bold lg:block">{tr('خطّط لرحلتك على مزاجك', 'Plan your trip your way')}</h2>
          <div className="mt-3 hidden items-center gap-3 lg:flex">
            <div className="flex -space-x-2.5 rtl:space-x-reverse" aria-hidden="true">
              {heroSlides.map((s) => (
                <img key={s.destinationId} src={s.image.src} alt="" loading="lazy" className="h-9 w-9 rounded-full border-2 border-sand object-cover" />
              ))}
            </div>
            <span className="text-xs text-paper/75">{tr(`${count} وجهات مختارة`, `${count} hand-picked destinations`)}</span>
          </div>
          <p className="mt-4 hidden max-w-sm text-[15px] leading-[1.85] text-paper/85 lg:block">
            {tr('من شواطئ هادية لمغامرات في الصحراء ومدن مليانة حكايات. اختار وجهتك، وشوف الرحلات المقترحة بمسارها ومدتها بوضوح.', 'From calm beaches to desert adventures and cities full of stories. Pick a destination and see suggested trips with their route and length at a glance.')}
          </p>
          <a
            href="#destinations"
            className="press inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-ocean px-6 lg:mt-6 font-kufi text-sm font-bold text-paper shadow-[0_14px_34px_-14px_rgba(40,118,156,0.9)] hover:bg-ocean-deep"
          >
            {tr('استكشف الوجهات', 'Explore destinations')}
            <Arrow />
          </a>
          <p className="text-xs text-paper/60 lg:mt-3">{tr('صور توضيحية', 'Illustrative photos')}</p>
        </div>
      </div>
      <PaperEdge hero />
    </section>
  )
}
