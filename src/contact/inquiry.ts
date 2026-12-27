// Inquiry form model: categories, contextual fields, client-side validation and the payload shape.
// Pure functions only, so the same rules can be reused server-side in Phase 6.
import { destinations, getDestination } from '../data/destinations'
import { getPackage } from '../data/packages'

export type InquiryTypeId = 'general' | 'destination' | 'package' | 'custom' | 'other'
export type ContextField = 'destination' | 'package' | 'date' | 'travelers'

export const inquiryTypes: { id: InquiryTypeId; label: string; hint: string; fields: ContextField[] }[] = [
  { id: 'general', label: 'استفسار عام', hint: 'سؤال عن DreamWay أو طريقة الحجز', fields: [] },
  { id: 'destination', label: 'استفسار عن وجهة', hint: 'عايز تعرف أكتر عن مكان معيّن', fields: ['destination', 'date', 'travelers'] },
  { id: 'package', label: 'استفسار عن باقة', hint: 'عندك سؤال عن باقة من باقاتنا', fields: ['package', 'date', 'travelers'] },
  { id: 'custom', label: 'رحلة مخصصة', hint: 'نخطّط لك رحلة على مقاسك', fields: ['destination', 'date', 'travelers'] },
  { id: 'other', label: 'استفسار آخر', hint: 'أي حاجة تانية حابب تسألنا عنها', fields: [] },
]

export const getInquiryType = (id: string | null | undefined) => inquiryTypes.find((t) => t.id === id)

export type InquiryValues = {
  name: string
  email: string
  phone: string
  type: InquiryTypeId | ''
  message: string
  destination: string
  package: string
  date: string
  travelers: string
}
export type InquiryField = keyof InquiryValues
export type InquiryErrors = Partial<Record<InquiryField, string>>

export const emptyInquiry: InquiryValues = { name: '', email: '', phone: '', type: '', message: '', destination: '', package: '', date: '', travelers: '' }

/** Order used to focus the first invalid field. */
export const fieldOrder: InquiryField[] = ['type', 'name', 'email', 'phone', 'destination', 'package', 'date', 'travelers', 'message']

export const MESSAGE_MIN = 20
export const MESSAGE_MAX = 1000
export const TRAVELERS_MAX = 30

/** Converts Arabic-Indic and Persian digits so visitors can type numbers either way. */
export const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/
/** Optional leading +, then 8–15 digits once spaces, dashes and brackets are removed. */
const PHONE = /^\+?\d{8,15}$/

export const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const contextFields = (type: InquiryValues['type']) => getInquiryType(type)?.fields ?? []

export function validateField(field: InquiryField, v: InquiryValues): string | undefined {
  const value = v[field].trim()
  const shown = contextFields(v.type)
  switch (field) {
    case 'type':
      return value ? undefined : 'اختار نوع الاستفسار عشان نوجّه طلبك صح.'
    case 'name':
      if (!value) return 'اكتب اسمك بالكامل.'
      if (value.length < 3) return 'الاسم قصير جدًا، اكتب اسمك بالكامل.'
      if (/\d/.test(toLatinDigits(value))) return 'الاسم لازم يكون من غير أرقام.'
      return undefined
    case 'email':
      if (!value) return 'اكتب بريدك الإلكتروني.'
      return EMAIL.test(value) ? undefined : 'صيغة البريد غير صحيحة، مثال: name@example.com'
    case 'phone': {
      if (!value) return 'اكتب رقم موبايلك.'
      const compact = toLatinDigits(value).replace(/[\s\-().]/g, '')
      return PHONE.test(compact) ? undefined : 'رقم غير صحيح. اكتب من ٨ لـ ١٥ رقم، ويمكن تبدأ بكود الدولة مثل +20.'
    }
    case 'message':
      if (!value) return 'اكتب رسالتك.'
      if (value.length < MESSAGE_MIN) return `احكيلنا شوية تفاصيل أكتر (${MESSAGE_MIN} حرف على الأقل).`
      if (value.length > MESSAGE_MAX) return `الرسالة أطول من ${MESSAGE_MAX} حرف.`
      return undefined
    case 'destination':
      return shown.includes('destination') && value && !getDestination(value) ? 'اختار وجهة من القائمة.' : undefined
    case 'package':
      return shown.includes('package') && value && !getPackage(value) ? 'اختار باقة من القائمة.' : undefined
    case 'date':
      return shown.includes('date') && value && value < todayISO() ? 'التاريخ ده عدّى، اختار تاريخ جاي.' : undefined
    case 'travelers': {
      if (!shown.includes('travelers') || !value) return undefined
      const n = Number(toLatinDigits(value))
      return Number.isInteger(n) && n >= 1 && n <= TRAVELERS_MAX ? undefined : `اكتب عدد من ١ لـ ${TRAVELERS_MAX} مسافر.`
    }
  }
}

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {}
  for (const f of fieldOrder) {
    const e = validateField(f, v)
    if (e) errors[f] = e
  }
  return errors
}

/** What would be sent to DreamWay. Contextual fields are included only when relevant to the type. */
export type InquiryPayload = {
  type: InquiryTypeId
  name: string
  email: string
  phone: string
  message: string
  destination?: { slug: string; name: string }
  package?: { slug: string; title: string }
  preferredDate?: string
  travelers?: number
}

export function toPayload(v: InquiryValues): InquiryPayload {
  const shown = contextFields(v.type)
  const dest = shown.includes('destination') ? getDestination(v.destination) : undefined
  const pkg = shown.includes('package') ? getPackage(v.package) : undefined
  return {
    type: v.type as InquiryTypeId,
    name: v.name.trim(),
    email: v.email.trim(),
    phone: toLatinDigits(v.phone).replace(/[\s\-().]/g, ''),
    message: v.message.trim(),
    ...(dest && { destination: { slug: dest.slug, name: dest.name } }),
    ...(pkg && { package: { slug: pkg.slug, title: pkg.title } }),
    ...(shown.includes('date') && v.date && { preferredDate: v.date }),
    ...(shown.includes('travelers') && v.travelers && { travelers: Number(toLatinDigits(v.travelers)) }),
  }
}

/** Initial values from a deep link such as /contact?type=package&package=<slug>. Unknown values are ignored. */
export function inquiryFromParams(params: URLSearchParams): InquiryValues {
  const pkg = getPackage(params.get('package') ?? undefined)
  const dest = getDestination(params.get('destination') ?? undefined)
  const type = getInquiryType(params.get('type'))?.id ?? (pkg ? 'package' : dest ? 'destination' : '')
  return { ...emptyInquiry, type, package: pkg?.slug ?? '', destination: dest?.slug ?? '' }
}

export const destinationOptions = {
  in: destinations.filter((d) => d.scope === 'in'),
  out: destinations.filter((d) => d.scope === 'out'),
}
