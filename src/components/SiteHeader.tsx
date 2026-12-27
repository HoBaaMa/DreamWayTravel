import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigation } from 'react-router'
import { Ltr, Logo, MenuIcon } from './ui'
import { PRIMARY_CTA, siteNav } from './siteNav'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const isHome = pathname === '/'
  const loading = useNavigation().state === 'loading'
  // Transparent over the home page's dark hero: switch to light text until the background appears.
  const onDark = isHome && !scrolled

  // Close the menu on route change.
  useEffect(() => setMenuOpen(false), [pathname])

  // Header stays transparent until the page has been scrolled past 5% of its scrollable height.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(max > 0 && window.scrollY > max * 0.05)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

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
    ;['feel', 'trips', 'how'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [isHome])

  const isActive = (item: (typeof siteNav)[number]) =>
    'section' in item ? isHome && activeSection === item.section : pathname.startsWith(item.to)

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 [view-transition-name:site-header] md:px-8">
      <div
        className={`relative mx-auto flex max-w-[88rem] items-center justify-between gap-4 overflow-hidden rounded-3xl border px-4 py-2 transition-[background-color,border-color,box-shadow,color] duration-300 md:px-6 ${onDark ? 'text-paper' : 'text-charcoal'} ${scrolled ? 'border-charcoal/8 bg-paper shadow-[0_12px_32px_-22px_rgba(32,41,44,0.45)]' : 'border-transparent bg-transparent shadow-none'}`}
      >
        {/* Reading progress, drawn like the route under the logo's airplane */}
        <span aria-hidden="true" className="scroll-progress absolute inset-x-6 bottom-0 h-[2px] rounded-full bg-sand" />
        {loading && <span aria-hidden="true" className="nav-loading absolute inset-x-0 top-0 h-[3px] rounded-full bg-ocean" />}
        <Link
          to="/"
          viewTransition
          onClick={() => isHome && window.scrollTo({ top: 0 })}
          className="inline-flex min-h-11 shrink-0 items-center rounded-lg"
          aria-label="DreamWay Travel — الرئيسية"
        >
          <Logo className={`h-11 transition-[filter] duration-300 md:h-14 ${onDark ? 'brightness-0 invert' : ''}`} />
        </Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-5 text-sm lg:flex xl:gap-6">
          {siteNav.map((item) => {
            const active = isActive(item)
            return (
              <Link
                key={item.to}
                to={item.to}
                viewTransition={!('section' in item && isHome)}
                aria-current={active ? ('section' in item ? 'location' : 'page') : undefined}
                className={`relative inline-flex min-h-11 items-center px-1 whitespace-nowrap transition-colors ${onDark ? `hover:text-sand ${active ? 'font-bold text-paper' : 'text-paper/85'}` : `hover:text-ocean ${active ? 'font-bold text-ocean' : 'text-charcoal/80'}`}`}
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
          <span className={`hidden text-xs xl:inline ${onDark ? 'text-paper/75' : 'text-charcoal/65'}`}>
            العربية · <Ltr>English</Ltr> قريبًا
          </span>
          <Link
            to={PRIMARY_CTA.to}
            viewTransition={!isHome}
            className="press hidden min-h-11 items-center rounded-xl bg-ocean px-5 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep md:inline-flex"
          >
            {PRIMARY_CTA.label}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${onDark ? 'hover:bg-paper/10' : 'hover:bg-charcoal/5'}`}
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
          className="animate-fade mx-auto mt-2 max-w-[88rem] origin-top rounded-3xl border border-charcoal/8 bg-paper p-3 text-charcoal shadow-[0_12px_32px_-22px_rgba(32,41,44,0.45)] lg:hidden"
        >
          {siteNav.map((item, i) => {
            const active = isActive(item)
            return (
              <Link
                key={item.to}
                to={item.to}
                viewTransition={!('section' in item && isHome)}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                style={{ animationDelay: `${60 + i * 50}ms` }}
                className={`press animate-rise flex items-center gap-4 rounded-xl px-4 py-4 font-kufi text-lg font-bold hover:bg-sky/20 ${active ? 'bg-sky/20 text-ocean-deep' : ''}`}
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
