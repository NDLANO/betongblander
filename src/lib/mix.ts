export const BUCKET_L = 10;
export const MEASURE_L = 1;
export const SACK_KG = 20;

/** Sement tar ca. 0,32 L per kg. */
export const CEMENT_L_PER_KG = 0.32;
/** Tilslag (stein og sand) skal vera 3 gonger volumet av vatn + sement. */
export const AGGREGATE_FACTOR = 3;

export function cementVolume(cementKg: number): number {
  return cementKg * CEMENT_L_PER_KG;
}

/** Volum av tilslag (stein og sand) i liter: 3 × (vatn + sementvolum). */
export function aggregateVolume(waterL: number, cementKg: number): number {
  return AGGREGATE_FACTOR * (waterL + cementVolume(cementKg));
}

/** Fast volumvekt for tilslag: 1 liter stein og sand veier ca. 1,6 kg. */
export const AGGREGATE_KG_PER_L = 1.6;

/** Vekt av tilslag (stein og sand) i kg. */
export function aggregateKg(waterL: number, cementKg: number): number {
  return aggregateVolume(waterL, cementKg) * AGGREGATE_KG_PER_L;
}

/** «sekk» eller «sekker» – flertall når det er meir enn éi sekk. */
export function sackWord(sacks: number): string {
  return sacks === 1 ? "sekk" : "sekker";
}

/** «riktig» ved éin rett på rad, «riktige» ved 0 eller fleire. */
export function streakWord(streak: number): string {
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
