import { currentLocale } from '../i18n/locale'
import { useId, useRef, useState } from "react";
import { formatPrice, type TravelPackage } from "../data/packages";
import { Arrow, CrossIcon } from "../components/ui";
import { english, egp } from "./english";
import Select from "../components/Select";
import Action, { Field, primary } from "./Controls";
import {
  estimate,
  prepareInquiry,
  protectionPercent,
  tiers,
  today,
  validDeparture,
  type Configuration,
} from "./pricing";

export default function Booking({ pkg, en = currentLocale() === 'en' }: { pkg: TravelPackage; en?: boolean }) {
  const id = useId();
  const t = (ar: string, enText: string) => (en ? enText : ar);
  const local = en ? english(pkg) : null;
  const stay = local?.stay ?? pkg.accommodation;
  const money = en ? egp : formatPrice;
  const modal = useRef<HTMLDialogElement>(null);
  const [c, set] = useState<Configuration>({
    date: "",
    travelers: 1,
    tier: "base",
    protection: false,
  });
  const [review, setReview] = useState<ReturnType<typeof prepareInquiry>>(null);
  const price = review?.price ?? estimate(pkg, c);
  const options = {
    base: stay,
    plus: en ? `Comfort upgrade (+${tiers.plus}%)` : `ترقية مريحة (+${tiers.plus}٪)`,
    premium: en ? `Premium upgrade (+${tiers.premium}%)` : `ترقية فاخرة (+${tiers.premium}٪)`,
  };
  const valid = validDeparture(c.date);
  function changeMode(summary: typeof review) {
    setReview(summary);
    modal.current?.scrollTo(0, 0);
    modal.current?.focus();
  }
  return (
    <>
      <Action
        className={primary}
        onClick={() => {
          modal.current?.showModal();
          changeMode(null);
        }}
      >
        {t("خصّص رحلتك", "Configure this trip")} <Arrow />
      </Action>
      <dialog
        ref={modal}
        aria-labelledby={id}
        className="fixed inset-y-0 start-auto end-0 m-0 h-dvh max-h-none w-full max-w-lg overflow-y-auto overscroll-contain bg-white text-charcoal shadow-2xl backdrop:bg-ocean-deep/55 backdrop:backdrop-blur-sm open:animate-fade"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-sand bg-white px-5 py-3">
          <div
            role="heading"
            aria-level={2}
            aria-live="polite"
            id={id}
            className="font-kufi text-xl font-bold text-ocean"
          >
            {review ? t("ملخّص الاستفسار", "Inquiry summary") : t("خصّص رحلتك", "Configure this trip")}
          </div>
          <Action
            aria-label={t("إغلاق", "Close")}
            className="grid size-11 place-items-center rounded-full bg-paper"
            onClick={() => modal.current?.close()}
          >
            <CrossIcon />
          </Action>
        </div>
        <div className="space-y-5 p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <img alt="" className="size-20 rounded-2xl object-cover" src={pkg.images[0].src} />
            <strong className="font-kufi text-ocean-deep">{local?.title ?? pkg.title}</strong>
          </div>
          <p className="rounded-xl bg-sky/20 p-3 text-sm">
            {t(
              `كل الأسعار والترقيات والحماية تقديرات تجريبية. التاريخ ما بيغيّرش السعر ومش تأكيد للتوافر.`,
              `All prices, upgrades and protection are demo estimates. Dates do not affect pricing or confirm availability.`,
            )}
          </p>
          {review ? (
            <div className="space-y-2">
              <p>
                {t(`المغادرة:`, `Departure:`)} <bdi>{review.date}</bdi>
              </p>
              <p>
                {t(`عدد المسافرين:`, `Travelers:`)} {review.travelers}
              </p>
              <p>
                {t(`الإقامة:`, `Stay:`)} {stay}{" "}
                {review.tier !== "base" && ` · ${options[review.tier]}`}
              </p>
              <p>
                {t(`حماية الإلغاء:`, `Protection:`)}{" "}
                {review.protection ? t("نعم", "Yes") : t("لا", "No")}
              </p>
              <strong className="text-ocean">
                {t(
                  `ده ملخّص فقط، ما اتبعتش أي بيانات وما تمّش حجز.`,
                  `Summary only. Nothing was sent or booked.`,
                )}
              </strong>
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="min-w-0">
                  {t(`تاريخ المغادرة`, `Departure date`)}
                  <Field
                    type="date"
                    required
                    min={today()}
                    value={c.date}
                    onChange={(e) => set({ ...c, date: e.target.value })}
                  />
                </label>
                <label>
                  {t(`عدد المسافرين (1–99)`, `Travelers (1–99)`)}
                  <Field
                    type="number"
                    min={1}
                    max={99}
                    required
                    value={Number.isNaN(c.travelers) ? "" : c.travelers}
                    onChange={(e) => set({ ...c, travelers: e.target.valueAsNumber })}
                  />
                </label>
              </div>
              {!valid && (
                <p className={c.date ? "text-danger" : "text-sm"}>
                  {t(`اختار تاريخ المغادرة من النهارده أو بعده.`, `Choose a departure date from today onwards.`)}
                </p>
              )}
              {!price && (
                <p role="alert" className="text-danger">
                  {t(
                    `اكتب عدد صحيح من 1 إلى 99 للتقدير التجريبي.`,
                    `Enter a whole number from 1 to 99.`,
                  )}
                </p>
              )}
              <Select
                label={`${t("الإقامة الأساسية", "Base stay")}: ${stay}`}
                value={c.tier}
                onChange={(tier) => set({ ...c, tier: tier as Configuration["tier"] })}
              >
                {Object.entries(options).map(([key, text]) => (
                  <option key={key} value={key}>
                    {text}
                  </option>
                ))}
              </Select>
              <label className="flex min-h-12 items-center gap-3">
                <Field
                  type="checkbox"
                  className="size-5 accent-ocean"
                  checked={c.protection}
                  onChange={(e) => set({ ...c, protection: e.target.checked })}
                />
                {t(
                  `حماية الإلغاء المرن (+${protectionPercent}٪)`,
                  `Flexible cancellation protection (+${protectionPercent}%)`,
                )}
              </label>
            </>
          )}
          {price && (
            <div className="space-y-3 rounded-2xl bg-paper p-4 text-sm" aria-live="polite">
              <strong>
                {t(
                  `تفاصيل التقدير · الإضافات من السعر الأساسي`,
                  `Estimate · extras calculated on the base price`,
                )}
              </strong>
              {(
                [
                  [`${money(pkg.samplePrice)} × ${c.travelers}`, price.base],
                  [t("ترقية الإقامة", "Accommodation upgrade"), price.upgrade],
                  [t("حماية الإلغاء", "Protection"), price.protection],
                  [t("التقدير للفرد", "Estimated per person"), price.perPerson],
                ] as const
              ).map(([label, value]) => (
                <div className="flex flex-wrap justify-between gap-1" key={label}>
                  <span>{label}</span>
                  <bdi>{money(value)}</bdi>
                </div>
              ))}
              <div className="flex flex-wrap justify-between gap-2 border-t border-sand pt-3 font-kufi text-base font-bold text-ocean">
                <span>{t(`الإجمالي التقديري`, `Estimated total`)}</span>
                <bdi>{money(price.total)}</bdi>
              </div>
            </div>
          )}
          {review ? (
            <div className="flex justify-between">
              <Action onClick={() => changeMode(null)}>
                {t(`تعديل الاختيارات`, `Edit choices`)}
              </Action>
              <Action className={primary} onClick={() => modal.current?.close()}>
                {t(`إغلاق الملخّص`, `Close summary`)}
              </Action>
            </div>
          ) : (
            <Action
              className={`${primary} w-full`}
              disabled={!price || !valid}
              onClick={() => changeMode(prepareInquiry(pkg, c))}
            >
              {t(`متابعة لمراجعة الملخّص`, `Continue to review`)} <Arrow />
            </Action>
          )}
        </div>
      </dialog>
    </>
  );
}
