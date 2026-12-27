import { packages, priceBuckets, normalizeArabic, type TravelPackage } from "../data/packages";
import { describe, type Answers, type Lang } from "./conversation";
const audience: Record<string, RegExp> = {
  couple: /أزواج/,
  family: /عائلات/,
  solo: /منفرد/,
  friends: /أصدقاء/,
  group: /مجموعات/,
};
const stays: Record<string, RegExp> = {
  hotel: /فندق|فنادق/,
  resort: /منتجع/,
  unique: /فيلا|باخرة|بيئي|كهفي/,
};
const durations: Record<string, [number, number]> = {
  weekend: [1, 2],
  short: [3, 5],
  long: [6, 8],
  week: [8, Infinity],
};
function match(pkg: TravelPackage, a: Answers, lang: Lang) {
  const text = normalizeArabic(
    [
      pkg.summary,
      pkg.overview,
      ...(pkg.highlights ?? []),
      ...(pkg.itinerary ?? []).flatMap((d) => d.activities),
    ].join(" "),
  );
  const mood: Record<string, boolean> = {
    adventure: pkg.feels?.includes("adventure"),
    relax: pkg.feels?.includes("relax"),
    culture: pkg.feels?.includes("culture"),
    history: /اثار|تاريخ|معبد|قلعه|اثري/.test(text),
    beach: pkg.type === "beach" || /شاطئ|شواطئ|سنوركل/.test(text),
    luxury: /فيلا|بوتيك/.test(pkg.accommodation),
    nature: pkg.feels?.includes("nature"),
    shopping: /سوق|اسواق|تسوق|مول/.test(text),
    food: /عشاء|غداء|تذوق|مطعم|طبخ/.test(text),
    family: pkg.type === "family" || audience.family.test(pkg.audience),
    romance: pkg.type === "honeymoon" || audience.couple.test(pkg.audience),
  };
  const hits = a.interests?.filter((i) => mood[i]) ?? [];
  const intent = a.intent?.[0] ?? "any";
  const group = audience[a.traveler?.[0] ?? ""]?.test(pkg.audience);
  const comfort = stays[a.stay?.[0] ?? ""]?.test(pkg.accommodation);
  const range = durations[a.duration?.[0] ?? ""];
  const fits = range && pkg.days >= range[0] && pkg.days <= range[1];
  const en = lang === "en";
  const score =
    hits.length * 4 + (group ? 3 : 0) + (comfort ? 2 : 0) + (fits ? 4 : 0) + (mood[intent] ? 6 : 0);
  const reasons = [
    mood[intent] && !hits.includes(intent) && describe("intent", [intent], lang),
    ...hits.map((i) => describe("interests", [i], lang)),
    group && describe("traveler", a.traveler!, lang),
    comfort && describe("stay", a.stay!, lang),
    fits && (en ? "Fits your duration" : "مدة مناسبة"),
    a.scope?.[0] === pkg.destination?.scope &&
      pkg.destination?.scope &&
      describe("scope", a.scope!, lang),
    a.budget && a.budget[0] !== "any" && (en ? "Within budget" : "ضمن الميزانية"),
  ].filter(Boolean);
  return {
    pkg,
    score,
    reasons: reasons.length
      ? reasons.join(" · ")
      : en
        ? "An idea for an open itinerary"
        : "اقتراح لرحلة مرنة",
  };
}
export function tripBrief(a: Answers, lang: Lang = "ar") {
  const budget = priceBuckets.find((b) => b.id === a.budget?.[0]),
    scope = a.scope?.[0];
  const recommendations = packages
    .filter(
      (p) =>
        (!budget || (p.samplePrice >= budget.min && p.samplePrice <= budget.max)) &&
        (!scope || scope === "any" || p.destination?.scope === scope),
    )
    .map((p) => match(p, a, lang))
    .filter((m) => m.score > 0 || (!a.interests?.length && (!a.intent || a.intent.includes("any"))))
    .sort((x, y) => y.score - x.score || x.pkg.samplePrice - y.pkg.samplePrice)
    .slice(0, 3);
  return { ...a, currency: "EGP", recommendations };
}
