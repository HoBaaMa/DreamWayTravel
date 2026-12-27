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
}: {
  title?: string
  text?: string
  action?: Action
  secondary?: Action
}) {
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
