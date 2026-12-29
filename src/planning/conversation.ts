import { priceBuckets, normalizeArabic } from "../data/packages";
export type Lang = "ar" | "en";
export const flow = [
  "intent",
  "scope",
  "traveler",
  "interests",
  "month",
  "duration",
  "budget",
  "stay",
] as const;
export type Topic = (typeof flow)[number];
export type Answers = Partial<Record<Topic, string[]>>;
export interface Conversation {
  lang: Lang;
  answers: Answers;
  current: Topic | "confirm" | "results";
  picks: string[];
  editing: boolean;
}
export const start: Conversation = {
  lang: "ar",
  answers: {},
  current: "intent",
  picks: [],
  editing: false,
};
const choice = (id: string, ar: string, en: string) => ({ id, ar, en });
const flexible = choice("any", "مرن", "Flexible");
const months = Array.from({ length: 12 }, (_, i) => {
  const name = (lang: string) => new Date(2020, i, 1).toLocaleString(lang, { month: "long" });
  return choice(String(i + 1), name("ar-EG"), name("en"));
});
export const choices = {
  intent: [
    choice("relax", "استجمام وراحة", "Relaxing getaway"),
    choice("adventure", "مغامرة واستكشاف", "Adventure and exploration"),
    choice("beach", "رحلة شاطئية", "Beach holiday"),
    choice("culture", "رحلة ثقافية وتاريخية", "Cultural and historical trip"),
    choice("family", "رحلة عائلية", "Family vacation"),
    choice("romance", "رحلة رومانسية", "Romantic getaway"),
    choice("any", "فاجئني", "Surprise me"),
  ],
  scope: [
    choice("in", "داخل مصر", "Egypt"),
    choice("out", "خارج مصر", "International"),
    choice("any", "مش فارقة، رشحلي الأنسب", "No preference"),
  ],
  traveler: [
    choice("solo", "لوحدي", "Solo"),
    choice("couple", "مع شريك حياتي", "Couple"),
    choice("family", "مع العائلة والأطفال", "Family with children"),
    choice("friends", "مع الأصدقاء", "Friends"),
    choice("group", "ضمن مجموعة", "Group"),
  ],
  interests: [
    choice("beach", "شواطئ", "Beaches"),
    choice("nature", "طبيعة", "Nature"),
    choice("adventure", "مغامرة", "Adventure"),
    choice("history", "تاريخ", "History"),
    choice("culture", "ثقافة", "Culture"),
    choice("shopping", "تسوّق", "Shopping"),
    choice("food", "تجارب أكل", "Food experiences"),
    choice("relax", "استرخاء", "Relaxation"),
    choice("luxury", "رفاهية", "Luxury"),
  ],
  month: [
    choice("flex", "مواعيد مرنة", "Flexible dates"),
    choice("any", "لسه محددتش", "No fixed date"),
    ...months,
  ],
  duration: [
    choice("weekend", "عطلة نهاية الأسبوع", "Weekend"),
    choice("short", "من 3 إلى 5 أيام", "3–5 days"),
    choice("long", "من 6 إلى 8 أيام", "6–8 days"),
    choice("week", "أكتر من أسبوع", "More than a week"),
    choice("any", "المدة مرنة", "Flexible"),
  ],
  budget: [
    ...priceBuckets.map((b, i) =>
      choice(
        b.id,
        ["أقل من 15,000 ج.م", "15,000 – 30,000 ج.م", "30,000 – 60,000 ج.م", "أكتر من 60,000 ج.م"][i],
        ["Under EGP 15,000", "EGP 15,000–30,000", "EGP 30,001–60,000", "Over EGP 60,000"][i],
      ),
    ),
    choice("any", "ميزانية مرنة", "Flexible budget"),
  ],
  stay: [
    choice("hotel", "فندق", "Hotel"),
    choice("resort", "منتجع", "Resort"),
    choice("unique", "إقامة مميزة", "Unique stay"),
    choice(flexible.id, "أي إقامة", flexible.en),
  ],
};
export const labels = {
  intent: choice("", "نوع الرحلة", "Getaway"),
  scope: choice("", "الوجهة", "Destination"),
  traveler: choice("", "المسافرين", "Travelers"),
  interests: choice("", "الاهتمامات", "Interests"),
  month: choice("", "التوقيت", "Timing"),
  duration: choice("", "المدة", "Duration"),
  budget: choice("", "الميزانية للفرد", "Budget per person"),
  stay: choice("", "الإقامة", "Stay"),
};
export function describe(topic: Topic, values: string[], lang: Lang) {
  return values
    .map((id) => choices[topic].find((c) => c.id === id)?.[lang])
    .join(lang === "ar" ? "، " : ", ");
}
export function question(topic: Topic, a: Answers, lang: Lang) {
  const en = lang === "en";
  const family = a.intent?.includes("family"),
    couple = a.traveler?.includes("couple");
  return {
    intent: en
      ? "Hi! I'm Dreamy, your personal travel companion. ✨\n\nTell me what kind of trip you're dreaming of, and I'll help you discover the right one."
      : "أهلاً بيك! أنا دريمي، رفيقك في اكتشاف رحلتك الجاية. ✨\n\nاحكيلي عن الرحلة اللي بتحلم بيها، وأنا هساعدك تلاقي الأنسب ليك.",
    scope: a.intent?.includes("any")
      ? en
        ? "I’ll keep the possibilities open! Should I look in Egypt or abroad?"
        : "نسيبها مفاجأة! أدور جوّه مصر ولا برّه؟"
      : en
        ? "Sounds good! Would you like to explore Egypt or travel abroad?"
        : "اختيار جميل! تحب نكتشف مصر ولا نسافر برّه؟",
    traveler: family
      ? en
        ? "Is it a family trip with kids, or a different group?"
        : "رحلة العيلة دي مع الأطفال ولا مع مين؟"
      : en
        ? "And who’s coming along?"
        : "ومين هيشاركك الرحلة؟",
    interests: couple
      ? en
        ? "What would you two enjoy together? Pick as many as you like."
        : "إيه اللي تحبوا تعملوه سوا؟ اختاروا كل اللي يعجبكم."
      : en
        ? "What would make this trip memorable? Choose one or more."
        : "إيه أكتر حاجة هتستمتع بيها؟ اختار حاجة أو أكتر.",
    month: en
      ? "When would you like to go? This is for planning, not an availability check."
      : "نفسك تسافر إمتى؟ ده للتخطيط بس، مش تأكيد للتوافر.",
    duration: en ? "How long would you like to get away for?" : "تحب الرحلة تكون كام يوم؟",
    budget: en
      ? "What’s your approximate budget per person in Egyptian pounds?"
      : "ميزانيتك التقريبية للفرد كام بالجنيه المصري؟",
    stay: en ? "One last detail: where would you like to stay?" : "آخر حاجة، تحب تقيم فين؟",
  }[topic];
}
export function edit(s: Conversation, current: Topic): Conversation {
  return { ...s, current, picks: s.answers[current] ?? [], editing: true };
}
export function answer(s: Conversation, values: string[]): Conversation {
  if (s.current === "results" || s.current === "confirm" || !values.length) return s;
  const answers = { ...s.answers, [s.current]: values };
  return {
    ...s,
    answers,
    current: flow.find((k) => !answers[k]) ?? "confirm",
    picks: [],
    editing: false,
  };
}
const clean = (v: string) =>
  normalizeArabic(v)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const aliases: Partial<Record<Topic, Record<string, string>>> = {
  intent: {
    quiet: "relax",
    relax: "relax",
    راحة: "relax",
    هدوء: "relax",
    beach: "beach",
    بحر: "beach",
    family: "family",
    عيلة: "family",
    romantic: "romance",
    رومانسية: "romance",
    adventure: "adventure",
    مغامرة: "adventure",
  },
  scope: { مصر: "in", egypt: "in", abroad: "out", بره: "out", international: "out" },
  traveler: {
    alone: "solo",
    solo: "solo",
    friends: "friends",
    أصحابي: "friends",
    عيلتي: "family",
    couple: "couple",
    زوجين: "couple",
  },
  interests: { quiet: "relax", هدوء: "relax", beach: "beach", بحر: "beach", food: "food" },
  month: { flexible: "flex", مرنة: "flex" },
  budget: { flexible: "any", مرنة: "any" },
};
export function parse(topic: Topic, text: string) {
  const value = clean(text);
  const exact = choices[topic].find((c) => [clean(c.ar), clean(c.en)].includes(value));
  if (exact) return [exact.id];
  if (
    !value ||
    /(^| )(not|no|without|avoid|dont|don t|except|مش|بدون|لا|غير|or|او)( |$)/.test(value)
  )
    return [];
  const words = ` ${value} `;
  const hits = new Set<string>();
  for (const [phrase, id] of Object.entries(aliases[topic] ?? {}))
    if (words.includes(` ${clean(phrase)} `)) hits.add(id);
  if (topic === "interests" || topic === "intent")
    for (const c of choices.interests) {
      if (
        (topic === "interests" || choices.intent.some((x) => x.id === c.id)) &&
        [c.en, c.ar].some((label) => words.includes(` ${clean(label)} `))
      )
        hits.add(c.id);
    }
  return hits.size === 1 || topic === "interests" ? [...hits] : [];
}
