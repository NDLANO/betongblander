export const BUCKET_L = 10;
export const MEASURE_L = 1;
export const SACK_KG = 20;
export const MAX_WATER_L = 60;
export const MAX_CEMENT_KG = 100;

/** Sement tar ca. 0,32 L per kg. */
export const CEMENT_L_PER_KG = 0.32;
/** Grunnoppskrift for 1 m³ betong. */
export const RECIPE_PER_M3 = {
  sandKg: 900,
  stoneKg: 900,
  cementKg: 400,
  waterL: 200,
} as const;

export function cementVolume(cementKg: number): number {
  return cementKg * CEMENT_L_PER_KG;
}

/** Illustrert løst volum, ikke ferdig betongvolum: hulrom fylles ved blanding. */
export function aggregateVolume(cementKg: number): number {
  return aggregateKg(cementKg) / AGGREGATE_KG_PER_L;
}

/** Fast volumvekt for tilslag: 1 liter stein og sand veier ca. 1,6 kg. */
export const AGGREGATE_KG_PER_L = 1.6;

/** Sand og stein skaleres etter sementmengden i grunnoppskriften. */
export function sandKg(cementKg: number): number {
  return cementKg * (RECIPE_PER_M3.sandKg / RECIPE_PER_M3.cementKg);
}

export function stoneKg(cementKg: number): number {
  return cementKg * (RECIPE_PER_M3.stoneKg / RECIPE_PER_M3.cementKg);
}

/** Vannmengden påvirker v/c-tallet, ikke tilslagsmengden. */
export function aggregateKg(cementKg: number): number {
  return sandKg(cementKg) + stoneKg(cementKg);
}

/** «sekk» eller «sekker» – flertall når det er meir enn éi sekk. */
export function sackWord(sacks: number, locale: "nb" | "nn" = "nb"): string {
  if (sacks === 1) return "sekk";
  return locale === "nn" ? "sekkar" : "sekker";
}

/** «riktig» ved éin rett på rad, «riktige» ved 0 eller fleire. */
export function streakWord(streak: number, locale: "nb" | "nn" = "nb"): string {
  if (locale === "nn") return streak === 1 ? "rett" : "rette";
  return streak === 1 ? "riktig" : "riktige";
}

export type MixResult = "dry" | "ok" | "wet";

/** v/c = vann (kg, 1 L = 1 kg) / sement (kg) */
export function vcRatio(waterL: number, cementKg: number): number {
  return cementKg > 0 ? waterL / cementKg : 0;
}

export function classify(vc: number): MixResult {
  if (vc < 0.4) return "dry";
  if (vc <= 0.7) return "ok";
  return "wet";
}

/** Vilkårlig startmengde vatn: heilt tal frå 1 til 20 liter. */
export function randomStartWater(): number {
  return Math.floor(Math.random() * 20) + 1;
}
