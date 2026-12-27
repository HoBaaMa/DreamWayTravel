// DreamWay Travel contact details: the single source for the contact page, footer and WhatsApp actions.
//
// EVERY VALUE BELOW IS A TEMPORARY PLACEHOLDER. DreamWay has not confirmed real contact details yet,
// so none of these is a real number, address or account. Placeholder values are shown with a
// "قيمة مؤقتة" tag and are NEVER rendered as working links (no tel:, mailto:, wa.me or profile URLs).
//
// To go live: replace `value` with the confirmed detail and set `placeholder: false`.
//   phone / whatsapp: international format, e.g. '+20 10 1234 5678' (spaces are fine)
//   email: the real inbox
//   social: the full profile URL in `value`, e.g. 'https://instagram.com/<handle>'
export type ContactValue = { value: string; placeholder: boolean }
export type SocialId = 'instagram' | 'facebook' | 'tiktok'
export type SocialAccount = ContactValue & { id: SocialId; label: string }

export const contact = {
  phone: { value: '+20 2 0000 0000', placeholder: true },
  whatsapp: { value: '+20 10 0000 0000', placeholder: true },
  email: { value: 'hello@dreamway.example', placeholder: true },
  address: { value: '١٢ شارع النيل، الزمالك، القاهرة', placeholder: true },
  hours: { value: 'الأحد – الخميس · ١٠ صباحًا – ٦ مساءً', placeholder: true },
  social: [
    { id: 'instagram', label: 'إنستجرام', value: '', placeholder: true },
    { id: 'facebook', label: 'فيسبوك', value: '', placeholder: true },
    { id: 'tiktok', label: 'تيك توك', value: '', placeholder: true },
  ] as SocialAccount[],
} satisfies Record<string, ContactValue | SocialAccount[]>

/** A detail counts as live only once it is filled in and no longer marked as a placeholder. */
export const isLive = (c: ContactValue) => !c.placeholder && c.value.trim() !== ''

const dialable = (s: string) => s.replace(/[^\d+]/g, '')

/** Working links for live details; `null` while a value is still a placeholder. */
export const contactLinks = {
  phone: () => (isLive(contact.phone) ? `tel:${dialable(contact.phone.value)}` : null),
  email: () => (isLive(contact.email) ? `mailto:${contact.email.value.trim()}` : null),
  social: (s: SocialAccount) => (isLive(s) && /^https:\/\//.test(s.value.trim()) ? s.value.trim() : null),
}

/** True while any detail shown together (e.g. in the footer) is still a placeholder. */
export const hasPlaceholders = (...items: ContactValue[]) => items.some((c) => !isLive(c))
