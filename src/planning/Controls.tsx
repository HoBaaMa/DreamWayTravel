import type { ComponentProps } from "react";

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
