import { Link } from 'react-router'
import { Logo } from './ui'
import { siteNav } from './siteNav'

export default function SiteFooter() {
  return (
    <footer className="px-4 pb-6 md:px-8">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-8 border-t-2 border-sand px-2 pt-10 pb-4 md:flex-row md:items-end md:justify-between md:px-4">
        <div>
          <Link to="/" viewTransition className="inline-flex rounded-lg" aria-label="DreamWay Travel — الرئيسية">
            <Logo className="h-16 md:h-20" />
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-[1.8] text-charcoal/70">نسخة تجريبية للمراجعة. كل الوجهات والرحلات والباقات المعروضة توضيحية.</p>
        </div>
        <nav aria-label="روابط التذييل" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {siteNav.map((item) => (
            <Link key={item.to} to={item.to} viewTransition className="inline-flex min-h-11 items-center text-charcoal/80 hover:text-ocean">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
