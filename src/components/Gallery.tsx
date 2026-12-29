import { useEffect, useRef, useState } from 'react'
import { tr } from '../i18n/locale'
import type { PackageImage } from '../data/packages'
import { trapFocus } from './CompareTray'
import { Chevron, CrossIcon } from './ui'

/** Responsive image grid with an accessible lightbox (Escape, arrow keys, focus trap). */
export default function Gallery({ images, title }: { images: PackageImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const [dir, setDir] = useState<1 | -1>(1)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  const count = images.length
  const go = (step: 1 | -1) => {
    setDir(step)
    setIndex((i) => (i === null ? i : (i + step + count) % count))
  }

  useEffect(() => {
    if (index === null) return
    const opener = triggers.current[index]
    closeRef.current?.focus()
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      // The next image sits in the reading direction: left in RTL, right in LTR.
      const forward = document.documentElement.dir === 'ltr' ? 'ArrowRight' : 'ArrowLeft'
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') go(e.key === forward ? 1 : -1)
      if (e.key === 'Tab' && dialogRef.current) trapFocus(e, dialogRef.current)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      html.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      opener?.focus()
    }
    // Re-binding on index change is unnecessary; go() uses the functional updater.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index === null])

  const layout = count === 1 ? 'grid-cols-1' : count === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4 md:grid-rows-2'
  // With four images the last one spans the remaining two cells so the grid has no gap.
  const spanFor = (i: number) =>
    count >= 3 && i === 0 ? 'col-span-2 md:row-span-2' : (count === 4 && i === 3) ? 'col-span-2' : count === 3 ? 'md:col-span-2' : ''

  return (
    <>
      <ul data-reveal="stagger" className={`grid gap-3 ${layout}`}>
        {images.map((im, i) => (
          <li key={im.src + i} className={spanFor(i)}>
            <button
              ref={(el) => {
                triggers.current[i] = el
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block h-full w-full overflow-hidden rounded-3xl"
            >
              <span aria-hidden="true" className="absolute inset-0 z-10 grid place-items-center bg-charcoal/0 text-paper opacity-0 transition-[opacity,background-color] duration-[var(--dur-card)] group-hover:bg-charcoal/25 group-hover:opacity-100 group-focus-visible:bg-charcoal/25 group-focus-visible:opacity-100">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-10 w-10 scale-75 transition-transform duration-[var(--dur-card)] group-hover:scale-100">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition-[scale] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06] ${count >= 3 && i === 0 ? 'aspect-[4/3] md:aspect-auto' : count === 1 ? 'aspect-[21/9]' : 'aspect-[4/3]'}`}
              />
              <span className="sr-only">
                {tr(`عرض الصورة ${i + 1} من ${count} بحجم كبير`, `View image ${i + 1} of ${count} full size`)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {index !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={tr(`معرض صور ${title}`, `${title} photo gallery`)}
          className="animate-fade fixed inset-0 z-50 flex flex-col bg-charcoal/95 text-paper [--focus:#F8F8F5]"
        >
          <div className="flex items-center justify-between gap-4 p-4 md:p-6">
            <p className="text-sm" aria-live="polite">
              <bdi dir="ltr">
                {index + 1} / {count}
              </bdi>
              <span className="sr-only">: {images[index].alt}</span>
            </p>
            <button ref={closeRef} type="button" onClick={() => setIndex(null)} className="press grid h-12 w-12 place-items-center rounded-full bg-paper/10 hover:bg-paper/20">
              <CrossIcon />
              <span className="sr-only">{tr('إغلاق المعرض', 'Close gallery')}</span>
            </button>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-4 md:px-24">
            <img
              key={index}
              src={images[index].src}
              alt={images[index].alt}
              style={{ animation: `${dir === 1 ? 'slide-from-fwd' : 'slide-from-back'} 420ms var(--ease-out) both` }}
              className="max-h-full max-w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-paper/80">{images[index].alt}</figcaption>
          </figure>
          {count > 1 && (
            <div className="flex justify-center gap-3 p-4 md:pointer-events-none md:absolute md:inset-x-6 md:top-1/2 md:-translate-y-1/2 md:justify-between md:p-0">
              <button type="button" onClick={() => go(-1)} className="press pointer-events-auto grid h-12 w-12 hover:scale-105 place-items-center rounded-full bg-paper/10 hover:bg-paper/20">
                <Chevron className="h-5 w-5 rotate-180" />
                <span className="sr-only">{tr('الصورة السابقة', 'Previous image')}</span>
              </button>
              <button type="button" onClick={() => go(1)} className="press pointer-events-auto grid h-12 w-12 hover:scale-105 place-items-center rounded-full bg-paper text-charcoal hover:bg-sky">
                <Chevron className="h-5 w-5" />
                <span className="sr-only">{tr('الصورة التالية', 'Next image')}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
