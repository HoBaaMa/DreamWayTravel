import { useState } from 'react'
import { Arrow, DemoTag, Ltr, MenuIcon, PreviewEnd } from './shared'

// Concept C: "وضوح هادئ" — contemporary minimal. Temporary tokens only.
const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
const toArabicDigits = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])

// Illustrative groupings only; every seasonal claim must be verified per destination before launch.
const seasonIdeas: { months: number[]; ideas: { place: string; note: string }[] }[] = [
  { months: [11, 0, 1], ideas: [{ place: 'أسوان والأقصر', note: 'مدن النيل والمعابد' }, { place: 'القاهرة', note: 'المتاحف والمدينة القديمة' }] },
  { months: [2, 3, 4], ideas: [{ place: 'سيوة', note: 'الواحة والصحراء' }, { place: 'إسطنبول', note: 'عطلة مدينة قصيرة' }] },
  { months: [5, 6, 7], ideas: [{ place: 'الساحل الشمالي', note: 'البحر المتوسط' }, { place: 'جورجيا', note: 'الجبال والطبيعة' }] },
  { months: [8, 9, 10], ideas: [{ place: 'البحر الأحمر', note: 'الشعاب والشواطئ' }, { place: 'جزر اليونان', note: 'جزر هادئة' }] },
]

const navLinks = [
  { href: '#c-season', label: 'متى تسافر' },
  { href: '#c-trip', label: 'رحلة نموذجية' },
  { href: '#c-how', label: 'كيف نخطّط' },
]

export default function ConceptC() {
  const [month, setMonth] = useState(9)
  const [menuOpen, setMenuOpen] = useState(false)
  const ideas = seasonIdeas.find((s) => s.months.includes(month))!.ideas

  return (
    <div className="bg-[#FAF8F4] font-plex text-[#191919]">
      <header className="border-b border-[#191919]/10 px-6 md:px-12">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6">
          <a href="#c" className="text-[15px] font-medium tracking-wide" aria-label="DreamWay Travel — الصفحة الرئيسية">
            <Ltr>DreamWay Travel</Ltr>
          </a>
          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-10 text-sm text-[#191919]/70 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#191919]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-6 text-sm">
            <span className="hidden items-center gap-2 text-[#191919]/50 sm:flex" title="النسخة الإنجليزية في مرحلة لاحقة">
              <span className="text-[#191919]">ع</span>/<Ltr>EN</Ltr>
            </span>
            <a href="#c-season" className="hidden items-center gap-2 font-medium text-[#2F5D62] md:inline-flex">
              ابدأ
              <Arrow />
            </a>
            <button
              type="button"
              className="-me-2 p-2 md:hidden"
              aria-expanded={menuOpen}
              aria-controls="c-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="sr-only">{menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="c-menu" aria-label="التنقل الرئيسي" className="animate-fade pb-6 md:hidden">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-t border-[#191919]/10 py-4 text-lg">
                {l.label}
                <Arrow className="text-[#191919]/40" />
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero: precise type above a wide architectural band */}
      <section className="px-6 pt-16 md:px-12 md:pt-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <p className="text-sm text-[#191919]/50 md:col-span-2">٠١ — مقدّمة</p>
          <h1 className="animate-rise text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.3] font-light md:col-span-7">
            سفرٌ واضح التفاصيل،
            <br />
            <span className="text-[#191919]/45">هادئ الإيقاع.</span>
          </h1>
          <div className="animate-rise flex flex-col justify-end gap-6 [animation-delay:150ms] md:col-span-3">
            <p className="text-base leading-[1.85] text-[#191919]/70">
              المسار والمدة وما تتضمنه الرحلة، معروضة بوضوح منذ اللحظة الأولى، بلا إعلانات صاخبة ولا وعود عامة.
            </p>
            <a href="#c-season" className="inline-flex w-fit items-center gap-3 bg-[#191919] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#2F5D62]">
              اكتشف حسب الشهر
              <Arrow />
            </a>
          </div>
        </div>
        <figure className="mx-auto mt-14 max-w-7xl">
          <img
            src="/images/c-giza.webp"
            alt="أهرامات الجيزة في الأفق من شرفة حجرية حديثة"
            className="animate-fade aspect-[4/3] w-full object-cover md:aspect-[21/9]"
          />
          <figcaption className="mt-3 flex justify-between text-xs text-[#191919]/50">
            <span>الجيزة — صورة توضيحية</span>
            <span>معالجة لونية طبيعية</span>
          </figcaption>
        </figure>

        <ul className="mx-auto mt-14 grid max-w-7xl border-t border-[#191919]/15 md:grid-cols-3">
          {[
            { t: 'زيارة مصر', d: 'للقادمين إلى مصر من الخارج.' },
            { t: 'السفر من مصر', d: 'للمسافرين المقيمين في مصر.' },
            { t: 'رحلة على مقاسك', d: 'حين لا تعرف بعد من أين تبدأ.' },
          ].map((p, i) => (
            <li key={p.t} className="border-b border-[#191919]/15 py-7 md:border-b-0 md:border-s md:px-8 md:first:border-s-0 md:first:ps-0">
              <p className="text-xs text-[#191919]/45">{['أ', 'ب', 'ج'][i]}</p>
              <h2 className="mt-2 text-xl font-medium">{p.t}</h2>
              <p className="mt-1 text-sm leading-[1.8] text-[#191919]/60">{p.d}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto max-w-7xl pt-3 text-xs text-[#191919]/45">المسارات مقترحة وقابلة للتعديل بعد تأكيد نطاق الخدمة.</p>
      </section>

      {/* Season discovery */}
      <section id="c-season" className="mt-24 bg-[#ECE7DE] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-sm text-[#191919]/50">٠٢ — متى تسافر</p>
            <h2 className="mt-4 text-4xl leading-[1.35] font-light md:text-5xl">اختر الشهر، ثم الوجهة.</h2>
            <DemoTag className="mt-6 text-[#2F5D62]">توضيحي — يتطلب تحققًا موسميًا قبل النشر</DemoTag>
          </div>
          <div className="md:col-span-8">
            <div role="group" aria-label="اختر شهر السفر" className="grid grid-cols-4 border-s border-t border-[#191919]/15 sm:grid-cols-6">
              {months.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={month === i}
                  onClick={() => setMonth(i)}
                  className={`border-e border-b border-[#191919]/15 px-3 py-4 text-start text-sm transition-colors ${
                    month === i ? 'bg-[#191919] text-[#FAF8F4]' : 'hover:bg-[#FAF8F4]'
                  }`}
                >
                  <span className={`block text-xs ${month === i ? 'text-[#FAF8F4]/60' : 'text-[#191919]/40'}`}>{toArabicDigits(i + 1)}</span>
                  {m}
                </button>
              ))}
            </div>
            <div key={month} className="animate-fade mt-10" aria-live="polite">
              <p className="text-sm text-[#191919]/50">أفكار لمراجعتها في {months[month]}</p>
              <ul className="mt-4 divide-y divide-[#191919]/15 border-y border-[#191919]/15">
                {ideas.map((x) => (
                  <li key={x.place} className="flex items-baseline justify-between gap-6 py-5">
                    <span className="text-2xl font-light md:text-3xl">{x.place}</span>
                    <span className="text-sm text-[#191919]/55">{x.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trip spec sheet */}
      <section id="c-trip" className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:gap-16">
          <figure className="md:col-span-5">
            <img src="/images/c-coast.webp" alt="جدار أبيض ودرج ضيق يطلّان على بحر هادئ" className="aspect-[4/5] w-full object-cover" />
          </figure>
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-[#191919]/50">٠٣ — رحلة نموذجية</p>
              <DemoTag className="text-[#2F5D62]">رحلة نموذجية</DemoTag>
            </div>
            <h2 className="mt-4 text-4xl leading-[1.35] font-light md:text-5xl">جزر اليونان، أسبوع على مهل</h2>
            <dl className="mt-10 border-t border-[#191919]/15 text-base">
              {[
                ['المسار', 'أثينا ← ناكسوس ← سانتوريني'],
                ['المدة', '٧ أيام · ٦ ليالٍ'],
                ['الطابع', 'جزر هادئة، تنقّل بالعبّارة'],
                ['يناسب', 'الأزواج والأصدقاء'],
                ['الإقامة', 'تُحدَّد عند التأكيد'],
                ['السعر', 'يُعلن مع تاريخ الانطلاق'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-[#191919]/15 py-4 md:grid-cols-[10rem_1fr]">
                  <dt className="text-sm text-[#191919]/50">{k}</dt>
                  <dd className={v.startsWith('تُحدَّد') || v.startsWith('يُعلن') ? 'text-[#191919]/45' : ''}>{v}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 md:grid-cols-[10rem_1fr]">
                <dt className="text-sm text-[#191919]/50">الرمز</dt>
                <dd className="font-mono text-sm">
                  <Ltr>DW-DEMO-C1</Ltr>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Planning process (service model to be confirmed) */}
      <section id="c-how" className="border-t border-[#191919]/10 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-[#191919]/50">٠٤ — كيف يمكن أن نخطّط معًا</p>
              <h2 className="mt-4 text-4xl font-light md:text-5xl">ثلاث خطوات، بلا ضغط.</h2>
            </div>
            <DemoTag className="text-[#2F5D62]">يتطلب تأكيد نموذج الخدمة</DemoTag>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
            {[
              ['تخبرنا بما تبحث عنه', 'الشهر، والمدة التقريبية، ومن يسافر معك، وما تريد أن تعيشه.'],
              ['نقترح مسارًا واضحًا', 'محطات ومدة وما تتضمنه الرحلة، مكتوبة بوضوح قبل أي التزام.'],
              ['تقرّر في وقتك', 'تعدّل أو تسأل أو تؤجّل، والقرار لك في كل خطوة.'],
            ].map(([t, d], i) => (
              <li key={t} className="md:border-s md:border-[#191919]/15 md:px-8 md:first:border-s-0 md:first:ps-0">
                <p className="text-5xl font-light text-[#2F5D62]">{toArabicDigits(i + 1)}</p>
                <h3 className="mt-6 text-xl font-medium">{t}</h3>
                <p className="mt-2 max-w-xs text-sm leading-[1.85] text-[#191919]/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PreviewEnd next="#a" nextLabel="العودة إلى المفهوم الأول: افتتاحية فاخرة" className="bg-[#FAF8F4]" />
    </div>
  )
}
