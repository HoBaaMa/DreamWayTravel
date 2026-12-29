import Link from '../i18n/Link'
import { tr } from '../i18n/locale'
import { useDocumentTitle } from '../components/ui'

export default function NotFoundPage({ message = tr('الصفحة اللي بتدوّر عليها مش موجودة.', "The page you're looking for doesn't exist.") }: { message?: string }) {
  useDocumentTitle(tr('الصفحة غير موجودة', 'Page not found'))
  return (
    <section className="px-4 py-24 text-center md:px-8" aria-labelledby="nf-title">
      <p className="font-kufi text-6xl font-bold text-sand">
        <bdi dir="ltr">404</bdi>
      </p>
      <h1 id="nf-title" className="mt-4 font-kufi text-3xl font-bold">
        {tr('مش لاقيين الصفحة دي', "We couldn't find that page")}
      </h1>
      <p className="mx-auto mt-3 max-w-md leading-[1.8] text-charcoal/70">{message}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/trips" viewTransition className="press inline-flex min-h-12 items-center rounded-xl bg-ocean px-6 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep">
          {tr('تصفّح الباقات', 'Browse packages')}
        </Link>
        <Link to="/destinations" viewTransition className="press inline-flex min-h-12 items-center rounded-xl border-2 border-charcoal/15 px-6 font-kufi text-sm font-bold">
          {tr('الوجهات', 'Destinations')}
        </Link>
        <Link to="/" viewTransition className="press inline-flex min-h-12 items-center rounded-xl border-2 border-charcoal/15 px-6 font-kufi text-sm font-bold">
          {tr('الرئيسية', 'Home')}
        </Link>
      </div>
    </section>
  )
}
