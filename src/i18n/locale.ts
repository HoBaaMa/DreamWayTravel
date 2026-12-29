import { useLocation } from 'react-router'

/**
 * Locale lives in the URL: Arabic (RTL) at the root, English (LTR) under `/en`.
 * Every internal path is written once, unprefixed, and localized at render time.
 */
export type Locale = 'ar' | 'en'
export type Dir = 'rtl' | 'ltr'

const EN_PREFIX = /^\/en(?=$|[/?#])/

export const localeOf = (pathname: string): Locale => (EN_PREFIX.test(pathname) ? 'en' : 'ar')
export const dirOf = (locale: Locale): Dir => (locale === 'en' ? 'ltr' : 'rtl')

/** Path without the locale prefix, e.g. `/en/trips` → `/trips`, `/en` → `/`. */
export const stripLocale = (path: string) => {
  const rest = path.replace(EN_PREFIX, '')
  return rest === '' || rest[0] !== '/' ? `/${rest}` : rest
}

/** Prefix an internal, absolute path for the given locale. Relative and external paths pass through. */
export function withLocale(to: string, locale: Locale) {
  if (!to.startsWith('/') || to.startsWith('//')) return to
  const base = stripLocale(to)
  if (locale === 'ar') return base
  // `/#feel` → `/en#feel`, `/?x=1` → `/en?x=1`, `/trips` → `/en/trips`
  return base === '/' || base.startsWith('/#') || base.startsWith('/?') ? `/en${base.slice(1)}` : `/en${base}`
}

export function useLocale() {
  const { pathname } = useLocation()
  const locale = localeOf(pathname)
  return { locale, dir: dirOf(locale), en: locale === 'en', path: stripLocale(pathname) }
}

/** Localizes internal paths for the current locale. */
export function useLocalePath() {
  const { locale } = useLocale()
  return (to: string) => withLocale(to, locale)
}

/** Picks the copy for the current locale: `t('مرحبا', 'Hello')`. */
export function useT() {
  const { en } = useLocale()
  return <T,>(ar: T, english: T) => (en ? english : ar)
}

/** Bilingual label as stored in shared data. */
export type Localized = { ar: string; en: string }
