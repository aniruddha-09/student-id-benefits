import { describe, expect, it } from "vitest";
import { BENEFITS, byId } from "./benefits";
import { match, saving } from "./match";
import { CITIES, LEVELS, type City, type Level, type Profile } from "./profile";

const student: Profile = { level: "college", age: 19, city: "mumbai", email: "no" };
const fits = (id: string, change: Partial<Profile> = {}, today = "2026-12-23") => match(byId(id)!, { ...student, ...change }, today).fits;

describe("match", () => {
  it("shows everything when the card is empty", () => {
    expect(BENEFITS.every((b) => match(b, {}, "2026-12-23").fits === "yes")).toBe(true);
  });
  it("keeps city passes to their city", () => {
    expect(fits("best-bus")).toBe("yes");
    expect(fits("best-bus", { city: "pune" })).toBe("no");
    expect(fits("msrtc", { city: "nagpur" })).toBe("yes");
    expect(fits("karnataka-bus", { city: "karnataka" })).toBe("yes");
    expect(fits("karnataka-bus", { city: "delhi" })).toBe("no");
  });
  it("respects age limits at the edge", () => {
    expect(fits("best-bus", { age: 25 })).toBe("yes");
    expect(fits("best-bus", { age: 26 })).toBe("no");
    expect(fits("azure", { age: 17, email: "yes" })).toBe("no");
    expect(fits("azure", { age: 18, email: "yes" })).toBe("yes");
    expect(fits("train-home", { age: 27 })).toBe("yes");
    expect(fits("train-home", { age: 28 })).toBe("no");
  });
  it("ignores an age that is still being typed", () => {
    expect(fits("indigo", { age: 1 })).toBe("yes");
  });
  it("separates benefits that need a college email", () => {
    expect(fits("notion")).toBe("email");
    expect(fits("notion", { email: "yes" })).toBe("yes");
    expect(fits("notion", { level: "school" })).toBe("no");
  });
  it("respects the level of study", () => {
    expect(fits("kolkata-metro", { city: "kolkata" })).toBe("no");
    expect(fits("kolkata-metro", { city: "kolkata", level: "school" })).toBe("yes");
    expect(fits("mumbai-metro-3", { level: "pg" })).toBe("no");
  });
  it("drops an offer the day after it ends", () => {
    expect(fits("google-ai-plus", {}, "2026-12-31")).toBe("yes");
    expect(fits("google-ai-plus", {}, "2027-01-01")).toBe("no");
  });
  it("gives every student something, and a reason for every no", () => {
    for (const level of Object.keys(LEVELS) as Level[]) for (const city of Object.keys(CITIES) as City[]) {
      for (const email of ["yes", "no"] as const) for (let age = 10; age <= 70; age++) {
        const all = BENEFITS.map((b) => match(b, { level, city, email, age }, "2027-06-01"));
        expect(all.some((m) => m.fits === "yes")).toBe(true);
        expect(all.every((m) => m.fits !== "no" || m.why)).toBe(true);
      }
    }
  });
});

describe("saving", () => {
  it("uses the price difference for fixed prices", () => {
    expect(saving(byId("spotify")!)).toBe((139 - 69) * 12);
    expect(saving(byId("youtube-premium")!)).toBe((149 - 89) * 12);
  });
  it("works out percentages from what the student spends", () => {
    expect(saving(byId("pune-metro")!, 1000)).toBe(3600);
    expect(saving(byId("train-home")!, 2000)).toBe(1000);
    expect(saving(byId("pune-metro")!)).toBe(0);
    expect(saving(byId("pune-metro")!, -5)).toBe(0);
    expect(saving(byId("figma")!, 1000)).toBe(0);
  });
});

describe("data", () => {
  it("has unique ids, https links and full instructions", () => {
    expect(new Set(BENEFITS.map((b) => b.id)).size).toBe(BENEFITS.length);
    for (const b of BENEFITS) {
      expect(b.claim).toMatch(/^https:\/\//);
      expect(b.source.url).toMatch(/^https:\/\//);
      expect(b.steps.length && b.bring.length && b.catches.length).toBeTruthy();
    }
  });
});
