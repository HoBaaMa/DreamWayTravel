import {
  packages,
  durationBuckets,
  priceBuckets,
  normalizeArabic,
  type TravelPackage,
} from "../data/packages";

export const travelers = ["زوجين", "شهر عسل", "عيلة", "لوحدي", "أصحاب", "مجموعة"] as const;
export const interests = [
  "مغامرة",
  "استرخاء",
  "ثقافة",
  "تاريخ",
  "شواطئ",
  "رفاهية",
  "طبيعة",
  "تسوّق",
  "أكل وتجارب",
] as const;
export const stays = ["أي إقامة", "فندق", "منتجع", "إقامة مميزة"] as const;
export interface Answers {
  traveler: (typeof travelers)[number] | "";
  interests: (typeof interests)[number][];
  month: string;
  duration: string;
  dates: string;
  scope: string;
  budget: string;
  stay: (typeof stays)[number] | "";
}
export const initial: Answers = {
  traveler: "",
  interests: [],
  month: "",
  duration: "",
  dates: "",
  scope: "",
  budget: "",
  stay: "",
};
const audience = {
  زوجين: /أزواج/,
  "شهر عسل": /عروسان/,
  عيلة: /عائلات/,
  لوحدي: /منفرد/,
  أصحاب: /أصدقاء/,
  مجموعة: /أصدقاء|عائلات/,
};
function match(pkg: TravelPackage, a: Answers) {
  const text = normalizeArabic(
    [
      pkg.summary,
      pkg.overview,
      ...pkg.highlights,
      ...pkg.itinerary.flatMap((day) => day.activities),
    ].join(" "),
  );
  const mood = {
    مغامرة: pkg.feels.includes("adventure"),
    استرخاء: pkg.feels.includes("relax"),
    ثقافة: pkg.feels.includes("culture"),
    تاريخ: /اثار|تاريخ|معبد|قلعه|اثري/.test(text),
    شواطئ: /شاطئ|شواطئ|بحر|سنوركل/.test(text),
    رفاهية: /فيلا|بوتيك/.test(pkg.accommodation),
    طبيعة: pkg.feels.includes("nature"),
    تسوّق: /سوق|اسواق|تسوق|مول/.test(text),
    "أكل وتجارب": /عشاء|غداء|تذوق|مطعم|طبخ/.test(text),
  };
  const hits = a.interests.filter((i) => mood[i]);
  const group = a.traveler && audience[a.traveler].test(pkg.audience);
  const stay =
    a.stay &&
    { "أي إقامة": false, فندق: /فندق|فنادق/, منتجع: /منتجع/, "إقامة مميزة": /فيلا|باخرة|بيئي|كهفي/ }[
      a.stay
    ];
  const comfort = stay instanceof RegExp && stay.test(pkg.accommodation);
  const duration = durationBuckets.find((b) => b.id === a.duration);
  const fits = duration && pkg.days >= duration.min && pkg.days <= duration.max;
  const reasons = [
    ...hits,
    group && pkg.audience,
    comfort && pkg.accommodation,
    fits && "المدة المناسبة",
    a.scope && pkg.destination.name,
    "ضمن الميزانية",
  ].filter(Boolean);
  return {
    pkg,
    score: hits.length * 4 + (group ? 3 : 0) + (comfort ? 2 : 0) + (fits ? 4 : 0),
    reasons,
  };
}
export function tripBrief(a: Answers) {
  const budget = priceBuckets.find((b) => b.id === a.budget);
  const recommendations = packages
    .filter(
      (p) =>
        budget &&
        p.samplePrice >= budget.min &&
        p.samplePrice <= budget.max &&
        (!a.scope || p.destination.scope === a.scope),
    )
    .map((p) => match(p, a))
    .filter((m) => m.score > 0)
    .sort((x, y) => y.score - x.score || x.pkg.samplePrice - y.pkg.samplePrice)
    .slice(0, 3);
  return {
    ...a,
    currency: "EGP",
    recommendations: recommendations.map(({ pkg, reasons, score }) => ({
      slug: pkg.slug,
      title: pkg.title,
      reasons,
      score,
    })),
  };
}
