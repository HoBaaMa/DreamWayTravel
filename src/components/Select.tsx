import type { ReactNode } from "react";

export default function Select({
  label,
  value,
  onChange,
  children,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="peer min-h-12 w-full appearance-none rounded-xl border-2 border-charcoal/12 bg-paper ps-4 pe-10 text-sm font-medium transition-[border-color,box-shadow] duration-[var(--dur-micro)] hover:border-charcoal/25 focus:border-ocean focus:shadow-[0_0_0_4px_rgba(40,118,156,0.15)] focus:outline-none"
        >
          {children}
        </select>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/60 transition-[rotate,color] duration-[var(--dur-card)] peer-focus:rotate-180 peer-focus:text-ocean"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  );
}
