import type { ReactNode } from 'react'
import { useViewTransitionState } from 'react-router'
import Link from '../i18n/Link'
import { tr, useLocalePath } from '../i18n/locale'
import { useCompare } from '../compare/useCompare'
import { daysLabel, formatPrice, typeLabel, type TravelPackage } from '../data/packages'
import { Arrow, CheckIcon } from './ui'

/**
 * Reusable package card. The title link is stretched over the whole card (no nested links);
 * the compare toggle sits above it on its own layer.
 */
export default function PackageCard({ pkg, headingLevel = 'h3', translation, recommendation, configure }: { translation?: {title:string;destination:string;summary:string;category:string}; recommendation?:string; configure?:ReactNode; pkg: TravelPackage; headingLevel?: 'h2' | 'h3' }) {
  const { has, toggle, isFull } = useCompare()
  const picked = has(pkg.slug)
  const H = headingLevel
  const hero = pkg.images[0]
  const href = `/trips/${pkg.slug}`
  // Dreamy may show the same trip as the underlying page. Only page cards morph.
  const morphing = useViewTransitionState(useLocalePath()(href)) && !recommendation

  return (
    <article
      className={`group relative flex w-full flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-[box-shadow,translate,--tw-ring-color] duration-[var(--dur-card)] ease-[var(--ease-out)] focus-within:ring-ocean hover:shadow-[0_26px_50px_-30px_rgba(32,41,44,0.55)] motion-safe:hover:-translate-y-1.5 ${
        picked ? 'ring-ocean' : 'ring-charcoal/5'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={hero.src}
          alt={translation ? '' : hero.alt}
          loading="lazy"
          decoding="async"
          style={{ viewTransitionName: morphing ? `trip-${pkg.slug}` : undefined }}
          className="h-full w-full object-cover transition-[scale,filter] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.07] group-hover:brightness-[1.04]"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {picked && (
          <span className="animate-pop absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ocean text-paper shadow-lg" aria-hidden="true">
            <CheckIcon className="h-5 w-5" />
          </span>
        )}
        <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">{translation ? 'Demo trip' : tr('باقة تجريبية', 'Sample package')}</span>
          <span className="rounded-full bg-ocean px-3 py-1 font-kufi text-xs font-bold text-paper">{translation?.category ?? typeLabel(pkg.type)}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-charcoal/70">
          {translation?.destination ?? pkg.destination.name}
          {!translation && pkg.destination.name !== pkg.destination.country && ` · ${pkg.destination.country}`}
        </p>
        <div className="mt-1 flex items-start justify-between gap-4">
          <H className="font-kufi text-xl leading-[1.55] font-bold">
            <Link to={href} viewTransition={!recommendation} className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {translation?.title ?? pkg.title}
            </Link>
          </H>
          <p className="shrink-0 rounded-2xl bg-paper px-3 py-2 text-center">
            <span className="block font-kufi text-2xl leading-none font-bold">{pkg.days}</span>
            <span className="mt-1 block text-xs">{translation ? 'days' : tr(pkg.days > 10 ? 'يومًا' : 'أيام', pkg.days === 1 ? 'day' : 'days')}</span>
            {!translation && <span className="sr-only">{tr('المدة', 'Duration:')} {daysLabel(pkg.days)}</span>}
          </p>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-[1.8] text-charcoal/75">{translation?.summary ?? pkg.summary}</p>

        {recommendation ? <p className="my-4 rounded-xl bg-paper p-3 text-sm text-ocean"><strong>{translation ? 'Why Dreamy picked it: ' : tr('ليه دريمي رشّحها؟ ', 'Why Dreamy picked it: ')}</strong>{recommendation}</p> : <ul className="mt-4 mb-6 space-y-1.5 text-sm">
          {pkg.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-ocean" />
              {h}
            </li>
          ))}
        </ul>}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-charcoal/10 pt-5">
          <p>
            <span className="block text-xs text-charcoal/65">{translation ? 'Estimated from' : tr('يبدأ من · سعر تجريبي', 'From · sample price')}</span>
            <span className="font-kufi text-lg font-bold text-ocean-deep">{translation ? `EGP ${pkg.samplePrice.toLocaleString('en-US')}` : formatPrice(pkg.samplePrice)}</span>
            <span className="text-xs text-charcoal/65">{translation ? ' per person' : tr(' للفرد', ' per person')}</span>
          </p>
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-kufi text-sm font-bold text-ocean">
            {translation ? 'View trip' : tr('التفاصيل', 'Details')}
            <Arrow />
          </span>
        </div>

        {configure ? <div className="relative z-10 mt-4 grid">{configure}</div> : <button
          type="button"
          aria-pressed={picked}
          disabled={!picked && isFull}
          onClick={() => toggle(pkg.slug)}
          className={`press relative z-10 mt-4 inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-xl border-2 px-4 font-kufi text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 ${
            picked ? 'border-ocean text-paper' : 'border-charcoal/15 hover:border-ocean/50'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-0 -z-10 origin-right bg-ocean transition-transform duration-[var(--dur-card)] ease-[var(--ease-out)] ltr:origin-left ${picked ? 'scale-x-100' : 'scale-x-0'}`}
          />
          {picked ? (
            <>
              <CheckIcon className="h-4 w-4" /> {tr('في المقارنة', 'In comparison')}
            </>
          ) : isFull ? (
            tr('المقارنة ممتلئة (4)', 'Comparison full (4)')
          ) : (
            tr('أضف للمقارنة', 'Add to compare')
          )}
          <span className="sr-only">: {translation?.title ?? pkg.title}</span>
        </button>}
      </div>
    </article>
  )
}
