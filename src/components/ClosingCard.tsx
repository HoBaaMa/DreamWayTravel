import { Link } from 'react-router'
import { Arrow } from './ui'
import { PRIMARY_CTA } from './siteNav'

type Action = { to: string; label: string }

/**
 * Closing call to action. Defaults to the landing page version (in-page anchor to the feeling picker);
 * other pages pass route actions, rendered as router links.
 */
export default function ClosingCard({
  title = 'جاهز لمغامرتك الجاية؟',
  text = 'اختار الإحساس اللي بتدور عليه، وشوف الوجهات والرحلات اللي تناسبك وقارن بينها قبل ما تقرّر.',
  action,
  secondary,
  travellers,
}: {
  travellers?: boolean
  title?: string
  text?: string
  action?: Action
  secondary?: Action
}) {
  if (travellers) return <TravellerCard />
  const primaryClass = 'press mt-7 inline-flex min-h-14 items-center gap-4 rounded-xl bg-accent px-7 font-kufi font-bold text-charcoal hover:bg-accent/85'
  return (
    <section className="relative isolate mt-12 overflow-hidden px-5 pt-24 pb-8 md:mt-20 md:pt-32" aria-labelledby="cta-title">
      <svg aria-hidden="true" viewBox="0 0 420 170" className="absolute top-0 left-0 w-[min(62vw,30rem)] text-sky md:w-[35vw] lg:max-w-lg" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path strokeDasharray="6 7" d="M-8 104Q58 172 116 131" />
        <g transform="rotate(-16 240 90)" fill="var(--color-paper)">
          <path d="M230 80l-56-53h19l103 53" />
          <path d="M78 83l47 6 209-10q28-1 40 12 27 15-12 19l-210 2q-45-1-74-29Z" />
          <path d="M95 89L79 31h10q6 0 10 6l34 51M105 97L57 82h21l54 15zM274 100l-118 55h-26l86-54" />
          <path d="M269 107h22q6 0 6 8t-6 8h-20q-15-8-2-16Z" />
          <ellipse cx="291" cy="115" rx="4" ry="8" />
          <path d="M355 85l-5 7h23l-6-6zM96 64h16M98 70h18M100 76h20M313 105h50" />
          <path strokeWidth="4" strokeDasharray=".5 8" d="M147 96l190-6" />
        </g>
      </svg>
      <div data-reveal="clip" className="relative mx-auto max-w-3xl rounded-3xl border border-sand/75 bg-white px-5 py-9 text-center shadow-[0_8px_30px_#2b2d6e0d] md:px-10 md:py-12">
        <h2 id="cta-title" className="font-kufi text-[clamp(1.5rem,3.2vw,2.65rem)] leading-[1.55] font-bold text-ocean">{title}</h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-[1.8] text-charcoal/80 md:text-lg">{text}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5">
          {action ? (
            <Link to={action.to} viewTransition className={primaryClass}>
              {action.label}
              <Arrow className="text-xl" />
            </Link>
          ) : (
            <a href="#feel" className={primaryClass}>
              {PRIMARY_CTA.label}
              <Arrow className="text-xl" />
            </a>
          )}
          {secondary && (
            <Link to={secondary.to} viewTransition className="press mt-7 inline-flex min-h-14 items-center rounded-xl border-2 border-ocean/30 px-6 font-kufi font-bold text-ocean hover:border-ocean">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

function TravellerCard() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto mt-12 max-w-7xl px-4 pt-[15vw] pb-10 md:mt-20 md:px-8 md:pt-[min(7vw,6rem)]">
      <div className="animate-fade relative isolate rounded-3xl bg-ocean-deep text-white">
        <div aria-hidden="true" className="relative -top-[15vw] -mb-[15vw] h-[88vw] max-h-[32rem] overflow-hidden rounded-b-3xl md:absolute md:bottom-0 md:left-0 md:mb-0 md:h-auto md:max-h-none md:w-[45%] md:rounded-br-none md:top-[max(-7vw,-6rem)]">
          <img src="/images/closing-travellers.webp" alt="" loading="lazy" className="size-full object-cover object-top" />
        </div>
        <FlightPath />
        <div className="relative px-6 py-9 md:w-[55%] md:px-8 md:py-12 lg:px-16 lg:py-16">
          <h2 id="cta-title" className="font-kufi text-[clamp(1.55rem,3.2vw,2.8rem)] leading-[1.55] font-bold text-balance">
            جاهز لمغامرتك الجاية؟
          </h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-pretty text-white/85">
            بحر هادي ولا مغامرة في الجبل؟ اختار إحساسك وشوف الرحلات اللي تناسبك.
          </p>
          <a href="#feel" className="press mt-7 inline-flex min-h-14 items-center justify-center gap-5 rounded-xl bg-accent px-7 font-kufi font-bold text-charcoal transition-colors [--focus:white] hover:bg-[#ff8577]">
            {PRIMARY_CTA.label}
            <Arrow className="text-xl" />
          </a>
        </div>
      </div>
    </section>
  )
}

function FlightPath() {
  return (
    <svg aria-hidden="true" viewBox="0 0 390 160" className="absolute top-2 left-0 w-[22%] md:left-[39%] md:w-[16%]">
      <path fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" d="M3 75C121 180 134 10 189 54S89 158 315 89" />
      <path fill="white" transform="translate(310 89) rotate(-20)" d="M0 0l15-2-1-33 8-1 14 32 19-1q17 5 0 10L36 4 22 36l-8-1 1-33L0 0l-8 10h-5l3-14-3-10h5Z" />
    </svg>
  )
}
