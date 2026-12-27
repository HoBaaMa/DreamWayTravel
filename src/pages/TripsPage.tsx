import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import CompareTray, { trapFocus } from '../components/CompareTray'
import PackageCard from '../components/PackageCard'
import { Arrow, CrossIcon, DemoNotice, Eyebrow, FilterIcon, HeroLines, SearchIcon, delay, useDocumentTitle } from '../components/ui'
import {
  durationBuckets,
  normalizeArabic,
  packageDestinations,
  packages,
  packagesLabel,
  priceBuckets,
  tripTypes,
  typeLabel,
  type TravelPackage,
} from '../data/packages'

const sorts = [
  { id: 'recommended', label: 'المقترح' },
  { id: 'price-asc', label: 'السعر: الأقل أولًا' },
  { id: 'price-desc', label: 'السعر: الأعلى أولًا' },
  { id: 'days-asc', label: 'المدة: الأقصر أولًا' },
  { id: 'days-desc', label: 'المدة: الأطول أولًا' },
] as const

type FilterKey = 'q' | 'dest' | 'type' | 'dur' | 'price'

const sorters: Record<string, (a: TravelPackage, b: TravelPackage) => number> = {
  recommended: (a, b) => Number(!!b.featured) - Number(!!a.featured) || packages.indexOf(a) - packages.indexOf(b),
  'price-asc': (a, b) => a.samplePrice - b.samplePrice,
  'price-desc': (a, b) => b.samplePrice - a.samplePrice,
  'days-asc': (a, b) => a.days - b.days || a.samplePrice - b.samplePrice,
  'days-desc': (a, b) => b.days - a.days || a.samplePrice - b.samplePrice,
}

export default function TripsPage() {
  useDocumentTitle('الرحلات والباقات')
  const [params, setParams] = useSearchParams()
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  // Filters live in the URL so results are shareable and survive back/forward navigation.
  const f = {
    q: params.get('q') ?? '',
    dest: params.get('dest') ?? '',
    type: params.get('type') ?? '',
    dur: params.get('dur') ?? '',
    price: params.get('price') ?? '',
  }
  const sort = sorts.some((s) => s.id === params.get('sort')) ? params.get('sort')! : 'recommended'

  const set = (key: FilterKey | 'sort', value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value && !(key === 'sort' && value === 'recommended')) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  const resetFilters = () =>
    setParams(
      (prev) => {
        const next = new URLSearchParams()
        if (prev.get('sort')) next.set('sort', prev.get('sort')!)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const results = useMemo(() => {
    const q = normalizeArabic(f.q)
    const dur = durationBuckets.find((b) => b.id === f.dur)
    const price = priceBuckets.find((b) => b.id === f.price)
    return packages
      .filter((p) => {
        if (q && !normalizeArabic(`${p.title} ${p.destination.name} ${p.destination.country} ${p.route.join(' ')}`).includes(q)) return false
        if (f.dest && p.destination.id !== f.dest) return false
        if (f.type && p.type !== f.type) return false
        if (dur && (p.days < dur.min || p.days > dur.max)) return false
        if (price && (p.samplePrice < price.min || p.samplePrice > price.max)) return false
        return true
      })
      .sort(sorters[sort])
  }, [f.q, f.dest, f.type, f.dur, f.price, sort])

  const chips: { key: FilterKey; label: string }[] = [
    f.q && { key: 'q' as const, label: `بحث: ${f.q}` },
    f.dest && { key: 'dest' as const, label: packageDestinations.find((d) => d.id === f.dest)?.name ?? f.dest },
    f.type && tripTypes.some((t) => t.id === f.type) && { key: 'type' as const, label: typeLabel(f.type as TravelPackage['type']) },
    f.dur && { key: 'dur' as const, label: durationBuckets.find((b) => b.id === f.dur)?.label ?? f.dur },
    f.price && { key: 'price' as const, label: priceBuckets.find((b) => b.id === f.price)?.label ?? f.price },
  ].filter(Boolean) as { key: FilterKey; label: string }[]
  const panelFilterCount = chips.filter((c) => c.key !== 'q').length

  return (
    <div className="pb-28">
      {/* ── Intro ── */}
      <section className="px-4 pt-10 pb-14 md:px-8 md:pt-14" aria-labelledby="trips-page-title">
        <div className="mx-auto grid max-w-[88rem] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Eyebrow>الرحلات والباقات</Eyebrow>
            <h1 id="trips-page-title" className="mt-5 font-kufi text-[clamp(2.1rem,5.5vw,3.25rem)] leading-[1.45] font-bold [text-wrap:balance] lg:text-[clamp(2.4rem,3.6vw,3.6rem)]">
              <HeroLines lines={['باقات واضحة التفاصيل،', <span className="text-ocean">من أول نظرة.</span>]} />
            </h1>
            <p className="hero-in mt-5 max-w-xl text-lg leading-[1.85] text-charcoal/80" style={delay(420)}>
              رحلات داخل مصر وخارجها، بمسارها ومدتها ونوعها قدامك. دوّر وصفّي ورتّب، وقارن بين لحد 4 باقات قبل ما تقرّر.
            </p>
            <div className="hero-in mt-8 flex flex-wrap items-center gap-4" style={delay(560)}>
              <a href="#results" className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper hover:bg-ocean-deep">
                تصفّح الباقات
                <Arrow />
              </a>
              <span className="text-sm text-charcoal/70">{packagesLabel(packages.length)} للعرض</span>
            </div>
            <div className="hero-in mt-8 max-w-xl" style={delay(680)}>
              <DemoNotice />
            </div>
          </div>
          <div className="grid h-[320px] grid-cols-5 grid-rows-2 gap-3 sm:h-[420px] lg:h-[500px]" aria-hidden="true">
            {[
              ['/images/p-cappadocia.webp', 'col-span-3 row-span-2', 'hero-clip', 80],
              ['/images/p-sharm-boat.webp', 'col-span-2', 'hero-clip-start', 260],
              ['/images/p-karnak.webp', 'col-span-2', 'hero-clip-start', 400],
            ].map(([src, span, clip, d], i) => (
              <div key={src as string} className={`${span} ${clip} overflow-hidden rounded-3xl`} style={delay(d as number)}>
                <img
                  src={src as string}
                  alt=""
                  data-parallax={i === 0 ? '0.06' : undefined}
                  className={`hero-settle h-full w-full object-cover ${i === 0 ? 'hero-drift scale-[1.08]' : ''}`}
                  style={delay((d as number) + 60)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filters + results ── */}
      <section id="results" className="scroll-mt-24 px-4 md:px-8" aria-labelledby="results-title">
        <div className="mx-auto max-w-[88rem]">
          <h2 id="results-title" className="sr-only">
            نتائج الباقات
          </h2>
          <div className="rounded-3xl border border-charcoal/8 bg-white p-4 shadow-[0_16px_40px_-32px_rgba(32,41,44,0.5)] md:p-6">
            <div className="flex flex-col gap-3 md:flex-row">
              <label className="group/search relative flex-1">
                <span className="sr-only">ابحث باسم الباقة أو الوجهة</span>
                <SearchIcon className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/50 transition-[color,scale] duration-[var(--dur-micro)] group-focus-within/search:scale-110 group-focus-within/search:text-ocean" />
                <input
                  type="search"
                  value={f.q}
                  onChange={(e) => set('q', e.target.value)}
                  placeholder="ابحث باسم الباقة أو الوجهة، مثلًا: سيوة"
                  className="min-h-12 w-full rounded-xl border-2 border-charcoal/12 bg-paper ps-12 pe-4 text-base transition-[border-color,box-shadow] duration-[var(--dur-micro)] placeholder:text-charcoal/50 focus:border-ocean focus:shadow-[0_0_0_4px_rgba(40,118,156,0.15)] focus:outline-none"
                />
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  aria-haspopup="dialog"
                  className="press inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-charcoal/12 px-4 font-kufi text-sm font-bold md:hidden"
                >
                  <FilterIcon />
                  تصفية
                  {panelFilterCount > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ocean px-1.5 text-xs text-paper">{panelFilterCount}</span>}
                </button>
                <Select label="ترتيب حسب" value={sort} onChange={(v) => set('sort', v)} className="flex-1 md:w-60 md:flex-none">
                  {sorts.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
            <div className="mt-4 hidden md:block">
              <FilterFields f={f} set={set} />
            </div>
          </div>

          {/* Active filters + count */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <p className="me-2 font-kufi text-base font-bold" aria-live="polite" aria-atomic="true">
              {packagesLabel(results.length)}
              {chips.length > 0 && <span className="font-plex text-sm font-normal text-charcoal/65"> مطابقة للتصفية</span>}
            </p>
            {chips.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => set(c.key, '')}
                className="press animate-pop inline-flex min-h-10 items-center gap-2 rounded-full bg-sky/30 ps-4 pe-2 text-sm font-medium hover:bg-sky/50"
              >
                {c.label}
                <span className="grid h-6 w-6 place-items-center rounded-full bg-paper">
                  <CrossIcon className="h-3.5 w-3.5" />
                </span>
                <span className="sr-only">إزالة الفلتر</span>
              </button>
            ))}
            {chips.length > 0 && (
              <button type="button" onClick={resetFilters} className="press min-h-10 rounded-xl px-3 font-kufi text-sm font-bold text-ocean underline-offset-4 hover:underline">
                مسح كل الفلاتر
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ul key={`${f.q}|${f.dest}|${f.type}|${f.dur}|${f.price}|${sort}`} className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <li key={p.slug} className="card-in flex" style={{ '--i': i } as CSSProperties}>
                  <PackageCard pkg={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="animate-rise mt-6 rounded-3xl border-2 border-dashed border-charcoal/15 px-6 py-16 text-center">
              <p className="font-kufi text-2xl font-bold">مفيش باقات بالاختيارات دي</p>
              <p className="mx-auto mt-3 max-w-md leading-[1.8] text-charcoal/70">جرّب تشيل فلتر أو اتنين، أو ابحث باسم وجهة تانية.</p>
              <button type="button" onClick={resetFilters} className="press mt-6 inline-flex min-h-12 items-center rounded-xl bg-ocean px-6 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep">
                مسح كل الفلاتر
              </button>
            </div>
          )}
        </div>
      </section>

      {sheetOpen && <FilterSheet f={f} set={set} count={results.length} onReset={resetFilters} onClose={closeSheet} />}
      <CompareTray />
    </div>
  )
}

type Filters = Record<FilterKey, string>
type Setter = (key: FilterKey | 'sort', value: string) => void

function FilterFields({ f, set }: { f: Filters; set: Setter }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <Select label="الوجهة" value={f.dest} onChange={(v) => set('dest', v)}>
          <option value="">كل الوجهات</option>
          <optgroup label="داخل مصر">
            {packageDestinations.filter((d) => d.scope === 'in').map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="خارج مصر">
            {packageDestinations.filter((d) => d.scope === 'out').map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </optgroup>
        </Select>
        <Select label="المدة" value={f.dur} onChange={(v) => set('dur', v)}>
          <option value="">أي مدة</option>
          {durationBuckets.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </Select>
        <Select label="السعر التجريبي للفرد" value={f.price} onChange={(v) => set('price', v)}>
          <option value="">أي سعر</option>
          {priceBuckets.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </Select>
      </div>
      <fieldset>
        <legend className="mb-2 text-xs font-medium text-charcoal/70">نوع الرحلة</legend>
        <div className="flex flex-wrap gap-2">
          {[{ id: '', label: 'الكل' }, ...tripTypes].map((t) => (
            <button
              key={t.id || 'all'}
              type="button"
              aria-pressed={f.type === t.id}
              onClick={() => set('type', t.id)}
              className={`press min-h-11 rounded-full border-2 px-4 font-kufi text-sm font-bold ${
                f.type === t.id ? 'border-ocean bg-ocean text-paper' : 'border-charcoal/12 hover:border-ocean/50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

function Select({ label, value, onChange, children, className = '' }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="peer min-h-12 w-full appearance-none rounded-xl border-2 border-charcoal/12 bg-paper ps-4 pe-10 text-sm font-medium transition-[border-color,box-shadow] duration-[var(--dur-micro)] hover:border-charcoal/25 focus:border-ocean focus:shadow-[0_0_0_4px_rgba(40,118,156,0.15)] focus:outline-none"
        >
          {children}
        </select>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/60 transition-[rotate,color] duration-[var(--dur-card)] peer-focus:rotate-180 peer-focus:text-ocean">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  )
}

function FilterSheet({ f, set, count, onReset, onClose }: { f: Filters; set: Setter; count: number; onReset: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && ref.current) trapFocus(e, ref.current)
    }
    const mq = window.matchMedia('(min-width: 768px)')
    const onWide = () => mq.matches && onClose()
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      html.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
      opener?.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end md:hidden">
      <div className="animate-fade absolute inset-0 bg-charcoal/50" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="filter-sheet-title" className="animate-rise relative max-h-[88vh] w-full overflow-y-auto rounded-t-3xl bg-paper p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="filter-sheet-title" className="font-kufi text-xl font-bold">
            تصفية الباقات
          </h2>
          <button ref={closeRef} type="button" onClick={onClose} className="press grid h-11 w-11 place-items-center rounded-xl hover:bg-charcoal/5">
            <CrossIcon />
            <span className="sr-only">إغلاق</span>
          </button>
        </div>
        <FilterFields f={f} set={set} />
        <div className="sticky bottom-0 -mx-5 mt-6 flex gap-3 border-t border-charcoal/10 bg-paper px-5 pt-4 pb-1">
          <button type="button" onClick={onReset} className="press min-h-12 rounded-xl px-4 font-kufi text-sm font-bold text-ocean">
            مسح
          </button>
          <button type="button" onClick={onClose} className="press min-h-12 flex-1 rounded-xl bg-ocean font-kufi text-base font-bold text-paper">
            {count === 0 ? 'مفيش نتائج مطابقة' : `اعرض ${packagesLabel(count)}`}
          </button>
        </div>
      </div>
    </div>
  )
}
