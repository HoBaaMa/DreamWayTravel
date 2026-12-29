import Select from '../components/Select'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import CompareTray, { trapFocus } from '../components/CompareTray'
import { ActiveFilters, ChoiceChip, EmptyResults, SearchField, useFilterParams } from '../components/filters'
import PackageCard from '../components/PackageCard'
import { Arrow, CrossIcon, DemoNotice, Eyebrow, FilterIcon, HeroLines, delay, useDocumentTitle } from '../components/ui'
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
import { tr } from '../i18n/locale'
import { stopName } from '../data/en/stops'

const sorts = [
  { id: 'recommended', get label() { return tr('المقترح', 'Recommended') } },
  { id: 'price-asc', get label() { return tr('السعر: الأقل أولًا', 'Price: low to high') } },
  { id: 'price-desc', get label() { return tr('السعر: الأعلى أولًا', 'Price: high to low') } },
  { id: 'days-asc', get label() { return tr('المدة: الأقصر أولًا', 'Length: shortest first') } },
  { id: 'days-desc', get label() { return tr('المدة: الأطول أولًا', 'Length: longest first') } },
] as const

const filterKeys = ['q', 'dest', 'type', 'dur', 'price'] as const
type FilterKey = (typeof filterKeys)[number]

const sorters: Record<string, (a: TravelPackage, b: TravelPackage) => number> = {
  recommended: (a, b) => Number(!!b.featured) - Number(!!a.featured) || packages.indexOf(a) - packages.indexOf(b),
  'price-asc': (a, b) => a.samplePrice - b.samplePrice,
  'price-desc': (a, b) => b.samplePrice - a.samplePrice,
  'days-asc': (a, b) => a.days - b.days || a.samplePrice - b.samplePrice,
  'days-desc': (a, b) => b.days - a.days || a.samplePrice - b.samplePrice,
}

export default function TripsPage() {
  useDocumentTitle(tr('الرحلات والباقات', 'Trips & packages'))
  const { params, values: f, set: setParam, reset: resetFilters } = useFilterParams(filterKeys, ['sort'])
  const [sheetOpen, setSheetOpen] = useState(false)
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const sort = sorts.some((s) => s.id === params.get('sort')) ? params.get('sort')! : 'recommended'
  const set = (key: FilterKey | 'sort', value: string) => setParam(key, key === 'sort' && value === 'recommended' ? '' : value)

  const results = useMemo(() => {
    const q = normalizeArabic(f.q)
    const dur = durationBuckets.find((b) => b.id === f.dur)
    const price = priceBuckets.find((b) => b.id === f.price)
    return packages
      .filter((p) => {
        if (q && !normalizeArabic(`${p.title} ${p.destination.name} ${p.destination.country} ${p.route.join(' ')} ${p.route.map(stopName).join(' ')}`).includes(q)) return false
        if (f.dest && p.destination.id !== f.dest) return false
        if (f.type && p.type !== f.type) return false
        if (dur && (p.days < dur.min || p.days > dur.max)) return false
        if (price && (p.samplePrice < price.min || p.samplePrice > price.max)) return false
        return true
      })
      .sort(sorters[sort])
  }, [f.q, f.dest, f.type, f.dur, f.price, sort])

  const chips = [
    f.q && { key: 'q' as const, label: tr(`بحث: ${f.q}`, `Search: ${f.q}`) },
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
            <Eyebrow>{tr('الرحلات والباقات', 'Trips & packages')}</Eyebrow>
            <h1 id="trips-page-title" className="mt-5 font-kufi text-[clamp(2.1rem,5.5vw,3.25rem)] leading-[1.45] font-bold [text-wrap:balance] lg:text-[clamp(2.4rem,3.6vw,3.6rem)]">
              <HeroLines lines={[tr('باقات واضحة التفاصيل،', 'Packages with clear details,'), <span className="text-ocean">{tr('من أول نظرة.', 'at first glance.')}</span>]} />
            </h1>
            <p className="hero-in mt-5 max-w-xl text-lg leading-[1.85] text-charcoal/80" style={delay(420)}>
              {tr('رحلات داخل مصر وخارجها، بمسارها ومدتها ونوعها قدامك. دوّر وصفّي ورتّب، وقارن بين لحد 4 باقات قبل ما تقرّر.', 'Trips in Egypt and abroad, with the route, length and type in front of you. Search, filter and sort, then compare up to 4 packages before you decide.')}
            </p>
            <div className="hero-in mt-8 flex flex-wrap items-center gap-4" style={delay(560)}>
              <a href="#results" className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper hover:bg-ocean-deep">
                {tr('تصفّح الباقات', 'Browse packages')}
                <Arrow />
              </a>
              <span className="text-sm text-charcoal/70">{tr(`${packagesLabel(packages.length)} للعرض`, `${packagesLabel(packages.length)} to explore`)}</span>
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
            {tr('نتائج الباقات', 'Package results')}
          </h2>
          <div className="rounded-3xl border border-charcoal/8 bg-white p-4 shadow-[0_16px_40px_-32px_rgba(32,41,44,0.5)] md:p-6">
            <div className="flex flex-col gap-3 md:flex-row">
              <SearchField label={tr('ابحث باسم الباقة أو الوجهة', 'Search by package or destination')} value={f.q} onChange={(v) => set('q', v)} placeholder={tr('ابحث باسم الباقة أو الوجهة، مثلًا: سيوة', 'Search by package or destination, e.g. Siwa')} />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  aria-haspopup="dialog"
                  className="press inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-charcoal/12 px-4 font-kufi text-sm font-bold md:hidden"
                >
                  <FilterIcon />
                  {tr('تصفية', 'Filters')}
                  {panelFilterCount > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ocean px-1.5 text-xs text-paper">{panelFilterCount}</span>}
                </button>
                <Select label={tr('ترتيب حسب', 'Sort by')} value={sort} onChange={(v) => set('sort', v)} className="flex-1 md:w-60 md:flex-none">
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

          <ActiveFilters summary={packagesLabel(results.length)} chips={chips} onRemove={(k) => set(k as FilterKey, '')} onReset={resetFilters} />

          {results.length > 0 ? (
            <ul key={`${f.q}|${f.dest}|${f.type}|${f.dur}|${f.price}|${sort}`} className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <li key={p.slug} className="card-in flex" style={{ '--i': i } as CSSProperties}>
                  <PackageCard pkg={p} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyResults title={tr('مفيش باقات بالاختيارات دي', 'No packages match these choices')} text={tr('جرّب تشيل فلتر أو اتنين، أو ابحث باسم وجهة تانية.', 'Try removing a filter or two, or search for another destination.')} onReset={resetFilters} />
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
        <Select label={tr('الوجهة', 'Destination')} value={f.dest} onChange={(v) => set('dest', v)}>
          <option value="">{tr('كل الوجهات', 'All destinations')}</option>
          <optgroup label={tr('داخل مصر', 'In Egypt')}>
            {packageDestinations.filter((d) => d.scope === 'in').map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </optgroup>
          <optgroup label={tr('خارج مصر', 'Abroad')}>
            {packageDestinations.filter((d) => d.scope === 'out').map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </optgroup>
        </Select>
        <Select label={tr('المدة', 'Length')} value={f.dur} onChange={(v) => set('dur', v)}>
          <option value="">{tr('أي مدة', 'Any length')}</option>
          {durationBuckets.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </Select>
        <Select label={tr('السعر التجريبي للفرد', 'Sample price per person')} value={f.price} onChange={(v) => set('price', v)}>
          <option value="">{tr('أي سعر', 'Any price')}</option>
          {priceBuckets.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </Select>
      </div>
      <fieldset>
        <legend className="mb-2 text-xs font-medium text-charcoal/70">{tr('نوع الرحلة', 'Trip type')}</legend>
        <div className="flex flex-wrap gap-2">
          {[{ id: '', label: tr('الكل', 'All') }, ...tripTypes].map((t) => (
            <ChoiceChip key={t.id || 'all'} pressed={f.type === t.id} onClick={() => set('type', t.id)}>
              {t.label}
            </ChoiceChip>
          ))}
        </div>
      </fieldset>
    </div>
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
            {tr('تصفية الباقات', 'Filter packages')}
          </h2>
          <button ref={closeRef} type="button" onClick={onClose} className="press grid h-11 w-11 place-items-center rounded-xl hover:bg-charcoal/5">
            <CrossIcon />
            <span className="sr-only">{tr('إغلاق', 'Close')}</span>
          </button>
        </div>
        <FilterFields f={f} set={set} />
        <div className="sticky bottom-0 -mx-5 mt-6 flex gap-3 border-t border-charcoal/10 bg-paper px-5 pt-4 pb-1">
          <button type="button" onClick={onReset} className="press min-h-12 rounded-xl px-4 font-kufi text-sm font-bold text-ocean">
            {tr('مسح', 'Clear')}
          </button>
          <button type="button" onClick={onClose} className="press min-h-12 flex-1 rounded-xl bg-ocean font-kufi text-base font-bold text-paper">
            {count === 0 ? tr('مفيش نتائج مطابقة', 'No matching results') : tr(`اعرض ${packagesLabel(count)}`, `Show ${packagesLabel(count)}`)}
          </button>
        </div>
      </div>
    </div>
  )
}
