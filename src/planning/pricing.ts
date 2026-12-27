import type { TravelPackage } from "../data/packages";

export const tiers = { base: 0, plus: 20, premium: 40 } as const;
export const protectionPercent = 5;
export interface Configuration {
  date: string;
  travelers: number;
  tier: keyof typeof tiers;
  protection: boolean;
}
export function today(now = new Date()) {
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
export function validDeparture(date: string) {
  const d = new Date(date);
  return date >= today() && Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === date;
}
export function estimate(pkg: TravelPackage, c: Configuration) {
  if (!Number.isInteger(c.travelers) || c.travelers < 1 || c.travelers > 99) return null;
  const base = pkg.samplePrice * c.travelers;
  const upgrade = (base * tiers[c.tier]) / 100;
  const protection = c.protection ? (base * protectionPercent) / 100 : 0;
  const total = base + upgrade + protection;
  return { currency: "EGP", base, upgrade, protection, total, perPerson: total / c.travelers };
}
export function prepareInquiry(pkg: TravelPackage, c: Configuration) {
  const price = estimate(pkg, c);
  if (!price || !validDeparture(c.date)) return null;
  return { slug: pkg.slug, title: pkg.title, accommodation: pkg.accommodation, ...c, price };
}
