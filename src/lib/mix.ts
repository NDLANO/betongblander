export const BUCKET_L = 10;
export const MEASURE_L = 1;
export const SACK_KG = 20;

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
