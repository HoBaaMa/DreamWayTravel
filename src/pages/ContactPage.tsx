import type { ReactNode } from 'react'
import ClosingCard from '../components/ClosingCard'
import InquiryForm from '../components/InquiryForm'
import WhatsAppButton from '../components/WhatsAppButton'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, ShareIcon, SocialIcon, WhatsAppIcon } from '../components/contactIcons'
import { Arrow, DemoTag, Eyebrow, HeroLines, Ltr, delay, useDocumentTitle } from '../components/ui'
import { contact, contactText, contactLinks, hasPlaceholders, isLive } from '../config/contact'
import { whatsappMessage } from '../contact/whatsapp'
import { tr } from '../i18n/locale'

// Contact & Inquiries: hero → contact channels → inquiry form → closing CTA.
// Contact details come from src/config/contact.ts; the form submission is a demo (src/contact/submitInquiry.ts).

const placeholderLabel = () => tr('قيمة مؤقتة', 'Placeholder')

export default function ContactPage() {
  useDocumentTitle(
    tr('تواصل معنا', 'Contact us'),
    tr('تواصل مع فريق DreamWay Travel: اسأل عن وجهة أو باقة، أو اطلب رحلة مخصصة على مقاسك.', 'Contact the DreamWay Travel team: ask about a destination or package, or request a custom trip made to measure.'),
  )
  return (
    <div className="overflow-x-clip">
      <Hero />
      <Channels />
      <InquirySection />
      <ClosingCard
        artwork="phone"
        title={tr('لسه بتدوّر على وجهتك؟', 'Still looking for your destination?')}
        text={tr('اتفرّج على الوجهات والباقات، ولما تلاقي اللي يشبهك ارجع واسألنا عنه.', 'Browse the destinations and packages, and when you find one that feels like you, come back and ask us about it.')}
        action={{ to: '/destinations', label: tr('تصفّح الوجهات', 'Browse destinations') }}
        secondary={{ to: '/trips', label: tr('شوف الباقات', 'See packages') }}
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
            <Eyebrow>{tr('تواصل معنا', 'Contact us')}</Eyebrow>
          </div>
          <h1 id="contact-title" className="mt-6 font-kufi text-[clamp(2.15rem,5.4vw,4.1rem)] leading-[1.5] font-bold text-ocean">
            <HeroLines
              lines={[
                tr('خلينا نبدأ رحلتك', "Let's start your journey"),
                <>
                  <span className="font-display text-[1.15em] text-charcoal italic">{tr('مع بعض', 'together')}</span>
                </>,
              ]}
              start={160}
              step={170}
            />
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-[1.9] text-charcoal/80 md:text-xl" style={delay(520)}>
            {tr('عندك سؤال أو محتاج مساعدة في اختيار رحلتك القادمة؟ فريقنا جاهز يسمعك ويساعدك.', 'Have a question or need help choosing your next trip? Our team is ready to listen and help.')}
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-start" style={delay(680)}>
            <a href="#inquiry" className="press inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-ocean px-7 font-kufi text-base font-bold text-paper hover:bg-ocean-deep">
              {tr('ابدأ استفسارك', 'Start your inquiry')}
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
              alt={tr('يدا مسافر تكتب بطاقة بريدية على طاولة في تراس يطل على البحر الأحمر في دهب', "A traveller's hands writing a postcard on a terrace table overlooking the Red Sea in Dahab")}
              width={1280}
              height={960}
              fetchPriority="high"
              className="hero-settle aspect-[4/3] w-full object-cover object-[60%_50%]"
              style={delay(140)}
            />
            <figcaption className="absolute start-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-charcoal">{tr('صورة توضيحية', 'Illustrative photo')}</figcaption>
          </figure>
          {/* Postcard: the ways to reach us. */}
          <div className="hero-in absolute -bottom-2 start-3 w-[min(17rem,72%)] rotate-[-3deg] rounded-2xl bg-white p-4 shadow-[0_24px_50px_-24px_rgba(23,26,43,0.55)] sm:start-6 lg:-bottom-8 lg:-start-8" style={delay(900)}>
            <p className="font-kufi text-sm font-bold text-ocean">{tr('اختار اللي يريحك', 'Choose what suits you')}</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {[
                { icon: <WhatsAppIcon className="h-4 w-4" />, label: tr('واتساب', 'WhatsApp') },
                { icon: <MailIcon className="h-4 w-4" />, label: tr('نموذج الاستفسار', 'Inquiry form') },
                { icon: <PhoneIcon className="h-4 w-4" />, label: tr('مكالمة تليفون', 'Phone call') },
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
            <Eyebrow n="01">{tr('طرق التواصل', 'Ways to reach us')}</Eyebrow>
            <h2 id="channels-title" data-reveal="mask" className="mt-4 font-kufi text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.45] font-bold text-ocean">
              {tr('كلّمنا بالطريقة اللي تناسبك', 'Reach us the way that suits you')}
            </h2>
            <p data-reveal className="mt-4 text-lg leading-[1.9] text-charcoal/80">
              {tr('سؤال سريع؟ واتساب أسهل. تفاصيل أكتر؟ النموذج تحت بيرتّب لك كل حاجة.', 'A quick question? WhatsApp is easiest. More details? The form below organises everything for you.')}
            </p>
          </div>
          {hasPlaceholders(contact.phone, contact.whatsapp, contact.email) && <DemoTag className="text-charcoal/70">{tr('بيانات التواصل مؤقتة لحين اعتمادها', 'Contact details are placeholders until confirmed')}</DemoTag>}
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
            <h3 className="mt-6 font-kufi text-2xl font-bold">{tr('واتساب', 'WhatsApp')}</h3>
            <p className="mt-2 max-w-sm leading-[1.9] text-paper/85">{tr('أسهل طريقة تبدأ بيها كلام معانا. هنجهّز لك رسالة البداية، وانت تكمّل.', "The easiest way to start talking to us. We'll prepare the opening message and you take it from there.")}</p>
            <Value item={contact.whatsapp} tone="dark" className="mt-6 text-xl" />
            <div className="mt-auto pt-8">
              <WhatsAppButton message={whatsappMessage()} tone="light" noteClassName="text-paper/75" className="w-full sm:w-auto" />
            </div>
          </article>

          <ChannelCard icon={<PhoneIcon className="h-6 w-6" />} title={tr('تليفون', 'Phone')} text={tr('لو حابب تتكلم مع حد من الفريق مباشرة.', "If you'd like to talk to someone on the team directly.")} href={phoneHref} action={tr('اتصل بينا', 'Call us')}>
            <Value item={contact.phone} />
          </ChannelCard>
          <ChannelCard icon={<MailIcon className="h-6 w-6" />} title={tr('البريد الإلكتروني', 'Email')} text={tr('للتفاصيل الطويلة أو لو حابب تبعت ملفات.', "For longer details or if you'd like to send files.")} href={emailHref} action={tr('ابعت إيميل', 'Send an email')}>
            <Value item={contact.email} />
          </ChannelCard>

          <article className="rounded-3xl border border-sand/80 bg-white p-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky/25 text-ocean">
                <ShareIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-kufi text-lg font-bold">{tr('السوشيال ميديا', 'Social media')}</h3>
                <p className="text-sm text-charcoal/70">{tr('تابع رحلاتنا وأفكار السفر الجديدة.', 'Follow our trips and new travel ideas.')}</p>
              </div>
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {contact.social.map((s) => {
                const href = contactLinks.social(s)
                const inner = (
                  <>
                    <SocialIcon id={s.id} className="h-5 w-5 shrink-0 text-ocean" />
                    <span className="min-w-0">
                      <span className="block font-kufi text-sm font-bold">{tr(s.label, s.labelEn)}</span>
                      <span className="block text-xs text-charcoal/60">{href ? tr('زور الصفحة', 'Visit page') : tr('الحساب قيد الإعداد', 'Account being set up')}</span>
                    </span>
                  </>
                )
                return (
                  <li key={s.id}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="press flex min-h-14 items-center gap-3 rounded-xl border border-charcoal/10 px-3 hover:border-ocean/40">
                        {inner}
                        <span className="sr-only">{tr('(في نافذة جديدة)', '(opens in a new window)')}</span>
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
            { icon: <PinIcon className="h-5 w-5" />, label: tr('العنوان', 'Address'), item: contact.address },
            { icon: <ClockIcon className="h-5 w-5" />, label: tr('مواعيد العمل', 'Opening hours'), item: contact.hours },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-3">
              <span className="text-ocean">{r.icon}</span>
              <dt className="text-charcoal/65">{r.label}:</dt>
              <dd className="font-medium">{contactText(r.item)}</dd>
              {!isLive(r.item) && <DemoTag className="text-charcoal/60">{placeholderLabel()}</DemoTag>}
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
      {!isLive(item) && <DemoTag className={tone === 'dark' ? 'text-sky' : 'text-charcoal/60'}>{placeholderLabel()}</DemoTag>}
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
          <p className="text-xs text-charcoal/60">{tr('غير مفعّل بعد، لحين اعتماد البيانات', 'Not active yet, until the details are confirmed')}</p>
        )}
      </div>
    </article>
  )
}

function InquirySection() {
  const steps = [
    { title: tr('اختار نوع استفسارك', 'Choose your inquiry type'), text: tr('عشان يظهر لك بس اللي يهمّك من الحقول.', 'So you only see the fields that matter to you.') },
    { title: tr('احكيلنا التفاصيل', 'Tell us the details'), text: tr('كل حقل هيقولك فورًا لو محتاج تعديل.', 'Each field tells you right away if something needs fixing.') },
    { title: tr('راجع ملخص طلبك', 'Review your summary'), text: tr('هنتحقق من بياناتك ونعرض لك ملخص الاستفسار.', "We'll check your details and show you a summary of your inquiry.") },
  ]
  return (
    <section id="inquiry" aria-labelledby="inquiry-form-title" className="relative isolate scroll-mt-24 overflow-hidden bg-ocean px-4 py-20 text-paper [--focus:var(--color-sky)] md:px-8 md:py-28">
      <img src="/images/b-reef.webp" alt="" aria-hidden="true" loading="lazy" data-parallax="0.06" className="absolute inset-x-0 -top-[10%] -z-10 h-[120%] w-full object-cover opacity-[0.1] mix-blend-luminosity" />
      <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow n="02" light>
              {tr('نموذج الاستفسار', 'Inquiry form')}
            </Eyebrow>
            <h2 id="inquiry-form-title" data-reveal="mask" className="mt-4 font-kufi text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.45] font-bold">
              {tr('احكيلنا عن رحلتك', 'Tell us about your trip')}
            </h2>
            <p data-reveal className="mt-4 max-w-md text-lg leading-[1.9] text-paper/85">
              {tr('كل ما التفاصيل تكون أوضح، كل ما نقدر نساعدك أحسن.', 'The clearer the details, the better we can help.')}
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
              {tr('الإرسال الفعلي للطلبات لسه قيد الإعداد. لحد ما يتفعّل، النموذج بيتحقق من بياناتك بس ومش بيبعتها لحد.', "Sending real requests is still being set up. Until then, the form only checks your details and doesn't send them to anyone.")}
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
