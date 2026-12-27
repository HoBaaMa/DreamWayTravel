import { useEffect, useId, useRef, useState } from "react";
import type { TravelPackage } from "../data/packages";
import RouteLine from "./RouteLine";
import { Chevron, CrossIcon } from "./ui";

export const previews: Record<string, "flip" | "swipe" | "story" | "map"> = {
  "sharm-ras-mohammed": "flip",
  "nile-luxor-to-aswan": "swipe",
  "istanbul-and-cappadocia": "story",
  "georgia-mountains-and-old-towns": "map",
};

// Match days without their own photo to the stop on that day.
const dayPhotos: Record<string, string[]> = {
  "sharm-ras-mohammed": [
    "b-reef",
    "p-dahab-snorkel",
    "p-sharm-boat",
    "stop-naama",
    "b-reef",
    "stop-naama",
  ],
  "nile-luxor-to-aswan": [
    "p-karnak",
    "b-luxor",
    "stop-edfu",
    "p-aswan-felucca",
    "b-aswan",
    "p-aswan-felucca",
  ],
  "istanbul-and-cappadocia": [
    "b-istanbul",
    "b-istanbul",
    "b-istanbul",
    "p-cappadocia",
    "p-cappadocia",
    "p-cappadocia",
    "b-istanbul",
  ],
};

const pinPath =
  "M88 25 Q78 6 64 13 T39 30 Q25 34 12 19 C-1 28 4 66 14 73 Q26 91 40 85 T65 65 Q78 60 88 80";
const pins = [
  [88, 25],
  [64, 13],
  [39, 30],
  [12, 19],
  [14, 73],
  [40, 85],
  [65, 65],
  [88, 80],
];

export default function TripPreview({ trip, close }: { trip: TravelPackage; close: () => void }) {
  const mode = previews[trip.slug] ?? "flip";
  const story = mode === "story";
  const map = mode === "map";
  const flip = mode === "flip";
  const mask = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const exit = useRef<HTMLButtonElement>(null);
  const start = useRef(0);
  const [index, setIndex] = useState(0);
  const count = trip.itinerary.length;
  const day = trip.itinerary[index];
  const photo = dayPhotos[trip.slug]?.[index];
  const src = map
    ? trip.images[0].src
    : (day.image?.src ?? (photo ? `/images/${photo}.webp` : trip.images[0].src));
  const move = (delta: number) => setIndex((i) => (i + count + delta) % count);

  useEffect(() => {
    const modal = dialog.current;
    if (modal) {
      const html = document.documentElement;
      const previous = html.style.overflow;
      modal.showModal();
      html.style.overflow = "hidden";
      return () => {
        modal.close();
        html.style.overflow = previous;
      };
    }
    exit.current?.focus({ preventScroll: true });
    exit.current?.closest("article")?.scrollIntoView({ block: "center", inline: "nearest" });
  }, []);

  const content = (
    <div
      className={`journey relative flex h-full touch-pan-y flex-col overflow-y-auto text-white ${flip ? "bg-[#043526]" : "bg-ocean-deep"}`}
      onTouchStart={(e) => {
        start.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 55) move(dx > 0 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !story) close();
        if (e.key === "ArrowLeft") move(1);
        if (e.key === "ArrowRight") move(-1);
      }}
    >
      {!flip && (
        <>
          <img
            key={map ? src : index}
            src={src}
            alt=""
            className="journey-image absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: story ? `${30 + (index % 3) * 20}% center` : undefined }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/25 to-black/95" />
        </>
      )}
      <header className="relative flex items-center justify-between gap-3 p-5">
        <h3 className="font-kufi text-sm font-bold leading-loose">{trip.title}</h3>
        <button
          type="button"
          ref={exit}
          onClick={close}
          aria-label="إغلاق خط السير"
          className="press grid size-11 shrink-0 place-items-center rounded-full bg-white text-ocean"
        >
          <CrossIcon />
        </button>
      </header>
      {flip && <RouteLine stops={trip.route} className="mx-4 mb-5" />}
      {map && (
        <div className="relative mx-3 min-h-52 flex-1">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <path
              d={pinPath}
              mask={`url(#${mask})`}
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeDasharray="5 6"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {pins.map(([x, y], i) => (
            <button
              key={i}
              type="button"
              aria-label={`اليوم ${i + 1}`}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white font-kufi text-sm font-bold shadow-lg transition-all ${index === i ? "scale-115 bg-[#d43d1d]" : "bg-white text-ocean"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
      <div
        className={`relative mx-auto mt-auto w-full max-w-4xl p-5 [text-shadow:0_1px_6px_#0007] ${story ? "md:pb-14" : ""}`}
      >
        {mode === "swipe" && <p className="mb-5 text-sm font-bold">اسحب لاستكشاف الرحلة</p>}
        {!map && (
          <div className="relative mx-4 mb-6 flex h-10 justify-between" dir="rtl">
            <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/70" />
            <div
              className="absolute start-0 top-1/2 h-0.5 bg-accent transition-[width] duration-700"
              style={{ width: `${(index / (count - 1)) * 100}%` }}
            />
            {trip.itinerary.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`اليوم ${i + 1}`}
                aria-pressed={i === index}
                style={{ right: `${(i / (count - 1)) * 100}%` }}
                className="absolute grid size-10 translate-x-1/2 place-items-center"
              >
                <span
                  className={`rounded-full border-2 border-white transition-all ${i === index ? "size-5 bg-accent" : "size-3 bg-white"}`}
                />
              </button>
            ))}
          </div>
        )}
        <div aria-live="polite" className="min-h-44">
          <div key={index} className="animate-fade">
            <span className="rounded-full bg-[#c9381a] px-3 py-1 text-sm font-bold">
              اليوم {index + 1} من {count}
            </span>
            <h4
              className={`mt-4 font-kufi font-bold ${story ? "text-3xl md:text-5xl" : "text-xl"}`}
            >
              {day.title}
            </h4>
            <p className="mt-3 leading-relaxed">{day.description}</p>
            <p className="mt-2 text-sm text-white/90">{day.activities.join(" · ")}</p>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 font-kufi text-sm font-bold">
          <button
            type="button"
            onClick={() => move(-1)}
            className="press flex min-h-11 items-center gap-2"
          >
            <Chevron className="size-5 rotate-180" />
            السابق
          </button>
          <button
            type="button"
            onClick={() => (index === count - 1 ? close() : move(1))}
            className="press flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-ocean"
          >
            {index === count - 1 ? "رجوع" : "التالي"}
            <Chevron />
          </button>
        </div>
      </div>
    </div>
  );
  return story ? (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-label={`خط السير: ${trip.title}`}
      className="fixed inset-0 h-dvh max-h-none w-screen max-w-none bg-black p-0"
    >
      {content}
    </dialog>
  ) : (
    <div
      className={`absolute inset-0 z-10 overflow-hidden rounded-3xl ${flip ? "journey-back" : "animate-fade"}`}
    >
      {content}
    </div>
  );
}
