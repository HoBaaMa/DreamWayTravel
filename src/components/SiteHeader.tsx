import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigation } from 'react-router'
import Link from '../i18n/Link'
import { useLocale } from '../i18n/locale'
import LanguageSwitch from './LanguageSwitch'
import { Logo, MenuIcon } from './ui'
import { PRIMARY_CTA, siteNav } from './siteNav'
import MobileMenu from './MobileMenus'

export default function SiteHeader() {
  const { pathname: fullPath } = useLocation()
  const { path: pathname, locale, en } = useLocale()
  const [menuOpen, setMenuOpen] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const isHome = pathname === '/'
  const loading = useNavigation().state === 'loading'
  // Transparent over the dark heroes (home and About): switch to light text until the background appears.
  const onDark = (isHome || pathname === '/about') && !scrolled

  // Close the menu on route change.
  useEffect(() => setMenuOpen(false), [fullPath])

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
  }, [fullPath])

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
  }, [isHome, locale])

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
          aria-label={en ? 'DreamWay Travel — Home' : 'DreamWay Travel — الرئيسية'}
        >
          <Logo className={`h-11 transition-[filter] duration-300 md:h-14 lg:max-xl:h-12 ${onDark ? 'brightness-0 invert' : ''}`} />
        </Link>
        <nav aria-label={en ? 'Main navigation' : 'التنقل الرئيسي'} className="hidden items-center gap-3 text-sm lg:flex xl:gap-5">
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
                {item.label[locale]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1 bottom-1.5 h-0.5 rounded-full bg-sand transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </Link>
            )
          })}
        </nav>
        <div className="flex items-center gap-2 md:gap-3 xl:gap-4">
          <LanguageSwitch compact className={onDark ? 'text-paper/90 hover:bg-paper/10' : 'text-charcoal/75 hover:bg-charcoal/5 hover:text-ocean'} />
          <Link
            to={PRIMARY_CTA.to}
            viewTransition={!isHome}
            className="press hidden min-h-11 items-center rounded-xl bg-ocean px-3 xl:px-5 whitespace-nowrap font-kufi text-sm font-bold text-paper hover:bg-ocean-deep md:inline-flex"
          >
            {PRIMARY_CTA.label[locale]}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${onDark ? 'hover:bg-paper/10' : 'hover:bg-charcoal/5'}`}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
              setMenuOpen(true)
            }}
          >
            <span className="sr-only">{en ? 'Open menu' : 'فتح القائمة'}</span>
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <MobileMenu
          origin={origin}
          isHome={isHome}
          isActive={isActive}
          onClose={() => {
            setMenuOpen(false)
            menuButton.current?.focus()
          }}
        />
      )}
    </header>
  )
}
