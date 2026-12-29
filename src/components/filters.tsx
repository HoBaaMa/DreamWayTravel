import type { ReactNode } from 'react'
import { tr } from '../i18n/locale'
import { useSearchParams } from 'react-router'
import { CrossIcon, SearchIcon } from './ui'

/**
 * Shared listing filters (Trips and Destinations). Filter state lives in the URL so results are
 * shareable and survive back/forward navigation. `keep` lists params that survive a reset (e.g. sort).
 */
export function useFilterParams<K extends string>(keys: readonly K[], keep: readonly string[] = []) {
  const [params, setParams] = useSearchParams()
  const values = Object.fromEntries(keys.map((k) => [k, params.get(k) ?? ''])) as Record<K, string>
  const set = (key: string, value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  const reset = () =>
    setParams(
      (prev) => {
        const next = new URLSearchParams()
        keep.forEach((k) => prev.get(k) && next.set(k, prev.get(k)!))
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  return { params, values, set, reset }
}

export function SearchField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="group/search relative flex-1">
      <span className="sr-only">{label}</span>
      <SearchIcon className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/50 transition-[color,scale] duration-[var(--dur-micro)] group-focus-within/search:scale-110 group-focus-within/search:text-ocean" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-12 w-full rounded-xl border-2 border-charcoal/12 bg-paper ps-12 pe-4 text-base transition-[border-color,box-shadow] duration-[var(--dur-micro)] placeholder:text-charcoal/50 focus:border-ocean focus:shadow-[0_0_0_4px_rgba(40,118,156,0.15)] focus:outline-none"
      />
    </label>
  )
}

/** Pill toggle used for single-choice filter groups. */
export function ChoiceChip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`press min-h-11 rounded-full border-2 px-4 font-kufi text-sm font-bold ${pressed ? 'border-ocean bg-ocean text-paper' : 'border-charcoal/12 hover:border-ocean/50'}`}
    >
      {children}
    </button>
  )
}

export type ActiveChip = { key: string; label: string }

/** Result count (announced politely), removable chips for active filters, and "clear all". */
export function ActiveFilters({ summary, chips, onRemove, onReset }: { summary: ReactNode; chips: ActiveChip[]; onRemove: (key: string) => void; onReset: () => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      <p className="me-2 font-kufi text-base font-bold" aria-live="polite" aria-atomic="true">
        {summary}
        {chips.length > 0 && <span className="font-plex text-sm font-normal text-charcoal/65"> {tr('مطابقة للتصفية', 'match your filters')}</span>}
      </p>
      {chips.map((c) => (
        <button
          key={c.key}
          type="button"
          onClick={() => onRemove(c.key)}
          className="press animate-pop inline-flex min-h-10 items-center gap-2 rounded-full bg-sky/30 ps-4 pe-2 text-sm font-medium hover:bg-sky/50"
        >
          {c.label}
          <span className="grid h-6 w-6 place-items-center rounded-full bg-paper">
            <CrossIcon className="h-3.5 w-3.5" />
          </span>
          <span className="sr-only">{tr('إزالة الفلتر', 'Remove filter')}</span>
        </button>
      ))}
      {chips.length > 0 && (
        <button type="button" onClick={onReset} className="press min-h-10 rounded-xl px-3 font-kufi text-sm font-bold text-ocean underline-offset-4 hover:underline">
          {tr('مسح كل الفلاتر', 'Clear all filters')}
        </button>
      )}
    </div>
  )
}

export function EmptyResults({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div className="animate-rise mt-6 rounded-3xl border-2 border-dashed border-charcoal/15 px-6 py-16 text-center">
      <p className="font-kufi text-2xl font-bold">{title}</p>
      <p className="mx-auto mt-3 max-w-md leading-[1.8] text-charcoal/70">{text}</p>
      <button type="button" onClick={onReset} className="press mt-6 inline-flex min-h-12 items-center rounded-xl bg-ocean px-6 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep">
        {tr('مسح كل الفلاتر', 'Clear all filters')}
      </button>
    </div>
  )
}
