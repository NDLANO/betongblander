import { useEffect, useState } from "react";
import { aggregateKg } from "@/lib/mix";

export const INGREDIENT_ANNOUNCEMENT_DELAY_MS = 500;

export function formatIngredientAnnouncement(water: number, cement: number): string {
  return `Vann: ${water} liter, tilsvarer ${water} kilogram. Sement: ${cement} kilogram. Tilslag, stein og sand: ${Math.round(aggregateKg(cement))} kilogram.`;
}

/** Vent til påfyllingen roer seg, slik at skjermleseren ikke får en kø med utdaterte summer. */
export function useIngredientAnnouncement(water: number, cement: number): string {
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setAnnouncement(formatIngredientAnnouncement(water, cement));
    }, INGREDIENT_ANNOUNCEMENT_DELAY_MS);

    return () => window.clearTimeout(timeout);
  }, [water, cement]);

  return announcement;
}
