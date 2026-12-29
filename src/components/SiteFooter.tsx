import Link from '../i18n/Link'
import { contact, contactText, hasPlaceholders } from '../config/contact'
import { getDestination } from '../data/destinations'
import { DemoTag, Logo, Ltr } from './ui'
import { siteNav } from './siteNav'
import { tr, useLocale } from '../i18n/locale'

const destinations = ['siwa', 'dahab', 'sharm-el-sheikh', 'luxor'].map((slug) => ({
  to: `/destinations/${slug}`,
  label: getDestination(slug)!.name,
}))

function FooterLandscape() {
  return (
    <div aria-hidden="true" className="relative h-[clamp(10rem,19vw,22rem)] overflow-hidden">
      <svg viewBox="0 0 380 210" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" className="absolute start-0 bottom-[26%] h-[74%] text-sky ltr:-scale-x-100">
        <circle cx="221" cy="106" r="43" fill="currentColor" fillOpacity=".14" />
        <path d="M5 195 96 86l87 109M96 86l24 109M77 109l16-3 8 4 13-2M136 195l69-82 71 82M205 113l17 82M223 195l47-57 50 57M270 138l12 57" fill="var(--color-paper)" />
        <path d="M291 196q26-84 4-143h39q-22 59 4 143ZM294 53l-3-10h47l-4 10M298 43V31h33v12M303 31l4-7h15l5 7M315 24V3M301 72h27M305 100h19M304 136h21M300 162h30M305 36v6m6-6v6m7-6v6m6-6v6" />
        <path d="M296 54l29 45-25 63 37 33M333 54l-28 45 25 63-37 33M303 71l21 65-30 58M327 71l-22 65 29 58M315 54v141M128 57q8-2 13 6 3-9 11-10m17-15q6-1 10 4 2-6 8-7M240 63q6-2 10 4 3-7 9-8" />
      </svg>
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="absolute start-0 bottom-0 h-[clamp(6.75rem,16.25vw,7.8rem)] w-full min-w-[36rem] text-sky ltr:-scale-x-100 md:h-[78%]">
        <path fill="currentColor" opacity=".48" d="M0 165Q200 61 432 176C624 270 707 -45 1050 49Q1260 110 1440 95V240H0Z" />
        <path fill="currentColor" opacity=".66" d="M0 130C233 59 327 253 581 180S954 6 1180 57Q1340 89 1440 155V240H0Z" />
        <path fill="var(--color-ocean)" d="M0 143C160 16 300 260 537 206S871 -24 1110 24C1270 56 1365 145 1440 160V240H0Z" />
      </svg>
    </div>
  )
}

export default function SiteFooter() {
  const { locale } = useLocale()
  return (
    <footer>
      <FooterLandscape />
      <div className="-mt-px bg-ocean px-6 pt-8 pb-28 text-paper [--focus:var(--color-sky)] md:px-10 md:pb-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-[1.45fr_1fr_1fr_1.2fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" viewTransition className="inline-flex rounded-xl" aria-label={tr('DreamWay Travel — الرئيسية', 'DreamWay Travel — Home')}>
              <Logo light className="h-14" />
            </Link>
            <p className="mt-4 max-w-64 leading-7 text-paper/85">{tr('من شواطئ دهب لرمال سيوة، بنساعدك تختار الرحلة اللي تشبهك.', 'From the beaches of Dahab to the sands of Siwa, we help you choose the trip that feels like you.')}</p>
          </div>
          {[{ title: tr('روابط سريعة', 'Quick links'), links: siteNav }, { title: tr('اكتشف مصر', 'Discover Egypt'), links: destinations }].map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 font-kufi text-lg font-bold">{title}</h2>
              {links.map(({ to, label }) => (
                <Link key={to} to={to} viewTransition className="flex min-h-10 w-fit items-center text-paper/85 transition-colors hover:text-sky hover:underline">{typeof label === 'string' ? label : label[locale]}</Link>
              ))}
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-3 font-kufi text-lg font-bold">{tr('تواصل معانا', 'Get in touch')}</h2>
            <address className="grid justify-items-start leading-10 text-paper/85 not-italic">
              <span>{contactText(contact.address)}</span>
              <Ltr>{contact.email.value}</Ltr>
              <Ltr>{contact.phone.value}</Ltr>
            </address>
            {hasPlaceholders(contact.address, contact.email, contact.phone) && <DemoTag className="mt-2 text-sky">{tr('بيانات تجريبية', 'Sample details')}</DemoTag>}
            <Link to="/contact" viewTransition className="mt-4 flex min-h-10 w-fit items-center gap-2 font-kufi font-bold text-paper hover:text-sky hover:underline">
              {tr('كل طرق التواصل ونموذج الاستفسار', 'All contact options and the inquiry form')}
            </Link>
          </div>
        </div>
        <p className="mx-auto mt-9 max-w-7xl border-t border-paper/20 pt-5 text-sm text-paper/75">{tr('نسخة تجريبية للمراجعة. كل الوجهات والرحلات والباقات المعروضة توضيحية.', 'Preview version for review. All destinations, trips and packages shown are illustrative.')}</p>
      </div>
    </footer>
  )
}
