import Booking from '../planning/Booking'
import { useParams } from 'react-router'
import Link from '../i18n/Link'
import { useCompare } from '../compare/useCompare'
import CompareTray from '../components/CompareTray'
import Gallery from '../components/Gallery'
import InquiryCTA from '../components/InquiryCTA'
import { TripMap } from '../components/DetailMap'
import PackageCard from '../components/PackageCard'
import Breadcrumbs from '../components/Breadcrumbs'
import { Arrow, CheckIcon, CrossIcon, DemoNotice, Eyebrow, HeroLines, delay, useDocumentTitle } from '../components/ui'
import { destinationsForPackage } from '../data/destinations'
import { daysLabel, formatPrice, getPackage, nightsLabel, relatedPackages, typeLabel } from '../data/packages'
import NotFoundPage from './NotFoundPage'
import { tr } from '../i18n/locale'

export default function TripDetailPage() {
  const { slug } = useParams()
  const pkg = getPackage(slug)
  useDocumentTitle(pkg ? pkg.title : tr('الباقة غير موجودة', 'Package not found'), pkg?.summary)
  const { has, toggle, isFull } = useCompare()
  if (!pkg) return <NotFoundPage message={tr('الباقة اللي بتدوّر عليها مش موجودة أو اتشالت.', "The package you're looking for doesn't exist or has been removed.")} />

  const picked = has(pkg.slug)
  const hero = pkg.images[0]
  const related = relatedPackages(pkg)
  const places = destinationsForPackage(pkg)
  const facts = [
    [tr('الوجهة', 'Destination'), `${pkg.destination.name} · ${pkg.destination.country}`],
    [tr('المدة', 'Duration'), `${daysLabel(pkg.days)} · ${nightsLabel(pkg.nights)}`],
    [tr('نوع الرحلة', 'Trip type'), typeLabel(pkg.type)],
    [tr('يناسب', 'Best for'), pkg.audience],
    [tr('الإقامة', 'Stay'), pkg.accommodation],
    [tr('مستوى النشاط', 'Activity level'), pkg.activityLevel],
    [tr('نقطة الانطلاق', 'Starting point'), pkg.startPoint],
  ]

  return (
    <div className="pb-28">
      <Breadcrumbs items={[{ to: '/', label: tr('الرئيسية', 'Home') }, { to: '/trips', label: tr('الرحلات والباقات', 'Trips & packages') }, { label: pkg.title }]} />

      {/* ── Hero ── */}
      <section className="px-4 pt-4 pb-14 md:px-8" aria-labelledby="trip-title">
        <div className="mx-auto grid max-w-[88rem] gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div className="flex flex-col justify-center lg:order-none">
            <Eyebrow>
              {pkg.destination.name}
              {pkg.destination.name !== pkg.destination.country && ` · ${pkg.destination.country}`}
            </Eyebrow>
            <h1 id="trip-title" className="mt-4 font-kufi text-[clamp(2rem,5vw,3.4rem)] leading-[1.45] font-bold [text-wrap:balance]">
              <HeroLines key={pkg.slug} lines={[pkg.title]} start={160} />
            </h1>
            <p key={`s-${pkg.slug}`} className="hero-in mt-4 max-w-xl text-lg leading-[1.85] text-charcoal/80" style={delay(320)}>{pkg.summary}</p>

            <dl key={`f-${pkg.slug}`} className="hero-in mt-5 grid grid-cols-3 divide-x divide-charcoal/10 rounded-2xl border border-charcoal/10 bg-white py-4 text-center md:mt-7" style={delay(440)}>
              <div className="px-2">
                <dt className="text-xs text-charcoal/65">{tr('المدة', 'Duration')}</dt>
                <dd className="mt-1 font-kufi text-lg font-bold">{daysLabel(pkg.days)}</dd>
              </div>
              <div className="px-2">
                <dt className="text-xs text-charcoal/65">{tr('النوع', 'Type')}</dt>
                <dd className="mt-1 font-kufi text-base leading-[1.6] font-bold">{typeLabel(pkg.type)}</dd>
              </div>
              <div className="px-2">
                <dt className="text-xs text-charcoal/65">{tr('يبدأ من · تجريبي', 'From · sample')}</dt>
                <dd className="mt-1 font-kufi text-lg font-bold text-ocean-deep">{formatPrice(pkg.samplePrice)}</dd>
              </div>
            </dl>

            <div key={`c-${pkg.slug}`} className="hero-in mt-5 flex flex-wrap gap-3 md:mt-7" style={delay(560)}>
              <Booking key={pkg.slug} pkg={pkg} />
              <a href="#inquiry" className="press inline-flex min-h-14 items-center gap-3 px-2 font-kufi font-bold text-ocean hover:underline">
                {tr('استفسر عن الباقة', 'Ask about this package')}
                <Arrow />
              </a>
              <button
                type="button"
                aria-pressed={picked}
                disabled={!picked && isFull}
                onClick={() => toggle(pkg.slug)}
                className={`press inline-flex min-h-14 items-center gap-2 rounded-xl border-2 px-6 font-kufi text-base font-bold disabled:cursor-not-allowed disabled:opacity-50 ${
                  picked ? 'border-ocean bg-ocean/10 text-ocean-deep' : 'border-charcoal/15 hover:border-ocean/50'
                }`}
              >
                {picked && <CheckIcon className="h-5 w-5" />}
                {picked ? tr('في المقارنة', 'In comparison') : isFull ? tr('المقارنة ممتلئة (4)', 'Comparison full (4)') : tr('أضف للمقارنة', 'Add to compare')}
              </button>
            </div>
            <DemoNotice className="mt-7" />
          </div>
          <figure className="relative -order-1 lg:order-none">
            <img
              key={pkg.slug}
              src={hero.src}
              alt={hero.alt}
              style={{ viewTransitionName: `trip-${pkg.slug}` }}
              className="animate-fade aspect-[16/9] w-full rounded-3xl object-cover md:aspect-[2/1] lg:aspect-auto lg:h-full lg:max-h-[620px]"
            />
            <figcaption className="absolute start-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-medium">{tr('صورة توضيحية', 'Illustrative photo')}</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="px-4 py-14 md:px-8" aria-labelledby="overview-title">
        <div className="mx-auto grid max-w-[88rem] gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <Eyebrow n="01">{tr('نظرة عامة', 'Overview')}</Eyebrow>
            <h2 id="overview-title" data-reveal="mask" className="mt-4 font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
              {tr('عن الرحلة', 'About the trip')}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-[1.9] text-charcoal/85">{pkg.overview}</p>
            <h3 className="mt-10 font-kufi text-xl font-bold">{tr('أبرز ما في الرحلة', 'Trip highlights')}</h3>
            <ul data-reveal="stagger" className="mt-4 grid gap-3 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-2xl bg-white p-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky/30 text-ocean-deep">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="pt-1 font-medium">{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside data-reveal aria-labelledby="facts-title" className="h-fit rounded-3xl border border-charcoal/10 bg-white p-6 md:p-8">
            <h3 id="facts-title" className="font-kufi text-xl font-bold">
              {tr('معلومات مهمة', 'Good to know')}
            </h3>
            <dl className="mt-6 divide-y divide-charcoal/10 border-t border-charcoal/10">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 py-3 text-sm">
                  <dt className="text-charcoal/65">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {places.length > 0 && (
              <p className="mt-4 flex flex-wrap items-center gap-x-3 text-sm">
                <span className="text-charcoal/65">{tr('اتعرّف على الوجهة:', 'Get to know the destination:')}</span>
                {places.map((d) => (
                  <Link key={d.slug} to={`/destinations/${d.slug}`} viewTransition className="inline-flex min-h-11 items-center gap-1.5 font-kufi font-bold text-ocean underline-offset-4 hover:underline">
                    {d.name}
                    <Arrow />
                  </Link>
                ))}
              </p>
            )}
            {pkg.destination.scope === 'out' && (
              <p className="mt-4 rounded-xl bg-paper p-3 text-xs leading-[1.8] text-charcoal/75">{tr('متطلبات التأشيرة ووثائق السفر بتختلف حسب الجنسية، ولازم تتراجع قبل أي حجز.', 'Visa and travel document requirements vary by nationality and must be checked before any booking.')}</p>
            )}
          </aside>
        </div>
      </section>

      {/* ── Itinerary ── */}
      <section className="px-4 py-14 md:px-8" aria-labelledby="itinerary-title">
        <div className="mx-auto max-w-4xl">
          <Eyebrow n="02">{tr('خط السير', 'Itinerary')}</Eyebrow>
          <h2 id="itinerary-title" data-reveal="mask" className="mt-4 font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
            {tr('يوم بيوم', 'Day by day')}
          </h2>
          <p className="mt-3 text-charcoal/70">{tr('برنامج مقترح لأغراض العرض، قابل للتعديل.', 'A suggested programme for demonstration, open to changes.')}</p>
          <div className="mt-6">
            <TripMap key={pkg.slug} pkg={pkg} />
          </div>
        </div>
      </section>

      {/* ── Included / excluded ── */}
      <section className="px-4 py-14 md:px-8" aria-labelledby="included-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n="03">{tr('ما تشمله الباقة', "What's included")}</Eyebrow>
          <h2 id="included-title" data-reveal="mask" className="mt-4 font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
            {tr('يشمل ولا يشمل', 'Included and not included')}
          </h2>
          <p className="mt-3 text-charcoal/70">{tr('قائمة توضيحية، ولا تمثل خدمات مؤكدة.', 'An illustrative list, not confirmed services.')}</p>
          <div data-reveal="stagger" className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 md:p-8">
              <h3 className="font-kufi text-xl font-bold text-ocean-deep">{tr('يشمل', 'Included')}</h3>
              <ul className="mt-5 space-y-3">
                {pkg.included.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ocean text-paper">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="pt-0.5">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border-2 border-charcoal/8 p-6 md:p-8">
              <h3 className="font-kufi text-xl font-bold">{tr('لا يشمل', 'Not included')}</h3>
              <ul className="mt-5 space-y-3">
                {pkg.excluded.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-charcoal/8 text-charcoal/70">
                      <CrossIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="pt-0.5 text-charcoal/85">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className="px-4 py-14 md:px-8" aria-labelledby="gallery-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n="04">{tr('الصور', 'Photos')}</Eyebrow>
          <h2 id="gallery-title" data-reveal="mask" className="mt-4 mb-8 font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
            {tr('لمحة من الرحلة', 'A glimpse of the trip')}
          </h2>
          <Gallery images={pkg.images} title={pkg.title} />
          <p className="mt-3 text-xs text-charcoal/65">{tr('صور توضيحية لأغراض العرض.', 'Illustrative photos for demonstration.')}</p>
        </div>
      </section>

      {/* ── Inquiry ── */}
      <div className="px-4 py-14 md:px-8">
        <div className="mx-auto max-w-[88rem]">
          <div data-reveal>
            <InquiryCTA packageTitle={pkg.title} slug={pkg.slug} />
          </div>
        </div>
      </div>

      {/* ── Related ── */}
      <section className="px-4 py-14 md:px-8" aria-labelledby="related-title">
        <div className="mx-auto max-w-[88rem]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-title" data-reveal="mask" className="font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
              {tr('باقات ممكن تعجبك', 'Packages you might like')}
            </h2>
            <Link to="/trips" viewTransition className="press inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold text-ocean underline-offset-4 hover:underline">
              {tr('كل الباقات', 'All packages')}
              <Arrow />
            </Link>
          </div>
          <ul data-reveal="stagger" className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} className="flex">
                <PackageCard pkg={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CompareTray />
    </div>
  )
}
