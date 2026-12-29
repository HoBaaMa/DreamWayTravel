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

/**
 * Locale of the current URL, for plain modules (formatters, validation, message builders) that
 * can't use hooks. Safe during render: switching language remounts the layout, so nothing goes stale.
 */
export function currentLocale(): Locale {
  if (typeof window === 'undefined') return 'ar'
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return localeOf(window.location.pathname.slice(base.length) || '/')
}

/** Non-hook copy picker: `tr('مرحبا', 'Hello')`. */
export const tr = <T,>(ar: T, en: T): T => (currentLocale() === 'en' ? en : ar)

/** English count phrase: `enCount(3, 'day')` → "3 days". */
export const enCount = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`
