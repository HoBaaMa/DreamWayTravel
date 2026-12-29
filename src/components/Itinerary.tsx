import { useEffect, useState } from 'react'
import { tr } from '../i18n/locale'
import type { ItineraryDay } from '../data/packages'

/** Day-by-day accordion. The first day starts open; visitors can expand or collapse all. */
export default function Itinerary({ days, idPrefix, focus, onDay }: { days: ItineraryDay[]; idPrefix: string; focus?: { day: number }; onDay?: (day: number) => void }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))
  useEffect(() => {
    if (focus) setOpen(new Set([focus.day]))
  }, [focus])
  const allOpen = open.size === days.length
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })

  return (
    <div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(days.map((_, i) => i)))}
          className="press min-h-11 rounded-xl px-3 font-kufi text-sm font-bold text-ocean underline-offset-4 hover:underline"
        >
          {allOpen ? tr('إغلاق كل الأيام', 'Collapse all days') : tr('فتح كل الأيام', 'Expand all days')}
        </button>
      </div>
      <ol data-reveal="stagger" className="mt-2 space-y-3">
        {days.map((d, i) => {
          const expanded = open.has(i)
          const panelId = `${idPrefix}-day-${i + 1}`
          return (
            <li key={i} className={`overflow-hidden rounded-3xl border-2 bg-white transition-[border-color,box-shadow] duration-[var(--dur-card)] ${expanded ? 'border-ocean/40 shadow-[0_18px_40px_-30px_rgba(40,118,156,0.6)]' : 'border-charcoal/8 hover:border-charcoal/20'}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => { if (!expanded) onDay?.(i); toggle(i) }}
                  className="flex min-h-16 w-full items-center gap-4 px-5 py-4 text-start md:px-6"
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-kufi text-sm font-bold transition-colors duration-[var(--dur-card)] ${expanded ? 'bg-ocean text-paper' : 'bg-sand text-charcoal'}`}>
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-charcoal/65">{tr('اليوم', 'Day')} {i + 1}</span>
                    <span className="block font-kufi text-lg leading-[1.5] font-bold">{d.title}</span>
                  </span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} className={`h-5 w-5 shrink-0 text-charcoal/60 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}>
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </h3>
              {/* Height animates via grid rows; collapsed content is inert so it can't be focused. */}
              <div
                id={panelId}
                inert={!expanded}
                className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div
                    className={`grid gap-5 border-t border-charcoal/8 px-5 py-5 transition-[opacity,translate] duration-500 ease-[var(--ease-out)] md:grid-cols-[1fr_16rem] md:px-6 ${
                      expanded ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                    }`}
                  >
                    <div>
                      <p className="leading-[1.85] text-charcoal/85">{d.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {d.activities.map((a) => (
                          <li key={a} className="rounded-full bg-sky/25 px-3 py-1.5 text-sm font-medium">
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {d.image && <img src={d.image.src} alt={d.image.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover" />}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
