import { tr } from '../../i18n/locale'

/**
 * English names for itinerary route stops. Routes stay Arabic in the catalog because trip matching,
 * map points and postcard photos are keyed by those names; translate only when displaying.
 */
export const stopsEn: Record<string, string> = {
  القاهرة: 'Cairo',
  'مرسى مطروح': 'Marsa Matruh',
  سيوة: 'Siwa',
  'شرم الشيخ': 'Sharm El Sheikh',
  دهب: 'Dahab',
  'رأس أبو جالوم': 'Ras Abu Galum',
  'رأس محمد': 'Ras Mohammed',
  'خليج نعمة': 'Naama Bay',
  الأقصر: 'Luxor',
  إسنا: 'Esna',
  إدفو: 'Edfu',
  أسوان: 'Aswan',
  الغردقة: 'Hurghada',
  'جزيرة الجفتون': 'Giftun Island',
  إسطنبول: 'Istanbul',
  كابادوكيا: 'Cappadocia',
  'دبي القديمة': 'Old Dubai',
  'وسط دبي': 'Downtown Dubai',
  'صحراء دبي': 'Dubai Desert',
  تبليسي: 'Tbilisi',
  كازبيجي: 'Kazbegi',
  سيغناغي: 'Sighnaghi',
  العُلا: 'AlUla',
  الحِجر: 'Hegra',
  ماليه: 'Malé',
  المنتجع: 'The resort',
}

/** Display name of a route stop in the current language. */
export const stopName = (stop: string) => tr(stop, stopsEn[stop] ?? stop)

/** A route as a readable line in the reading direction. */
export const routeLine = (route: string[]) => route.map(stopName).join(tr(' ← ', ' → '))
