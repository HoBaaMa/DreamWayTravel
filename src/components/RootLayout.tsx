import { useLayoutEffect } from 'react'
import { Navigate, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useLocale, withLocale } from '../i18n/locale'
import { useParallax, useRevealObserver } from '../motion/motion'
import DreamyWidget from '../planning/DreamyWidget'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'

export default function RootLayout() {
  const { pathname, search, hash } = useLocation()
  const { locale, dir, en, path } = useLocale()
  useRevealObserver(pathname)
  useParallax(pathname)

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [locale, dir])

  // Tell search engines about the other language version of this page.
  useLayoutEffect(() => {
    const base = window.location.origin + import.meta.env.BASE_URL.replace(/\/$/, '')
    const links = (['ar', 'en', 'x-default'] as const).map((lang) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = lang
      link.href = base + withLocale(path, lang === 'en' ? 'en' : 'ar')
      return link
    })
    document.head.append(...links)
    return () => links.forEach((l) => l.remove())
  }, [path])

  // Earlier builds switched language with `?lang=en` (Map Explorer); send those links to the URL locale.
  const params = new URLSearchParams(search)
  const legacy = params.get('lang')
  if (legacy === 'en' || legacy === 'ar') {
    params.delete('lang')
    const query = params.size ? `?${params}` : ''
    return <Navigate replace to={withLocale(path, legacy) + query + hash} />
  }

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
