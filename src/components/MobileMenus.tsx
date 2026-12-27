import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { Logo } from './ui'
import { PRIMARY_CTA, siteNav } from './siteNav'

export type MenuVariant = 'journey' | 'sheet' | 'drawer' | 'compass'

export const MENU_VARIANTS: { id: MenuVariant; name: string }[] = [
  { id: 'journey', name: 'شاشة الرحلة الكاملة' },
  { id: 'sheet', name: 'اللوحة السفلية' },
  { id: 'drawer', name: 'درج محطات الطريق' },
  { id: 'compass', name: 'مروحة البوصلة' },
]

type NavItem = (typeof siteNav)[number]

export type MobileMenuProps = {
  onClose: () => void
  isActive: (item: NavItem) => boolean
  isHome: boolean
  /** Viewport point the menu grows from (the trigger's center). */
  origin: { x: number; y: number }
}

/* ── Trigger icons, one per variant ─────────────────────────────────────── */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function VariantIcon({ variant }: { variant: MenuVariant }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true" {...stroke}>
      {variant === 'journey' && (
        <>
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          <circle cx="12" cy="12" r="2.2" />
        </>
      )}
      {variant === 'sheet' && (
        <>
          <rect x="4" y="3.5" width="16" height="17" rx="3" />
          <path d="M4 13h16M10 16.5h4" />
        </>
      )}
      {variant === 'drawer' && (
        <>
          <rect x="3.5" y="4" width="17" height="16" rx="3" />
          <path d="M14.5 4v16M17.5 8v.01M17.5 12v.01M17.5 16v.01" />
        </>
      )}
      {variant === 'compass' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z" />
        </>
      )}
    </svg>
  )
}

/* ── Small icons for each nav destination ───────────────────────────────── */
function ItemIcon({ i, className = 'h-6 w-6' }: { i: number; className?: string }) {
  const paths: ReactNode[] = [
    <path key="0" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
    <g key="1"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11Z" /><circle cx="12" cy="10" r="2.2" /></g>,
    <g key="2"><rect x="4" y="7.5" width="16" height="12" rx="2.5" /><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M4 13h16" /></g>,
    <g key="3"><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" strokeDasharray="2 2.4" /></g>,
    <g key="4"><circle cx="9" cy="9" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15.5 6.5a2.6 2.6 0 0 1 0 5M17 14.2A5 5 0 0 1 20.5 19" /></g>,
    <path key="5" d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />,
  ]
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      {paths[i]}
    </svg>
  )
}

function CloseButton({ onClose, className = '' }: { onClose: () => void; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <button ref={ref} type="button" onClick={onClose} className={`press grid h-11 w-11 place-items-center rounded-full ${className}`}>
      <span className="sr-only">إغلاق القائمة</span>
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

/* ── 1. Journey: full-screen takeover that grows in a circle from the button ── */
function JourneyMenu({ onClose, isActive, isHome, origin }: MobileMenuProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="القائمة"
      className="menu-circle fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ocean-deep text-paper [--focus:#f4f7fb]"
      style={{ '--ox': `${origin.x}px`, '--oy': `${origin.y}px` } as CSSProperties}
    >
      {/* soft sky glow + dotted flight path */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -start-24 h-72 w-72 rounded-full bg-sky/25 blur-3xl" />
      <svg aria-hidden="true" className="pointer-events-none absolute end-0 bottom-24 h-64 w-64 text-sky/30" viewBox="0 0 200 200" fill="none">
        <path d="M190 10C120 40 160 110 90 120S20 180 10 195" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
      </svg>
      <div className="relative flex items-center justify-between px-6 pt-5">
        <Logo className="h-10" light />
        <CloseButton onClose={onClose} className="bg-paper/10 hover:bg-paper/20" />
      </div>
      <p className="animate-rise relative px-6 pt-10 text-sm text-sky" style={d(150)}>
        إلى أين هذه المرة؟
      </p>
      <nav aria-label="قائمة الجوال" className="relative flex-1 px-6 pt-3">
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
                {item.label}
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
          {PRIMARY_CTA.label}
        </Link>
        <p className="text-center text-xs text-paper/60">النسخة الإنجليزية في مرحلة لاحقة</p>
      </div>
    </div>
  )
}

/* ── 2. Sheet: thumb-friendly bottom sheet with a tile grid, swipe down to close ── */
function SheetMenu({ onClose, isActive, isHome }: MobileMenuProps) {
  const [drag, setDrag] = useState(0)
  const start = useRef<number | null>(null)
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="القائمة">
      <div className="animate-fade absolute inset-0 bg-charcoal/45 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        className="menu-sheet absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[2rem] bg-paper px-5 pb-6 text-charcoal shadow-[0_-20px_50px_-20px_rgba(23,26,43,0.5)]"
        style={{ transform: drag ? `translateY(${drag}px)` : undefined, transition: start.current === null ? 'transform 240ms var(--ease-out)' : 'none' }}
      >
        <div
          className="flex cursor-grab touch-none justify-center pt-3 pb-4"
          onPointerDown={(e) => {
            start.current = e.clientY
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => start.current !== null && setDrag(Math.max(0, e.clientY - start.current))}
          onPointerUp={() => {
            start.current = null
            if (drag > 90) onClose()
            else setDrag(0)
          }}
          aria-hidden="true"
        >
          <span className="h-1.5 w-12 rounded-full bg-charcoal/15" />
        </div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-kufi text-lg font-bold">استكشف DreamWay</p>
            <p className="text-xs text-charcoal/60">اسحب للأسفل للإغلاق</p>
          </div>
          <CloseButton onClose={onClose} className="bg-charcoal/5 hover:bg-charcoal/10" />
        </div>
        <nav aria-label="قائمة الجوال" className="grid grid-cols-2 gap-3">
          {siteNav.map((item, i) => {
            const active = isActive(item)
            return (
              <Link
                key={item.to}
                {...navLinkProps(item, isHome, active, onClose)}
                style={d(80 + i * 45)}
                className={`press animate-pop flex min-h-24 flex-col justify-between rounded-2xl p-4 transition-colors ${active ? 'bg-ocean text-paper' : 'bg-sky/15 text-charcoal hover:bg-sky/25'} ${i === 0 ? 'col-span-2 min-h-20 flex-row items-center' : ''}`}
              >
                <ItemIcon i={i} className={`h-6 w-6 ${active ? 'text-sky' : 'text-ocean'}`} />
                <span className="font-kufi text-[0.95rem] font-bold">{item.label}</span>
              </Link>
            )
          })}
        </nav>
        <Link
          to={PRIMARY_CTA.to}
          viewTransition={!isHome}
          onClick={onClose}
          className="press mt-4 flex min-h-13 items-center justify-center rounded-2xl bg-accent font-kufi font-bold text-charcoal"
        >
          {PRIMARY_CTA.label}
        </Link>
      </div>
    </div>
  )
}

/* ── 3. Drawer: side panel where each link is a stop on a route line ── */
function DrawerMenu({ onClose, isActive, isHome }: MobileMenuProps) {
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="القائمة">
      <div className="animate-fade absolute inset-0 bg-ocean-deep/55 backdrop-blur-[3px]" onClick={onClose} aria-hidden="true" />
      <div className="menu-drawer absolute inset-y-0 start-0 flex w-[86%] max-w-sm flex-col overflow-y-auto rounded-e-[2rem] bg-paper text-charcoal shadow-2xl">
        <div className="flex items-center justify-between px-6 pt-5 pb-2">
          <Logo className="h-10" />
          <CloseButton onClose={onClose} className="bg-charcoal/5 hover:bg-charcoal/10" />
        </div>
        <p className="px-6 pt-4 pb-2 text-xs font-medium tracking-wide text-ocean">مسار رحلتك</p>
        <nav aria-label="قائمة الجوال" className="relative flex-1 px-6">
          {/* the route */}
          <span aria-hidden="true" className="menu-route absolute start-[2.1rem] top-6 bottom-6 w-0 border-s-2 border-dashed border-sand" />
          {siteNav.map((item, i) => {
            const active = isActive(item)
            return (
              <Link
                key={item.to}
                {...navLinkProps(item, isHome, active, onClose)}
                style={d(140 + i * 55)}
                className="animate-rise group relative flex items-center gap-4 py-3"
              >
                <span
                  className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${active ? 'border-ocean bg-ocean' : 'border-sand bg-paper group-hover:border-ocean'}`}
                  aria-hidden="true"
                >
                  <span className={`h-2 w-2 rounded-full ${active ? 'bg-paper' : 'bg-transparent group-hover:bg-ocean'}`} />
                </span>
                <span className="flex flex-col">
                  <span className={`font-kufi text-lg font-bold ${active ? 'text-ocean' : ''}`}>{item.label}</span>
                  <span className="text-[11px] text-charcoal/50">المحطة {i + 1}</span>
                </span>
                <ItemIcon i={i} className={`ms-auto h-5 w-5 ${active ? 'text-ocean' : 'text-charcoal/30'}`} />
              </Link>
            )
          })}
        </nav>
        <div className="m-4 rounded-3xl bg-ocean p-5 text-paper">
          <p className="font-kufi font-bold">جاهز للانطلاق؟</p>
          <p className="mt-1 text-xs text-paper/70">اختر الإحساس ونحن نرسم الطريق.</p>
          <Link
            to={PRIMARY_CTA.to}
            viewTransition={!isHome}
            onClick={onClose}
            className="press mt-4 flex min-h-12 items-center justify-center rounded-xl bg-accent font-kufi text-sm font-bold text-charcoal"
          >
            {PRIMARY_CTA.label}
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ── 4. Compass: links fan out from the button along a curve ── */
function CompassMenu({ onClose, isActive, isHome, origin }: MobileMenuProps) {
  const n = siteNav.length
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="القائمة">
      <div
        className="animate-fade absolute inset-0 backdrop-blur-[2px]"
        style={{ background: `radial-gradient(circle at ${origin.x}px ${origin.y}px, rgba(31,33,82,0.92), rgba(23,26,43,0.78) 70%)` }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute" style={{ left: origin.x - 22, top: origin.y - 22 }}>
        <CloseButton onClose={onClose} className="menu-spin bg-accent text-charcoal" />
      </div>
      <nav aria-label="قائمة الجوال" className="absolute inset-x-0" style={{ top: origin.y + 40 }}>
        {siteNav.map((item, i) => {
          const active = isActive(item)
          // Curve outward from the button side: biggest swing mid-list.
          const swing = Math.sin((i / (n - 1)) * Math.PI) * 56 + i * 6
          return (
            <Link
              key={item.to}
              {...navLinkProps(item, isHome, active, onClose)}
              className="menu-fan press mb-2.5 flex w-fit items-center gap-3 rounded-full py-2 ps-2 pe-5 shadow-lg"
              style={
                {
                  marginLeft: 16 + swing,
                  animationDelay: `${i * 55}ms`,
                  background: active ? 'var(--color-sky)' : 'var(--color-paper)',
                  color: 'var(--color-charcoal)',
                } as CSSProperties
              }
            >
              <span className={`grid h-9 w-9 place-items-center rounded-full ${active ? 'bg-ocean text-paper' : 'bg-ocean/10 text-ocean'}`}>
                <ItemIcon i={i} className="h-[18px] w-[18px]" />
              </span>
              <span className="font-kufi text-[0.95rem] font-bold whitespace-nowrap">{item.label}</span>
            </Link>
          )
        })}
        <Link
          to={PRIMARY_CTA.to}
          viewTransition={!isHome}
          onClick={onClose}
          className="menu-fan press mt-5 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-kufi text-sm font-bold text-charcoal"
          style={{ marginLeft: 16, animationDelay: `${n * 55}ms` }}
        >
          {PRIMARY_CTA.label}
        </Link>
      </nav>
    </div>
  )
}

export default function MobileMenu({ variant, ...props }: MobileMenuProps & { variant: MenuVariant }) {
  // Lock page scroll while any menu is open.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])
  const Menu = { journey: JourneyMenu, sheet: SheetMenu, drawer: DrawerMenu, compass: CompassMenu }[variant]
  return createPortal(
    <div className="lg:hidden" dir="rtl">
      <Menu {...props} />
    </div>,
    document.body,
  )
}
