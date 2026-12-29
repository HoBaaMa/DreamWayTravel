import { useEffect, useRef, useState } from 'react'
import { tr } from '../i18n/locale'
import { useCompare } from '../compare/useCompare'
import { packages } from '../data/packages'
import ComparePanel from './ComparePanel'
import { CrossIcon } from './ui'

/** Floating entry point to the shared comparison on trip pages, with the panel in a dialog. */
export default function CompareTray() {
  const { ids, clear } = useCompare()
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && dialogRef.current) trapFocus(e, dialogRef.current)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      html.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      openerRef.current?.focus()
    }
  }, [open])

  if (ids.length === 0) return null
  const thumbs = ids.map((id) => packages.find((p) => p.slug === id)).filter(Boolean)

  return (
    <>
      <div className="animate-rise fixed inset-x-0 bottom-0 z-30 px-3 pb-3 md:px-8 md:pb-5">
        <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-3xl border border-charcoal/10 bg-paper/95 p-2.5 shadow-[0_18px_44px_-22px_rgba(32,41,44,0.6)] backdrop-blur">
          <div className="flex -space-x-3 ps-1 rtl:space-x-reverse" aria-hidden="true">
            {thumbs.map((p) => (
              <img key={p!.slug} src={p!.images[0].src} alt="" className="animate-pop h-10 w-10 rounded-full border-2 border-paper object-cover" />
            ))}
          </div>
          <p className="min-w-0 flex-1 text-sm font-medium" aria-live="polite">
            {tr('في المقارنة:', 'Comparing:')}{' '}
            <span key={ids.length} className="animate-bump inline-block font-bold text-ocean-deep">
              {ids.length}
            </span>
            <span className="hidden sm:inline"> {ids.length < 2 ? tr('· اختار باقة كمان', '· add one more') : ''}</span>
          </p>
          <button type="button" onClick={clear} className="press hidden min-h-11 rounded-xl px-3 text-sm font-bold underline-offset-4 hover:underline sm:inline-block">
            {tr('مسح', 'Clear')}
          </button>
          <button
            ref={openerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="press min-h-11 rounded-xl bg-ocean px-5 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep"
          >
            {ids.length < 2 ? tr('عرض المقارنة', 'View comparison') : tr('قارن الآن', 'Compare now')}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-8">
          <div className="animate-fade absolute inset-0 bg-charcoal/50" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tray-compare-title"
            className="animate-rise relative max-h-[88vh] w-full max-w-6xl overflow-y-auto rounded-t-3xl bg-paper p-5 md:rounded-3xl md:p-8"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p id="tray-compare-title" className="font-kufi text-lg font-bold">
                {tr('المقارنة', 'Comparison')}
              </p>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="press grid h-11 w-11 place-items-center rounded-xl hover:bg-charcoal/5">
                <CrossIcon />
                <span className="sr-only">{tr('إغلاق المقارنة', 'Close comparison')}</span>
              </button>
            </div>
            <ComparePanel headingId="tray-compare-heading" />
          </div>
        </div>
      )}
    </>
  )
}

/** Keeps Tab focus inside a dialog. */
export function trapFocus(e: KeyboardEvent, root: HTMLElement) {
  const focusables = [...root.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')]
  if (focusables.length === 0) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}
