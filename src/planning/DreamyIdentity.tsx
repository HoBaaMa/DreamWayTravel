import type { Lang } from "./conversation";
import Action from "./Controls";
import { CrossIcon } from "../components/ui";
export function Mark({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 56 56"
      aria-hidden="true"
      className={`${small ? "size-9" : "size-13"} shrink-0 rounded-full bg-ocean text-white`}
      fill="currentColor"
    >
      <path d="M9 25 45 12 32 46 26 31 9 25Z" />
      <path d="M26 31 45 12 29 37Z" fill="var(--color-sky)" />
      <path
        d="M17 8q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7M41 33q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5"
        fill="var(--color-accent)"
      />
    </svg>
  );
}
const paths: Record<string, string> = {
  relax: "M2 14h20M6 14a6 6 0 0 1 12 0M12 2v3M3 6l2 2m16-2-2 2M4 18h16M8 21h8",
  adventure: "M2 21 10 6l4 7 3-5 6 13H2ZM7 12l3 2 2-2M10 6V2l5 1-5 2",
  beach: "M2 11a10 10 0 0 1 19 6L2 11Zm6 2q5-15 8 2M12 14l-2 7M3 21h17",
  culture: "M2 8 12 2l10 6H2ZM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20",
  family:
    "M8 5a3 3 0 1 0 0 6M2 20v-2q0-5 5-5M16 5a3 3 0 1 1 0 6M22 20v-2q0-5-5-5M10 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 21a4 4 0 0 1 8 0",
  romance: "M12 21 3.8 13A5.7 5.7 0 0 1 12 5a5.7 5.7 0 0 1 8.2 8Z",
  any: "M10 4Q10 12 2 13Q10 14 10 22Q11 14 18 13Q11 12 10 4ZM19 2v6M16 5h6",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 1 7",
  send: "M3 3 22 12 3 21 6 12 3 3ZM6 12h15",
  globe: "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20Z",
};
export function SymbolIcon({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`size-5 shrink-0 ${name === "send" ? "rtl:-scale-x-100" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export default function DreamyIdentity({
  lang,
  switchLang,
  restart,
  dismiss,
}: {
  lang: Lang;
  switchLang: () => void;
  restart: () => void;
  dismiss: () => void;
}) {
  const en = lang === "en",
    reset = en ? "Restart" : "ابدأ من جديد",
    minimize = en ? "Minimize" : "تصغير",
    close = en ? "Close" : "إغلاق";
  const icon =
    "press grid size-11 shrink-0 place-items-center rounded-full text-ocean hover:bg-paper";
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-sand/70 px-3 py-3">
      <Mark small />
      <div className="grow">
        <div id="dreamy-title" className="font-kufi text-lg font-bold text-ocean">
          {en ? "Dreamy" : "دريمي"}
        </div>
        <p className="text-xs text-charcoal/75">
          {en ? "Your travel companion" : "رفيقك في السفر"}
        </p>
      </div>
      <div className="flex items-center">
        <Action
          className="press flex min-h-11 items-center gap-1 rounded-full px-1 text-xs font-semibold text-ocean hover:bg-paper"
          onClick={switchLang}
        >
          <SymbolIcon name="globe" />
          {en ? "العربية" : "English"}
        </Action>
        <Action aria-label={reset} title={reset} onClick={restart} className={icon}>
          <SymbolIcon name="reset" />
        </Action>
        <Action aria-label={minimize} title={minimize} onClick={dismiss} className={icon}>
          <span className="h-0.5 w-4 rounded-full bg-current" />
        </Action>
        <Action aria-label={close} title={close} onClick={dismiss} className={icon}>
          <CrossIcon />
        </Action>
      </div>
    </div>
  );
}
