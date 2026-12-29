import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes, type ReactNode, type RefObject, type SelectHTMLAttributes } from 'react'
import { useSearchParams } from 'react-router'
import Link from '../i18n/Link'
import {
  MESSAGE_MAX,
  MESSAGE_MIN,
  TRAVELERS_MAX,
  contextFields,
  destinationOptions,
  emptyInquiry,
  fieldOrder,
  getInquiryType,
  inquiryFromParams,
  inquiryTypes,
  toLatinDigits,
  toPayload,
  todayISO,
  validateField,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryTypeId,
  type InquiryValues,
} from '../contact/inquiry'
import { submitInquiry, type SubmitResult } from '../contact/submitInquiry'
import { whatsappMessage } from '../contact/whatsapp'
import { getDestination } from '../data/destinations'
import { arCount, daysLabel, getPackage, packages } from '../data/packages'
import { ChatIcon, CompassIcon, DotsIcon, SparkIcon, Spinner, SuitcaseIcon } from './contactIcons'
import WhatsAppButton from './WhatsAppButton'
import { Arrow, CheckIcon, DemoTag, InfoIcon } from './ui'

const typeIcons: Record<InquiryTypeId, (p: { className?: string }) => ReactNode> = {
  general: ChatIcon,
  destination: CompassIcon,
  package: SuitcaseIcon,
  custom: SparkIcon,
  other: DotsIcon,
}

const messagePlaceholders: Record<InquiryTypeId | '', string> = {
  '': 'احكيلنا بتفكّر في إيه، وإحنا نساعدك…',
  general: 'اكتب سؤالك، مثلًا عن طريقة الحجز أو الدفع…',
  destination: 'إيه اللي حابب تعرفه عن الوجهة؟ أنسب وقت للسفر، الأنشطة، الإقامة…',
  package: 'إيه اللي حابب تعرفه عن الباقة؟ التواريخ المتاحة، اللي شامله البرنامج…',
  custom: 'احكيلنا عن رحلتك اللي بتحلم بيها: المدة، الميزانية التقريبية، الأنشطة اللي تحبها…',
  other: 'اكتب استفسارك هنا…',
}

const id = (f: InquiryField) => `inq-${f}`
const inputBase =
  'mt-2 min-h-12 w-full rounded-xl border-2 bg-paper px-4 text-base text-charcoal transition-[border-color,box-shadow,background-color] duration-[var(--dur-micro)] placeholder:text-charcoal/45 focus:border-ocean focus:bg-white focus:shadow-[0_0_0_4px_rgba(43,45,110,0.12)] focus:outline-none disabled:opacity-60'
const inputState = (error?: string) => (error ? 'border-danger bg-danger/[0.04]' : 'border-charcoal/12 hover:border-charcoal/25')

const formatDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })
const travelersLabel = (n: number) => arCount(n, ['مسافر واحد', 'مسافران', 'مسافرين', 'مسافرًا'])

/**
 * Contact & inquiry form. Validates on the client, then hands the payload to `submitInquiry`,
 * which is a demo simulation in Phase 5 (see src/contact/submitInquiry.ts).
 */
export default function InquiryForm() {
  const [params] = useSearchParams()
  const [values, setValues] = useState<InquiryValues>(() => inquiryFromParams(params))
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle')
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [failed, setFailed] = useState(false)
  const successHeading = useRef<HTMLHeadingElement>(null)
  const formTop = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<InquiryField | 'submit' | null>(null)

  const fields = contextFields(values.type)
  const errorCount = fieldOrder.filter((f) => errors[f]).length

  useEffect(() => {
    if (status === 'done') {
      formTop.current?.scrollIntoView({ block: 'start' })
      successHeading.current?.focus({ preventScroll: true })
    } else if (status === 'idle' && returnFocus.current) {
      const target = returnFocus.current === 'submit' ? document.getElementById('inq-submit') : document.getElementById(id(returnFocus.current))
      returnFocus.current = null
      target?.focus()
    }
  }, [status])

  const shouldValidate = (f: InquiryField) => attempted || touched[f]

  const update = (field: InquiryField, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    setFailed(false)
    if (field === 'type') {
      // Re-check every field whose relevance depends on the type; hidden fields lose their errors.
      setErrors((e) => {
        const out = { ...e, type: undefined }
        ;(['destination', 'package', 'date', 'travelers'] as const).forEach((f) => (out[f] = validateField(f, next)))
        return out
      })
    } else if (shouldValidate(field)) {
      setErrors((e) => ({ ...e, [field]: validateField(field, next) }))
    }
  }

  const blur = (field: InquiryField) => {
    // Don't flag empty required fields just for tabbing through; that happens on submit.
    if (!values[field].trim() && !attempted) return
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((e) => ({ ...e, [field]: validateField(field, values) }))
  }

  const focusField = (f: InquiryField) => {
    const el = f === 'type' ? document.querySelector<HTMLInputElement>('input[name="type"]:checked, input[name="type"]') : document.getElementById(id(f))
    el?.focus()
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'submitting') return
    const all = validateInquiry(values)
    setErrors(all)
    setAttempted(true)
    const first = fieldOrder.find((f) => all[f])
    if (first) {
      focusField(first)
      return
    }
    setStatus('submitting')
    setFailed(false)
    try {
      setResult(await submitInquiry(toPayload(values)))
      setStatus('done')
    } catch {
      setFailed(true)
      setStatus('idle')
    }
  }

  const backToForm = () => {
    returnFocus.current = 'submit'
    setStatus('idle')
  }
  const startOver = () => {
    setValues(emptyInquiry)
    setErrors({})
    setTouched({})
    setAttempted(false)
    setResult(null)
    returnFocus.current = 'name'
    setStatus('idle')
  }

  const props = (f: Exclude<InquiryField, 'type'>) => ({
    id: id(f),
    name: f,
    value: values[f],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => update(f, e.target.value),
    onBlur: () => blur(f),
    'aria-invalid': errors[f] ? true : undefined,
    'aria-describedby': errors[f] ? `${id(f)}-error` : `${id(f)}-hint`,
  })

  const dest = getDestination(values.destination)
  const pkg = getPackage(values.package)
  const waMessage = whatsappMessage({ type: values.type, destination: fields.includes('destination') ? dest?.name : undefined, packageTitle: fields.includes('package') ? pkg?.title : undefined })

  return (
    <div ref={formTop} className="scroll-mt-28">
      {status === 'done' && result ? (
        <Confirmation values={values} result={result} headingRef={successHeading} onBack={backToForm} onNew={startOver} waMessage={waMessage} />
      ) : (
        <form noValidate onSubmit={onSubmit} aria-labelledby="inquiry-form-title" aria-busy={status === 'submitting'}>
          <fieldset disabled={status === 'submitting'} className="grid gap-7">
            {attempted && errorCount > 0 && (
              <div role="alert" className="flex items-start gap-3 rounded-2xl border-2 border-danger/30 bg-danger/[0.05] px-4 py-3 text-sm leading-[1.8] text-danger">
                <InfoIcon className="mt-1 h-4 w-4 shrink-0" />
                <p>
                  {errorCount === 1 ? 'فيه حقل واحد محتاج مراجعة' : `فيه ${arCount(errorCount, ['حقل', 'حقلين', 'حقول', 'حقلًا'])} محتاجة مراجعة`}. بياناتك محفوظة، عدّل المعلّم بالأحمر وجرّب تاني.
                </p>
              </div>
            )}

            {/* 1 — Inquiry type */}
            <fieldset aria-describedby={errors.type ? `${id('type')}-error` : undefined}>
              <legend className="font-kufi text-sm font-bold">
                نوع الاستفسار <Req />
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {inquiryTypes.map((t, i) => {
                  const checked = values.type === t.id
                  const Icon = typeIcons[t.id]
                  return (
                    <label
                      key={t.id}
                      className={`press group relative flex cursor-pointer flex-col gap-1.5 rounded-2xl border-2 p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-charcoal ${
                        i === inquiryTypes.length - 1 ? 'max-sm:col-span-2' : ''
                      } ${checked ? 'border-ocean bg-ocean text-paper shadow-[0_14px_30px_-18px_rgba(43,45,110,0.8)]' : `bg-paper hover:border-ocean/40 ${errors.type ? 'border-danger/50' : 'border-charcoal/12'}`}`}
                    >
                      <input type="radio" name="type" value={t.id} checked={checked} onChange={() => update('type', t.id)} aria-invalid={errors.type ? true : undefined} className="sr-only" />
                      <span className="flex items-center justify-between">
                        <span className={`grid h-9 w-9 place-items-center rounded-full ${checked ? 'bg-paper/15 text-sky' : 'bg-sky/25 text-ocean'}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span aria-hidden="true" className={`grid h-5 w-5 place-items-center rounded-full border-2 transition-colors ${checked ? 'border-sky bg-sky text-ocean-deep' : 'border-charcoal/20'}`}>
                          {checked && <CheckIcon className="animate-pop h-3 w-3" />}
                        </span>
                      </span>
                      <span className="mt-1 font-kufi text-[15px] leading-[1.6] font-bold">{t.label}</span>
                      <span className={`text-xs leading-[1.7] ${checked ? 'text-paper/80' : 'text-charcoal/65'}`}>{t.hint}</span>
                    </label>
                  )
                })}
              </div>
              {errors.type && <ErrorText id={`${id('type')}-error`}>{errors.type}</ErrorText>}
            </fieldset>

            {/* 2 — Contextual trip details, only for categories where they help */}
            <p aria-live="polite" className="sr-only">
              {fields.length ? 'ظهرت حقول اختيارية لتفاصيل الرحلة.' : ''}
            </p>
            {fields.length > 0 && (
              <div key={values.type} className="animate-rise rounded-2xl border border-sand bg-sky/10 p-4 md:p-5">
                <p className="flex flex-wrap items-baseline gap-x-2 font-kufi text-sm font-bold text-ocean">
                  تفاصيل الرحلة
                  <span className="font-plex text-xs font-normal text-charcoal/65">اختيارية، بس بتساعدنا نفهم طلبك أحسن</span>
                </p>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {fields.includes('destination') && (
                    <Field f="destination" label="الوجهة" error={errors.destination} hint={values.type === 'custom' ? 'لو لسه مش محدد، سيبها فاضية واحكيلنا في الرسالة.' : 'اختار الوجهة اللي بتسأل عنها.'} className="sm:col-span-2">
                      <Select {...props('destination')} className={inputState(errors.destination)}>
                        <option value="">{values.type === 'custom' ? 'لسه مش محدد' : 'اختار وجهة'}</option>
                        <optgroup label="داخل مصر">
                          {destinationOptions.in.map((d) => (
                            <option key={d.slug} value={d.slug}>{d.name}</option>
                          ))}
                        </optgroup>
                        <optgroup label="خارج مصر">
                          {destinationOptions.out.map((d) => (
                            <option key={d.slug} value={d.slug}>{`${d.name} — ${d.country}`}</option>
                          ))}
                        </optgroup>
                      </Select>
                      {dest && <Preview image={dest.images[0]} title={dest.name} meta={dest.tagline} to={`/destinations/${dest.slug}`} cta="صفحة الوجهة" />}
                    </Field>
                  )}
                  {fields.includes('package') && (
                    <Field f="package" label="الباقة" error={errors.package} hint="الباقات المعروضة تجريبية لأغراض العرض." className="sm:col-span-2">
                      <Select {...props('package')} className={inputState(errors.package)}>
                        <option value="">اختار باقة</option>
                        {(['in', 'out'] as const).map((scope) => (
                          <optgroup key={scope} label={scope === 'in' ? 'داخل مصر' : 'خارج مصر'}>
                            {packages
                              .filter((p) => p.destination.scope === scope)
                              .map((p) => (
                                <option key={p.slug} value={p.slug}>{`${p.title} — ${p.destination.name}`}</option>
                              ))}
                          </optgroup>
                        ))}
                      </Select>
                      {pkg && <Preview image={pkg.images[0]} title={pkg.title} meta={`${pkg.destination.name} · ${daysLabel(pkg.days)}`} to={`/trips/${pkg.slug}`} cta="تفاصيل الباقة" />}
                    </Field>
                  )}
                  {fields.includes('date') && (
                    <Field f="date" label="تاريخ السفر المفضّل" error={errors.date} hint="تقريبي، مش التزام.">
                      <input type="date" min={todayISO()} {...props('date')} className={`${inputBase} ${inputState(errors.date)} text-start`} />
                    </Field>
                  )}
                  {fields.includes('travelers') && (
                    <Field f="travelers" label="عدد المسافرين" error={errors.travelers} hint={`من ١ لـ ${TRAVELERS_MAX}.`}>
                      <Stepper inputProps={props('travelers')} error={errors.travelers} value={values.travelers} onChange={(v) => update('travelers', v)} />
                    </Field>
                  )}
                </div>
              </div>
            )}

            {/* 3 — About you */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field f="name" label="الاسم بالكامل" required error={errors.name} className="sm:col-span-2">
                <input type="text" autoComplete="name" placeholder="مثال: سارة أحمد" {...props('name')} className={`${inputBase} ${inputState(errors.name)}`} />
              </Field>
              <Field f="email" label="البريد الإلكتروني" required error={errors.email}>
                <input type="email" dir="ltr" autoComplete="email" inputMode="email" placeholder="name@example.com" {...props('email')} className={`${inputBase} ${inputState(errors.email)} rtl:text-right`} />
              </Field>
              <Field f="phone" label="رقم الموبايل" required error={errors.phone} hint="يفضّل بكود الدولة، مثل +20.">
                <input type="tel" dir="ltr" autoComplete="tel" inputMode="tel" placeholder="+20 1X XXXX XXXX" {...props('phone')} className={`${inputBase} ${inputState(errors.phone)} rtl:text-right`} />
              </Field>
            </div>

            {/* 4 — Message */}
            <Field f="message" label="رسالتك" required error={errors.message} hint={`${MESSAGE_MIN} حرف على الأقل.`}>
              <textarea rows={5} maxLength={MESSAGE_MAX + 200} placeholder={messagePlaceholders[values.type]} {...props('message')} className={`${inputBase} ${inputState(errors.message)} min-h-36 resize-y py-3 leading-[1.8]`} />
              <MessageMeter length={values.message.trim().length} />
            </Field>

            {failed && (
              <p role="alert" className="flex items-start gap-2 rounded-xl border border-danger/30 px-4 py-3 text-sm text-danger">
                <InfoIcon className="mt-1 h-4 w-4 shrink-0" />
                حصلت مشكلة غير متوقعة. بياناتك لسه موجودة، جرّب تاني.
              </p>
            )}

            <div className="flex flex-col gap-4 border-t border-charcoal/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-xs leading-[1.8] text-charcoal/70 sm:max-w-xs">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                وضع تجريبي: النموذج بيتحقق من بياناتك بس، ومش بيبعتها أو يحفظها حاليًا.
              </p>
              <button
                id="inq-submit"
                type="submit"
                className="press inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-ocean px-8 font-kufi text-base font-bold text-paper hover:bg-ocean-deep disabled:cursor-wait disabled:opacity-80"
              >
                {status === 'submitting' ? (
                  <>
                    <Spinner className="h-5 w-5" />
                    جارٍ التحقق…
                  </>
                ) : (
                  <>
                    تحقّق وأرسل الاستفسار
                    <Arrow className="text-xl" />
                  </>
                )}
              </button>
            </div>
          </fieldset>
        </form>
      )}
    </div>
  )
}

function Req() {
  return (
    <>
      <span aria-hidden="true" className="text-danger">*</span>
      <span className="sr-only">(مطلوب)</span>
    </>
  )
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="animate-fade mt-2 flex items-start gap-1.5 text-sm leading-[1.7] text-danger">
      <InfoIcon className="mt-1 h-4 w-4 shrink-0" />
      {children}
    </p>
  )
}

function Field({ f, label, required, hint, error, className = '', children }: { f: InquiryField; label: string; required?: boolean; hint?: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id(f)} className="flex items-baseline gap-1.5 font-kufi text-sm font-bold">
        {label}
        {required ? <Req /> : <span className="font-plex text-xs font-normal text-charcoal/60">(اختياري)</span>}
      </label>
      {children}
      {error ? (
        <ErrorText id={`${id(f)}-error`}>{error}</ErrorText>
      ) : (
        <p id={`${id(f)}-hint`} className={hint ? 'mt-2 text-xs leading-[1.7] text-charcoal/65' : 'sr-only'}>
          {hint}
        </p>
      )}
    </div>
  )
}

function Select({ className = '', children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...rest} className={`${inputBase} ${className} cursor-pointer appearance-none pe-11`}>
        {children}
      </select>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="pointer-events-none absolute end-4 top-[calc(50%+4px)] h-4 w-4 -translate-y-1/2 text-charcoal/60">
        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function Stepper({ inputProps, value, error, onChange }: { inputProps: InputHTMLAttributes<HTMLInputElement>; value: string; error?: string; onChange: (v: string) => void }) {
  const n = Number(toLatinDigits(value)) || 0
  const set = (next: number) => onChange(String(Math.min(TRAVELERS_MAX, Math.max(1, next))))
  const btn = 'press grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-charcoal/12 bg-paper font-kufi text-xl text-ocean hover:border-ocean/50 disabled:opacity-40'
  return (
    <div className="mt-2 flex items-center gap-2">
      <button type="button" className={btn} onClick={() => set(n + 1)} disabled={n >= TRAVELERS_MAX} aria-label="زوّد مسافر">
        +
      </button>
      <input type="text" inputMode="numeric" placeholder="—" {...inputProps} className={`${inputBase.replace('mt-2 ', '')} ${inputState(error)} text-center`} />
      <button type="button" className={btn} onClick={() => set(n - 1)} disabled={n <= 1} aria-label="قلّل مسافر">
        −
      </button>
    </div>
  )
}

function MessageMeter({ length }: { length: number }) {
  const ratio = Math.min(1, length / MESSAGE_MIN)
  const ok = length >= MESSAGE_MIN
  return (
    <div className="mt-2 flex items-center gap-3" aria-hidden="true">
      <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-charcoal/8">
        <span className={`absolute inset-y-0 start-0 rounded-full transition-[width,background-color] duration-300 ${ok ? 'bg-ocean' : 'bg-sky'}`} style={{ width: `${ratio * 100}%` }} />
      </span>
      <span className={`text-xs tabular-nums ${length > MESSAGE_MAX ? 'text-danger' : 'text-charcoal/60'}`}>
        {ok ? `${length} / ${MESSAGE_MAX}` : `باقي ${MESSAGE_MIN - length} حرف`}
      </span>
    </div>
  )
}

function Preview({ image, title, meta, to, cta }: { image: { src: string; alt: string }; title: string; meta: string; to: string; cta: string }) {
  return (
    <div className="animate-fade mt-3 flex items-center gap-3 rounded-xl border border-charcoal/8 bg-white p-2 pe-3">
      <img src={image.src} alt="" loading="lazy" className="h-14 w-16 shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-kufi text-sm font-bold text-charcoal">{title}</p>
        <p className="truncate text-xs text-charcoal/65">{meta}</p>
      </div>
      <Link to={to} target="_blank" rel="noopener" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-xs font-bold text-ocean hover:underline">
        {cta}
        <span className="sr-only">(في صفحة جديدة، بياناتك هنا هتفضل محفوظة)</span>
        <Arrow />
      </Link>
    </div>
  )
}

function Confirmation({
  values,
  result,
  headingRef,
  onBack,
  onNew,
  waMessage,
}: {
  values: InquiryValues
  result: SubmitResult
  headingRef: RefObject<HTMLHeadingElement | null>
  onBack: () => void
  onNew: () => void
  waMessage: string
}) {
  const p = toPayload(values)
  const rows: [string, ReactNode][] = [
    ['نوع الاستفسار', getInquiryType(p.type)?.label],
    ['الاسم', p.name],
    ['البريد الإلكتروني', <bdi dir="ltr">{p.email}</bdi>],
    ['رقم الموبايل', <bdi dir="ltr">{p.phone}</bdi>],
    ...(p.destination ? [['الوجهة', p.destination.name] as [string, ReactNode]] : []),
    ...(p.package ? [['الباقة', p.package.title] as [string, ReactNode]] : []),
    ...(p.preferredDate ? [['تاريخ السفر', formatDate(p.preferredDate)] as [string, ReactNode]] : []),
    ...(p.travelers ? [['عدد المسافرين', travelersLabel(p.travelers)] as [string, ReactNode]] : []),
  ]
  const demo = result.mode === 'demo'

  return (
    <section aria-labelledby="inquiry-done-title" className="animate-rise">
      {/* A short route that ends at a check pin. */}
      <div aria-hidden="true" className="relative flex h-16 items-center">
        <svg viewBox="0 0 300 60" fill="none" className="absolute inset-0 h-full w-full text-sky" preserveAspectRatio="none">
          <path d="M300 40C230 0 170 60 100 30S30 20 0 30" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="animate-pop relative grid h-14 w-14 place-items-center rounded-full bg-ocean text-paper shadow-[0_12px_28px_-12px_rgba(43,45,110,0.8)]" style={{ animationDelay: '180ms' }}>
          <CheckIcon className="h-7 w-7" />
        </span>
      </div>

      <h3 id="inquiry-done-title" ref={headingRef} tabIndex={-1} className="mt-5 font-kufi text-2xl leading-[1.5] font-bold text-ocean focus:outline-none md:text-3xl">
        تم التحقق من بياناتك بنجاح
      </h3>
      <p role="status" className="mt-3 max-w-xl text-base leading-[1.9] text-charcoal/80 md:text-lg">
        {demo ? 'إرسال الطلب الفعلي سيكون متاحاً قريباً.' : 'وصلنا طلبك، وفريقنا هيتواصل معاك.'}
      </p>
      {demo && (
        <DemoTag className="mt-4 text-charcoal/70">وضع تجريبي · لم يتم إرسال أو حفظ أي بيانات</DemoTag>
      )}

      <dl className="mt-7 grid gap-x-6 rounded-2xl border border-sand bg-paper p-5 sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex min-w-0 flex-col border-b border-charcoal/6 py-2.5">
            <dt className="text-xs text-charcoal/60">{k}</dt>
            <dd className="truncate font-medium">{v}</dd>
          </div>
        ))}
        <div className="flex flex-col py-2.5 sm:col-span-2">
          <dt className="text-xs text-charcoal/60">رسالتك</dt>
          <dd className="line-clamp-3 leading-[1.8] whitespace-pre-line">{p.message}</dd>
        </div>
      </dl>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
        <button type="button" onClick={onBack} className="press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-ocean/25 px-5 font-kufi text-sm font-bold text-ocean hover:border-ocean">
          <Arrow className="rotate-180" />
          رجوع للنموذج
        </button>
        <button type="button" onClick={onNew} className="press inline-flex min-h-12 items-center justify-center rounded-xl bg-ocean px-5 font-kufi text-sm font-bold text-paper hover:bg-ocean-deep">
          ابدأ استفسار جديد
        </button>
        <WhatsAppButton message={waMessage} label="كمّل على واتساب" tone="outline" />
      </div>
    </section>
  )
}
