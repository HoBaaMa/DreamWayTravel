import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Ltr, Logo, MenuIcon } from './ui'
import { PRIMARY_CTA, siteNav } from './siteNav'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const isHome = pathname === '/'

  // Close the menu on route change.
  useEffect(() => setMenuOpen(false), [pathname])

  // Mobile menu: close on Escape (returning focus to the toggle) and when the desktop nav takes over.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onWide = () => mq.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [menuOpen])

  // On the landing page, highlight the section currently in view.
  useEffect(() => {
    setActiveSection('')
    if (!isHome) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['feel', 'destinations', 'trips', 'how'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [isHome])

  const isActive = (item: (typeof siteNav)[number]) =>
    'section' in item ? isHome && activeSection === item.section : pathname.startsWith(item.to)

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 md:px-8">
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-3xl border border-charcoal/8 bg-paper px-4 py-2 text-charcoal shadow-[0_12px_32px_-22px_rgba(32,41,44,0.45)] md:px-6">
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0 })}
          className="inline-flex min-h-11 shrink-0 items-center rounded-lg"
          aria-label="DreamWay Travel — الرئيسية"
        >
          <Logo className="h-11 md:h-14" />
        </Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-6 text-sm lg:flex">
          {siteNav.map((item) => {
            const active = isActive(item)
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? ('section' in item ? 'location' : 'page') : undefined}
                className={`relative inline-flex min-h-11 items-center px-1 transition-colors hover:text-ocean ${active ? 'font-bold text-ocean' : 'text-charcoal/80'}`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-1.5 h-0.5 rounded-full bg-sand transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </Link>
            )
          })}
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden text-xs text-charcoal/65 xl:inline">
            العربية · <Ltr>English</Ltr> قريبًا
          </span>
          <Link
            to={PRIMARY_CTA.to}
            className="press hidden min-h-11 items-center rounded-xl bg-ocean px-5 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep md:inline-flex"
          >
            {PRIMARY_CTA.label}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl hover:bg-charcoal/5 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">{menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="site-menu"
          aria-label="قائمة الجوال"
          className="animate-rise mx-auto mt-2 max-w-[88rem] rounded-3xl border border-charcoal/8 bg-paper p-3 text-charcoal shadow-[0_12px_32px_-22px_rgba(32,41,44,0.45)] lg:hidden"
        >
          {siteNav.map((item, i) => {
            const active = isActive(item)
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`press flex items-center gap-4 rounded-xl px-4 py-4 font-kufi text-lg font-bold hover:bg-sky/20 ${active ? 'bg-sky/20 text-ocean-deep' : ''}`}
              >
                <span className="text-sm text-ocean">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </Link>
            )
          })}
          <p className="px-4 py-3 text-xs text-charcoal/65">النسخة الإنجليزية في مرحلة لاحقة</p>
        </nav>
      )}
    </header>
  )
}
