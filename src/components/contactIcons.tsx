// Line icons for contact channels and inquiry categories, matching the stroke style in ui.tsx.
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

type P = { className?: string }

export const PhoneIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
  </svg>
)

export const WhatsAppIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.4 19Z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1-1 .9a4.5 4.5 0 0 1-2.6-2.6l.9-1-1-2.2Z" strokeWidth={1.4} />
  </svg>
)

export const MailIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

export const ShareIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="18" cy="6" r="2.5" />
    <circle cx="18" cy="18" r="2.5" />
    <path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" />
  </svg>
)

export const PinIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <path d="M12 21s-7-7.2-7-12a7 7 0 1 1 14 0c0 4.8-7 12-7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
)

export const ClockIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const CompassIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.5 8.5-2 5-5 2 2-5Z" />
  </svg>
)

export const SuitcaseIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" />
  </svg>
)

export const SparkIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3.5 13.8 10l6.7 2-6.7 2L12 20.5 10.2 14l-6.7-2 6.7-2Z" />
  </svg>
)

export const ChatIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <path d="M5 18.5V7a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 7v6.5a2.5 2.5 0 0 1-2.5 2.5H9Z" />
    <path d="M9 9.5h6M9 12.5h3.5" />
  </svg>
)

export const DotsIcon = ({ className = 'h-5 w-5' }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth={2.6} />
  </svg>
)

export const Spinner = ({ className = 'h-5 w-5' }: P) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`animate-spin ${className}`}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
)

/** Simple outlined platform marks (not official logos). */
export const SocialIcon = ({ id, className = 'h-5 w-5' }: P & { id: 'instagram' | 'facebook' | 'tiktok' }) => (
  <svg {...base} className={className}>
    {id === 'instagram' && (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <path d="M16.6 7.4h.01" strokeWidth={2.4} />
      </>
    )}
    {id === 'facebook' && <path d="M14.5 20v-7h2.4l.4-2.8h-2.8V8.6c0-.8.3-1.4 1.4-1.4h1.5V4.7a19 19 0 0 0-2.2-.1c-2.2 0-3.6 1.3-3.6 3.7v1.9H9.2V13h2.4v7" />}
    {id === 'tiktok' && <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.4 2 4 4.5 4.3" />}
  </svg>
)
