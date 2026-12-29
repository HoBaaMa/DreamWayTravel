import Link from '../i18n/Link'
import { tr } from '../i18n/locale'
import { whatsappMessage } from '../contact/whatsapp'
import WhatsAppButton from './WhatsAppButton'
import { Arrow } from './ui'

/**
 * Package inquiry entry point: opens the contact form with this package preselected, plus a
 * WhatsApp shortcut that stays disabled until a real number is set in src/config/contact.ts.
 */
export default function InquiryCTA({ packageTitle, slug }: { packageTitle: string; slug: string }) {
  return (
    <section id="inquiry" aria-labelledby="inquiry-title" className="scroll-mt-28 rounded-3xl bg-ocean p-6 text-paper [--focus:#F8F8F5] md:p-10">
      <h2 id="inquiry-title" className="font-kufi text-2xl leading-[1.5] font-bold md:text-3xl">
        {tr('عايز تسأل عن الباقة دي؟', 'Have a question about this package?')}
      </h2>
      <p className="mt-3 max-w-xl text-base leading-[1.8]">
        {tr(`«${packageTitle}» باقة تجريبية. افتح نموذج الاستفسار وهتلاقي الباقة مختارة تلقائيًا.`, `“${packageTitle}” is a sample package. Open the inquiry form and it will already be selected for you.`)}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
        <Link
          to={`/contact?type=package&package=${encodeURIComponent(slug)}#inquiry`}
          viewTransition
          className="press inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-paper px-6 font-kufi text-sm font-bold text-ocean-deep hover:bg-white"
        >
          {tr('اسأل عن الباقة دي', 'Ask about this package')}
          <Arrow />
        </Link>
        <WhatsAppButton message={whatsappMessage({ packageTitle })} tone="ghost" noteClassName="text-paper/80" />
      </div>
    </section>
  )
}
