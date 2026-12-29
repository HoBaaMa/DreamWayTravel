import DetailMap from '../components/DetailMap'
import { useParams } from 'react-router'
import Link from '../i18n/Link'
import Breadcrumbs from '../components/Breadcrumbs'
import ClosingCard from '../components/ClosingCard'
import CompareTray from '../components/CompareTray'
import DestinationCard from '../components/DestinationCard'
import PackageCard from '../components/PackageCard'
import { Arrow, DemoNotice, DemoTag, Eyebrow, HeroLines, delay, useDocumentTitle } from '../components/ui'
import { getDestination, relatedDestinations, tripsFor } from '../data/destinations'
import { destinationFeels, feels } from '../data/landing'
import { packagesLabel } from '../data/packages'
import NotFoundPage from './NotFoundPage'
import { tr } from '../i18n/locale'

const scopeLabel = (s: 'in' | 'out') => (s === 'in' ? tr('داخل مصر', 'In Egypt') : tr('خارج مصر', 'Abroad'))

export default function DestinationDetailPage() {
  const { slug } = useParams()
  const d = getDestination(slug)
  useDocumentTitle(
    d ? `${d.name}: ${d.tagline}` : tr('الوجهة غير موجودة', 'Destination not found'),
    d ? tr(`${d.shortDescription} اكتشف ${d.name} والباقات التجريبية المرتبطة بيها مع DreamWay Travel.`, `${d.shortDescription} Discover ${d.name} and its sample packages with DreamWay Travel.`) : undefined,
  )
  if (!d) return <NotFoundPage message={tr('الوجهة اللي بتدوّر عليها مش موجودة أو اتشالت.', "The destination you're looking for doesn't exist or has been removed.")} />

  const trips = tripsFor(d)
  const related = relatedDestinations(d)
  const feelWords = destinationFeels(d).map((id) => feels.find((f) => f.id === id)!.word)
  const [cover, ...more] = d.images
  const place = d.region !== d.country ? `${d.region} · ${d.country}` : d.country
  // Section numbers follow the sections actually shown.
  let n = 0
  const num = () => String(++n).padStart(2, '0')
  const facts: [string, string][] = [
    [tr('البلد', 'Country'), d.country],
    ...(d.region !== d.country ? [[tr('المنطقة', 'Region'), d.region] as [string, string]] : []),
    [tr('الاتجاه', 'Where'), scopeLabel(d.scope)],
    ...(feelWords.length ? [[tr('يناسب إحساس', 'Suits the mood'), feelWords.join(' · ')] as [string, string]] : []),
    [tr('الباقات التجريبية', 'Sample packages'), trips.length ? packagesLabel(trips.length) : tr('لا توجد بعد', 'None yet')],
  ]

  return (
    <div>
      <Breadcrumbs items={[{ to: '/', label: tr('الرئيسية', 'Home') }, { to: '/destinations', label: tr('الوجهات', 'Destinations') }, { label: d.name }]} />

      {/* ── Hero ── */}
      <section className="px-4 pt-4 pb-14 md:px-8" aria-labelledby="destination-title">
        <div className="mx-auto max-w-[88rem]">
          <div className="relative isolate flex min-h-[clamp(30rem,74vh,44rem)] items-end overflow-hidden rounded-[2rem] bg-charcoal text-paper [--focus:#F4F1EA]">
            <img
              key={d.slug}
              src={cover.src}
              alt={cover.alt}
              style={{ objectPosition: cover.focus, viewTransitionName: `dest-${d.slug}` }}
              className="animate-fade absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/5" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-l from-charcoal/45 to-transparent ltr:bg-gradient-to-r" />
            <span className="absolute start-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-medium text-charcoal md:start-6 md:top-6">{tr('صورة توضيحية', 'Illustrative photo')}</span>

            <div className="w-full p-6 pt-24 md:p-12 lg:p-14">
              <Eyebrow light>{place}</Eyebrow>
              <h1 id="destination-title" className="mt-4 font-kufi text-[clamp(2.6rem,8vw,5.25rem)] leading-[1.3] font-bold">
                <HeroLines key={d.slug} lines={[d.name]} start={160} />
              </h1>
              <p key={`t-${d.slug}`} className="hero-in mt-2 font-kufi text-lg font-bold text-sky md:text-xl" style={delay(300)}>
                {d.tagline}
              </p>
              <p key={`s-${d.slug}`} className="hero-in mt-4 max-w-2xl text-lg leading-[1.85] text-paper/90" style={delay(400)}>
                {d.shortDescription}
              </p>
              <div key={`c-${d.slug}`} className="hero-in mt-7 flex flex-wrap gap-3" style={delay(520)}>
                <a href="#destination-trips" className="press inline-flex min-h-14 items-center gap-3 rounded-xl bg-accent px-7 font-kufi text-base font-bold text-charcoal hover:bg-accent/85">
                  {trips.length ? tr(`شوف الباقات (${trips.length})`, `See packages (${trips.length})`) : tr('الباقات المرتبطة', 'Related packages')}
                  <Arrow />
                </a>
                <Link to="/destinations" viewTransition className="press inline-flex min-h-14 items-center rounded-xl border-2 border-paper/40 px-6 font-kufi text-base font-bold hover:border-paper">
                  {tr('كل الوجهات', 'All destinations')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="px-4 py-14 md:px-8" aria-labelledby="about-title">
        <div className="mx-auto grid max-w-[88rem] gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <Eyebrow n={num()}>{tr('عن الوجهة', 'About the destination')}</Eyebrow>
            <h2 id="about-title" data-reveal="mask" className="mt-4 font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
              {tr(`ليه ${d.name}؟`, `Why ${d.name}?`)}
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-lg leading-[1.9] text-charcoal/85">
              {d.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <DemoTag className="mt-5 text-charcoal/70">{tr('وصف توضيحي، وليس معلومات سفر مؤكدة', 'Illustrative description, not confirmed travel information')}</DemoTag>
            {more.length > 0 && (
              <div className={`mt-10 grid gap-4 ${more.length > 1 ? 'grid-cols-2' : ''}`}>
                {more.slice(0, 2).map((im) => (
                  <figure key={im.src} data-reveal="clip" className="overflow-hidden rounded-3xl">
                    <img src={im.src} alt={im.alt} loading="lazy" decoding="async" className={`w-full object-cover ${more.length > 1 ? 'aspect-[4/5]' : 'aspect-[16/9]'}`} />
                  </figure>
                ))}
              </div>
            )}
          </div>
          <aside data-reveal aria-labelledby="facts-title" className="h-fit rounded-3xl border border-charcoal/10 bg-white p-6 md:p-8 lg:sticky lg:top-28">
            <h3 id="facts-title" className="font-kufi text-xl font-bold">
              {tr('بطاقة الوجهة', 'Destination card')}
            </h3>
            <dl className="mt-6 divide-y divide-charcoal/10 border-t border-charcoal/10">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-3 text-sm">
                  <dt className="text-charcoal/65">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {d.scope === 'out' && (
              <p className="mt-4 rounded-xl bg-paper p-3 text-xs leading-[1.8] text-charcoal/75">{tr('متطلبات التأشيرة ووثائق السفر بتختلف حسب الجنسية، ولازم تتراجع قبل أي حجز.', 'Visa and travel document requirements vary by nationality and must be checked before any booking.')}</p>
            )}
          </aside>
        </div>
      </section>

      {/* ── Highlights (optional) ── */}
      {d.highlights && d.highlights.length > 0 && (
        <section className="px-4 py-14 md:px-8" aria-labelledby="highlights-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n={num()}>{tr('أبرز ما فيها', 'Highlights')}</Eyebrow>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 id="highlights-title" data-reveal="mask" className="font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
                {tr(`تجارب تستنّاك في ${d.name}`, `Experiences waiting for you in ${d.name}`)}
              </h2>
              <DemoTag className="text-charcoal/70">{tr('أمثلة توضيحية من الباقات التجريبية', 'Illustrative examples from the sample packages')}</DemoTag>
            </div>
            <ol data-reveal="stagger" className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {d.highlights.map((h, i) => (
                <li key={h.title} className="relative overflow-hidden rounded-3xl bg-white p-6 md:p-8">
                  <span aria-hidden="true" className="absolute inset-x-6 top-0 border-t-2 border-dashed border-sand md:inset-x-8" />
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sky/30 font-kufi text-sm font-bold text-ocean-deep">{i + 1}</span>
                  <h3 className="mt-5 font-kufi text-xl leading-[1.5] font-bold">{h.title}</h3>
                  <p className="mt-2 leading-[1.8] text-charcoal/75">{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Associated trips (derived from package data) ── */}
      <DetailMap slug={d.slug} />
      <section id="destination-trips" className="scroll-mt-28 px-4 py-14 md:px-8" aria-labelledby="trips-title">
        <div className="mx-auto max-w-[88rem]">
          <Eyebrow n={num()}>{tr('الرحلات والباقات', 'Trips & packages')}</Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 id="trips-title" data-reveal="mask" className="font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
              {tr(`باقات إلى ${d.name}`, `Packages to ${d.name}`)}
            </h2>
            <Link to="/trips" viewTransition className="press inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold text-ocean underline-offset-4 hover:underline">
              {tr('كل الباقات', 'All packages')}
              <Arrow />
            </Link>
          </div>
          {trips.length > 0 ? (
            <>
              <DemoNotice className="mt-6 max-w-3xl" />
              <ul data-reveal="stagger" className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {trips.map((p) => (
                  <li key={p.slug} className="flex">
                    <PackageCard pkg={p} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="mt-8 rounded-3xl border-2 border-dashed border-charcoal/15 px-6 py-14 text-center">
              <p className="font-kufi text-2xl font-bold">{tr(`لسه مفيش باقات إلى ${d.name}`, `No packages to ${d.name} yet`)}</p>
              <p className="mx-auto mt-3 max-w-md leading-[1.8] text-charcoal/70">{tr('بنجهّز الرحلات الفعلية. لحد ما تتوفر، تقدر تتصفّح الباقات التجريبية لوجهات تانية.', "We're preparing the real trips. Until then, you can browse the sample packages for other destinations.")}</p>
              <Link to="/trips" viewTransition className="press mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-ocean px-6 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep">
                {tr('تصفّح كل الباقات', 'Browse all packages')}
                <Arrow />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── Same area (only when the data defines one) ── */}
      {related.length > 0 && (
        <section className="px-4 py-14 md:px-8" aria-labelledby="related-title">
          <div className="mx-auto max-w-[88rem]">
            <Eyebrow n={num()}>{tr('في نفس المنطقة', 'In the same area')}</Eyebrow>
            <h2 id="related-title" data-reveal="mask" className="mt-4 font-kufi text-3xl leading-[1.45] font-bold md:text-4xl">
              {tr(`وجهات قريبة من ${d.name}`, `Destinations near ${d.name}`)}
            </h2>
            <ul data-reveal="stagger" className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="flex h-[22rem]">
                  <DestinationCard d={r} tripCount={tripsFor(r).length} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ClosingCard
        artwork="explorer"
        title={tr('لسه بتدوّر على وجهتك؟', 'Still looking for your destination?')}
        text={tr('قلّب بين باقي الوجهات، أو روح على كل الباقات التجريبية وقارن بينها.', 'Browse the other destinations, or head to all the sample packages and compare them.')}
        action={{ to: '/destinations', label: tr('كل الوجهات', 'All destinations') }}
        secondary={{ to: '/trips', label: tr('كل الباقات', 'All packages') }}
      />
      <CompareTray />
    </div>
  )
}
