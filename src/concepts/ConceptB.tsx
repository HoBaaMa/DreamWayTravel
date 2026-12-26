import { useRef, useState } from 'react'
import { Arrow, DemoTag, Ltr, MenuIcon } from './shared'
import { byId, destinations, feels, heroStops, pendingFields, trips, type FeelId, type Scope, type Trip } from './conceptB.data'

// Concept B (refined): "خطوط الطريق" — modern explorer with A's emotional entry and C's clarity.
// Provisional tokens: ink #0E1B1A · bone #F4F1EA · green #0F4C45 · signal #FF5A1F.
// Radii: cards rounded-3xl · controls rounded-xl · chips rounded-full.

const navLinks = [
  { href: '#b-feel', label: 'ابدأ بإحساس' },
  { href: '#b-dest', label: 'الوجهات' },
  { href: '#b-trips', label: 'الرحلات' },
  { href: '#b-how', label: 'إزاي بنخطّط' },
]

const scopeLabel: Record<Scope, string> = { in: 'داخل مصر', out: 'خارج مصر' }

function Eyebrow({ n, children, light = false }: { n: string; children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-kufi text-sm font-bold ${light ? 'text-[#F4F1EA]/70' : 'text-[#0E1B1A]/60'}`}>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#FF5A1F] text-xs text-[#0E1B1A]">{n}</span>
      {children}
    </p>
  )
}

function RouteLine({ stops, className = '' }: { stops: string[]; className?: string }) {
  return (
    <ol className={`flex items-start ${className}`} aria-label={`المسار: ${stops.join('، ثم ')}`}>
      {stops.map((r, i) => (
        <li key={r} className="relative flex-1 text-center text-xs font-medium">
          {i < stops.length - 1 && (
            <span aria-hidden="true" className="absolute start-1/2 top-[7px] w-full border-t-2 border-dashed border-current/30" />
          )}
          <span
            aria-hidden="true"
            className={`relative mx-auto block h-4 w-4 rounded-full border-2 border-current ${i === 0 ? 'bg-[#FF5A1F]' : 'bg-white'}`}
          />
          <span className="mt-2 block">{r}</span>
        </li>
      ))}
    </ol>
  )
}

export default function ConceptB() {
  const [path, setPath] = useState<Scope>('in')
  const [scope, setScope] = useState<Scope | 'all'>('all')
  const [feel, setFeel] = useState<FeelId>('adventure')
  const [compare, setCompare] = useState<string[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const track = useRef<HTMLDivElement>(null)

  const activeFeel = feels.find((f) => f.id === feel)!
  const shown = destinations.filter((d) => scope === 'all' || d.scope === scope)
  const compared = trips.filter((t) => compare.includes(t.id))

  const choosePath = (p: Scope) => {
    setPath(p)
    setScope(p) // the hero choice carries into destination browsing
  }

  const toggleCompare = (id: string) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  // Scroll in reading direction: in RTL, "forward" is negative x.
  const scrollTrack = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const rtl = getComputedStyle(el).direction === 'rtl'
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#F4F1EA] pb-24 font-plex text-[#0E1B1A] md:pb-0">
      {/* ── Navigation ── */}
      <header className="px-4 pt-4 md:px-8">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-3xl bg-[#0E1B1A] px-5 py-3 text-[#F4F1EA] md:px-7">
          <a href="#b" className="font-kufi text-lg font-extrabold md:text-xl" aria-label="DreamWay Travel — الصفحة الرئيسية">
            <Ltr>
              DreamWay<span className="text-[#FF5A1F]">.</span>
              <span className="ms-1 font-medium opacity-70">Travel</span>
            </Ltr>
          </a>
          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 text-sm lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="opacity-80 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs opacity-60 xl:inline" title="النسخة الإنجليزية في مرحلة لاحقة">
              العربية · <Ltr>English</Ltr> قريبًا
            </span>
            <a
              href="#b-feel"
              className="hidden rounded-xl bg-[#FF5A1F] px-5 py-2.5 font-kufi text-sm font-bold text-[#0E1B1A] transition-transform hover:-translate-y-0.5 md:inline-block"
            >
              ابدأ الاكتشاف
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl hover:bg-white/10 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="b-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">{menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="b-menu" aria-label="التنقل الرئيسي" className="animate-rise mx-auto mt-2 max-w-[88rem] rounded-3xl bg-[#0E1B1A] p-3 text-[#F4F1EA] lg:hidden">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-4 rounded-xl px-4 py-4 font-kufi text-lg font-bold hover:bg-white/10"
              >
                <span className="text-sm text-[#FF5A1F]">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            ))}
            <p className="px-4 py-3 text-xs opacity-60">النسخة الإنجليزية في مرحلة لاحقة</p>
          </nav>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="px-4 pt-10 pb-20 md:px-8 md:pt-16" aria-labelledby="b-hero-title">
        <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 id="b-hero-title" className="animate-rise font-kufi text-[clamp(2.3rem,5.2vw,4.9rem)] leading-[1.4] font-black">
              مش كل رحلة بتبدأ من مكان…
              <br />
              <span className="text-[#FF5A1F]">بعضها بيبدأ بإحساس.</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-[1.85] text-[#0E1B1A]/75 [animation-delay:120ms]">
              اختار الإحساس اللي نفسك فيه، وشوف وجهات ورحلات ممكن تناسبه، بمسارها ومدتها وطابعها قدامك بوضوح.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:200ms]">
              <a
                href="#b-feel"
                className="inline-flex min-h-13 items-center gap-3 rounded-xl bg-[#0E1B1A] px-7 font-kufi text-base font-bold text-[#F4F1EA] transition-colors hover:bg-[#0F4C45]"
              >
                ابدأ من الإحساس
                <Arrow />
              </a>
              <a href="#b-trips" className="inline-flex min-h-13 items-center rounded-xl px-5 font-kufi text-base font-bold underline-offset-8 hover:underline">
                شوف رحلات نموذجية
              </a>
            </div>

            <fieldset className="animate-rise mt-12 border-t border-[#0E1B1A]/12 pt-7 [animation-delay:280ms]">
              <legend className="sr-only">اختار اتجاه السفر</legend>
              <div className="mb-4 flex flex-wrap items-center gap-3" aria-hidden="true">
                <span className="font-kufi text-sm font-bold">عايز تسافر فين؟</span>
                <DemoTag className="text-[#0E1B1A]/55">مساران مقترحان</DemoTag>
              </div>
              <div className="grid max-w-xl grid-cols-2 gap-2">
                {(['in', 'out'] as const).map((id) => (
                  <label
                    key={id}
                    className={`cursor-pointer rounded-xl border-2 px-4 py-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0E1B1A] ${
                      path === id ? 'border-[#0E1B1A] bg-[#0E1B1A] text-[#F4F1EA]' : 'border-[#0E1B1A]/15 hover:border-[#0E1B1A]/40'
                    }`}
                  >
                    <input type="radio" name="b-path" value={id} checked={path === id} onChange={() => choosePath(id)} className="sr-only" />
                    <span className="block font-kufi text-base font-bold">{id === 'in' ? 'أزور مصر' : 'أسافر من مصر'}</span>
                    <span className={`mt-0.5 block text-xs ${path === id ? 'text-[#F4F1EA]/70' : 'text-[#0E1B1A]/55'}`}>
                      {id === 'in' ? 'وجهات داخل مصر' : 'وجهات خارج مصر'}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div>
            <div key={path} className="grid h-[min(74vh,660px)] min-h-[440px] grid-cols-5 grid-rows-6 gap-3">
              {heroStops[path].map((id, i) => {
                const d = byId(id)
                return (
                  <figure
                    key={id}
                    className={`animate-rise relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-3 row-span-6' : 'col-span-2 row-span-3'}`}
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <img src={d.img} alt={d.alt} className="h-full w-full object-cover" />
                    <figcaption className="absolute start-3 top-3 flex items-center gap-2 rounded-full bg-[#F4F1EA] py-1 ps-1 pe-3 font-kufi text-xs font-bold">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0E1B1A] text-[#F4F1EA]">{i + 1}</span>
                      {d.name}
                    </figcaption>
                  </figure>
                )
              })}
            </div>
            <p className="mt-3 text-xs text-[#0E1B1A]/50">صور توضيحية لوجهات مقترحة، ولا تعني توفّر رحلات إليها.</p>
          </div>
        </div>
      </section>

      {/* ── 01 Emotional discovery ── */}
      <section id="b-feel" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="b-feel-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n="01">ابدأ بإحساس</Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="b-feel-title" className="font-kufi text-4xl leading-[1.4] font-black md:text-5xl">
              نفسك تحسّ بإيه في رحلتك الجاية؟
            </h2>
            <p className="max-w-sm text-base leading-[1.8] text-[#0E1B1A]/65">اختار إحساس، وهنقترح عليك وجهات ممكن تبدأ منها.</p>
          </div>

          <div
            role="radiogroup"
            aria-label="اختار إحساسًا"
            className="-mx-4 mt-8 flex snap-x gap-3 overflow-x-auto px-4 py-3 [scrollbar-width:none] md:mx-0 md:mt-10 md:h-[420px] md:overflow-visible md:px-0 md:py-0"
          >
            {feels.map((f) => {
              const active = f.id === feel
              return (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setFeel(f.id)}
                  className={`group relative h-60 w-[44%] shrink-0 snap-start overflow-hidden rounded-3xl text-start transition-[flex-grow,box-shadow] duration-500 ease-out sm:w-[30%] md:h-full md:w-auto md:shrink md:basis-0 ${
                    active ? 'ring-4 ring-[#FF5A1F] ring-offset-4 ring-offset-[#F4F1EA] md:flex-[2.6]' : 'md:flex-[1]'
                  }`}
                >
                  <img
                    src={f.img}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${active ? 'scale-100' : 'scale-105 group-hover:scale-100'}`}
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0E1B1A]/85 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 text-[#F4F1EA] md:inset-x-5 md:bottom-5">
                    <span className="block font-kufi text-xl leading-[1.4] font-black md:text-2xl">{f.word}</span>
                    {active && <span className="animate-fade mt-2 hidden max-w-sm text-sm leading-[1.7] text-[#F4F1EA]/85 md:block">{f.line}</span>}
                  </span>
                  {active && (
                    <span aria-hidden="true" className="absolute start-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[#FF5A1F] text-[#0E1B1A]">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3}>
                        <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div key={feel} className="animate-fade mt-10 grid gap-8 rounded-3xl bg-white p-6 md:grid-cols-[1fr_1.5fr] md:gap-12 md:p-10" aria-live="polite">
            <div className="flex flex-col">
              <p className="text-sm text-[#0E1B1A]/55">اخترت</p>
              <p className="mt-1 font-kufi text-3xl font-black text-[#0F4C45]">{activeFeel.word}</p>
              <p className="mt-4 text-lg leading-[1.85] text-[#0E1B1A]/80">{activeFeel.line}</p>
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
                <a href="#b-dest" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0E1B1A] px-5 font-kufi text-sm font-bold text-[#F4F1EA] hover:bg-[#0F4C45]">
                  تصفّح كل الوجهات
                  <Arrow />
                </a>
                <DemoTag className="text-[#0E1B1A]/50">اقتراحات توضيحية</DemoTag>
              </div>
            </div>
            <ul className="grid grid-cols-3 gap-3 md:gap-4" aria-label={`وجهات تناسب ${activeFeel.word}`}>
              {activeFeel.dests.map((id) => {
                const d = byId(id)
                return (
                  <li key={id}>
                    <img src={d.img} alt="" className="aspect-[3/4] w-full rounded-2xl object-cover" />
                    <p className="mt-3 font-kufi text-base leading-[1.5] font-bold md:text-lg">{d.name}</p>
                    <p className="text-xs text-[#0E1B1A]/55 md:text-sm">{d.region}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 02 Destinations ── */}
      <section id="b-dest" className="rounded-t-[2.5rem] bg-[#0E1B1A] px-4 py-20 text-[#F4F1EA] md:px-8 md:py-24" aria-labelledby="b-dest-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n="02" light>
            الوجهات
          </Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="b-dest-title" className="font-kufi text-4xl leading-[1.4] font-black md:text-5xl">
                وجهات تستاهل تتعرّف عليها
              </h2>
              <p className="mt-3 max-w-md text-[#F4F1EA]/65">قلّب بين الوجهات داخل مصر وخارجها، وشوف طابع كل واحدة.</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollTrack(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-[#F4F1EA]/25 hover:bg-white/10">
                <span className="sr-only">السابق</span>
                <Arrow className="rotate-180 text-xl" />
              </button>
              <button type="button" onClick={() => scrollTrack(1)} className="grid h-12 w-12 place-items-center rounded-full bg-[#FF5A1F] text-[#0E1B1A] hover:brightness-110">
                <span className="sr-only">التالي</span>
                <Arrow className="text-xl" />
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div role="radiogroup" aria-label="تصفية الوجهات" className="inline-flex rounded-full bg-white/8 p-1">
              {(['all', 'in', 'out'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={scope === s}
                  onClick={() => setScope(s)}
                  className={`min-h-11 rounded-full px-5 font-kufi text-sm font-bold transition-colors ${
                    scope === s ? 'bg-[#F4F1EA] text-[#0E1B1A]' : 'text-[#F4F1EA]/70 hover:text-[#F4F1EA]'
                  }`}
                >
                  {s === 'all' ? 'الكل' : scopeLabel[s]}
                </button>
              ))}
            </div>
            <p className="text-sm text-[#F4F1EA]/55" aria-live="polite">
              {shown.length} وجهات
            </p>
          </div>

          <div ref={track} className="-mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] md:-mx-8 md:px-8">
            {shown.map((d) => (
              <article key={d.id} className="group animate-fade w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[23%]">
                <div className="overflow-hidden rounded-3xl">
                  <img src={d.img} alt={d.alt} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-kufi text-2xl leading-[1.4] font-black">{d.name}</h3>
                    <p className="text-sm text-[#F4F1EA]/55">{d.region}</p>
                  </div>
                  <span className="mt-1 shrink-0 rounded-full border border-[#F4F1EA]/20 px-3 py-1 text-xs">{scopeLabel[d.scope]}</span>
                </div>
                <p className="mt-2 text-sm text-[#F4F1EA]/80">{d.character}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#F4F1EA]/45">وجهات توضيحية لاختبار طريقة العرض، ولا تعني توفّر رحلات إليها.</p>
        </div>
      </section>

      {/* ── 03 Trips ── */}
      <section id="b-trips" className="px-4 py-20 md:px-8 md:py-24" aria-labelledby="b-trips-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n="03">الرحلات</Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="b-trips-title" className="max-w-2xl font-kufi text-4xl leading-[1.4] font-black md:text-5xl">
              كل اللي محتاج تعرفه، في كارت واحد
            </h2>
            <DemoTag className="text-[#0E1B1A]/55">رحلات نموذجية للتصميم فقط</DemoTag>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trips.map((t) => (
              <TripCard
                key={t.id}
                trip={t}
                match={t.feel === feel}
                feelWord={feels.find((f) => f.id === t.feel)!.word}
                picked={compare.includes(t.id)}
                expanded={open === t.id}
                onToggleCompare={() => toggleCompare(t.id)}
                onToggleDetails={() => setOpen((o) => (o === t.id ? null : t.id))}
              />
            ))}
          </div>

          {/* Comparison */}
          <div id="b-compare" className="mt-10 rounded-3xl border-2 border-dashed border-[#0E1B1A]/15 p-6 md:p-8" aria-live="polite">
            {compared.length < 2 ? (
              <p className="text-center text-sm text-[#0E1B1A]/60">
                {compared.length === 0 ? 'اختار رحلتين أو أكتر علشان تقارن بينهم جنب بعض.' : 'اختار رحلة كمان علشان تبدأ المقارنة.'}
              </p>
            ) : (
              <div className="animate-fade">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-kufi text-2xl font-black">مقارنة الرحلات</h3>
                  <button type="button" onClick={() => setCompare([])} className="min-h-11 rounded-xl px-4 text-sm font-bold underline-offset-4 hover:underline">
                    مسح المقارنة
                  </button>
                </div>
                <div className="-mx-6 mt-6 overflow-x-auto px-6 md:mx-0 md:px-0">
                  <table className="w-full min-w-[560px] border-collapse text-start text-sm">
                    <thead>
                      <tr>
                        <th scope="col" className="w-36 pb-4 text-start font-normal text-[#0E1B1A]/50">
                          <span className="sr-only">البند</span>
                        </th>
                        {compared.map((t) => (
                          <th key={t.id} scope="col" className="pb-4 text-start align-bottom font-kufi text-base font-bold">
                            {t.title}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(
                        [
                          ['المسار', (t: Trip) => t.route.join(' ← ')],
                          ['المدة', (t: Trip) => `${t.days} أيام`],
                          ['الطابع', (t: Trip) => t.style],
                          ['يناسب', (t: Trip) => t.who],
                        ] as const
                      ).map(([label, get]) => (
                        <tr key={label} className="border-t border-[#0E1B1A]/10">
                          <th scope="row" className="py-3.5 text-start font-normal text-[#0E1B1A]/55">
                            {label}
                          </th>
                          {compared.map((t) => (
                            <td key={t.id} className="py-3.5 font-medium">
                              {get(t)}
                            </td>
                          ))}
                        </tr>
                      ))}
                      {pendingFields.map((label) => (
                        <tr key={label} className="border-t border-[#0E1B1A]/10">
                          <th scope="row" className="py-3.5 text-start font-normal text-[#0E1B1A]/55">
                            {label}
                          </th>
                          {compared.map((t) => (
                            <td key={t.id} className="py-3.5 text-[#0E1B1A]/40">
                              يُضاف عند التأكيد
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 04 How planning could work ── */}
      <section id="b-how" className="bg-[#0F4C45] px-4 py-20 text-[#F4F1EA] md:px-8 md:py-24" aria-labelledby="b-how-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n="04" light>
            إزاي بنخطّط
          </Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="b-how-title" className="font-kufi text-4xl leading-[1.4] font-black md:text-5xl">
              من الفكرة للخطة، في ٣ خطوات
            </h2>
            <DemoTag className="text-[#F4F1EA]/60">مسار مقترح للزائر، يتطلب تأكيد طريقة العمل</DemoTag>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {[
              { t: 'اكتشف اللي يناسبك', d: 'ابدأ بإحساس أو بوجهة، وضيّق الاختيارات على مهلك.', href: '#b-feel', cta: 'ابدأ بإحساس' },
              { t: 'استكشف تفاصيل الرحلة', d: 'المسار والمدة والطابع قدامك بوضوح، وتقدر تقارن بين أكتر من رحلة.', href: '#b-trips', cta: 'شوف الرحلات' },
              { t: 'تواصل لمناقشة خطتك', d: 'لما تكون جاهز، اتكلم معانا عن التفاصيل قبل أي قرار.', href: null, cta: 'قنوات التواصل تُضاف بعد تأكيدها' },
            ].map((s, i, arr) => (
              <li key={s.t} className="relative flex gap-5 md:block">
                {i < arr.length - 1 && (
                  <span aria-hidden="true" className="absolute start-6 top-14 bottom-[-2.5rem] border-s-2 border-dashed border-[#F4F1EA]/25 md:start-14 md:end-0 md:top-6 md:bottom-auto md:w-auto md:border-s-0 md:border-t-2" />
                )}
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#FF5A1F] font-kufi text-lg font-black text-[#0E1B1A]">{i + 1}</span>
                <div className="md:mt-6 md:pe-8">
                  <h3 className="font-kufi text-xl leading-[1.5] font-bold">{s.t}</h3>
                  <p className="mt-2 max-w-sm text-base leading-[1.8] text-[#F4F1EA]/75">{s.d}</p>
                  {s.href ? (
                    <a href={s.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold text-[#FFB08F] underline-offset-4 hover:underline">
                      {s.cta}
                      <Arrow />
                    </a>
                  ) : (
                    <p className="mt-4 text-sm text-[#F4F1EA]/50">{s.cta}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="b-cta-title">
        <div className="mx-auto max-w-[88rem] text-center">
          <h2 id="b-cta-title" className="font-kufi text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.45] font-black">
            لسه مش عارف تروح فين؟
            <br />
            <span className="text-[#FF5A1F]">ابدأ بإحساس، والباقي هيوضح.</span>
          </h2>
          <a
            href="#b-feel"
            className="mt-10 inline-flex min-h-14 items-center gap-3 rounded-xl bg-[#0E1B1A] px-8 font-kufi text-base font-bold text-[#F4F1EA] hover:bg-[#0F4C45]"
          >
            ابدأ من الإحساس
            <Arrow />
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="px-4 pb-6 md:px-8">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-8 rounded-3xl bg-[#0E1B1A] px-6 py-10 text-[#F4F1EA] md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="font-kufi text-2xl font-extrabold">
              <Ltr>
                DreamWay<span className="text-[#FF5A1F]">.</span>
                <span className="ms-1 font-medium opacity-70">Travel</span>
              </Ltr>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-[1.8] text-[#F4F1EA]/55">نسخة تجريبية للمراجعة. كل الوجهات والرحلات المعروضة توضيحية.</p>
          </div>
          <nav aria-label="روابط التذييل" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-[#F4F1EA]/75 hover:text-[#F4F1EA]">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {/* ── One-hand mobile action ── */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[#0E1B1A]/10 bg-[#F4F1EA] p-3 md:hidden">
        <a href="#b-feel" className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF5A1F] font-kufi text-base font-bold text-[#0E1B1A]">
          ابدأ من الإحساس
          <Arrow />
        </a>
        {compare.length > 0 && (
          <a href="#b-compare" className="animate-fade flex min-h-13 items-center rounded-xl bg-[#0E1B1A] px-4 font-kufi text-sm font-bold text-[#F4F1EA]">
            المقارنة ({compare.length})
          </a>
        )}
      </div>
    </div>
  )
}

function TripCard({
  trip: t,
  match,
  feelWord,
  picked,
  expanded,
  onToggleCompare,
  onToggleDetails,
}: {
  trip: Trip
  match: boolean
  feelWord: string
  picked: boolean
  expanded: boolean
  onToggleCompare: () => void
  onToggleDetails: () => void
}) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-shadow ${picked ? 'ring-[#FF5A1F]' : 'ring-[#0E1B1A]/5'}`}
    >
      <div className="relative h-48">
        <img src={t.img} alt="" className="h-full w-full object-cover" />
        <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">نموذج توضيحي</span>
          {match && <span className="animate-fade rounded-full bg-[#FF5A1F] px-3 py-1 font-kufi text-xs font-bold">تناسب اختيارك</span>}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-[#0E1B1A]/50">إحساس: {feelWord}</p>
        <h3 className="mt-1 font-kufi text-xl leading-[1.55] font-extrabold">{t.title}</h3>

        <RouteLine stops={t.route} className="mt-6 text-[#0E1B1A]" />

        <dl className="mt-6 grid grid-cols-3 divide-x divide-[#0E1B1A]/10 border-y border-[#0E1B1A]/10 py-4 text-center">
          <div className="px-2">
            <dt className="text-xs text-[#0E1B1A]/50">المدة</dt>
            <dd className="mt-1 font-kufi text-lg font-black">{t.days} أيام</dd>
          </div>
          <div className="px-2">
            <dt className="text-xs text-[#0E1B1A]/50">الطابع</dt>
            <dd className="mt-1 text-sm leading-[1.6] font-medium">{t.style}</dd>
          </div>
          <div className="px-2">
            <dt className="text-xs text-[#0E1B1A]/50">يناسب</dt>
            <dd className="mt-1 text-sm leading-[1.6] font-medium">{t.who}</dd>
          </div>
        </dl>

        <p className="mt-4 text-xs leading-[1.8] text-[#0E1B1A]/50">
          {pendingFields.join('، ')}: <span className="text-[#0E1B1A]/70">تُضاف عند التأكيد</span>
        </p>

        {expanded && (
          <ol id={`${t.id}-outline`} className="animate-fade mt-4 rounded-2xl bg-[#F4F1EA] p-4 text-sm">
            <li className="mb-2 text-xs text-[#0E1B1A]/50">خط السير المقترح</li>
            {t.outline.map(([place, stay]) => (
              <li key={place} className="flex justify-between border-t border-[#0E1B1A]/8 py-2">
                <span className="font-medium">{place}</span>
                <span className="text-[#0E1B1A]/60">{stay}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`${t.id}-outline`}
            onClick={onToggleDetails}
            className="min-h-12 flex-1 rounded-xl bg-[#0E1B1A] px-4 font-kufi text-sm font-bold text-[#F4F1EA] hover:bg-[#0F4C45]"
          >
            {expanded ? 'إخفاء التفاصيل' : 'تفاصيل الرحلة'}
          </button>
          <button
            type="button"
            aria-pressed={picked}
            onClick={onToggleCompare}
            className={`min-h-12 rounded-xl border-2 px-4 font-kufi text-sm font-bold transition-colors ${
              picked ? 'border-[#FF5A1F] bg-[#FF5A1F]/10' : 'border-[#0E1B1A]/15 hover:border-[#0E1B1A]/40'
            }`}
          >
            {picked ? 'في المقارنة' : 'قارن'}
          </button>
        </div>
      </div>
    </article>
  )
}
