import { useMemo, useState } from "react";
import { tr } from "../i18n/locale";
import Link from "../i18n/Link";
import { findPlace, journeys, packageStops } from "../data/maps";
import type { TravelPackage } from "../data/packages";
import TravelMap from "./TravelMap";
import Itinerary from "./Itinerary";
import RouteLine from "./RouteLine";

export default function DetailMap({ slug }: { slug: string }) {
  const stops = useMemo(() => {
    const p = findPlace(slug);
    return p ? [p] : [];
  }, [slug]);
  if (!stops.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <h2 className="mb-5 font-kufi text-2xl font-bold">{tr(`${stops[0].name} على الخريطة`, `${stops[0].en} on the map`)}</h2>
      <div className="h-80 rounded-3xl">
        <TravelMap stops={stops} />
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-ocean">
        <Link
          to={`/map-explorer?place=${slug}`}
          className="rounded-xl bg-ocean px-4 py-2 font-bold text-white"
        >
          {tr('استكشف الخريطة', 'Explore the map')}
        </Link>
        {journeys
          .filter((r) => r.stops.includes(stops[0]))
          .map((r) => (
            <Link
              key={r.id}
              to={`/map-explorer?route=${r.id}`}
              className="rounded-xl border border-sand px-4 py-2 hover:bg-white"
            >
              {tr(`مسار: ${r.name}`, `Route: ${r.en}`)}
            </Link>
          ))}
      </div>
    </section>
  );
}

export function TripMap({ pkg }: { pkg: TravelPackage }) {
  const stops = useMemo(() => packageStops(pkg), [pkg]);
  const [selected, select] = useState<string>();
  const [focus, setFocus] = useState<{ day: number }>();
  const pick = (id: string) => {
    select(id);
    setFocus({ day: stops.find((s) => s.id === id)!.day });
  };
  return (
    <>
      {stops.length === pkg.route.length && stops.length > 1 ? (
        <>
          <div className="h-80 rounded-3xl">
            <TravelMap
              stops={stops}
              selected={selected}
              onPick={pick}
              reset={() => select(undefined)}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {stops.map((s, i) => (
              <button
                key={s.id}
                className="min-h-11 cursor-pointer rounded-xl bg-white px-4 font-bold text-ocean hover:bg-sand aria-pressed:bg-ocean aria-pressed:text-white"
                aria-pressed={selected === s.id}
                onClick={() => pick(s.id)}
              >
                {i + 1} · {tr(s.name, s.en)}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-charcoal/70">
            {tr('مسار تقريبي للعرض فقط. اختار محطة لفتح اليوم المرتبط بيها.', 'Approximate route for illustration only. Choose a stop to open its day.')}
          </p>
        </>
      ) : (
        <RouteLine stops={pkg.route} className="mb-4" />
      )}
      <Itinerary
        days={pkg.itinerary}
        idPrefix={pkg.slug}
        focus={focus}
        onDay={(day) => select(stops.find((s) => s.day === day)?.id)}
      />
    </>
  );
}
