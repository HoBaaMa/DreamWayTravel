import Link from '../i18n/Link'
import { tr } from '../i18n/locale'
import { COMPARE_MAX, useCompare } from '../compare/useCompare'
import { daysLabel, formatPrice, nightsLabel, packages, typeLabel, type TravelPackage } from '../data/packages'
import { DemoNotice } from './ui'
import { routeLine } from '../data/en/stops'

// Built per render so the labels follow the current language.
const rows = (): [string, (p: TravelPackage) => string][] => [
  [tr('الوجهة', 'Destination'), (p) => `${p.destination.name} · ${p.destination.country}`],
  [tr('المسار', 'Route'), (p) => routeLine(p.route)],
  [tr('المدة', 'Duration'), (p) => `${daysLabel(p.days)} · ${nightsLabel(p.nights)}`],
  [tr('نوع الرحلة', 'Trip type'), (p) => typeLabel(p.type)],
  [tr('يناسب', 'Best for'), (p) => p.audience],
  [tr('الإقامة', 'Stay'), (p) => p.accommodation],
  [tr('مستوى النشاط', 'Activity level'), (p) => p.activityLevel],
  [tr('يبدأ من (سعر تجريبي)', 'From (sample price)'), (p) => tr(`${formatPrice(p.samplePrice)} للفرد`, `${formatPrice(p.samplePrice)} per person`)],
]

/** The single comparison view, used inline on the landing page and inside the tray on trip pages. */
export default function ComparePanel({ headingId = 'compare-title' }: { headingId?: string }) {
  const { ids, remove, clear } = useCompare()
  const compared = ids.map((id) => packages.find((p) => p.slug === id)).filter((p): p is TravelPackage => !!p)

  if (compared.length < 2) {
    return (
      <p className="text-center text-sm leading-[1.8] text-charcoal/70">
        {compared.length === 0
          ? tr(`اضغط «قارن» على باقتين أو أكتر (لحد ${COMPARE_MAX}) علشان تشوفهم جنب بعض.`, `Add two or more packages (up to ${COMPARE_MAX}) to compare them side by side.`)
          : tr(`في المقارنة: ${compared[0].title}. اختار باقة كمان علشان تبدأ المقارنة.`, `In your comparison: ${compared[0].title}. Add one more package to start comparing.`)}
      </p>
    )
  }

  return (
    <div className="animate-fade">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 id={headingId} className="font-kufi text-2xl font-bold">
          {tr(compared.length === 2 ? 'مقارنة باقتين' : `مقارنة ${compared.length} باقات`, `Comparing ${compared.length} packages`)}
        </h3>
        <button type="button" onClick={clear} className="press min-h-11 rounded-xl px-3 font-kufi text-sm font-bold underline-offset-4 hover:underline">
          {tr('مسح المقارنة', 'Clear comparison')}
        </button>
      </div>

      {/* Tablet/desktop: side-by-side table */}
      <table className="mt-6 hidden w-full table-fixed border-collapse text-sm md:table">
        <thead>
          <tr>
            <th scope="col" className="w-36 pb-4 text-start font-normal">
              <span className="sr-only">{tr('البند', 'Detail')}</span>
            </th>
            {compared.map((p) => (
              <th key={p.slug} scope="col" className="pe-4 pb-4 text-start align-bottom">
                <img src={p.images[0].src} alt="" loading="lazy" className="mb-3 aspect-[16/10] w-full rounded-xl object-cover" />
                <Link to={`/trips/${p.slug}`} className="block font-kufi text-base leading-[1.5] font-bold hover:text-ocean">
                  {p.title}
                </Link>
                <button
                  type="button"
                  onClick={() => remove(p.slug)}
                  className="mt-1 min-h-9 text-xs font-medium text-charcoal/65 underline-offset-4 hover:text-charcoal hover:underline"
                >
                  {tr('إزالة', 'Remove')}<span className="sr-only">{tr(` ${p.title} من المقارنة`, ` ${p.title} from the comparison`)}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows().map(([label, get]) => (
            <tr key={label} className="border-t border-charcoal/10">
              <th scope="row" className="py-3.5 text-start font-normal text-charcoal/65">
                {label}
              </th>
              {compared.map((p) => (
                <td key={p.slug} className="pe-4 py-3.5 font-medium">
                  {get(p)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: attribute-first list so values stay comparable without sideways scrolling */}
      <div className="mt-5 md:hidden">
        <ul className="flex flex-wrap gap-2" aria-label={tr('الباقات في المقارنة', 'Packages in the comparison')}>
          {compared.map((p, i) => (
            <li key={p.slug}>
              <button
                type="button"
                onClick={() => remove(p.slug)}
                className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-ocean ps-1.5 pe-4 text-xs font-bold text-paper"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-sand text-charcoal">{i + 1}</span>
                {p.title.split(':')[0]}
                <span aria-hidden="true" className="opacity-70">
                  ×
                </span>
                <span className="sr-only">{tr('إزالة من المقارنة', 'Remove from comparison')}</span>
              </button>
            </li>
          ))}
        </ul>
        <dl className="mt-5 divide-y divide-charcoal/10 border-t border-charcoal/10">
          {rows().map(([label, get]) => (
            <div key={label} className="py-4">
              <dt className="text-xs text-charcoal/65">{label}</dt>
              <dd className="mt-2 space-y-1.5">
                {compared.map((p, i) => (
                  <p key={p.slug} className="flex gap-2 text-sm font-medium">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sand text-[10px] font-bold">{i + 1}</span>
                    {get(p)}
                  </p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <DemoNotice className="mt-6" />
    </div>
  )
}
