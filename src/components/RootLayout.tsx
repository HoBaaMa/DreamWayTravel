import { useLayoutEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useLocale } from '../i18n/locale'
import { useParallax, useRevealObserver } from '../motion/motion'
import DreamyWidget from '../planning/DreamyWidget'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'

export default function RootLayout() {
  const { pathname } = useLocation()
  const { locale, dir, en } = useLocale()
  useRevealObserver(pathname)
  useParallax(pathname)

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [locale, dir])

  return (
    <div id="top" className="min-h-screen bg-paper font-plex text-charcoal">
      <a
        href="#main"
        className="press sr-only z-50 rounded-xl bg-ocean px-4 py-3 font-kufi text-sm font-bold text-paper focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {en ? 'Skip to content' : 'تخطَّ إلى المحتوى'}
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
      <DreamyWidget />
      <ScrollRestoration />
    </div>
  )
}
