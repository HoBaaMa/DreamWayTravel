import { getDestination } from "./destinations";
import type { TravelPackage } from "./packages";
import { stopsEn } from "./en/stops";

export type Point = [number, number];
export type Stop = { id: string; name: string; en: string; point: Point };
// Representative points for regions, never hotel or departure addresses.
function place(id: string, en: string, point: Point, description: string, country = "Egypt") {
  const record = getDestination(id)!;
  return { id, name: record.name, record, en, point, description, country };
}
export const places = [
  place(
    "cairo",
    "Cairo",
    [30.044, 31.236],
    "Historic streets, lively markets and evenings along the Nile.",
  ),
  place("luxor", "Luxor", [25.69, 32.64], "Temples and ancient tombs on both banks of the Nile."),
  place(
    "aswan",
    "Aswan",
    [24.09, 32.9],
    "Sail between islands and wander through colourful Nubian villages.",
  ),
  place(
    "siwa",
    "Siwa",
    [29.2, 25.52],
    "Salt lakes, palms and sweeping dunes in the Western Desert.",
  ),
  place("dahab", "Dahab", [28.5, 34.51], "Slow days by the reefs beneath the Sinai mountains."),
  place(
    "sharm-el-sheikh",
    "Sharm El Sheikh",
    [27.86, 34.3],
    "Resort beaches and boat trips to the reefs of Ras Mohammed.",
  ),
  place(
    "hurghada",
    "Hurghada",
    [27.26, 33.81],
    "Family beaches and island escapes on the Red Sea.",
  ),
  place(
    "red-sea",
    "Red Sea",
    [26.35, 35.4],
    "Clear waters and coral gardens along the Egyptian coast.",
  ),
  place(
    "istanbul",
    "Istanbul",
    [41.01, 28.98],
    "Cross the Bosphorus between old neighbourhoods and waterfront markets.",
    "Türkiye",
  ),
  place(
    "cappadocia",
    "Cappadocia",
    [38.64, 34.83],
    "Rock formations and valleys beneath a sky of balloons.",
    "Türkiye",
  ),
  place(
    "georgia",
    "Georgia",
    [41.72, 44.79],
    "From the lanes of Tbilisi to the mountains of Kazbegi.",
    "Georgia",
  ),
  place(
    "dubai",
    "Dubai",
    [25.2, 55.27],
    "Creekside markets, modern towers and desert excursions.",
    "UAE",
  ),
  place(
    "alula",
    "AlUla",
    [26.62, 37.92],
    "Sandstone cliffs and ancient tombs in the desert.",
    "Saudi Arabia",
  ),
  place(
    "maldives",
    "Maldives",
    [4.18, 73.51],
    "Island lagoons and overwater villas near Malé.",
    "Maldives",
  ),
  place(
    "lisbon",
    "Lisbon",
    [38.72, -9.14],
    "Follow vintage trams through hillside neighbourhoods.",
    "Portugal",
  ),
];
export type Place = (typeof places)[number];
export const findPlace = (id: string) => places.find((p) => p.id === id);
function journey(
  id: string,
  name: string,
  en: string,
  arText: string,
  enText: string,
  ids: string[],
  color: string,
) {
  return { id, name, en, arText, enText, stops: ids.map((key) => findPlace(key)!), color };
}
export const journeys = [
  journey(
    "nile",
    "على ضفاف النيل",
    "Along the Nile",
    "من شوارع القاهرة لمعابد الأقصر وبيوت النوبة في أسوان.",
    "From Cairo’s streets to Luxor’s temples and Nubian Aswan.",
    ["cairo", "luxor", "aswan"],
    "#2b2d6e",
  ),
  journey(
    "oasis",
    "طريق الواحة",
    "Oasis escape",
    "سيب زحمة القاهرة واكتشف بحيرات سيوة وكثبانها.",
    "Leave Cairo behind for salt lakes and dunes in Siwa.",
    ["cairo", "siwa"],
    "#ef624e",
  ),
  journey(
    "sinai",
    "من العاصمة لسيناء",
    "Sinai shores",
    "من القاهرة لشواطئ شرم وهدوء دهب.",
    "Travel from Cairo to the shores of Sharm and Dahab.",
    ["cairo", "sharm-el-sheikh", "dahab"],
    "#138cc9",
  ),
  journey(
    "turkey",
    "من البوسفور للوديان",
    "Bosphorus to the valleys",
    "جولة بين أحياء إسطنبول ووديان كابادوكيا.",
    "Explore Istanbul’s neighbourhoods and Cappadocia’s valleys.",
    ["istanbul", "cappadocia"],
    "#ef624e",
  ),
];
export const packageNames: Record<string, string> = {
  siwa: "Salt and sand in Siwa",
  dahab: "Slow days in Dahab",
  sharm: "Sharm and Ras Mohammed",
  "luxor-aswan": "Luxor to Aswan by Nile",
  hurghada: "Hurghada for families",
  turkey: "Istanbul and Cappadocia",
  dubai: "Dubai city and desert",
  georgia: "Mountains and old towns",
  saudi: "AlUla rocks and history",
  maldives: "Maldives honeymoon",
};
const custom: Record<string, Point> = {
  "مرسى مطروح": [31.35, 27.24],
  "رأس أبو جالوم": [28.62, 34.55],
  "رأس محمد": [27.74, 34.24],
  "خليج نعمة": [27.91, 34.326],
  إسنا: [25.29, 32.55],
  إدفو: [24.98, 32.87],
  "جزيرة الجفتون": [27.21, 33.95],
  تبليسي: [41.72, 44.79],
  كازبيجي: [42.66, 44.64],
  سيغناغي: [41.62, 45.92],
  الحِجر: [26.79, 37.95],
};
// One-based itinerary days per ordered stop. Unknown desert and resort locations omitted.
const days: Record<string, number[]> = {
  siwa: [1, 1, 1],
  dahab: [1, 1, 3],
  sharm: [1, 3, 4],
  "luxor-aswan": [1, 3, 3, 4],
  hurghada: [1, 3],
  turkey: [1, 4],
  georgia: [1, 3, 6],
  saudi: [1, 2],
};
export function packageStops(pkg: TravelPackage) {
  const schedule = days[pkg.destination.id];
  if (!schedule || schedule.length !== pkg.route.length) return [];
  return pkg.route.flatMap((name, i) => {
    const point = places.find((p) => p.name === name)?.point ?? custom[name];
    return point ? [{ id: name, name, en: stopsEn[name] ?? name, point, day: schedule[i] - 1 }] : [];
  });
}
// Public domain Natural Earth relief, roads, water and boundaries rendered in Web Mercator.
export const layers: { url: string; bounds: [Point, Point] }[] = [
  {
    url: "/maps/region.webp",
    bounds: [
      [-10, -24],
      [60, 90],
    ],
  },
  {
    url: "/maps/egypt.webp",
    bounds: [
      [17, 17],
      [39, 45],
    ],
  },
];
// Low-volume demo only. Replace before scaling; no offline download or prefetch.
export const detailTiles = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};
