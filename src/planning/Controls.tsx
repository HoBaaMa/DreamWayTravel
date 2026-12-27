import type { ComponentProps } from "react";
import { CheckIcon } from "../components/ui";
export const primary =
  "press inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-ocean px-6 font-kufi font-bold text-white hover:bg-ocean-deep disabled:cursor-not-allowed disabled:opacity-50";
export default function Action({
  className = "inline-flex min-h-11 items-center gap-2 font-semibold text-ocean hover:underline",
  ...props
}: ComponentProps<"button">) {
  return <button type="button" className={className} {...props} />;
}
export function Field(props: ComponentProps<"input">) {
  return (
    <input
      className="block min-h-12 w-full min-w-0 rounded-xl border-2 border-sand bg-paper px-3 focus:border-ocean"
      {...props}
    />
  );
}
export function Title(props: ComponentProps<"h1">) {
  return (
    <h1
      {...props}
      className="font-kufi text-2xl leading-relaxed font-bold text-ocean-deep md:text-3xl"
    />
  );
}
const head = "M9 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M6 20v-2a6 6 0 0 1 12 0v2";
const side = "M8 5a3 3 0 1 0 0 6M2 20v-2q0-5 5-5M16 5a3 3 0 1 1 0 6M22 20v-2q0-5-5-5";
const icons = [
  "M2 21v-2a5 5 0 0 1 10 0v2m0 0v-2a5 5 0 0 1 10 0v2M4 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0M14 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  "M12 21 3.8 13A5.7 5.7 0 0 1 12 5a5.7 5.7 0 0 1 8.2 8Z",
  side + "M10 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 21a4 4 0 0 1 8 0",
  head,
  "M2 20v-2a5 5 0 0 1 10 0v2M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 4a3 3 0 1 1 0 6M21 20v-2q0-5-6-5",
  head + side,
];
export function Traveler({
  index,
  selected,
  label,
  choose,
}: {
  index: number;
  selected: boolean;
  label: string;
  choose: () => void;
}) {
  return (
    <Action
      aria-pressed={selected}
      onClick={choose}
      className="press group relative flex min-h-25 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-sand/70 bg-white font-kufi text-sm font-bold text-ocean transition-colors hover:border-sky aria-pressed:border-ocean aria-pressed:bg-sky/15 sm:min-h-32 sm:text-base"
    >
      <span className="absolute end-2 top-2 grid size-5 place-items-center rounded-full border border-sand group-aria-pressed:border-ocean group-aria-pressed:bg-ocean">
        {selected && <CheckIcon className="size-4 text-white" />}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-9"
      >
        <path d={icons[index]} />
        {index === 0 && (
          <path
            fill="var(--color-accent)"
            stroke="none"
            d="M12 6 9.8 3.6Q8 0 12 1.5Q16 0 14.2 3.6Z"
          />
        )}
      </svg>
      {label}
    </Action>
  );
}
