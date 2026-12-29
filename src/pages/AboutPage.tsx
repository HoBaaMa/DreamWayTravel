import { useState } from 'react'
import Link from '../i18n/Link'
import ClosingCard from '../components/ClosingCard'
import { Arrow, DemoTag, Eyebrow, HeroLines, delay, useDocumentTitle } from '../components/ui'
import { about } from '../data/about'
import { destinations } from '../data/destinations'
import { destinationsLabel, packages, packagesLabel } from '../data/packages'
import { tr } from '../i18n/locale'

// About Us — "Route Lines" storytelling: departure (hero) → who we are → mission to vision as one
// drawn route → values as stops → the site experience → closing CTA. All copy lives in data/about.ts.

const stats = { destinations: destinationsLabel(destinations.length), packages: packagesLabel(packages.length) }

export default function AboutPage() {
  useDocumentTitle(about.meta.title, about.meta.description)
  return (
    <div className="overflow-x-clip">
      <Hero />
      <WhoWeAre />
      <MissionVision />
      <Values />
      <Experience />
      <ClosingCard artwork="camera" {...about.closing} />
    </div>
  )
}

function Hero() {
  const h = about.hero
  return (
    // Full-bleed, full-screen: pulled up behind the floating sticky header (74px mobile, 86px md+).
    <section className="-mt-[74px] md:-mt-[86px]" aria-labelledby="about-title">
      <div className="relative isolate flex h-[100svh] min-h-[36rem] flex-col overflow-hidden bg-ocean-deep text-paper [--focus:var(--color-sky)]">
        <div className="animate-fade absolute inset-0 -z-10">
          {/* Portrait screens crop toward the traveler (left third of the photo). */}
          <img src={h.image.src} alt={h.image.alt} fetchPriority="high" className="hero-settle hero-drift h-full w-full object-cover object-[24%_50%] sm:object-[35%_60%] lg:object-[50%_70%]" style={delay(60)} />
        </div>
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ocean-deep/80 via-ocean-deep/30 to-charcoal/75" />

        {/* A flight path across the sky, ending at the horizon. Separate portrait and landscape curves so it never stretches. Decorative. */}
        <svg aria-hidden="true" viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full text-sky ltr:-scale-x-100 md:hidden">
          {/* Hugs the start edge past the headline, then sweeps across the lower sky toward the horizon. */}
          <path className="about-hero-path" pathLength="1" d="M425 100C385 210 405 400 340 480S150 520 -30 610" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="0.008 0.013" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 hidden h-full w-full text-sky ltr:-scale-x-100 md:block">
          <path className="about-hero-path" pathLength="1" d="M1240 120C1010 70 930 260 760 250S520 120 380 230 140 470 -40 430" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="0.006 0.01" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="mx-auto w-full max-w-4xl px-6 pt-[calc(74px+3rem)] text-center max-md:[@media(max-height:720px)]:pt-[calc(74px+1.75rem)] md:pt-[calc(86px+5rem)]">
          <div className="hero-in flex justify-center" style={delay(80)}>
            <Eyebrow light>{h.eyebrow}</Eyebrow>
          </div>
          <h1 id="about-title" className="mt-6 font-kufi text-[clamp(2.2rem,6.4vw,4.6rem)] leading-[1.45] font-bold [text-shadow:0_4px_30px_rgba(23,26,43,0.45)] [text-wrap:balance] max-md:[@media(max-height:720px)]:mt-4 max-md:[@media(max-height:720px)]:text-[1.9rem]">
            <HeroLines lines={[h.lines[0], <span className="font-display text-[1.15em] text-sky italic">{h.lines[1]}</span>]} start={200} step={180} />
          </h1>
          <p className="hero-in mx-auto mt-6 max-w-2xl text-lg leading-[1.9] text-paper/90 [text-shadow:0_2px_16px_rgba(23,26,43,0.6)] max-md:[@media(max-height:720px)]:mt-4 max-md:[@media(max-height:720px)]:text-base max-md:[@media(max-height:720px)]:leading-[1.8] md:text-xl" style={delay(620)}>
            {h.text}
          </p>
        </div>

        <a href="#who" className="hero-in group mx-auto mt-auto mb-6 flex min-h-11 flex-col items-center gap-3 pt-8 text-sm font-medium text-paper/85 hover:text-paper" style={delay(900)}>
          {h.scrollCue}
          <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-paper/30">
            <span className="about-scroll-dot absolute inset-x-0 top-0 h-4 bg-sky" />
          </span>
        </a>
        <span className="absolute start-4 bottom-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-charcoal md:start-6 md:bottom-6">{tr('صورة توضيحية', 'Illustrative photo')}</span>
      </div>
    </section>
  )
}

function WhoWeAre() {
  const w = about.who
  return (
    <section id="who" className="scroll-mt-28 px-4 py-20 md:px-8 md:py-28" aria-labelledby="who-title">
      <div className="mx-auto grid max-w-[88rem] items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 lg:pe-6">
          <Eyebrow n="01">{w.eyebrow}</Eyebrow>
          <h2 id="who-title" data-reveal="mask" className="mt-5 font-kufi text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.6] font-bold text-ocean">
            {w.title}
          </h2>
          <p data-reveal className="mt-6 font-kufi text-[clamp(1.55rem,3.3vw,2.6rem)] leading-[1.75] font-bold text-charcoal [text-wrap:pretty]">
            {w.statement.map((s, i) =>
              s.mark ? (
                <mark key={i} className="about-mark bg-transparent text-ocean">
                  {s.text}
                </mark>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>
          <p data-reveal className="mt-8 max-w-xl border-s-2 border-sand ps-5 text-lg leading-[1.9] text-charcoal/80">
            {w.support}
          </p>
          <DemoTag className="mt-6 text-charcoal/70">{tr('نص مبدئي، قيد الاعتماد', 'Provisional copy, pending approval')}</DemoTag>
        </div>

        {/* Layered collage: a tall photo with a postcard inset and a short route between them. */}
        <div className="relative mx-auto w-full max-w-md pb-16 sm:max-w-lg lg:col-span-5 lg:max-w-none">
          <figure data-reveal="clip" className="overflow-hidden rounded-3xl">
            <img src={w.images.main.src} alt={w.images.main.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
          </figure>
          <figure data-parallax="0.08" className="absolute start-2 bottom-0 w-[46%] rotate-[-4deg] rounded-2xl bg-white p-2 shadow-[0_24px_50px_-24px_rgba(23,26,43,0.55)] sm:-start-10">
            <img src={w.images.inset.src} alt={w.images.inset.alt} loading="lazy" decoding="async" className="aspect-square w-full rounded-xl object-cover" />
          </figure>
          <svg aria-hidden="true" viewBox="0 0 200 120" className="absolute -end-2 -top-10 w-36 text-ocean md:w-44" fill="none">
            <path d="M8 110C40 30 120 90 150 30" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
            <circle cx="8" cy="110" r="5" fill="var(--color-accent)" />
            <path d="M150 30l12-18 4 14 14 4-18 6z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  )
}

function MissionVision() {
  const pins = [about.mission, about.vision]
  return (
    <section className="relative isolate overflow-hidden bg-ocean px-4 py-20 text-paper [--focus:var(--color-sky)] md:px-8 md:py-28" aria-labelledby="mission-title">
      <img src="/images/b-luxor.webp" alt="" aria-hidden="true" loading="lazy" data-parallax="0.06" className="absolute inset-x-0 -top-[10%] -z-10 h-[120%] w-full object-cover opacity-[0.12] mix-blend-luminosity" />
      <div className="mx-auto max-w-[88rem]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow n="02" light>
              {tr('من الانطلاق للوجهة', 'From departure to destination')}
            </Eyebrow>
            <h2 id="mission-title" data-reveal="mask" className="mt-4 font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
              {tr('إحنا ماشيين لفين؟', 'Where are we heading?')}
            </h2>
          </div>
          <DemoTag className="text-sky">{tr('صياغة مبدئية', 'Provisional wording')}</DemoTag>
        </div>

        <div data-reveal="route" className="about-route relative mt-14 grid gap-16 md:mt-20 lg:grid-cols-2 lg:gap-0">
          {/* Desktop: one curve from the mission pin down to the vision pin. Mobile: a vertical dashed line. */}
          <svg aria-hidden="true" viewBox="0 0 1000 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
            <path d="M968 30C760 30 700 380 470 300S180 340 32 370" fill="none" stroke="var(--color-sky)" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path className="about-ink" pathLength="1" strokeDasharray="1" d="M968 30C760 30 700 380 470 300S180 340 32 370" fill="none" stroke="var(--color-sky)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span aria-hidden="true" className="absolute start-[1.1rem] top-10 bottom-10 border-s-2 border-dashed border-sky/40 lg:hidden" />

          {pins.map((p, i) => (
            <article key={p.title} className={`relative flex gap-5 ${i === 1 ? 'lg:col-start-2 lg:mt-48 lg:justify-self-end' : 'lg:pe-16'}`}>
              <span aria-hidden="true" className={`about-pin relative mt-2 grid h-9 w-9 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-sky' : 'bg-accent'}`}>
                <span className="h-3 w-3 rounded-full bg-ocean" />
              </span>
              <div className="max-w-lg">
                <p className="text-sm font-medium text-sky">{p.label}</p>
                <h3 className="mt-1 font-kufi text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.4] font-bold">
                  {p.title}
                </h3>
                <p className="mt-4 text-lg leading-[1.95] text-paper/90 md:text-xl">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Values() {
  const v = about.values
  const [active, setActive] = useState(0)
  return (
    <section className="px-4 py-20 md:px-8 md:py-28" aria-labelledby="values-title">
      <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Eyebrow n="03">{v.eyebrow}</Eyebrow>
          <h2 id="values-title" data-reveal="mask" className="mt-4 font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
            {v.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-[1.85] text-charcoal/75">{v.intro}</p>
          {/* Photo that follows the value under the pointer (desktop only, decorative). */}
          <div aria-hidden="true" className="relative mt-10 hidden aspect-[5/4] overflow-hidden rounded-3xl bg-sand lg:block">
            {v.items.map((item, i) => (
              <img
                key={item.title}
                src={item.image.src}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-out)] ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
              />
            ))}
            <span className="absolute start-4 bottom-4 rounded-full bg-paper/90 px-4 py-1.5 font-kufi text-sm font-bold text-ocean">{v.items[active].title}</span>
          </div>
        </div>

        <ol data-reveal="stagger" className="relative">
          {v.items.map((item, i) => (
            <li
              key={item.title}
              onPointerEnter={() => setActive(i)}
              className={`about-value group relative grid grid-cols-[3.25rem_1fr] gap-x-4 border-b border-charcoal/10 py-8 first:pt-2 md:grid-cols-[5rem_1fr] md:gap-x-8 md:py-10 ${i === active ? 'is-active' : ''}`}
            >
              <span aria-hidden="true" className="font-display text-[2.6rem] leading-none font-bold text-sand transition-colors duration-300 group-[.is-active]:text-accent md:text-[3.6rem]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-kufi text-[clamp(1.3rem,2.4vw,1.9rem)] leading-[1.5] font-bold transition-colors duration-300 group-[.is-active]:text-ocean">{item.title}</h3>
                <p className="mt-2 max-w-lg text-base leading-[1.85] text-charcoal/75 md:text-lg">{item.text}</p>
              </div>
              <span aria-hidden="true" className="about-value-line absolute start-0 -bottom-px h-0.5 w-full rounded-full bg-ocean" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Experience() {
  const e = about.experience
  return (
    <section className="bg-white px-4 py-20 md:px-8 md:py-28" aria-labelledby="experience-title">
      <div className="mx-auto max-w-[88rem]">
        <Eyebrow n="04">{e.eyebrow}</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 id="experience-title" data-reveal="mask" className="font-kufi text-[clamp(2rem,4.2vw,3rem)] leading-[1.4] font-bold">
            {e.title}
          </h2>
          <p className="max-w-sm text-base leading-[1.8] text-charcoal/70">{e.intro}</p>
        </div>

        <ol data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2 lg:flex lg:h-[34rem] lg:gap-3">
          {e.steps.map((s, i) => (
            <li key={s.title} className="about-panel lg:min-w-0 lg:flex-1">
              <Link
                to={s.to}
                viewTransition
                className="group relative isolate flex h-[24rem] flex-col justify-end overflow-hidden rounded-3xl bg-ocean-deep p-6 text-paper [--focus:var(--color-sky)] lg:h-full"
              >
                <img src={s.image.src} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-10 h-full w-full object-cover transition-[scale] duration-700 ease-[var(--ease-out)] group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/5" />
                <span className="absolute start-6 top-6 flex items-center gap-3 font-kufi text-sm font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-paper text-ocean">{i + 1}</span>
                  {s.stat && <span className="rounded-full bg-charcoal/45 px-3 py-1 text-xs backdrop-blur-sm">{tr(`${stats[s.stat]} للعرض`, `${stats[s.stat]} to explore`)}</span>}
                </span>
                <h3 className="font-kufi text-2xl leading-[1.5] font-bold">{s.title}</h3>
                <p className="about-panel-text mt-2 text-base leading-[1.8] text-paper/90">{s.text}</p>
                <span className="mt-4 inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold underline decoration-sky decoration-2 underline-offset-8">
                  {s.cta}
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm leading-[1.8] text-charcoal/65">
          <DemoTag className="me-2 text-ocean-deep">{tr('محتوى توضيحي', 'Illustrative content')}</DemoTag>
          {tr('الوجهات والباقات المعروضة على الموقع تجريبية لأغراض العرض.', 'The destinations and packages on this site are samples for demonstration.')}
        </p>
      </div>
    </section>
  )
}
