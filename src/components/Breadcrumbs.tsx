import Link from '../i18n/Link'
import { tr } from '../i18n/locale'
import { Chevron } from './ui'

/** Breadcrumb trail. The last item is the current page and is not linked. */
export default function Breadcrumbs({ items }: { items: { to?: string; label: string }[] }) {
  return (
    <nav aria-label={tr('مسار التنقل', 'Breadcrumb')} className="px-4 pt-3 md:px-8 md:pt-6">
      <ol className="mx-auto flex max-w-[88rem] flex-wrap items-center gap-1.5 text-sm text-charcoal/70">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <Chevron className="h-3.5 w-3.5" />}
            {item.to ? (
              <Link to={item.to} viewTransition className="inline-flex min-h-11 items-center hover:text-ocean">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-charcoal">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
