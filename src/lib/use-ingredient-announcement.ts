import { useCallback, useEffect, useRef, useState } from "react";
import { getCopy, type Locale } from "@/lib/i18n";
import { SACK_KG, sackWord } from "@/lib/mix";

export type FillTool = "bucket" | "measure" | "sack";
export const REPEAT_ANNOUNCEMENT_DELAY_MS = 50;
export const ANNOUNCEMENT_LIFETIME_MS = 10000;

export function formatWaterFillAnnouncement(
  added: number,
  total: number,
  locale: Locale = "nb",
): string {
  const copy = getCopy(locale).announcement;
  return added > 0 ? copy.waterFilled(added, total) : copy.waterFull(total);
}

export function formatCementFillAnnouncement(
  added: number,
  total: number,
  locale: Locale = "nb",
): string {
  const sacks = total / SACK_KG;
  const label = sackWord(sacks, locale);
  const copy = getCopy(locale).announcement;
  return added > 0
    ? copy.cementFilled(added, total, sacks, label)
    : copy.cementFull(total, sacks, label);
}

export function formatTubEmptiedAnnouncement(water: number, locale: Locale = "nb"): string {
  return getCopy(locale).announcement.tubEmptied(water);
}

export function formatToolAriaLabel(
  tool: FillTool,
  {
    water,
    cement,
    hasFilled,
    locale = "nb",
  }: { water: number; cement: number; hasFilled: boolean; locale?: Locale },
): string {
  const fill = getCopy(locale).fill;
  const base =
    tool === "bucket" ? fill.bucketAria : tool === "measure" ? fill.measureAria : fill.sackAria;
  if (!hasFilled) return base;
  if (tool === "sack") {
    if (cement <= 0) return base;
    const sacks = cement / SACK_KG;
    return `${base}. ${fill.cementInTub(cement, sacks, sackWord(sacks, locale))}`;
  }
  return water > 0 ? `${base}. ${fill.waterInTub(water)}` : base;
}

/** Oppdaterer live-regionen ved brukerhandlinger, og tvinger ny opplesing ved identisk melding. */
export function useLiveAnnouncement() {
  const [announcement, setAnnouncement] = useState("");
  const lastTextRef = useRef("");
  const timerRef = useRef<number | undefined>(undefined);
  const expiryTimerRef = useRef<number | undefined>(undefined);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
    if (expiryTimerRef.current !== undefined) {
      window.clearTimeout(expiryTimerRef.current);
      expiryTimerRef.current = undefined;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const announce = useCallback(
    (text: string) => {
      clearTimer();
      const publish = () => {
        lastTextRef.current = text;
        setAnnouncement(text);
        expiryTimerRef.current = window.setTimeout(() => {
          setAnnouncement("");
          lastTextRef.current = "";
          expiryTimerRef.current = undefined;
        }, ANNOUNCEMENT_LIFETIME_MS);
      };
      if (text === lastTextRef.current) {
        setAnnouncement("");
        timerRef.current = window.setTimeout(() => {
          publish();
          timerRef.current = undefined;
        }, REPEAT_ANNOUNCEMENT_DELAY_MS);
        return;
      }
      publish();
    },
    [clearTimer],
  );

  return { announcement, announce };
}
