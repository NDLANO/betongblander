import { useEffect, useState } from "react";
import { getCopy, type Locale } from "@/lib/i18n";
import { SACK_KG, aggregateKg, sackWord } from "@/lib/mix";

export const INGREDIENT_ANNOUNCEMENT_DELAY_MS = 500;

export function formatIngredientAnnouncement(
  water: number,
  cement: number,
  locale: Locale = "nb",
): string {
  const sacks = cement / SACK_KG;
  return getCopy(locale).announcement(
    water,
    sacks,
    sackWord(sacks, locale),
    cement,
    Math.round(aggregateKg(cement)),
  );
}

/** Vent til påfyllingen roer seg, slik at skjermleseren ikke får en kø med utdaterte summer. */
export function useIngredientAnnouncement(
  water: number,
  cement: number,
  locale: Locale = "nb",
): string {
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setAnnouncement(formatIngredientAnnouncement(water, cement, locale));
    }, INGREDIENT_ANNOUNCEMENT_DELAY_MS);

    return () => window.clearTimeout(timeout);
  }, [water, cement, locale]);

  return announcement;
}
