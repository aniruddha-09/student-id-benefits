import type { Benefit } from "./benefits";
import { CITIES, isAge, type Profile } from "./profile";

/** "email" means everything fits except that the student has no college email. */
export type Match = { fits: "yes" | "email" | "no"; why?: string };

/** Unanswered fields never rule a benefit out. `today` is YYYY-MM-DD, or "" when unknown. */
export function match(benefit: Benefit, profile: Profile, today = ""): Match {
  const no = (why: string): Match => ({ fits: "no", why });
  if (benefit.ends && today && today > benefit.ends) return no("This offer has ended");
  if (benefit.cities && profile.city && !benefit.cities.includes(profile.city)) {
    return no(`Only in ${benefit.cities.map((c) => CITIES[c].replace("Elsewhere in ", "the rest of ")).join(", ")}`);
  }
  if (benefit.levels && profile.level && !benefit.levels.includes(profile.level)) {
    if (profile.level === "school") return no("Only for college students");
    return no(benefit.levels.includes("college") ? "Only up to graduation" : "Only up to class 12");
  }
  if (isAge(profile.age)) {
    if (benefit.minAge && profile.age < benefit.minAge) return no(`You need to be ${benefit.minAge} or older`);
    if (benefit.maxAge && profile.age > benefit.maxAge) return no(`Only up to age ${benefit.maxAge}`);
  }
  if (benefit.proof === "email" && profile.email === "no") return { fits: "email" };
  return { fits: "yes" };
}

/** Rupees saved a year. `spend` is what the student types for percentage discounts. */
export function saving(benefit: Benefit, spend = 0): number {
  if (benefit.saves) return benefit.saves;
  if (!benefit.rate || !(spend > 0)) return 0;
  return Math.round(spend * benefit.rate.off * (benefit.rate.per === "month" ? 12 : 1));
}

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
