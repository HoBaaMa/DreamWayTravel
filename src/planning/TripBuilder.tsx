import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ChoiceChip } from "../components/filters";
import Select from "../components/Select";
import PackageCard from "../components/PackageCard";
import { Arrow, CheckIcon, DemoNotice, Eyebrow, useDocumentTitle } from "../components/ui";
import { durationBuckets, getPackage, priceBuckets } from "../data/packages";
import Action, { primary, Title, Traveler } from "./Controls";
import { initial, interests, stays, travelers, tripBrief, type Answers } from "./recommendations";

const steps = ["المسافرين", "الاهتمامات", "التوقيت", "الميزانية"];
const questions = [
  "هتسافر مع مين؟",
  "إيه اللي بتحبّه في السفر؟",
  "ناوي تسافر إمتى؟",
  "إيه اللي يناسب ميزانيتك؟",
  "ترشيحاتنا ليك",
];
const months = "يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر".split(
  " ",
);
export default function TripBuilder() {
  useDocumentTitle("صمّم رحلتك");
  const location = useLocation(),
    navigate = useNavigate();
  const [a, set] = useState<Answers>(location.state?.answers ?? initial);
  const [step, setStep] = useState<number>(location.state?.step ?? 0);
  const root = useRef<HTMLDivElement>(null);
  function update(patch: Partial<Answers>) {
    set({ ...a, ...patch });
  }
  function go(next: number, answers = a) {
    set(answers);
    setStep(next);
    navigate("/trip-builder", {
      replace: true,
      state: { step: next, answers },
      preventScrollReset: true,
    });
    root.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const ready = [
    a.traveler,
    a.interests.length,
    a.month && a.duration && a.dates,
    a.stay && a.budget,
  ];
  const brief = tripBrief(a);
  const restart = (
    <Action onClick={() => go(0, initial)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7" />
      </svg>
      ابدأ من جديد
    </Action>
  );
  return (
    <div
      ref={root}
      tabIndex={-1}
      className="mx-auto min-h-screen max-w-7xl px-4 pt-6 pb-20 outline-none md:px-8 md:pt-12"
    >
      {step === 4 ? (
        <div className="animate-rise space-y-6">
          <div className="flex flex-wrap items-center justify-between">
            <Title>{questions[step]}</Title>
            {restart}
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <Eyebrow>ملخّص رحلتك</Eyebrow>
            <p className="my-3 text-lg">
              {[
                brief.traveler,
                ...brief.interests,
                brief.month,
                brief.dates,
                durationBuckets.find((d) => d.id === brief.duration)?.label,
                brief.scope === "in"
                  ? "داخل مصر"
                  : brief.scope === "out"
                    ? "خارج مصر"
                    : "كل الوجهات",
                brief.stay,
                priceBuckets.find((b) => b.id === brief.budget)?.label,
              ].join(" · ")}{" "}
              للفرد
            </p>
            <div className="flex flex-wrap gap-2">
              {steps.map((s, i) => (
                <Action
                  key={s}
                  onClick={() => go(i)}
                  className="min-h-11 rounded-xl bg-paper px-3 font-medium text-ocean hover:underline"
                >
                  تعديل {s}
                </Action>
              ))}
            </div>
          </div>
          <DemoNotice />
          {brief.recommendations.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {brief.recommendations.map((m) => (
                <section key={m.slug}>
                  <p className="mb-3 font-medium text-ocean">
                    <strong>ليه رشّحناها؟ </strong>
                    {m.reasons.join(" · ")}
                  </p>
                  <PackageCard pkg={getPackage(m.slug)!} headingLevel="h2" />
                </section>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-8 text-center">
              <p>ملقيناش باقة تناسب اختياراتك. جرّب تغيّر الميزانية أو نطاق السفر.</p>
              <Action onClick={() => go(3)}>عدّل الميزانية</Action>
            </div>
          )}
          <Link
            to="/trips"
            className="inline-flex min-h-12 items-center gap-2 font-bold text-ocean"
          >
            شوف كل الرحلات <Arrow />
          </Link>
        </div>
      ) : (
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-ocean/10 ring-1 ring-sand/50 lg:grid-cols-[1.18fr_1fr]">
          <section className="flex min-w-0 flex-col p-5 sm:p-10 xl:p-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-1 text-sm">
              <Eyebrow>صمّم رحلتك</Eyebrow>
              {restart}
            </div>
            <ol className="flex gap-2">
              {steps.map((s, i) => (
                <li key={s} className="flex-1">
                  <Action
                    disabled={i >= step}
                    aria-current={i === step ? "step" : undefined}
                    onClick={() => go(i)}
                    className={`w-full border-t-4 pt-3 pb-2 text-xs font-semibold sm:text-sm ${i <= step ? "border-ocean text-ocean" : "border-sand/60 text-charcoal/65"}`}
                  >
                    {i < step ? <CheckIcon className="me-1 inline size-4" /> : null}
                    {s}
                  </Action>
                </li>
              ))}
            </ol>
            <div
              key={step}
              className="animate-rise mt-7 grow space-y-5 sm:mt-10"
              aria-live="polite"
            >
              <Title>{questions[step]}</Title>
              {step === 0 && (
                <>
                  <p className="-mt-3 text-charcoal/75">
                    اختار نوع الرحلة عشان نرشّح لك الباقات الأنسب.
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {travelers.map((label, i) => (
                      <Traveler
                        key={label}
                        index={i}
                        label={label}
                        selected={a.traveler === label}
                        choose={() => update({ traveler: label })}
                      />
                    ))}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <p>اختار اهتمام واحد أو أكتر.</p>
                  <div className="flex flex-wrap gap-3">
                    {interests.map((i) => (
                      <ChoiceChip
                        key={i}
                        pressed={a.interests.includes(i)}
                        onClick={() =>
                          update({
                            interests: a.interests.includes(i)
                              ? a.interests.filter((v) => v !== i)
                              : [...a.interests, i],
                          })
                        }
                      >
                        {i}
                      </ChoiceChip>
                    ))}
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <Select
                    label="شهر السفر المفضّل"
                    value={a.month}
                    onChange={(month) => update({ month })}
                  >
                    <option value="">اختار الشهر</option>
                    {months.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </Select>
                  <Select
                    label="مدة الرحلة"
                    value={a.duration}
                    onChange={(duration) => update({ duration })}
                  >
                    <option value="">اختار المدة</option>
                    {durationBuckets.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label}
                      </option>
                    ))}
                  </Select>
                  <div className="flex flex-wrap gap-2">
                    {["مواعيد مرنة", "مواعيد ثابتة"].map((d) => (
                      <ChoiceChip
                        key={d}
                        pressed={a.dates === d}
                        onClick={() => update({ dates: d })}
                      >
                        {d}
                      </ChoiceChip>
                    ))}
                  </div>
                  <p className="text-sm">الشهر للتخطيط فقط، مفيش بيانات توافر حسب التاريخ.</p>
                </>
              )}
              {step === 3 && (
                <>
                  <fieldset>
                    <legend className="mb-2">الإقامة المفضّلة</legend>
                    <div className="flex flex-wrap gap-2">
                      {stays.map((s) => (
                        <ChoiceChip
                          key={s}
                          pressed={a.stay === s}
                          onClick={() => update({ stay: s })}
                        >
                          {s}
                        </ChoiceChip>
                      ))}
                    </div>
                  </fieldset>
                  <Select
                    label="الميزانية للفرد بالجنيه المصري"
                    value={a.budget}
                    onChange={(budget) => update({ budget })}
                  >
                    <option value="">اختار الميزانية</option>
                    {priceBuckets.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.label}
                      </option>
                    ))}
                  </Select>
                  <Select
                    label="نطاق السفر"
                    value={a.scope}
                    onChange={(scope) => update({ scope })}
                  >
                    <option value="">كل الوجهات</option>
                    <option value="in">داخل مصر</option>
                    <option value="out">خارج مصر</option>
                  </Select>
                </>
              )}
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-sand/60 pt-5">
              {step ? (
                <Action onClick={() => go(step - 1)}>
                  <span className="rotate-180">
                    <Arrow />
                  </span>
                  رجوع
                </Action>
              ) : (
                <span className="text-sm text-charcoal/70">الخطوة 1 من 4</span>
              )}
              <Action className={primary} disabled={!ready[step]} onClick={() => go(step + 1)}>
                {step === 3 ? "شوف الترشيحات" : "التالي"}
                <Arrow className="text-xl" />
              </Action>
            </div>
          </section>
          <figure className="relative hidden bg-ocean lg:block">
            <img
              src="/images/builder.webp"
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ocean-deep/90 to-transparent p-10 pt-32 text-white">
              <Eyebrow light>كابادوكيا، تركيا</Eyebrow>
              <p className="mt-3 font-kufi text-3xl leading-relaxed font-bold">
                كل رحلة بتبدأ بخطوة.
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
