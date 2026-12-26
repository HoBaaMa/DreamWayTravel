// Inquiry channels. Intentionally empty until DreamWay Travel confirms real contact details.
// When channels are added and `enabled` is set to true, <InquiryCTA> renders them instead of
// the placeholder. Never add placeholder numbers or addresses here.
export type InquiryChannel = {
  kind: 'whatsapp' | 'phone' | 'email' | 'form'
  label: string
  /** Builds the destination, e.g. a wa.me link with a prefilled message. */
  href: (context: { packageTitle?: string; slug?: string }) => string
}

export const inquiry: { enabled: boolean; channels: InquiryChannel[] } = {
  enabled: false,
  channels: [],
}
