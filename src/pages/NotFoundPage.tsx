import { Link } from 'react-router'
import { useDocumentTitle } from '../components/ui'

export default function NotFoundPage({ message = 'الصفحة اللي بتدوّر عليها مش موجودة.' }: { message?: string }) {
  useDocumentTitle('الصفحة غير موجودة')
  return (
    <section className="px-4 py-24 text-center md:px-8" aria-labelledby="nf-title">
      <p className="font-kufi text-6xl font-bold text-sand">
        <bdi dir="ltr">404</bdi>
      </p>
      <h1 id="nf-title" className="mt-4 font-kufi text-3xl font-bold">
        مش لاقيين الصفحة دي
      </h1>
      <p className="mx-auto mt-3 max-w-md leading-[1.8] text-charcoal/70">{message}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/trips" viewTransition className="press inline-flex min-h-12 items-center rounded-xl bg-ocean px-6 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep">
          تصفّح الباقات
        </Link>
        <Link to="/destinations" viewTransition className="press inline-flex min-h-12 items-center rounded-xl border-2 border-charcoal/15 px-6 font-kufi text-sm font-bold">
          الوجهات
        </Link>
        <Link to="/" viewTransition className="press inline-flex min-h-12 items-center rounded-xl border-2 border-charcoal/15 px-6 font-kufi text-sm font-bold">
          الرئيسية
        </Link>
      </div>
    </section>
  )
}
