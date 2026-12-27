import { useEffect, type CSSProperties, type ReactNode } from 'react'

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
export function DemoTag({ children = 'محتوى تجريبي', className = '' }: { children?: ReactNode; className?: string }) {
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

/** Supplied DreamWay Travel logo (light-background version). Used only on light surfaces, never recolored. */
export function Logo({ className = '' }: { className?: string }) {
  return <img src="/brand/dreamway-travel-logo.png" alt="DreamWay Travel" width={534} height={207} className={`w-auto ${className}`} />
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

/** Route diagram. Draws itself stop by stop when it scrolls into view. */
export function RouteLine({ stops, className = '' }: { stops: string[]; className?: string }) {
  return (
    <ol data-reveal="route" className={`flex items-start ${className}`} aria-label={`المسار: ${stops.join('، ثم ')}`}>
      {stops.map((r, i) => (
        <li key={r} className="relative flex-1 text-center text-xs font-medium">
          {i < stops.length - 1 && (
            <span aria-hidden="true" className="route-link absolute start-1/2 top-[7px] w-full border-t-2 border-dashed border-current/30" />
          )}
          <span
            aria-hidden="true"
            className={`route-dot relative mx-auto block h-4 w-4 rounded-full border-2 border-current ${i === 0 ? 'bg-sand' : 'bg-white'}`}
          />
          <span className="mt-2 block">{r}</span>
        </li>
      ))}
    </ol>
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
      هذه باقات تجريبية لأغراض العرض، وسيتم تحديثها بالرحلات الفعلية قريباً.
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

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | DreamWay Travel` : 'DreamWay Travel | اكتشف رحلتك حسب إحساسك'
  }, [title])
}
