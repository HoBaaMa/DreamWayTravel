import { useEffect, useRef, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import Link from '../i18n/Link'
import { useLocale, type Locale } from '../i18n/locale'
import LanguageSwitch from './LanguageSwitch'
import { Logo } from './ui'
import { PRIMARY_CTA, siteNav } from './siteNav'

type NavItem = (typeof siteNav)[number]

export type MobileMenuProps = {
  onClose: () => void
  isActive: (item: NavItem) => boolean
  isHome: boolean
  /** Viewport point the menu grows from (the trigger's center). */
  origin: { x: number; y: number }
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function CloseButton({ onClose, label, className = '' }: { onClose: () => void; label: string; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <button ref={ref} type="button" onClick={onClose} className={`press grid h-11 w-11 place-items-center rounded-full ${className}`}>
      <span className="sr-only">{label}</span>
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...stroke}>
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  )
}

const navLinkProps = (item: NavItem, isHome: boolean, active: boolean, onClose: () => void) => ({
  to: item.to,
  viewTransition: !('section' in item && isHome),
  onClick: onClose,
  'aria-current': active ? ('page' as const) : undefined,
})

const d = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties

/** Mobile menu: full-screen takeover that grows in a circle from the menu button. */
export default function MobileMenu({ onClose, isActive, isHome, origin }: MobileMenuProps) {
  const { locale, dir, en } = useLocale()
  // Lock page scroll while the menu is open.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={en ? 'Menu' : 'القائمة'}
      dir={dir}
      lang={locale}
      className="menu-circle fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ocean-deep text-paper [--focus:#f4f7fb] lg:hidden"
      style={{ '--ox': `${origin.x}px`, '--oy': `${origin.y}px` } as CSSProperties}
    >
      {/* soft sky glow + dotted flight path */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -start-24 h-72 w-72 rounded-full bg-sky/25 blur-3xl" />
      <svg aria-hidden="true" className="pointer-events-none absolute end-0 bottom-24 h-64 w-64 text-sky/30" viewBox="0 0 200 200" fill="none">
        <path d="M190 10C120 40 160 110 90 120S20 180 10 195" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
      </svg>
      <div className="relative flex items-center justify-between px-6 pt-5">
        <Logo className="h-10" light />
        <CloseButton onClose={onClose} label={en ? 'Close menu' : 'إغلاق القائمة'} className="bg-paper/10 hover:bg-paper/20" />
      </div>
      <p className="animate-rise relative px-6 pt-10 text-sm text-sky" style={d(150)}>
        {en ? 'Where to this time?' : 'إلى أين هذه المرة؟'}
      </p>
      <nav aria-label={en ? 'Mobile menu' : 'قائمة الجوال'} className="relative flex-1 px-6 pt-3">
        {siteNav.map((item, i) => {
          const active = isActive(item)
          return (
            <Link
              key={item.to}
              {...navLinkProps(item, isHome, active, onClose)}
              style={d(200 + i * 60)}
              className="animate-rise group flex items-baseline gap-4 border-b border-paper/10 py-3.5"
            >
              <span className="w-6 text-xs text-sky/80 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className={`font-kufi text-[1.7rem] leading-tight font-bold transition-colors group-hover:text-sky ${active ? 'text-sky' : ''}`}>
                {item.label[locale as Locale]}
              </span>
              {active && <span className="ms-auto h-2 w-2 self-center rounded-full bg-accent" aria-hidden="true" />}
            </Link>
          )
        })}
      </nav>
      <div className="animate-rise relative space-y-3 px-6 pt-6 pb-8" style={d(600)}>
        <Link
          to={PRIMARY_CTA.to}
          viewTransition={!isHome}
          onClick={onClose}
          className="press flex min-h-13 items-center justify-center rounded-2xl bg-accent font-kufi font-bold text-charcoal"
        >
          {PRIMARY_CTA.label[locale]}
        </Link>
        <div className="flex justify-center">
          <LanguageSwitch className="text-paper/80 hover:bg-paper/10 hover:text-paper" />
        </div>
      </div>
    </div>,
    document.body,
  )
}
