import { useMemo, type CSSProperties } from 'react'
import ClosingCard from '../components/ClosingCard'
import DestinationCard from '../components/DestinationCard'
import { ActiveFilters, ChoiceChip, EmptyResults, SearchField, useFilterParams } from '../components/filters'
import RouteLine from '../components/RouteLine'
import { Arrow, DemoTag, Eyebrow, HeroLines, delay, useDocumentTitle } from '../components/ui'
import { destinations, tripsFor } from '../data/destinations'
import { destinationFeels, feels } from '../data/landing'
import { destinationsLabel, normalizeArabic } from '../data/packages'

const filterKeys = ['q', 'scope', 'feel', 'trips'] as const
const scopes = [
  { id: '', label: 'الكل' },
  { id: 'in', label: 'داخل مصر' },
  { id: 'out', label: 'خارج مصر' },
] as const

// Everything search and filters need, computed once from the data.
const index = destinations.map((d) => {
  const trips = tripsFor(d)
  return {
    d,
    tripCount: trips.length,
    feels: destinationFeels(d),
    text: normalizeArabic([d.name, d.country, d.region, d.tagline, d.shortDescription, ...(d.highlights?.map((h) => h.title) ?? [])].join(' ')),
  }
})

/**
 * Editorial rhythm on large screens (6-column grid): every five cards form a feature card spanning
 * two rows beside two stacked cards, then a pair. The feature swaps sides each cycle. Short or
 * incomplete cycles widen their cards so the grid never leaves holes.
 */
function span(i: number, n: number) {
  const cycle = Math.floor(i / 5)
  const pos = i % 5
  const left = n - cycle * 5
  if (left === 1) return 'md:col-span-2 lg:col-span-6'
  if (pos === 0) return `md:col-span-2 lg:col-span-4 lg:row-span-2 ${cycle % 2 ? 'lg:col-start-3' : ''}`
  if (pos === 1 && left === 2) return 'md:col-span-2 lg:col-span-2 lg:row-span-2'
  if (pos === 1 || pos === 2) return 'lg:col-span-2'
  if (pos === 3 && left === 4) return 'md:col-span-2 lg:col-span-6'
  return 'lg:col-span-3'
}

export default function DestinationsPage() {
  useDocumentTitle('الوجهات', 'اكتشف وجهات DreamWay Travel داخل مصر وخارجها: من دهب وسيوة والأقصر لإسطنبول وجورجيا، وشوف الباقات التجريبية المرتبطة بكل وجهة.')
  const { values: f, set, reset } = useFilterParams(filterKeys)
  const feel = feels.find((x) => x.id === f.feel)
  const scope = scopes.find((s) => s.id && s.id === f.scope)

  const results = useMemo(() => {
    const q = normalizeArabic(f.q)
    return index.filter((x) => {
      if (q && !x.text.includes(q)) return false
      if (scope && x.d.scope !== scope.id) return false
      if (feel && !x.feels.includes(feel.id)) return false
      if (f.trips && x.tripCount === 0) return false
      return true
    })
  }, [f.q, scope, feel, f.trips])

  const chips = [
    f.q.trim() && { key: 'q', label: `بحث: ${f.q.trim()}` },
    scope && { key: 'scope', label: scope.label },
    feel && { key: 'feel', label: feel.word },
    f.trips && { key: 'trips', label: 'فيها باقات' },
  ].filter(Boolean) as { key: string; label: string }[]
  const filterKey = `${f.q}|${f.scope}|${f.feel}|${f.trips}`

  return (
    <div>
      {/* ── Intro ── */}
      <section className="px-4 pt-10 pb-14 md:px-8 md:pt-14" aria-labelledby="destinations-page-title">
        <div className="mx-auto grid max-w-[88rem] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Eyebrow>الوجهات</Eyebrow>
            <h1 id="destinations-page-title" className="mt-5 font-kufi text-[clamp(2.1rem,5.5vw,3.25rem)] leading-[1.45] font-bold [text-wrap:balance] lg:text-[clamp(2.4rem,3.6vw,3.6rem)]">
              <HeroLines lines={['كل وجهة ليها حكاية،', <span className="text-ocean">اختار حكايتك.</span>]} />
            </h1>
            <p className="hero-in mt-5 max-w-xl text-lg leading-[1.85] text-charcoal/80" style={delay(420)}>
              من شواطئ سيناء وواحات الصحراء لمدن على قارتين. اتعرّف على كل وجهة، وشوف الباقات المرتبطة بيها.
            </p>
            <div className="hero-in mt-8 flex flex-wrap items-center gap-4" style={delay(560)}>
              <a href="#results" className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper hover:bg-ocean-deep">
                تصفّح الوجهات
                <Arrow />
              </a>
              <span className="text-sm text-charcoal/70">{destinationsLabel(destinations.length)} للعرض</span>
            </div>
            <p className="hero-in mt-6 max-w-xl text-sm leading-[1.8] text-charcoal/70" style={delay(680)}>
              <DemoTag className="me-2 text-ocean-deep">محتوى توضيحي</DemoTag>
              الأوصاف والصور توضيحية لأغراض العرض، والباقات المرتبطة تجريبية.
            </p>
          </div>
          {/* A postcard route across four destinations, over a lead photo. Decorative. */}
          <div aria-hidden="true" className="relative">
            <div className="hero-clip h-[300px] overflow-hidden rounded-3xl sm:h-[400px] lg:h-[460px]" style={delay(80)}>
              <img src="/images/p-aswan-felucca.webp" alt="" className="hero-settle hero-drift h-full w-full scale-[1.08] object-cover" data-parallax="0.06" style={delay(140)} />
            </div>
            <div className="hero-in relative mx-4 -mt-24 sm:mx-12 sm:-mt-28" style={delay(620)}>
              <RouteLine stops={['سيوة', 'الأقصر', 'أسوان', 'دهب']} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Search, filters, results ── */}
      <section id="results" className="scroll-mt-24 px-4 md:px-8" aria-labelledby="results-title">
        <div className="mx-auto max-w-[88rem]">
          <h2 id="results-title" className="sr-only">
            نتائج الوجهات
          </h2>
          <div className="rounded-3xl border border-charcoal/8 bg-white p-4 shadow-[0_16px_40px_-32px_rgba(32,41,44,0.5)] md:p-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
              <SearchField label="ابحث باسم الوجهة أو البلد أو طابعها" value={f.q} onChange={(v) => set('q', v)} placeholder="ابحث باسم وجهة أو بلد، مثلًا: الأقصر" />
              <div role="group" aria-label="الاتجاه" className="inline-flex self-start rounded-full bg-paper p-1 lg:self-auto">
                {scopes.map((s) => {
                  const pressed = scope ? scope.id === s.id : !s.id
                  return (
                    <button
                      key={s.id || 'all'}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => set('scope', s.id)}
                      className={`press min-h-11 rounded-full px-5 font-kufi text-sm font-bold ${pressed ? 'bg-ocean text-paper' : 'text-charcoal/75 hover:text-charcoal'}`}
                    >
                      {s.label}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <fieldset>
                <legend className="mb-2 text-xs font-medium text-charcoal/70">الإحساس</legend>
                <div className="flex flex-wrap gap-2">
                  <ChoiceChip pressed={!feel} onClick={() => set('feel', '')}>
                    الكل
                  </ChoiceChip>
                  {feels.map((x) => (
                    <ChoiceChip key={x.id} pressed={feel?.id === x.id} onClick={() => set('feel', x.id)}>
                      {x.word}
                    </ChoiceChip>
                  ))}
                </div>
              </fieldset>
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start rounded-full border-2 border-charcoal/12 ps-3 pe-4 font-kufi text-sm font-bold has-[:checked]:border-ocean md:self-auto">
                <input type="checkbox" checked={!!f.trips} onChange={(e) => set('trips', e.target.checked ? '1' : '')} className="h-5 w-5 accent-[var(--color-ocean)]" />
                فيها باقات متاحة للعرض بس
              </label>
            </div>
          </div>

          <ActiveFilters summary={destinationsLabel(results.length)} chips={chips} onRemove={(k) => set(k, '')} onReset={reset} />

          {results.length > 0 ? (
            <ul key={filterKey} className="mt-6 grid grid-cols-1 gap-5 md:auto-rows-[19rem] md:grid-cols-2 lg:auto-rows-[17.5rem] lg:grid-cols-6 lg:[grid-auto-flow:dense]">
              {results.map((x, i) => (
                <li key={x.d.slug} className={`card-in flex ${span(i, results.length)}`} style={{ '--i': i } as CSSProperties}>
                  <DestinationCard d={x.d} tripCount={x.tripCount} feature={i % 5 === 0 && results.length - Math.floor(i / 5) * 5 > 1} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyResults title="مفيش وجهات بالاختيارات دي" text="جرّب تشيل فلتر، أو ابحث باسم بلد أو طابع زي «بحر» أو «معابد»." onReset={reset} />
          )}
        </div>
      </section>

      <ClosingCard
        artwork="tickets"
        title="لقيت الوجهة؟ شوف الرحلة."
        text="كل الباقات التجريبية في مكان واحد، بمسارها ومدتها ونوعها. صفّي وقارن قبل ما تقرّر."
        action={{ to: '/trips', label: 'تصفّح كل الباقات' }}
        secondary={{ to: '/#feel', label: 'ابدأ بإحساس' }}
      />
    </div>
  )
}
