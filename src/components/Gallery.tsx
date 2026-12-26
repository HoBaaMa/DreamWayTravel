import { useEffect, useRef, useState } from 'react'
import type { PackageImage } from '../data/packages'
import { trapFocus } from './CompareTray'
import { Chevron, CrossIcon } from './ui'

/** Responsive image grid with an accessible lightbox (Escape, arrow keys, focus trap). */
export default function Gallery({ images, title }: { images: PackageImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  const count = images.length
  const go = (step: number) => setIndex((i) => (i === null ? i : (i + step + count) % count))

  useEffect(() => {
    if (index === null) return
    const opener = triggers.current[index]
    closeRef.current?.focus()
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      // RTL: the next image sits to the left.
      if (e.key === 'ArrowLeft') go(1)
      if (e.key === 'ArrowRight') go(-1)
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

  return (
    <>
      <ul className={`grid gap-3 ${layout}`}>
        {images.map((im, i) => (
          <li key={im.src + i} className={count >= 3 && i === 0 ? 'col-span-2 md:row-span-2' : ''}>
            <button
              ref={(el) => {
                triggers.current[i] = el
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group block h-full w-full overflow-hidden rounded-3xl"
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${count >= 3 && i === 0 ? 'aspect-[4/3] md:aspect-auto' : count === 1 ? 'aspect-[21/9]' : 'aspect-[4/3]'}`}
              />
              <span className="sr-only">
                عرض الصورة {i + 1} من {count} بحجم كبير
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
          aria-label={`معرض صور ${title}`}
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
              <span className="sr-only">إغلاق المعرض</span>
            </button>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-4 md:px-24">
            <img key={index} src={images[index].src} alt={images[index].alt} className="animate-fade max-h-full max-w-full rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center text-sm text-paper/80">{images[index].alt}</figcaption>
          </figure>
          {count > 1 && (
            <div className="flex justify-center gap-3 p-4 md:pointer-events-none md:absolute md:inset-x-6 md:top-1/2 md:-translate-y-1/2 md:justify-between md:p-0">
              <button type="button" onClick={() => go(-1)} className="press pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-paper/10 hover:bg-paper/20">
                <Chevron className="h-5 w-5 rotate-180" />
                <span className="sr-only">الصورة السابقة</span>
              </button>
              <button type="button" onClick={() => go(1)} className="press pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-paper text-charcoal hover:bg-sky">
                <Chevron className="h-5 w-5" />
                <span className="sr-only">الصورة التالية</span>
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
