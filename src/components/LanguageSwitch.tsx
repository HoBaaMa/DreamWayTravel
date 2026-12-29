import { Link, useLocation } from 'react-router'
import { useLocale, withLocale } from '../i18n/locale'

/** Links to the same page in the other language, keeping query and hash. */
export default function LanguageSwitch({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const { search, hash } = useLocation()
  const { en, path } = useLocale()
  const target = withLocale(path + search + hash, en ? 'ar' : 'en')
  return (
    <Link
      to={target}
      viewTransition
      lang={en ? 'ar' : 'en'}
      hrefLang={en ? 'ar' : 'en'}
      aria-label={en ? 'التبديل إلى العربية' : 'Switch to English'}
      className={`press inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm font-semibold ${className}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
      </svg>
      {/* `compact`: icon only where the desktop header is tight; the aria-label still names the language. */}
      <span className={compact ? 'lg:max-xl:sr-only' : ''}>{en ? 'العربية' : 'English'}</span>
    </Link>
  )
}
