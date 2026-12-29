import { Logo } from './ui'
import { tr } from '../i18n/locale'

/** Shown while a lazily loaded route is fetched on first load. */
export default function PageLoading() {
  return (
    <div role="status" className="grid min-h-screen place-items-center bg-paper font-plex text-charcoal">
      <div className="flex flex-col items-center gap-4">
        <Logo className="h-16 motion-safe:animate-pulse" />
        <span className="text-sm text-charcoal/70">{tr('جاري التحميل…', 'Loading…')}</span>
      </div>
    </div>
  )
}
