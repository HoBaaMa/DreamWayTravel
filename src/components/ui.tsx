import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { tr } from '../i18n/locale'
import { DEMO_NOTICE, DEMO_NOTICE_EN } from '../data/packages'

/** Forward arrow. Drawn pointing right, mirrored in RTL because its meaning is directional. */
export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={`arrow-nudge h-[1em] w-[1em] shrink-0 rtl:-scale-x-100 ${className}`}
    >
      <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Two lines that morph into a cross. */
export function MenuIcon({ open }: { open: boolean }) {
  const line = 'absolute start-0 h-[1.6px] w-6 rounded-full bg-current transition-transform duration-300 ease-[var(--ease-out)]'
  return (
    <span aria-hidden="true" className="relative block h-6 w-6">
      <span className={`${line} top-[7px] ${open ? 'translate-y-[4.5px] rotate-45' : ''}`} />
      <span className={`${line} top-[16px] ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
    </span>
  )
}

/** Marks illustrative content that must not be read as a verified business fact. */
export function DemoTag({ children = tr('محتوى تجريبي', 'Sample content'), className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-current/35 px-2 py-0.5 font-plex text-[11px] leading-5 font-medium ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
      {children}
    </span>
  )
}

/** Isolates Latin/code strings so they render LTR inside Arabic text. */
export function Ltr({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={className}>
      {children}
    </bdi>
  )
}

/** Supplied DreamWay Travel logo. `light` renders the all-white version for dark surfaces. */
export function Logo({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <img
      src="/brand/dreamway-travel-logo.png"
      alt="DreamWay Travel"
      width={1000}
      height={313}
      className={`w-auto ${light ? 'brightness-0 invert' : ''} ${className}`}
    />
  )
}

export function Eyebrow({ n, children, light = false }: { n?: string; children: ReactNode; light?: boolean }) {
  return (
    <p data-reveal="eyebrow" className={`flex items-center gap-3 font-kufi text-sm font-bold ${light ? 'text-paper' : 'text-charcoal/70'}`}>
      {n && <span className="eyebrow-dot grid h-7 w-7 place-items-center rounded-full bg-sand text-xs text-charcoal">{n}</span>}
      {children}
      <span aria-hidden="true" className="eyebrow-line h-0.5 w-10 rounded-full bg-sand" />
    </p>
  )
}

/** Splits a headline into masked lines that rise in sequence. `lines` are rendered as blocks. */
export function HeroLines({ lines, start = 120, step = 130 }: { lines: ReactNode[]; start?: number; step?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="hero-line">
          <span style={{ '--d': start + i * step } as CSSProperties}>{l}</span>
        </span>
      ))}
    </>
  )
}

/** Inline style helper for animation delays used by the hero classes. */
export const delay = (ms: number) => ({ '--d': ms }) as CSSProperties

/** The required demonstration-content notice, shown wherever sample packages appear. */
export function DemoNotice({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  return (
    <p
      role="note"
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm leading-[1.8] ${
        tone === 'dark' ? 'border-paper/25 text-paper' : 'border-sand bg-sand/20 text-charcoal'
      } ${className}`}
    >
      <InfoIcon className="mt-1 h-4 w-4 shrink-0" />
      {tr(DEMO_NOTICE, DEMO_NOTICE_EN)}
    </p>
  )
}

const iconProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'aria-hidden': true } as const

export function InfoIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg {...iconProps} strokeWidth={2} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" strokeLinecap="round" />
    </svg>
  )
}

export function CheckIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg {...iconProps} strokeWidth={2.4} className={className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CrossIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg {...iconProps} strokeWidth={2.4} className={className}>
      <path d="M7 7l10 10M17 7L7 17" strokeLinecap="round" />
    </svg>
  )
}

/** Chevron pointing "forward"; mirrored in RTL. */
export function Chevron({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg {...iconProps} strokeWidth={2} className={`rtl:-scale-x-100 ${className}`}>
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SearchIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg {...iconProps} strokeWidth={2} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

export function FilterIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg {...iconProps} strokeWidth={2} className={className}>
      <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
    </svg>
  )
}

// Defaults captured from the static document shell (index.html / site.json) the first time a page sets metadata.
let defaultMeta: { description: string } | null = null
const metaTag = (selector: string) => document.head.querySelector<HTMLMetaElement>(selector)

/**
 * Sets the page title and, optionally, a page-specific description (meta description and og tags).
 * Pages without a description restore the site default, so metadata never leaks between routes.
 */
export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} | DreamWay Travel` : tr('DreamWay Travel | اكتشف رحلتك القادمة', 'DreamWay Travel | Discover your next journey')
    defaultMeta ??= { description: metaTag('meta[name="description"]')?.content ?? '' }
    const desc = description || defaultMeta.description
    document.title = fullTitle
    metaTag('meta[name="description"]')?.setAttribute('content', desc)
    metaTag('meta[property="og:description"]')?.setAttribute('content', desc)
    metaTag('meta[property="og:title"]')?.setAttribute('content', fullTitle)
  }, [title, description])
}
