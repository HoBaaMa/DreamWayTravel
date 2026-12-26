import type { ReactNode } from 'react'

/** Forward arrow. Drawn pointing right, mirrored in RTL because its meaning is directional. */
export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={`h-[1em] w-[1em] shrink-0 rtl:-scale-x-100 ${className}`}
    >
      <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
      ) : (
        <path d="M4 8h16M4 16h16" strokeLinecap="round" />
      )}
    </svg>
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

export function PreviewEnd({
  className = '',
  next,
  nextLabel,
}: {
  className?: string
  next: string
  nextLabel: string
}) {
  return (
    <section className={`px-6 py-16 md:px-12 ${className}`} aria-label="نهاية معاينة المفهوم">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-current/20 pt-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-plex text-sm font-medium opacity-60">نهاية معاينة المفهوم</p>
          <p className="mt-2 font-plex text-base leading-[1.8] opacity-80">
            هذه معاينة جزئية لإظهار الاتجاه البصري. أقسام الثقة والدعم والإلهام والدعوة الختامية والتذييل تُستكمل بعد
            اختيار الاتجاه.
          </p>
        </div>
        <a href={next} className="inline-flex items-center gap-2 font-plex text-sm font-medium underline-offset-4 hover:underline">
          {nextLabel}
          <Arrow />
        </a>
      </div>
    </section>
  )
}
