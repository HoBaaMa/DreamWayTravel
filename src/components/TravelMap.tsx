import { useEffect, useRef, useState } from "react";
import { currentLocale } from "../i18n/locale";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./travel-map.css";
import { layers, detailTiles, journeys, places, type Stop, type Point } from "../data/maps";

const labels: [number, number, string, string, number?][] = [
  [31.2, 29.91, "الإسكندرية", "Alexandria"],
  [31.35, 27.24, "مرسى مطروح", "Marsa Matruh"],
  [30.6, 32.28, "الإسماعيلية", "Ismailia"],
  [28.1, 30.75, "المنيا", "Minya"],
  [27.18, 31.19, "أسيوط", "Asyut"],
  [25.45, 30.55, "الخارجة", "Kharga"],
  [27.8, 28.5, "مصر", "EGYPT", 1],
  [32.35, 29.5, "البحر المتوسط", "Mediterranean Sea", 2],
  [30.7, 36.8, "الأردن", "JORDAN", 1],
  [24.5, 36.5, "البحر الأحمر", "Red Sea", 2],
  [26.7, 39, "السعودية", "SAUDI ARABIA", 1],
  [28.8, 22.6, "ليبيا", "LIBYA", 1],
  [21, 30, "السودان", "SUDAN", 1],
  [39, 31, "تركيا", "TÜRKİYE", 1],
  [33, 43, "العراق", "IRAQ", 1],
  [30, 3, "الجزائر", "ALGERIA", 1],
  [19, 66, "بحر العرب", "Arabian Sea", 2],
  [34, 54, "إيران", "IRAN", 1],
  [45, 10, "إيطاليا", "ITALY", 1],
];
function curve(stops: Stop[]) {
  const result: Point[] = [stops[0].point];
  for (let i = 1; i < stops.length; i++) {
    const [a, b] = stops[i - 1].point,
      [c, d] = stops[i].point;
    for (let n = 1; n <= 32; n++) {
      const t = n / 32,
        bend = 0.65 * t * (1 - t);
      result.push([a + (c - a) * t - (d - b) * bend, b + (d - b) * t + (c - a) * bend]);
    }
  }
  return result;
}

type Props = {
  stops: Stop[];
  selected?: string;
  en?: boolean;
  onPick?: (id: string) => void;
  onRoute?: (id: string) => void;
  reset?: () => void;
  color?: string;
};
export default function TravelMap({
  stops,
  selected,
  en = currentLocale() === 'en',
  onPick,
  onRoute,
  reset,
  color,
}: Props) {
  const node = useRef<HTMLDivElement>(null),
    map = useRef<L.Map | null>(null);
  const actions = useRef({ onPick, onRoute });
  actions.current = { onPick, onRoute };
  const [status, setStatus] = useState("loading");
  const [revision, refresh] = useState(0);
  const overview = stops === places;
  useEffect(() => {
    const m = L.map(node.current!, {
      zoomControl: false,
      zoomSnap: 0.1,
      scrollWheelZoom: false,
      minZoom: 3,
      maxZoom: 14,
      maxBounds: layers[0].bounds,
      attributionControl: false,
    });
    map.current = m;
    L.control
      .attribution({ prefix: false, position: "bottomright" })
      .addTo(m)
      .addAttribution('<a href="https://www.naturalearthdata.com/">Natural Earth</a>');
    layers.forEach(({ url, bounds }, i) =>
      L.imageOverlay(url, bounds, { pane: "tilePane", zIndex: i })
        .on("load", () => {
          if (!i) setStatus("ready");
        })
        .on("error", () => setStatus("error"))
        .addTo(m),
    );
    const tiles = L.tileLayer(detailTiles.url, {
      attribution: detailTiles.attribution,
      zIndex: 3,
      keepBuffer: 0,
      updateWhenIdle: true,
    });
    tiles.on("tileerror", () => setStatus("error"));
    m.on("moveend", () => {
      const center = m.getCenter();
      if (
        m.getZoom() > 8 ||
        (m.getZoom() > 6.5 && !L.latLngBounds(layers[1].bounds).contains(center))
      ) {
        if (!m.hasLayer(tiles)) tiles.addTo(m);
      } else if (m.hasLayer(tiles)) {
        tiles.remove();
        setStatus("ready");
      }
    });
    const observer = new ResizeObserver(() => {
      m.invalidateSize();
      refresh((v) => v + 1);
    });
    observer.observe(node.current!);
    return () => {
      observer.disconnect();
      m.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    const m = map.current!;
    const focus = stops.find((s) => s.id === selected);
    if (overview && !focus) {
      m.fitBounds(
        [
          [23, 24],
          [32.4, 37.2],
        ],
        { padding: [12, 16], animate: false },
      );
    } else if (stops.length === 1 || overview) {
      m.setView((focus ?? stops[0]).point, 7.9, { animate: false });
    } else if (stops.length) {
      m.fitBounds(L.latLngBounds(curve(stops)), {
        paddingTopLeft: [80, 75],
        paddingBottomRight: [58, 50],
        maxZoom: 13,
        animate: false,
      });
      if (focus) m.panTo(focus.point, { animate: false });
    }
  }, [stops, selected, revision]);
  useEffect(() => {
    const m = map.current!,
      group = L.layerGroup().addTo(m);
    const draw = () => {
      group.clearLayers();
      const zoom = m.getZoom(),
        small = m.getSize().x < 500;
      if (zoom <= 8 && L.latLngBounds(layers[1].bounds).contains(m.getCenter()))
        for (const [lat, lng, ar, eng, type] of labels) {
          if ((zoom < 5.5 && !type) || (zoom < 4 && lng > 22 && lng < 40)) continue;
          L.marker([lat, lng], {
            interactive: false,
            keyboard: false,
            zIndexOffset: -1000,
            icon: L.divIcon({
              className: `geo-label kind-${type || 0}`,
              iconSize: [120, 22],
              html: en ? eng : ar,
            }),
          }).addTo(group);
        }
      const lines = overview
        ? journeys
        : stops.length > 1
          ? [{ stops, color: color ?? "#2b2d6e", id: "" }]
          : [];
      for (const line of lines) {
        const path = curve(line.stops);
        L.polyline(path, {
          color: "white",
          opacity: 0.75,
          weight: overview ? 5 : 7,
          interactive: false,
        }).addTo(group);
        L.polyline(path, {
          color: line.color,
          weight: overview ? 3 : 5,
          dashArray: overview ? "7 8" : "10 7",
          interactive: false,
          className: "map-line",
        }).addTo(group);
        if (overview)
          L.polyline(path, { weight: 16, opacity: 0 })
            .on("click", () => actions.current.onRoute?.(line.id))
            .addTo(group);
      }
      stops.forEach((p, i) => {
        const active = p.id === selected,
          numbered = !overview && stops.length > 1;
        const title = en ? p.en : p.name;
        const marker = document.createElement("div");
        marker.className = `dw-pin ${active ? "chosen" : ""} ${numbered ? "numbered" : ""} pin-${i} ${small || zoom < 5.5 ? "compact" : ""} ${en ? "english" : ""} ${overview ? "overview" : ""} ${p.id === "dahab" ? "dahab" : ""}`;
        const pin = document.createElement("b");
        pin.textContent = numbered ? String(i + 1) : "";
        marker.append(pin);
        const label = document.createElement("span");
        label.textContent =
          en && overview && p.id === "sharm-el-sheikh" && (small || zoom < 5.5) ? "Sharm" : title;
        marker.append(label);
        const item = L.marker(p.point, {
          title,
          alt: title,
          zIndexOffset: active ? 2000 : 0,
          riseOnHover: true,
          icon: L.divIcon({
            html: marker,
            className: "dw-marker",
            iconSize: [32, 38],
            iconAnchor: [16, 36],
          }),
        })
          .on("click", () => actions.current.onPick?.(p.id))
          .addTo(group);
        item.getElement()?.setAttribute("aria-label", title);
      });
    };
    draw();
    m.on("zoomend", draw);
    return () => {
      m.off("zoomend", draw);
      group.remove();
    };
  }, [stops, selected, en, color, revision, overview]);
  const home = en ? "Map overview" : "نظرة عامة";
  return (
    <div className="relative isolate h-full overflow-hidden rounded-[inherit] bg-sky/30" dir="ltr">
      <div
        ref={node}
        className="absolute inset-0 z-0"
        aria-label={en ? "Travel map" : "خريطة السفر"}
      />
      <div className="map-tools absolute left-3 top-3 grid max-sm:scale-90 max-sm:origin-top-left gap-2 text-ocean md:left-5 md:top-5">
        <div className="divide-y divide-sand/60">
          <button aria-label={en ? "Zoom in" : "تكبير"} onClick={() => map.current?.zoomIn()}>
            +
          </button>
          <button aria-label={en ? "Zoom out" : "تصغير"} onClick={() => map.current?.zoomOut()}>
            −
          </button>
        </div>
        <button
          aria-label={home}
          title={home}
          onClick={() => {
            reset?.();
            refresh((v) => v + 1);
          }}
        >
          <svg width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 0v5M12 19v5M0 12h5M19 12h5" />
          </svg>
        </button>
      </div>
      {(status !== "ready" || !stops.length) && (
        <span
          role="status"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-xl bg-white px-3 py-1 text-xs"
        >
          {!stops.length
            ? en
              ? "No locations"
              : "لا توجد مواقع"
            : status === "loading"
              ? en
                ? "Loading…"
                : "تحميل…"
              : en
                ? "Some map detail unavailable"
                : "بعض تفاصيل الخريطة غير متاحة"}
        </span>
      )}
    </div>
  );
}
