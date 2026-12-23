export type Level = "school" | "college" | "pg";
export type City =
  | "mumbai" | "pune" | "nagpur" | "maharashtra" | "delhi" | "bengaluru" | "karnataka"
  | "hyderabad" | "chennai" | "kochi" | "kolkata" | "other";

export type Profile = { name?: string; level?: Level; age?: number; city?: City; email?: "yes" | "no" };

export const LEVELS: Record<Level, string> = {
  school: "School, up to class 12",
  college: "College, diploma or ITI",
  pg: "Master's or PhD",
};

export const CITIES: Record<City, string> = {
  mumbai: "Mumbai",
  pune: "Pune",
  nagpur: "Nagpur",
  maharashtra: "Elsewhere in Maharashtra",
  delhi: "Delhi",
  bengaluru: "Bengaluru",
  karnataka: "Elsewhere in Karnataka",
  hyderabad: "Hyderabad",
  chennai: "Chennai",
  kochi: "Kochi",
  kolkata: "Kolkata",
  other: "Somewhere else in India",
};

export const isAge = (age: number | undefined): age is number => age !== undefined && age >= 10 && age <= 70;
export const isComplete = (p: Profile) => Boolean(p.level && isAge(p.age) && p.city && p.email);
