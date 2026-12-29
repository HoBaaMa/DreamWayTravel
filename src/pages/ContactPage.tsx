import type { ReactNode } from 'react'
import ClosingCard from '../components/ClosingCard'
import InquiryForm from '../components/InquiryForm'
import WhatsAppButton from '../components/WhatsAppButton'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, ShareIcon, SocialIcon, WhatsAppIcon } from '../components/contactIcons'
import { Arrow, DemoTag, Eyebrow, HeroLines, Ltr, delay, useDocumentTitle } from '../components/ui'
import { contact, contactLinks, hasPlaceholders, isLive } from '../config/contact'
import { whatsappMessage } from '../contact/whatsapp'

// Contact & Inquiries: hero → contact channels → inquiry form → closing CTA.
// Contact details come from src/config/contact.ts; the form submission is a demo (src/contact/submitInquiry.ts).

const PLACEHOLDER = 'قيمة مؤقتة'

export default function ContactPage() {
  useDocumentTitle('تواصل معنا', 'تواصل مع فريق DreamWay Travel: اسأل عن وجهة أو باقة، أو اطلب رحلة مخصصة على مقاسك.')
  return (
    <div className="overflow-x-clip">
      <Hero />
      <Channels />
      <InquirySection />
      <ClosingCard
        artwork="phone"
        title="لسه بتدوّر على وجهتك؟"
        text="اتفرّج على الوجهات والباقات، ولما تلاقي اللي يشبهك ارجع واسألنا عنه."
        action={{ to: '/destinations', label: 'تصفّح الوجهات' }}
        secondary={{ to: '/trips', label: 'شوف الباقات' }}
      />
    </div>
  )
}

function Hero() {
  return (
    <section aria-labelledby="contact-title" className="px-4 pt-8 md:px-8 md:pt-12">
      <div className="mx-auto grid max-w-[88rem] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 lg:col-span-6 lg:pe-4">
          <div className="hero-in" style={delay(60)}>
            <Eyebrow>تواصل معنا</Eyebrow>
          </div>
          <h1 id="contact-title" className="mt-6 font-kufi text-[clamp(2.15rem,5.4vw,4.1rem)] leading-[1.5] font-bold text-ocean">
            <HeroLines
              lines={[
                'خلينا نبدأ رحلتك',
                <>
                  <span className="font-['Amiri',serif] text-[1.15em] text-charcoal italic">مع بعض</span>
                </>,
              ]}
              start={160}
              step={170}
            />
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-[1.9] text-charcoal/80 md:text-xl" style={delay(520)}>
            عندك سؤال أو محتاج مساعدة في اختيار رحلتك القادمة؟ فريقنا جاهز يسمعك ويساعدك.
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-start" style={delay(680)}>
            <a href="#inquiry" className="press inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper hover:bg-ocean-deep">
              ابدأ استفسارك
              <Arrow className="text-xl" />
            </a>
            <WhatsAppButton message={whatsappMessage()} size="lg" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl pb-10 lg:col-span-6 lg:max-w-none lg:pb-0">
          {/* Dashed route from the headline to the photo, ending at a pin. Decorative. */}
          <svg aria-hidden="true" viewBox="0 0 220 120" fill="none" className="absolute -top-12 end-[8%] z-10 w-40 text-ocean ltr:-scale-x-100 md:w-52">
            <path className="about-hero-path" pathLength="1" d="M215 100C170 20 90 110 40 40" stroke="currentColor" strokeWidth="2" strokeDasharray="0.03 0.04" strokeLinecap="round" />
            <circle cx="40" cy="40" r="6" fill="var(--color-accent)" className="hero-in" style={delay(1200)} />
          </svg>
          <figure className="hero-clip relative overflow-hidden rounded-3xl" style={delay(140)}>
            <img
              src="/images/contact-hero.webp"
              alt="يدا مسافر تكتب بطاقة بريدية على طاولة في تراس يطل على البحر الأحمر في دهب"
              width={1280}
              height={960}
              fetchPriority="high"
              className="hero-settle aspect-[4/3] w-full object-cover object-[60%_50%]"
              style={delay(140)}
            />
            <figcaption className="absolute start-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-charcoal">صورة توضيحية</figcaption>
          </figure>
          {/* Postcard: the ways to reach us. */}
          <div className="hero-in absolute -bottom-2 start-3 w-[min(17rem,72%)] rotate-[-3deg] rounded-2xl bg-white p-4 shadow-[0_24px_50px_-24px_rgba(23,26,43,0.55)] sm:start-6 lg:-bottom-8 lg:-start-8" style={delay(900)}>
            <p className="font-kufi text-sm font-bold text-ocean">اختار اللي يريحك</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {[
                { icon: <WhatsAppIcon className="h-4 w-4" />, label: 'واتساب' },
                { icon: <MailIcon className="h-4 w-4" />, label: 'نموذج الاستفسار' },
                { icon: <PhoneIcon className="h-4 w-4" />, label: 'مكالمة تليفون' },
              ].map((r) => (
                <li key={r.label} className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-sky/25 text-ocean">{r.icon}</span>
                  {r.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Channels() {
  const phoneHref = contactLinks.phone()
  const emailHref = contactLinks.email()
  return (
    <section id="channels" aria-labelledby="channels-title" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[88rem]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <Eyebrow n="01">طرق التواصل</Eyebrow>
            <h2 id="channels-title" data-reveal="mask" className="mt-4 font-kufi text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.45] font-bold text-ocean">
              كلّمنا بالطريقة اللي تناسبك
            </h2>
            <p data-reveal className="mt-4 text-lg leading-[1.9] text-charcoal/80">
              سؤال سريع؟ واتساب أسهل. تفاصيل أكتر؟ النموذج تحت بيرتّب لك كل حاجة.
            </p>
          </div>
          {hasPlaceholders(contact.phone, contact.whatsapp, contact.email) && <DemoTag className="text-charcoal/70">بيانات التواصل مؤقتة لحين اعتمادها</DemoTag>}
        </div>

        <div data-reveal="stagger" className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {/* WhatsApp leads the hierarchy. */}
          <article className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-ocean p-6 text-paper [--focus:var(--color-sky)] md:col-span-2 md:p-8 lg:row-span-2">
            <svg aria-hidden="true" viewBox="0 0 400 200" fill="none" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full text-sky/25">
              <path d="M410 40C300 0 260 180 160 140S40 60 -10 170" stroke="currentColor" strokeWidth="2" strokeDasharray="6 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-paper/12 text-sky">
              <WhatsAppIcon className="h-7 w-7" />
            </span>
            <h3 className="mt-6 font-kufi text-2xl font-bold">واتساب</h3>
            <p className="mt-2 max-w-sm leading-[1.9] text-paper/85">أسهل طريقة تبدأ بيها كلام معانا. هنجهّز لك رسالة البداية، وانت تكمّل.</p>
            <Value item={contact.whatsapp} tone="dark" className="mt-6 text-xl" />
            <div className="mt-auto pt-8">
              <WhatsAppButton message={whatsappMessage()} tone="light" noteClassName="text-paper/75" className="w-full sm:w-auto" />
            </div>
          </article>

          <ChannelCard icon={<PhoneIcon className="h-6 w-6" />} title="تليفون" text="لو حابب تتكلم مع حد من الفريق مباشرة." href={phoneHref} action="اتصل بينا">
            <Value item={contact.phone} />
          </ChannelCard>
          <ChannelCard icon={<MailIcon className="h-6 w-6" />} title="البريد الإلكتروني" text="للتفاصيل الطويلة أو لو حابب تبعت ملفات." href={emailHref} action="ابعت إيميل">
            <Value item={contact.email} />
          </ChannelCard>

          <article className="rounded-3xl border border-sand/80 bg-white p-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky/25 text-ocean">
                <ShareIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-kufi text-lg font-bold">السوشيال ميديا</h3>
                <p className="text-sm text-charcoal/70">تابع رحلاتنا وأفكار السفر الجديدة.</p>
              </div>
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {contact.social.map((s) => {
                const href = contactLinks.social(s)
                const inner = (
                  <>
                    <SocialIcon id={s.id} className="h-5 w-5 shrink-0 text-ocean" />
                    <span className="min-w-0">
                      <span className="block font-kufi text-sm font-bold">{s.label}</span>
                      <span className="block text-xs text-charcoal/60">{href ? 'زور الصفحة' : 'الحساب قيد الإعداد'}</span>
                    </span>
                  </>
                )
                return (
                  <li key={s.id}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="press flex min-h-14 items-center gap-3 rounded-xl border border-charcoal/10 px-3 hover:border-ocean/40">
                        {inner}
                        <span className="sr-only">(في نافذة جديدة)</span>
                      </a>
                    ) : (
                      <span className="flex min-h-14 items-center gap-3 rounded-xl border border-dashed border-charcoal/15 px-3 opacity-80">{inner}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </article>
        </div>

        <dl data-reveal className="mt-6 flex flex-col gap-4 rounded-2xl border border-sand/80 px-5 py-4 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
          {[
            { icon: <PinIcon className="h-5 w-5" />, label: 'العنوان', item: contact.address },
            { icon: <ClockIcon className="h-5 w-5" />, label: 'مواعيد العمل', item: contact.hours },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-3">
              <span className="text-ocean">{r.icon}</span>
              <dt className="text-charcoal/65">{r.label}:</dt>
              <dd className="font-medium">{r.item.value}</dd>
              {!isLive(r.item) && <DemoTag className="text-charcoal/60">{PLACEHOLDER}</DemoTag>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Value({ item, tone = 'light', className = '' }: { item: { value: string; placeholder: boolean }; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 font-medium ${className}`}>
      <Ltr>{item.value}</Ltr>
      {!isLive(item) && <DemoTag className={tone === 'dark' ? 'text-sky' : 'text-charcoal/60'}>{PLACEHOLDER}</DemoTag>}
    </p>
  )
}

/** Secondary channel. Becomes a link only once its detail is confirmed in config. */
function ChannelCard({ icon, title, text, href, action, children }: { icon: ReactNode; title: string; text: string; href: string | null; action: string; children: ReactNode }) {
  return (
    <article className="group relative flex flex-col rounded-3xl border border-sand/80 bg-white p-6 transition-[border-color,box-shadow] duration-[var(--dur-card)] has-[a:hover]:border-ocean/40 has-[a:hover]:shadow-[0_20px_40px_-28px_rgba(43,45,110,0.6)]">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky/25 text-ocean">{icon}</span>
      <h3 className="mt-5 font-kufi text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm leading-[1.8] text-charcoal/70">{text}</p>
      <div className="mt-4">{children}</div>
      <div className="mt-auto pt-5">
        {href ? (
          <a href={href} className="inline-flex min-h-11 items-center gap-2 font-kufi text-sm font-bold text-ocean after:absolute after:inset-0 after:rounded-3xl after:content-['']">
            {action}
            <Arrow />
          </a>
        ) : (
          <p className="text-xs text-charcoal/60">غير مفعّل بعد، لحين اعتماد البيانات</p>
        )}
      </div>
    </article>
  )
}

function InquirySection() {
  const steps = [
    { title: 'اختار نوع استفسارك', text: 'عشان يظهر لك بس اللي يهمّك من الحقول.' },
    { title: 'احكيلنا التفاصيل', text: 'كل حقل هيقولك فورًا لو محتاج تعديل.' },
    { title: 'راجع ملخص طلبك', text: 'هنتحقق من بياناتك ونعرض لك ملخص الاستفسار.' },
  ]
  return (
    <section id="inquiry" aria-labelledby="inquiry-form-title" className="relative isolate scroll-mt-24 overflow-hidden bg-ocean px-4 py-20 text-paper [--focus:var(--color-sky)] md:px-8 md:py-28">
      <img src="/images/b-reef.webp" alt="" aria-hidden="true" loading="lazy" data-parallax="0.06" className="absolute inset-x-0 -top-[10%] -z-10 h-[120%] w-full object-cover opacity-[0.1] mix-blend-luminosity" />
      <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow n="02" light>
              نموذج الاستفسار
            </Eyebrow>
            <h2 id="inquiry-form-title" data-reveal="mask" className="mt-4 font-kufi text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.45] font-bold">
              احكيلنا عن رحلتك
            </h2>
            <p data-reveal className="mt-4 max-w-md text-lg leading-[1.9] text-paper/85">
              كل ما التفاصيل تكون أوضح، كل ما نقدر نساعدك أحسن.
            </p>
            <ol data-reveal="route" className="about-route relative mt-10 grid gap-7">
              <span aria-hidden="true" className="absolute start-[1.1rem] top-4 bottom-4 border-s-2 border-dashed border-sky/40" />
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-4">
                  <span aria-hidden="true" className={`about-pin grid h-9 w-9 shrink-0 place-items-center rounded-full font-kufi text-xs font-bold text-ocean-deep ${i === steps.length - 1 ? 'bg-accent' : 'bg-sky'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-kufi font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-[1.8] text-paper/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 rounded-2xl border border-paper/25 px-4 py-3 text-sm leading-[1.8] text-paper/85">
              الإرسال الفعلي للطلبات لسه قيد الإعداد. لحد ما يتفعّل، النموذج بيتحقق من بياناتك بس ومش بيبعتها لحد.
            </p>
          </div>
        </aside>

        <div className="rounded-3xl bg-white p-5 text-charcoal shadow-[0_40px_80px_-40px_rgba(23,26,43,0.7)] [--focus:#20292c] sm:p-8 lg:col-span-8 lg:p-10">
          <InquiryForm />
        </div>
      </div>
    </section>
  )
}
