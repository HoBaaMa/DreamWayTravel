import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { heroSlides } from '../data/heroShowcase'
import { packageDestinations } from '../data/packages'
import { prefersReducedMotion } from '../motion/motion'
import { Arrow, HeroLines, Ltr, delay } from './ui'

/**
 * Cinematic hero with an interactive destination showcase.
 * Media layers crossfade and settle; only the active (and previewed) slides load their media.
 * A slide's optional video plays on wider screens when motion is allowed and the hero is on
 * screen; the still image underneath is always the fallback.
 */
export default function HeroShowcase() {
  const [active, setActive] = useState(0)
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]))
  const [videoFailed, setVideoFailed] = useState<Set<number>>(() => new Set())
  const [allowVideo, setAllowVideo] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const slide = heroSlides[active]
  const count = heroSlides.length
  const destinationExists = packageDestinations.some((d) => d.id === slide.destinationId)

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    setAllowVideo(!prefersReducedMotion() && window.matchMedia('(min-width: 768px)').matches && !conn?.saveData)
  }, [])

  // Play the loop only while the hero is visible.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const io = new IntersectionObserver(([e]) => {
      const v = videoRef.current
      if (!v) return
      if (e.isIntersecting) v.play().catch(() => undefined)
      else v.pause()
    })
    io.observe(frame)
    return () => io.disconnect()
  }, [active])

  const preload = (i: number) => setLoaded((s) => (s.has(i) ? s : new Set(s).add(i)))
  const select = (i: number) => {
    preload(i)
    setActive(i)
    setInteracted(true)
  }

  return (
    <section className="px-4 pt-4 md:px-8" aria-labelledby="hero-title">
      <div
        ref={frameRef}
        className="hero-clip relative mx-auto flex min-h-[max(560px,calc(100svh-6rem))] max-w-[88rem] flex-col overflow-hidden rounded-[2rem] bg-charcoal text-paper [--focus:#F8F8F5] lg:min-h-[min(max(600px,calc(100svh-6rem)),860px)]"
      >
        {/* ── Media layers ── */}
        <div className="absolute inset-0 scale-[1.06]" data-parallax="0.05" aria-hidden="true">
          {heroSlides.map((s, i) => {
            if (!loaded.has(i)) return null
            const isActive = i === active
            const showVideo = s.video && allowVideo && isActive && !videoFailed.has(i)
            return (
              <div
                key={s.destinationId}
                className={`absolute inset-0 transition-opacity duration-[1100ms] ease-[var(--ease-inout)] ${isActive ? 'opacity-100' : 'opacity-0'}`}
              >
                <img
                  src={s.image.src}
                  alt=""
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                  style={{ '--pos-m': s.image.focusMobile, '--pos-d': s.image.focusDesktop } as CSSProperties}
                  className={`h-full w-full object-cover object-[var(--pos-m)] transition-[scale] duration-[2600ms] ease-[var(--ease-out)] md:object-[var(--pos-d)] ${
                    isActive ? 'scale-100' : 'scale-[1.08]'
                  }`}
                />
                {showVideo && (
                  <video
                    ref={videoRef}
                    className="absolute inset-0 h-full w-full object-cover"
                    poster={s.video!.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onError={() => setVideoFailed((f) => new Set(f).add(i))}
                  >
                    <source src={s.video!.src} type={s.video!.type} onError={() => setVideoFailed((f) => new Set(f).add(i))} />
                  </video>
                )}
              </div>
            )
          })}
        </div>
        {/* Readability: a bottom veil for the selector and a side veil behind the copy. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/15" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-l from-charcoal/75 via-charcoal/30 to-transparent md:block" />

        {/* ── Copy ── */}
        <div className="relative z-10 mt-auto px-5 pt-16 pb-6 sm:px-8 md:px-12 md:pt-20 md:pb-7 lg:px-16">
          <p key={`label-${active}`} className="flex items-center gap-2 font-kufi text-sm font-bold text-sand" style={{ animation: 'rise 600ms var(--ease-out) both' }}>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sand" />
            {slide.label}
          </p>
          <h1
            id="hero-title"
            className="mt-3 max-w-4xl font-kufi text-[clamp(1.85rem,4.4vw,3.6rem)] leading-[1.4] font-bold [text-shadow:0_2px_28px_rgba(0,0,0,0.35)] [text-wrap:balance]"
          >
            <HeroLines lines={['مش كل رحلة بتبدأ من مكان…', <span className="text-sky">بعضها بيبدأ بإحساس.</span>]} start={260} step={140} />
          </h1>
          <p
            key={`line-${active}`}
            className="hero-in mt-3 max-w-xl text-base leading-[1.8] text-paper/90 [text-shadow:0_1px_16px_rgba(0,0,0,0.4)] md:text-lg"
            style={delay(interacted ? 0 : 520)}
          >
            <span className="font-bold">{slide.name}:</span> {slide.line}
          </p>
          <div className="hero-in mt-6 flex flex-wrap items-center gap-4" style={delay(620)}>
            <Link
              to={destinationExists ? `/trips?dest=${slide.destinationId}` : '/trips'}
              viewTransition
              className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper shadow-[0_14px_34px_-14px_rgba(40,118,156,0.9)] hover:bg-ocean-deep"
            >
              استكشف رحلات {slide.name}
              <Arrow />
            </Link>
            <span className="text-xs text-paper/70">صور توضيحية</span>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {interacted ? `الوجهة المختارة: ${slide.name}. ${slide.line}` : ''}
        </p>

        {/* ── Destination selector, drawn as a route ── */}
        <div className="hero-in relative z-10 border-t border-paper/15 px-3 pt-3 pb-3 sm:px-6 md:px-10 md:pb-5" style={delay(720)}>
          <div className="mb-2 flex items-center justify-between px-2 text-xs text-paper/70">
            <span id="hero-dest-label" className="font-kufi font-bold">
              اختار وجهة
            </span>
            <Ltr className="font-medium tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </Ltr>
          </div>
          <div aria-hidden="true" className="relative mx-2 mb-3 h-0.5">
            <span className="absolute inset-0 border-t-2 border-dashed border-paper/20" />
            <span
              className="absolute start-0 top-0 h-0.5 rounded-full bg-sand transition-[width] duration-700 ease-[var(--ease-out)]"
              style={{ width: `${((active + 1) / count) * 100}%` }}
            />
          </div>
          <ul role="group" aria-labelledby="hero-dest-label" className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] md:grid md:grid-cols-5 md:overflow-visible">
            {heroSlides.map((s, i) => {
              const isActive = i === active
              return (
                <li key={s.destinationId} className="shrink-0 snap-start">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => select(i)}
                    onPointerEnter={() => preload(i)}
                    onFocus={() => preload(i)}
                    className={`press group flex min-h-14 w-full items-center gap-3 rounded-2xl p-1.5 pe-4 text-start transition-colors ${
                      isActive ? 'bg-paper/15' : 'hover:bg-paper/10'
                    }`}
                  >
                    <span className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-2 transition-[box-shadow] ${isActive ? 'ring-sand' : 'ring-paper/20'}`}>
                      <img src={s.image.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-[scale] duration-500 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0">
                      <span className={`block font-kufi text-sm font-bold whitespace-nowrap ${isActive ? 'text-paper' : 'text-paper/80'}`}>{s.name}</span>
                      <span className="hidden text-xs whitespace-nowrap text-paper/60 lg:block">{s.label.split(' · ')[1]}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
