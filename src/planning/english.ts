import type { TravelPackage } from "../data/packages";
// Localized copy only. All identifiers, images and numeric data come from the catalog.
const copy: Record<string, [string, string, string, string]> = {
  "siwa-salt-and-sand": [
    "Siwa: Salt and Sand",
    "Siwa · Egypt",
    "Float in salt lakes, slide down dunes and enjoy quiet nights in the oasis.",
    "Earth and stone eco-lodge",
  ],
  "dahab-slow-days": [
    "Slow Days in Dahab",
    "Dahab · Egypt",
    "Snorkel in the morning and spend evenings by the Gulf of Aqaba.",
    "Seaside guesthouse",
  ],
  "sharm-ras-mohammed": [
    "Sharm & Ras Mohammed",
    "Sharm El Sheikh · Egypt",
    "A seaside resort, a boat trip through Ras Mohammed and time to unwind.",
    "Beach resort",
  ],
  "nile-luxor-to-aswan": [
    "The Nile: Luxor to Aswan",
    "Luxor and Aswan · Egypt",
    "Ancient temples, peaceful sailing on the Nile and colorful Nubian villages.",
    "Nile cruise ship",
  ],
  "hurghada-family-days": [
    "Hurghada for Families",
    "Hurghada · Egypt",
    "Family beach time and a trip to Giftun Island.",
    "Family resort",
  ],
  "istanbul-and-cappadocia": [
    "Istanbul and Cappadocia",
    "Türkiye",
    "A city on two continents, Cappadocian valleys and balloons at sunrise.",
    "Boutique hotels and a cave hotel",
  ],
  "dubai-city-and-desert": [
    "Dubai: City and Desert",
    "Dubai · UAE",
    "Towers, abra boats on the creek and a safari on the red dunes.",
    "Downtown hotel",
  ],
  "georgia-mountains-and-old-towns": [
    "Georgia: Mountains and Old Towns",
    "Georgia",
    "Old Tbilisi, mountain roads in Kazbegi and the vineyards of Sighnaghi.",
    "Small hotels and guesthouses",
  ],
  "alula-rocks-and-history": [
    "AlUla: Rocks and History",
    "AlUla · Saudi Arabia",
    "Massive rock formations and Nabataean tombs carved into the mountains.",
    "Desert resort",
  ],
  "maldives-overwater-honeymoon": [
    "Maldives Overwater Honeymoon",
    "Maldives",
    "An overwater villa on a turquoise lagoon and quiet days for two.",
    "Overwater villa",
  ],
};
export function english(pkg: TravelPackage) {
  const [title, destination, summary, stay] = copy[pkg.slug] ?? [
    pkg.title,
    pkg.destination.name,
    pkg.summary,
    pkg.accommodation,
  ];
  const category = {
    adventure: "Adventure",
    beach: "Beach",
    culture: "Culture",
    family: "Family",
    city: "City",
    honeymoon: "Honeymoon",
  }[pkg.type];
  return { title, destination, summary, stay, category };
}
export const egp = (amount: number) => `EGP ${amount.toLocaleString("en-US")}`;
