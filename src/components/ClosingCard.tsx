import Link from '../i18n/Link'
import { tr } from '../i18n/locale'
import { useLocale } from '../i18n/locale'
import { Arrow } from './ui'
import { PRIMARY_CTA } from './siteNav'

type Action = { to: string; label: string }

export default function ClosingCard({
  artwork,
  title = tr('جاهز لمغامرتك الجاية؟', 'Ready for your next adventure?'),
  text = tr('بحر هادي ولا مغامرة في الجبل؟ اختار إحساسك وشوف الرحلات اللي تناسبك.', 'A calm sea or a mountain adventure? Pick your mood and see the trips that suit you.'),
  action,
  secondary,
}: {
  artwork: 'travellers' | 'tickets' | 'explorer' | 'phone' | 'camera'
  title?: string
  text?: string
  action?: Action
  secondary?: Action
}) {
  const home = artwork === 'travellers'
  const { locale } = useLocale()
  const primaryClass = 'press inline-flex min-h-14 items-center justify-center gap-5 rounded-xl bg-accent px-7 font-kufi font-bold text-charcoal transition-colors hover:bg-[#ff8577]'
  return (
    <section aria-labelledby="cta-title" className="mx-auto mt-12 max-w-7xl px-4 pt-[min(15vw,5rem)] pb-10 md:mt-20 md:px-8 md:pt-[min(7vw,6rem)]">
      <div className="animate-fade relative isolate rounded-3xl bg-ocean-deep text-white [--focus:white] md:flex md:flex-row-reverse md:items-center">
        <div aria-hidden="true" className={home
          ? 'relative -top-[min(15vw,5rem)] -mb-[min(15vw,5rem)] h-[88vw] max-h-[32rem] overflow-hidden rounded-b-3xl md:absolute md:top-[max(-7vw,-6rem)] md:bottom-0 md:end-0 md:mb-0 md:h-auto md:max-h-none md:w-[45%] md:rounded-es-none'
          : 'relative mx-auto -top-[min(15vw,5rem)] -mb-[min(15vw,5rem)] max-w-lg md:static md:mt-[max(-7vw,-6rem)] md:mb-0 md:w-[45%] md:self-end'
        }>
          <img src={`/images/closing-${artwork}.webp`} alt="" loading="lazy" width="504" height="497" className={home ? 'size-full object-cover object-top' : 'h-auto w-full'} />
        </div>
        <FlightPath />
        <div className="relative px-6 py-9 md:ms-0 md:me-auto md:w-[55%] md:px-8 md:py-12 lg:px-16 lg:py-16">
          <h2 id="cta-title" className="font-kufi text-[clamp(1.55rem,3.2vw,2.8rem)] leading-[1.55] font-bold text-balance">{title}</h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-pretty text-white/85">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3 max-sm:flex-col">
            {action ? (
              <Link to={action.to} viewTransition className={primaryClass}>
                {action.label}
                <Arrow className="text-xl" />
              </Link>
            ) : (
              <a style={tr(undefined, { fontFamily: "'Playfair Display', serif" })} href="#feel" className={primaryClass}>
                {PRIMARY_CTA.label[locale]}
                <Arrow className="text-xl" />
              </a>
            )}
            {secondary && (
              <Link to={secondary.to} viewTransition className="press inline-flex min-h-14 items-center justify-center rounded-xl border border-white/60 px-5 font-kufi font-bold text-white hover:border-white hover:bg-white/10">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function FlightPath() {
  return (
    <svg aria-hidden="true" viewBox="0 0 390 160" className="absolute top-2 end-0 w-[22%] ltr:-scale-x-100 md:end-[39%] md:w-[16%]">
      <path fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" d="M3 75C121 180 134 10 189 54S89 158 315 89" />
      <path fill="white" transform="translate(310 89) rotate(-20)" d="M0 0l15-2-1-33 8-1 14 32 19-1q17 5 0 10L36 4 22 36l-8-1 1-33L0 0l-8 10h-5l3-14-3-10h5Z" />
    </svg>
  )
}
