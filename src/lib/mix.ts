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

/** Startvann i blandekaret: tilfeldig heltall mellom 1 og 20 liter. */
export function randomStartWater(rand: () => number = Math.random): number {
  return 1 + Math.floor(rand() * 20);
}

