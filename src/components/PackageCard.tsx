import { Link } from 'react-router'
import { useCompare } from '../compare/useCompare'
import { daysLabel, formatPrice, typeLabel, type TravelPackage } from '../data/packages'
import { Arrow, CheckIcon } from './ui'

/**
 * Reusable package card. The title link is stretched over the whole card (no nested links);
 * the compare toggle sits above it on its own layer.
 */
export default function PackageCard({ pkg, headingLevel = 'h3' }: { pkg: TravelPackage; headingLevel?: 'h2' | 'h3' }) {
  const { has, toggle, isFull } = useCompare()
  const picked = has(pkg.slug)
  const H = headingLevel
  const hero = pkg.images[0]

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-2 transition-[box-shadow,transform] duration-300 focus-within:ring-ocean hover:shadow-[0_22px_44px_-28px_rgba(32,41,44,0.45)] motion-safe:hover:-translate-y-1 ${
        picked ? 'ring-ocean' : 'ring-charcoal/5'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={hero.src} alt={hero.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium">باقة تجريبية</span>
          <span className="rounded-full bg-ocean px-3 py-1 font-kufi text-xs font-bold text-paper">{typeLabel(pkg.type)}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-charcoal/70">
          {pkg.destination.name}
          {pkg.destination.name !== pkg.destination.country && ` · ${pkg.destination.country}`}
        </p>
        <div className="mt-1 flex items-start justify-between gap-4">
          <H className="font-kufi text-xl leading-[1.55] font-bold">
            <Link to={`/trips/${pkg.slug}`} className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {pkg.title}
            </Link>
          </H>
          <p className="shrink-0 rounded-2xl bg-paper px-3 py-2 text-center">
            <span className="block font-kufi text-2xl leading-none font-bold">{pkg.days}</span>
            <span className="mt-1 block text-xs">{pkg.days > 10 ? 'يومًا' : 'أيام'}</span>
            <span className="sr-only">المدة {daysLabel(pkg.days)}</span>
          </p>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-[1.8] text-charcoal/75">{pkg.summary}</p>

        <ul className="mt-4 mb-6 space-y-1.5 text-sm">
          {pkg.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-ocean" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-charcoal/10 pt-5">
          <p>
            <span className="block text-xs text-charcoal/65">يبدأ من · سعر تجريبي</span>
            <span className="font-kufi text-lg font-bold text-ocean-deep">{formatPrice(pkg.samplePrice)}</span>
            <span className="text-xs text-charcoal/65"> للفرد</span>
          </p>
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-kufi text-sm font-bold text-ocean">
            التفاصيل
            <Arrow className="transition-transform group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
          </span>
        </div>

        <button
          type="button"
          aria-pressed={picked}
          disabled={!picked && isFull}
          onClick={() => toggle(pkg.slug)}
          className={`press relative z-10 mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 px-4 font-kufi text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            picked ? 'border-ocean bg-ocean/10 text-ocean-deep' : 'border-charcoal/15 hover:border-ocean/50'
          }`}
        >
          {picked ? (
            <>
              <CheckIcon className="h-4 w-4" /> في المقارنة
            </>
          ) : isFull ? (
            'المقارنة ممتلئة (4)'
          ) : (
            'أضف للمقارنة'
          )}
          <span className="sr-only">: {pkg.title}</span>
        </button>
      </div>
    </article>
  )
}
