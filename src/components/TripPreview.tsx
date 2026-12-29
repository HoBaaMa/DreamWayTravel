import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { tr } from '../i18n/locale'
import type { ItineraryDay, TravelPackage } from '../data/packages'
import { Chevron, CrossIcon } from './ui'
import { useLocale } from '../i18n/locale'

// Match days without their own photo to the stop on that day.
const dayPhotos: Record<string, string[]> = {
  "sharm-ras-mohammed": [
    "b-reef",
    "p-dahab-snorkel",
    "p-sharm-boat",
    "stop-naama",
    "b-reef",
    "stop-naama",
  ],
  "nile-luxor-to-aswan": [
    "p-karnak",
    "b-luxor",
    "stop-edfu",
    "p-aswan-felucca",
    "b-aswan",
    "p-aswan-felucca",
  ],
  "istanbul-and-cappadocia": [
    "b-istanbul",
    "b-istanbul",
    "b-istanbul",
    "p-cappadocia",
    "p-cappadocia",
    "p-cappadocia",
    "b-istanbul",
  ],
  'georgia-mountains-and-old-towns': [
    'p-tbilisi', 'p-tbilisi', 'b-georgia', 'b-georgia', 'b-georgia', 'stop-sighnaghi', 'stop-sighnaghi', 'p-tbilisi',
  ],
}

function TransportIcon({ mode }: { mode: ItineraryDay['transport'] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {mode === 'plane' ? (
        <path fill="currentColor" strokeWidth="1" d="M1 12Q2 10 5 10H9L15 2H18L15 10H20L22 7H23L22 12L23 17H22L20 14H15L18 22H15L9 14H5Q2 14 1 12Z" />
      ) : mode === 'car' ? (
        <><path d="M4 17H2v-5l4-2 3-5h8l3 6 2 2v4h-2M9 17h6M6 10h14M13 5v5"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="17.5" cy="17" r="2.5"/></>
      ) : mode === 'boat' ? (
        <path d="M5 17l-3-6 10-3 10 3-3 6M6 10V5h12v5M12 5V2M12 9v7M2 20q2 2 5 0t5 0 5 0 5 0" />
      ) : mode === 'walk' ? (
        <><circle cx="11" cy="4" r="2"/><path d="M4 13h3l3-5 6 2 2 4M11 9l2 6-5 7M13 15l4 2 2 5"/></>
      ) : (
        <><path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z"/><circle cx="12" cy="10" r="3"/></>
      )}
    </svg>
  )
}

function StoryRoute({ days, index, select }: { days: ItineraryDay[]; index: number; select: (i: number) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  // The parent opens the native dialog in its layout effect; before that it has no width.
  useEffect(() => {
    const el = track.current!
    const measure = () => setWidth(el.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Equal-length arcs keep the moving icon and the drawn stroke on the same day.
  const step = width / days.length
  const bend = Math.min(34, step * .45)
  // The journey travels in the reading direction: right → left in RTL, left → right in LTR.
  const fwd = useLocale().dir === 'rtl' ? -1 : 1
  const path = `M${fwd < 0 ? width : 0} 36` + days.map((_, i) => ` q${(fwd * step) / 2} ${i % 2 ? bend : -bend} ${fwd * step} 0`).join('')
  const progress = width ? (index + 1) / days.length : 0
  return (
    <div ref={track} className="relative mx-5 h-[72px]">
      <svg className="absolute inset-0 size-full overflow-visible" aria-hidden="true" fill="none" strokeLinecap="round">
        <path d={path} stroke="currentColor" strokeOpacity=".7" strokeWidth="2" strokeDasharray="4 7" />
        <path d={path} className="journey-progress text-accent" pathLength="1" stroke="currentColor" strokeWidth="3" strokeDasharray="1" strokeDashoffset={1 - progress} />
      </svg>
      <span className="absolute top-1/2 start-0 size-3 -translate-y-1/2 rtl:translate-x-1/2 ltr:-translate-x-1/2 rounded-full border-2 border-paper bg-ocean" />
      {days.map((day, i) => (
        <button key={i} type="button" aria-label={tr(`اليوم ${i + 1}: ${day.title}`, `Day ${i + 1}: ${day.title}`)} aria-current={index === i ? 'step' : undefined} onClick={() => select(i)} style={{insetInlineStart: `${((i + 1) / days.length) * 100}%`}} className="absolute top-1/2 grid size-10 -translate-y-1/2 rtl:translate-x-1/2 ltr:-translate-x-1/2 place-items-center rounded-full">
          <span className={`size-3 rounded-full border-2 border-paper ${i < index ? 'bg-accent' : 'bg-ocean'}`} />
        </button>
      ))}
      <span className="journey-marker pointer-events-none absolute top-0 left-0 grid size-10 place-items-center rounded-full border-2 border-paper bg-accent text-ocean-deep shadow-lg" style={{offsetPath: `path('${path}')`, offsetRotate: '0deg', offsetDistance: `${progress * 100}%`}}>
        <TransportIcon mode={days[index].transport} />
      </span>
    </div>
  )
}

export default function TripPreview({ trip, close }: { trip: TravelPackage; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef(0)
  const [index, setIndex] = useState(0)
  const count = trip.itinerary.length
  const day = trip.itinerary[index]
  const photo = dayPhotos[trip.slug]?.[index]
  const src = day.image?.src ?? (photo ? `/images/${photo}.webp` : trip.images[0].src)
  const fwd = useLocale().dir === 'rtl' ? -1 : 1
  const move = (delta: number) => setIndex(i => Math.max(0, Math.min(count - 1, i + delta)))

  useLayoutEffect(() => {
    const modal = dialog.current!
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    modal.showModal()
    return () => {
      modal.close()
      html.style.overflow = previous
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-label={tr(`خط السير: ${trip.title}`, `Itinerary: ${trip.title}`)}
      className="fixed inset-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-ocean-deep p-0 font-plex text-paper [--focus:var(--color-sky)]"
      onTouchStart={e => { start.current = e.touches[0].clientX }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - start.current
        // Swiping against the reading direction pulls the next day in.
        if (Math.abs(dx) > 55) move(Math.sign(dx) === fwd ? -1 : 1)
      }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') move(e.key === (fwd > 0 ? 'ArrowRight' : 'ArrowLeft') ? 1 : -1)
      }}
    >
      <div className="absolute inset-0 overflow-clip">
        <img key={index} src={src} alt="" className="journey-image size-full object-cover" style={{objectPosition: `${30 + (index % 3) * 20}% center`}} />
        <div className="absolute inset-0 bg-linear-to-b from-ocean-deep/80 via-ocean-deep/10 to-ocean-deep" />
        <div className="absolute inset-x-0 bottom-0 h-[min(36rem,100%)] bg-linear-to-t from-ocean-deep via-ocean-deep/85 to-transparent" />
      </div>
      <div className="journey-copy relative flex h-full touch-pan-y flex-col overflow-y-auto overscroll-contain">
        <header className="flex items-center justify-between gap-3 p-5 md:px-10 md:py-7">
          <h3 className="font-kufi text-sm font-bold leading-loose md:text-lg">{trip.title}</h3>
          <button type="button" onClick={close} aria-label={tr('إغلاق خط السير', 'Close itinerary')} className="press grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ocean hover:bg-sky"><CrossIcon /></button>
        </header>
        <div className="mx-auto mt-auto w-full max-w-4xl px-5 pb-6 md:pb-12">
          <StoryRoute days={trip.itinerary} index={index} select={setIndex} />
          <div aria-live="polite" className="mt-4 min-h-48">
            <div key={index} className="animate-fade">
              <span className="rounded-full bg-sky px-4 py-1 font-kufi text-xs font-bold text-ocean-deep">{tr(`اليوم ${index + 1} من ${count}`, `Day ${index + 1} of ${count}`)}</span>
              <h4 className="mt-4 font-kufi text-3xl leading-[1.5] font-bold md:text-5xl">{day.title}</h4>
              <p className="mt-2 text-lg leading-relaxed md:text-xl">{day.description}</p>
              <p className="mt-2 font-medium text-sand">{day.activities.join(' · ')}</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 font-kufi text-sm font-bold">
            <button type="button" disabled={!index} onClick={() => move(-1)} className="press flex min-h-12 items-center gap-2 disabled:opacity-45"><Chevron className="size-5 rotate-180" />{tr('السابق', 'Previous')}</button>
            <button type="button" onClick={() => index === count - 1 ? close() : move(1)} className="press flex min-h-12 items-center gap-3 rounded-full bg-accent px-7 text-charcoal hover:bg-paper">{index === count - 1 ? tr('رجوع', 'Back') : tr('التالي', 'Next')}<Chevron /></button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
