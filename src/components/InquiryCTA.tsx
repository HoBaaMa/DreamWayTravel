import { inquiry } from '../config/inquiry'
import { InfoIcon } from './ui'

/**
 * Inquiry entry point. Renders real channels once they are configured in src/config/inquiry.ts;
 * until then it shows a clearly labelled placeholder and never simulates a submission.
 */
export default function InquiryCTA({ packageTitle, slug }: { packageTitle: string; slug: string }) {
  const live = inquiry.enabled && inquiry.channels.length > 0

  return (
    <section id="inquiry" aria-labelledby="inquiry-title" className="scroll-mt-28 rounded-3xl bg-ocean p-6 text-paper [--focus:#F8F8F5] md:p-10">
      <h2 id="inquiry-title" className="font-kufi text-2xl leading-[1.5] font-bold md:text-3xl">
        عايز تسأل عن الباقة دي؟
      </h2>
      <p className="mt-3 max-w-xl text-base leading-[1.8]">
        «{packageTitle}» باقة تجريبية. لما تتفعّل قنوات الاستفسار، هتقدر تبعت سؤالك من هنا مباشرة.
      </p>

      {live ? (
        <div className="mt-6 flex flex-wrap gap-3">
          {inquiry.channels.map((c) => (
            <a key={c.kind} href={c.href({ packageTitle, slug })} className="press inline-flex min-h-12 items-center rounded-xl bg-paper px-5 font-kufi text-sm font-bold text-ocean-deep">
              {c.label}
            </a>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            disabled
            aria-describedby="inquiry-status"
            className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-xl bg-paper/85 px-6 font-kufi text-sm font-bold text-ocean-deep"
          >
            إرسال استفسار
          </button>
          <p id="inquiry-status" className="flex items-center gap-2 rounded-xl border border-paper/40 px-4 py-2.5 text-sm">
            <InfoIcon className="h-4 w-4 shrink-0" />
            غير متاح بعد: قنوات التواصل قيد الإعداد
          </p>
        </div>
      )}
    </section>
  )
}
