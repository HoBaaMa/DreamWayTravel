import { useViewTransitionState } from 'react-router'
import { tr } from '../i18n/locale'
import Link from '../i18n/Link'
import { useLocalePath } from '../i18n/locale'
import type { Destination } from '../data/destinations'
import { packagesLabel } from '../data/packages'
import { Arrow } from './ui'

const scopeLabel = { in: { ar: 'داخل مصر', en: 'In Egypt' }, out: { ar: 'خارج مصر', en: 'Abroad' } } as const

/**
 * Editorial destination card: photo with the essentials always visible on a legible scrim (nothing
 * depends on hover). The name link is stretched over the card, so the whole card is one target.
 * Fills its grid cell; the parent decides the size.
 */
export default function DestinationCard({
  d,
  tripCount,
  feature = false,
  headingLevel = 'h3',
}: {
  d: Destination
  tripCount: number
  feature?: boolean
  headingLevel?: 'h2' | 'h3'
}) {
  const H = headingLevel
  const href = `/destinations/${d.slug}`
  const cover = d.images[0]
  // Only the card being opened carries the shared-image name, so names stay unique.
  const morphing = useViewTransitionState(useLocalePath()(href))

  return (
    <article className="group relative isolate flex h-full min-h-[22rem] w-full flex-col justify-end overflow-hidden rounded-3xl bg-charcoal text-paper ring-2 ring-transparent transition-[box-shadow,translate,--tw-ring-color] duration-[var(--dur-card)] ease-[var(--ease-out)] [--focus:#F4F1EA] focus-within:ring-ocean hover:shadow-[0_26px_50px_-30px_rgba(32,41,44,0.75)] motion-safe:hover:-translate-y-1 md:min-h-0">
      <img
        src={cover.src}
        alt={cover.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: cover.focus, viewTransitionName: morphing ? `dest-${d.slug}` : undefined }}
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-[scale] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/0" />
      <span className="absolute start-4 top-4 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-paper px-3 py-1 font-kufi text-xs font-bold text-charcoal">{tr(scopeLabel[d.scope].ar, scopeLabel[d.scope].en)}</span>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${tripCount > 0 ? 'bg-ocean text-paper' : 'border border-paper/60 bg-charcoal/50 text-paper'}`}>
          {tripCount > 0 ? packagesLabel(tripCount) : tr('لا توجد باقات بعد', 'No packages yet')}
        </span>
      </span>

      <div className={`p-5 ${feature ? 'md:p-8' : 'md:p-6'}`}>
        <p className="text-sm text-paper/80">
          {d.region}
          {d.region !== d.country && ` · ${d.country}`}
        </p>
        <H className={`mt-1 font-kufi leading-[1.4] font-bold ${feature ? 'text-[clamp(1.9rem,3.4vw,3rem)]' : 'text-2xl'}`}>
          <Link to={href} viewTransition className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {d.name}
          </Link>
        </H>
        <p className={`mt-2 text-sm leading-[1.8] text-paper/90 ${feature ? 'max-w-lg md:text-base' : 'line-clamp-2'}`}>{d.shortDescription}</p>
        <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 font-kufi text-sm font-bold text-sky">
          {tr('اكتشف الوجهة', 'Explore destination')}
          <Arrow />
        </span>
      </div>
    </article>
  )
}
