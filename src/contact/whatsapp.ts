// WhatsApp click-to-chat. Links are built only when a real number is configured in src/config/contact.ts.
import { contact, isLive } from '../config/contact'
import type { InquiryTypeId } from './inquiry'

/** wa.me link with an encoded, prefilled message, or `null` while the number is a placeholder. */
export function whatsappLink(message: string): string | null {
  if (!isLive(contact.whatsapp)) return null
  const number = contact.whatsapp.value.replace(/\D/g, '')
  if (number.length < 8) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const whatsappEnabled = () => whatsappLink('') !== null

/** Contextual opening message in Arabic, based on what the visitor is asking about. */
export function whatsappMessage(ctx: { type?: InquiryTypeId | ''; destination?: string; packageTitle?: string } = {}) {
  const { type, destination, packageTitle } = ctx
  if (packageTitle) return `مرحباً، أرغب في الاستفسار عن باقة «${packageTitle}» من DreamWay.`
  if (type === 'custom') return `مرحباً، أرغب في تخطيط رحلة مخصصة مع DreamWay${destination ? ` إلى ${destination}` : ''}.`
  if (destination) return `مرحباً، أرغب في الاستفسار عن السفر إلى ${destination} مع DreamWay.`
  if (type === 'other') return 'مرحباً، عندي استفسار لفريق DreamWay.'
  return 'مرحباً، أرغب في الاستفسار عن إحدى رحلات DreamWay.'
}
