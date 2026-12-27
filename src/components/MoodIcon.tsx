import type { FeelId } from '../data/landing'

const symbols: Record<FeelId, string> = {
  adventure: 'M2 21 10 6l4 7 3-5 6 13H2Zm5-9 3 2 2-2m-2-6V2l5 1-5 2',
  relax: 'M2 13h20M7 13a5 5 0 0 1 10 0M12 2v3M4 5l2 2m14-2-2 2M3 17q2 2 4.5 0t4.5 0 4.5 0 4.5 0M7 21h10',
  culture: 'M2 8 12 2l10 6H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20',
  nature: 'M12 2 5 11h3l-5 7h18l-5-7h3L12 2Zm0 12v8m-3 0h6',
  city: 'M2 21h20M4 21V9h6m0 12V4l9-2v19M14 7h1m-1 4h1m-1 4h1m-8-2v1m0 3v1',
}

export default function MoodIcon({ id }: { id: FeelId }) {
  return (
    <span className="absolute start-4 top-4 grid size-10 place-items-center rounded-full border border-white/50 bg-charcoal/50 text-white backdrop-blur-sm transition duration-300 group-hover:-rotate-12 group-hover:scale-110 group-aria-pressed:border-sky group-aria-pressed:bg-sky group-aria-pressed:text-ocean-deep md:size-12">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d={symbols[id]} />
      </svg>
    </span>
  )
}
