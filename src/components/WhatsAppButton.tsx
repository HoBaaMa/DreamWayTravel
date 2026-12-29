import { tr } from '../i18n/locale'
import { whatsappLink } from '../contact/whatsapp'
import { WhatsAppIcon } from './contactIcons'

const tones = {
  solid: 'bg-ocean text-paper hover:bg-ocean-deep',
  light: 'bg-paper text-ocean-deep hover:bg-white',
  outline: 'border-2 border-ocean/25 text-ocean hover:border-ocean',
  /** Outline for dark (ocean) surfaces. */
  ghost: 'border-2 border-paper/40 text-paper hover:border-paper',
} as const

/**
 * Reusable WhatsApp action with a prefilled message. While the number in src/config/contact.ts
 * is still a placeholder it renders as a disabled control, so it never looks operational.
 */
export default function WhatsAppButton({
  message,
  label = tr('كلّمنا على واتساب', 'Chat with us on WhatsApp'),
  tone = 'outline',
  size = 'md',
  className = '',
}: {
  message: string
  label?: string
  tone?: keyof typeof tones
  size?: 'md' | 'lg'
  className?: string
}) {
  const href = whatsappLink(message)
  const shape = `inline-flex items-center justify-center gap-2.5 rounded-xl font-kufi font-bold ${size === 'lg' ? 'min-h-14 px-7 text-base' : 'min-h-12 px-5 text-sm'}`

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`press ${shape} ${tones[tone]} ${className}`}>
        <WhatsAppIcon className="h-5 w-5" />
        {label}
        <span className="sr-only">{tr('(يفتح واتساب في نافذة جديدة)', '(opens WhatsApp in a new window)')}</span>
      </a>
    )
  }
  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <button type="button" disabled className={`${shape} ${tones[tone].replace(/hover:\S+/g, '')} w-full cursor-not-allowed opacity-60`}>
        <WhatsAppIcon className="h-5 w-5" />
        {label}
      </button>
    </span>
  )
}
