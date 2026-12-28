import { useState } from 'react'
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
  previewDesigns,
}: {
  previewDesigns?: boolean
  title?: string
  text?: string
  action?: Action
  secondary?: Action
}) {
  if (previewDesigns) return <ClosingPreview />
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

const designs = ['الغروب', 'تذكرة سفر', 'بسيط'] as const

function ClosingPreview() {
  const [design, setDesign] = useState<(typeof designs)[number]>('الغروب')
  const sunset = design === 'الغروب'
  const ticket = design === 'تذكرة سفر'
  const cta = (
    <a href="#feel" className={`press inline-flex min-h-14 items-center justify-center gap-5 rounded-xl px-7 font-kufi font-bold transition-colors ${
      sunset ? 'bg-accent text-charcoal hover:bg-[#ff8577] [--focus:white]' : 'bg-ocean text-white hover:bg-ocean-deep'
    }`}>
      {PRIMARY_CTA.label}
      <Arrow className="text-xl" />
    </a>
  )

  return (
    <section aria-labelledby="cta-title" className="mx-auto mt-12 max-w-7xl px-4 pb-10 md:mt-20 md:px-8">
      <div role="group" aria-label="معاينة تصميم البطاقة" className="mx-auto mb-6 flex w-fit rounded-full border border-sand bg-white p-1 text-sm font-semibold text-ocean">
        {designs.map((name) => (
          <button key={name} type="button" aria-pressed={design === name} onClick={() => setDesign(name)}
            className="min-h-10 cursor-pointer rounded-full px-4 transition-colors hover:bg-paper aria-pressed:bg-ocean aria-pressed:text-white sm:px-6">
            {name}
          </button>
        ))}
      </div>
      <div key={design} className={`animate-fade relative isolate overflow-hidden rounded-3xl ${
        sunset ? 'bg-ocean-deep text-white' : ticket ? 'grid bg-white text-ocean shadow-[0_10px_45px_#2b2d6e12] md:grid-cols-[1fr_32%]' : 'bg-sky/20 text-center text-ocean'
      }`}>
        {sunset && <Sunset />}
        <div className={`relative px-6 py-10 md:px-12 md:py-16 lg:px-16 ${sunset ? 'pb-52 md:w-[58%]' : ''}`}>
          {ticket && (
            <div aria-hidden="true" dir="ltr" className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[.18em]">
              DREAMWAY <span className="grow border-t border-dashed border-sky" /> BOARDING PASS
            </div>
          )}
          {!ticket && !sunset && (
            <svg aria-hidden="true" viewBox="0 0 180 44" className="mx-auto mb-5 w-44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M1 25h51m76 0h51" strokeDasharray="3 6" />
              <path d="M73 26a17 17 0 0 1 34 0M90 1v4M69 9l4 4m38-4-4 4" stroke="var(--color-accent)" />
              <path d="M62 26h56M69 34q5 4 10 0t10 0 10 0 10 0M80 42h20" />
            </svg>
          )}
          <h2 id="cta-title" className="font-kufi text-[clamp(1.55rem,3.2vw,2.8rem)] leading-[1.55] font-bold text-balance">
            {sunset ? 'جاهز لمغامرتك الجاية؟' : ticket ? 'رحلتك الجاية تبدأ هنا' : 'نفسك تحس بإيه؟'}
          </h2>
          <p className={`mt-3 max-w-md text-lg leading-relaxed text-pretty ${sunset ? 'text-white/85' : 'text-charcoal/80'} ${!sunset && !ticket ? 'mx-auto' : ''}`}>
            {sunset ? 'بحر هادي ولا مغامرة في الجبل؟ اختار إحساسك وشوف الرحلات اللي تناسبك.' : ticket ? 'اختار الإحساس اللي بتدور عليه، وقارن بين الوجهات قبل ما تقرّر.' : 'ابدأ بإحساسك، وهنرشّح لك وجهات على مزاجك.'}
          </p>
          {!ticket && <div className="mt-7">{cta}</div>}
        </div>
        {ticket && (
          <div className="relative flex flex-col items-center justify-center gap-6 border-t-2 border-dashed border-sand bg-sky/15 px-3 py-8 md:border-t-0 md:border-r-2">
            <span aria-hidden="true" className="absolute -top-4 -right-4 size-8 rounded-full bg-paper" />
            <span aria-hidden="true" className="absolute -top-4 -left-4 size-8 rounded-full bg-paper md:top-auto md:-right-4 md:-bottom-4" />
            {cta}
            <div aria-hidden="true" className="h-9 w-48 opacity-60" style={{ background: 'repeating-linear-gradient(90deg,#2b2d6e 0 2px,transparent 2px 5px,#2b2d6e 5px 6px,transparent 6px 8px,#2b2d6e 8px 12px,transparent 12px 14px,#2b2d6e 14px 15px,transparent 15px 19px)' }} />
          </div>
        )}
      </div>
    </section>
  )
}

function Sunset() {
  return (
    <svg aria-hidden="true" viewBox="0 0 620 380" preserveAspectRatio="xMinYMax meet" className="absolute bottom-0 left-0 h-52 w-full md:h-full md:w-[52%]">
      <defs>
        <linearGradient id="closing-sun" x2="0" y2="1">
          <stop stopColor="#ffcf93" /><stop offset="1" stopColor="#ff6b5a" />
        </linearGradient>
      </defs>
      <circle cx="238" cy="232" r="172" fill="#7cc0e6" opacity=".05" />
      <circle cx="238" cy="232" r="138" fill="#7cc0e6" opacity=".08" />
      <circle cx="238" cy="232" r="106" fill="url(#closing-sun)" />
      <path fill="#5869a8" d="M0 200l62-22 87 54 43-11 64 35 121-68 99 76 66 32H0Z" />
      <path fill="#384988" d="M0 165l82 44 32 5 116 63 99-30 33-25 94 38 102 38H0Z" />
      <path fill="#7cc0e6" d="M0 277h520v103H0z" />
      <path stroke="#ffcf93" strokeWidth="5" strokeLinecap="round" d="M165 280h142m-110 10h85m-111 11h86m-45 12h65m-82 13h48m-10 12h26" />
      <path fill="#161940" d="M0 236l93 52 65 15-52 9 134 41 90 27H0Z" />
      <path fill="#1f2152" d="M620 211Q487 219 402 281l-74 16 87 8-186 49-72 26h463Z" />
      <path fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" d="M-8 75C121 180 134 10 189 54S89 158 315 89" />
      <path fill="white" transform="translate(310 89) rotate(-20)" d="M0 0l15-2-1-33 8-1 14 32 19-1q17 5 0 10L36 4 22 36l-8-1 1-33L0 0l-8 10h-5l3-14-3-10h5Z" />
    </svg>
  )
}
