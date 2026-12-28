import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { places, findPlace, journeys, packageNames } from "../data/maps";
import { tripsFor } from "../data/destinations";
import { Arrow, SearchIcon, useDocumentTitle } from "../components/ui";
import TravelMap from "../components/TravelMap";

function SymbolIcon({ kind }: { kind: "pin" | "route" | "world" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "pin" ? (
        <>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.8" />
        </>
      ) : kind === "route" ? (
        <>
          <circle cx="5" cy="18" r="3" />
          <circle cx="19" cy="6" r="3" />
          <path d="M8 18h10a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h10" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="10" />
          <ellipse cx="12" cy="12" rx="4.5" ry="10" />
          <path d="M2 12h20" />
        </>
      )}
    </svg>
  );
}
export default function MapExplorer() {
  const [params, setParams] = useSearchParams();
  const en = params.get("lang") === "en";
  const t = (ar: string, english: string) => (en ? english : ar);
  const title = t("استكشف الخريطة", "Explore the map");
  useDocumentTitle(title);
  const explorer = useRef<HTMLDivElement>(null);
  const [query, search] = useState("");
  const route = journeys.find((r) => r.id === params.get("route"));
  const routes = params.get("tab") === "routes" || !!route;
  const place = findPlace(params.get("place") ?? "");
  const trips = place
    ? tripsFor(place.record)
    : route
      ? [...new Set(route.stops.flatMap((p) => tripsFor(p.record)))]
      : [];
  const show = (id = "", path = "", tab = routes) => {
    const next = new URLSearchParams();
    if (en) next.set("lang", "en");
    if (id) next.set("place", id);
    if (path) next.set("route", path);
    if (tab) next.set("tab", "routes");
    setParams(next, { preventScrollReset: true });
    search("");
    if ((id || path) && window.matchMedia("(max-width: 767px)").matches)
      explorer.current?.scrollIntoView({ block: "start" });
  };
  const items = (routes ? journeys : places).filter((p) =>
    [
      p.name,
      p.en,
      ...("record" in p ? [p.record.country, p.country] : p.stops.flatMap((s) => [s.name, s.en])),
    ]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const disclaimer = t(
    "مسارات تقريبية للعرض، وليست للملاحة.",
    "Illustrative routes, not navigation directions.",
  );
  return (
    <section
      dir={en ? "ltr" : "rtl"}
      lang={en ? "en" : "ar"}
      className="mx-auto max-w-[92rem] px-3 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-5 text-ocean md:px-8 md:pt-9 [&_button]:cursor-pointer"
    >
      <div className="mb-6 flex items-start justify-between gap-2 px-1 md:mb-8 md:items-center">
        <div>
          <div className="flex items-center gap-5">
            <h1 className="font-kufi text-[clamp(19px,6vw,26px)] font-extrabold leading-[1.6] md:text-[42px]">
              {title}
            </h1>
            <svg
              className="hidden w-36 ltr:-scale-x-100 sm:block"
              viewBox="0 0 150 54"
              fill="none"
              aria-hidden
            >
              <path
                d="M146 34Q98 0 89 27C77 61 130 30 85 22Q58 16 34 30"
                stroke="#2F9BD6"
                strokeWidth="2"
                strokeDasharray="5 6"
                strokeLinecap="round"
              />
              <path
                d="M0 0Q0-2 7-3H17L29-17H33L26-3H40L46-8H49L46 0 49 8H46L40 3H26L33 17H29L17 3H7Q0 2 0 0Z"
                transform="translate(4 40) rotate(-22) scale(.75)"
                fill="#ff6b5a"
              />
            </svg>
          </div>
          <p className="mt-1 text-sm text-charcoal/70 md:text-lg">
            {t(
              "اختار وجهتك أو تتبّع مسار رحلة، واكتشف كل محطة على الطريق.",
              "Choose a destination or follow a journey, one stop at a time.",
            )}
          </p>
        </div>
        <button
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-sand bg-white px-3 text-sm font-semibold hover:border-ocean md:px-5"
          onClick={() =>
            setParams(
              { ...Object.fromEntries(params), lang: en ? "ar" : "en" },
              { preventScrollReset: true },
            )
          }
        >
          <SymbolIcon kind="world" />
          {t("English", "العربية")}
        </button>
      </div>
      <div
        ref={explorer}
        className="grid min-w-0 gap-3 md:h-[clamp(560px,72svh,820px)] md:grid-cols-[minmax(284px,30%)_minmax(0,1fr)] md:gap-5"
      >
        <div className="relative h-[46svh] min-h-[340px] min-w-0 overflow-hidden rounded-3xl border border-sand md:order-last md:h-full">
          <TravelMap
            en={en}
            stops={route?.stops ?? places}
            color={route?.color}
            selected={place?.id}
            onPick={(id) => show(id, route?.id)}
            onRoute={(id) => show("", id, true)}
            reset={() => show()}
          />
          <div className="pointer-events-none absolute bottom-6 start-4 hidden items-center gap-4 rounded-xl bg-white/95 px-4 py-2 text-sm font-semibold shadow-md lg:flex">
            <span className="flex items-center gap-2">
              <i className="size-3 rounded-full bg-ocean" />
              {t("وجهة", "Destination")}
            </span>
            <span className="flex items-center gap-2">
              <i className="w-7 border-t-[3px] border-dashed border-accent" />
              {t("مسار رحلة", "Travel route")}
            </span>
          </div>
        </div>
        <aside className="flex min-h-0 min-w-0 flex-col rounded-3xl border border-sand/65 bg-white p-4 shadow-[0_5px_22px_#2B2D6E08] md:p-5">
          {!route && !place ? (
            <>
              <div className="flex rounded-2xl bg-paper p-1.5">
                {[false, true].map((tab) => (
                  <button
                    key={String(tab)}
                    aria-pressed={tab === routes}
                    onClick={() => show("", "", tab)}
                    className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl font-kufi text-sm font-bold transition ${tab === routes ? "bg-ocean text-white shadow-sm" : "hover:bg-sand/40"}`}
                  >
                    <SymbolIcon kind={tab ? "route" : "pin"} />
                    {tab ? t("المسارات", "Routes") : t("الوجهات", "Places")}
                  </button>
                ))}
              </div>
              <label className="my-4 flex min-h-12 items-center gap-3 rounded-xl border border-sand px-3 text-charcoal/55 focus-within:border-ocean">
                <SearchIcon />
                <input
                  type="search"
                  className="min-w-0 flex-1 text-charcoal outline-none!"
                  placeholder={
                    routes
                      ? t("ابحث عن مسار", "Search routes")
                      : t("ابحث عن وجهة", "Search destinations")
                  }
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <div
                key={String(routes)}
                className="max-h-[min(42svh,360px)] divide-y divide-sand/50 overflow-y-auto [scrollbar-width:thin] md:max-h-none"
              >
                {items.map((p) => {
                  const dest = "record" in p;
                  const photo = dest ? p.record.images[0] : p.stops.at(-1)!.record.images[0];
                  return (
                    <button
                      key={p.id}
                      onClick={() => (dest ? show(p.id) : show("", p.id))}
                      className="group flex w-full items-center gap-3 py-3 text-start transition hover:bg-paper xl:gap-4"
                    >
                      <img
                        src={photo.src}
                        alt=""
                        style={{ objectPosition: photo.focus }}
                        className="h-[68px] w-[29%] rounded-xl object-cover xl:h-[76px]"
                      />
                      <span className="flex-1">
                        <strong className="block font-kufi text-[15px] xl:text-[17px]">
                          {t(p.name, p.en)}
                        </strong>
                        <span className="mt-1 flex items-center gap-1 text-sm text-charcoal/65 [&_svg]:size-4 [&_svg]:text-[#278cc5]">
                          <SymbolIcon kind={dest ? "pin" : "route"} />
                          {dest
                            ? t(p.record.country, p.country)
                            : `${p.stops.length} ${t("محطات", "stops")}`}
                        </span>
                      </span>
                      <Arrow className="me-2 text-lg" />
                    </button>
                  );
                })}
                {!items.length && (
                  <p className="p-4 text-center">
                    {t("مفيش نتائج، جرّب اسم تاني.", "No results. Try another name.")}
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                className="mb-3 flex min-h-10 items-center gap-2 self-start font-bold hover:underline"
                onClick={() => show()}
              >
                <span className="rotate-180">
                  <Arrow />
                </span>
                {t("كل الوجهات والمسارات", "Back to overview")}
              </button>
              <div className="overflow-y-auto [scrollbar-width:thin]" key={route?.id ?? place?.id}>
                {route && (
                  <>
                    <h2 className="font-kufi text-xl font-bold">{t(route.name, route.en)}</h2>
                    <p dir="auto" className="text-sm">
                      {t(route.en, route.name)}
                    </p>
                    <p className="my-2 text-charcoal/75">{t(route.arText, route.enText)}</p>
                    <ol className="mb-3">
                      {route.stops.map((p, i) => (
                        <li key={p.id}>
                          <button
                            onClick={() => show(p.id, route.id)}
                            aria-pressed={place === p}
                            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2 hover:bg-paper aria-pressed:bg-paper aria-pressed:font-bold"
                          >
                            <span
                              className={`grid size-7 place-items-center rounded-full text-sm font-bold ${place === p ? "bg-accent text-charcoal" : "bg-ocean text-white"}`}
                            >
                              {i + 1}
                            </span>
                            {t(p.name, p.en)}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
                {place && (
                  <div key={place.id} className="animate-fade">
                    <img
                      src={place.record.images[0].src}
                      alt=""
                      className="h-36 w-full rounded-2xl object-cover"
                    />
                    <h2 className="mt-4 flex flex-wrap items-baseline gap-2 font-kufi text-xl font-bold">
                      {t(place.name, place.en)}
                      <bdi className="font-plex text-base font-normal text-charcoal/65">
                        {t(place.en, place.name)}
                      </bdi>
                    </h2>
                    <p className="my-3 text-charcoal/75">
                      {t(place.record.shortDescription, place.description)}
                    </p>
                    <Link
                      to={`/destinations/${place.id}`}
                      className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ocean font-bold text-white hover:bg-ocean-deep"
                    >
                      {t("تفاصيل الوجهة", "Destination details")}
                      <Arrow />
                    </Link>
                  </div>
                )}
                <h3 className="mt-5 font-bold">{t("باقات تجريبية", "Sample packages")}</h3>
                {trips.map((pkg) => (
                  <Link
                    key={pkg.slug}
                    className="flex min-h-11 items-center justify-between gap-2 border-b border-sand/60 hover:underline"
                    to={`/trips/${pkg.slug}`}
                  >
                    {t(pkg.title, packageNames[pkg.destination.id])}
                    <Arrow />
                  </Link>
                ))}
                {!trips.length && t("لا توجد باقات حالياً", "No packages yet")}
              </div>
            </>
          )}
        </aside>
      </div>
      <p className="mt-3 text-center text-xs text-charcoal/65">{disclaimer}</p>
    </section>
  );
}
