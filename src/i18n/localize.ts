import { currentLocale } from './locale'

/**
 * English overlay for a content record: the same shape, text fields only, everything optional.
 * Identifiers, numbers, images and matching keys stay in the Arabic source record.
 */
export type Overlay<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? U extends string
      ? readonly string[]
      : readonly (Overlay<U> | undefined)[]
    : T extends object
      ? { [K in keyof T]?: Overlay<T[K]> }
      : never

const isText = (v: unknown) => typeof v === 'string' || (Array.isArray(v) && v.every((x) => typeof x === 'string'))

/**
 * Turns every overlaid text field of `target` into a getter that reads the current language, so
 * components keep using plain `record.title` and the Arabic catalog remains the single source.
 * Nested objects and arrays of objects are localized in place, index by index.
 */
export function localize<T extends object>(target: T, overlay: Overlay<T> | undefined): T {
  if (!overlay) return target
  for (const key of Object.keys(overlay) as (keyof T & string)[]) {
    const en = (overlay as Record<string, unknown>)[key]
    const ar = target[key] as unknown
    if (en === undefined || ar === undefined) continue
    if (isText(en)) {
      Object.defineProperty(target, key, { get: () => (currentLocale() === 'en' ? en : ar), enumerable: true, configurable: true })
    } else if (Array.isArray(en) && Array.isArray(ar)) {
      en.forEach((item, i) => item && ar[i] && typeof ar[i] === 'object' && localize(ar[i], item))
    } else if (typeof en === 'object' && typeof ar === 'object') {
      localize(ar as object, en as Overlay<object>)
    }
  }
  return target
}
