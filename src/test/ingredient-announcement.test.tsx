import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ANNOUNCEMENT_LIFETIME_MS,
  REPEAT_ANNOUNCEMENT_DELAY_MS,
  formatCementFillAnnouncement,
  formatToolAriaLabel,
  formatTubEmptiedAnnouncement,
  formatWaterFillAnnouncement,
  useLiveAnnouncement,
} from "@/lib/use-ingredient-announcement";

describe("skjermleseropplesing ved påfyll og navigering mellom boksene", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("annonserer påfylt og total vannmengde på bokmål og nynorsk", () => {
    expect(formatWaterFillAnnouncement(10, 30, "nb")).toBe(
      "Du har fylt på med 10 liter vann. Det er nå 30 liter vann i blandekaret.",
    );
    expect(formatWaterFillAnnouncement(1, 13, "nb")).toBe(
      "Du har fylt på med 1 liter vann. Det er nå 13 liter vann i blandekaret.",
    );
    expect(formatWaterFillAnnouncement(10, 30, "nn")).toBe(
      "Du har fylt på med 10 liter vatn. Det er no 30 liter vatn i blandekaret.",
    );
    expect(formatWaterFillAnnouncement(0, 60, "nb")).toBe(
      "Blandekaret har allerede maks mengde vann. Det er nå 60 liter vann i blandekaret.",
    );
  });

  it("annonserer påfylt og total sementmengde med kilo og antall sekker", () => {
    expect(formatCementFillAnnouncement(20, 20, "nb")).toBe(
      "Du har fylt på med 20 kilo sement. Det er nå 20 kilo sement, 1 sekk, i blandekaret.",
    );
    expect(formatCementFillAnnouncement(20, 40, "nn")).toBe(
      "Du har fylt på med 20 kilo sement. Det er no 40 kilo sement, 2 sekkar, i blandekaret.",
    );
    expect(formatCementFillAnnouncement(0, 100, "nb")).toBe(
      "Blandekaret har allerede maks mengde sement. Det er nå 100 kilo sement, 5 sekker, i blandekaret.",
    );
    expect(formatTubEmptiedAnnouncement(12, "nb")).toBe(
      "Karet er tømt. Det er nå 12 liter vann i blandekaret.",
    );
  });

  it("inkluderer gjeldende mengde på boksene så lenge noe er fylt på fra boksene", () => {
    expect(formatToolAriaLabel("bucket", { water: 12, cement: 0, hasFilled: false })).toBe(
      "Bøtte med vann. Fyll på i blandekaret med ti liter",
    );
    expect(formatToolAriaLabel("bucket", { water: 22, cement: 0, hasFilled: true })).toBe(
      "Bøtte med vann. Fyll på i blandekaret med ti liter. Det er nå 22 liter vann i blandekaret.",
    );
    expect(formatToolAriaLabel("measure", { water: 22, cement: 0, hasFilled: true })).toBe(
      "Litermål med vann. Fyll på i blandekaret med en liter. Det er nå 22 liter vann i blandekaret.",
    );
    expect(formatToolAriaLabel("sack", { water: 22, cement: 0, hasFilled: true })).toBe(
      "Sekk med sement. Fyll på i blandekaret med tjue kilo sement",
    );
    expect(formatToolAriaLabel("sack", { water: 22, cement: 40, hasFilled: true })).toBe(
      "Sekk med sement. Fyll på i blandekaret med tjue kilo sement. Det er nå 40 kilo sement, 2 sekker, i blandekaret.",
    );
    expect(
      formatToolAriaLabel("sack", { water: 22, cement: 40, hasFilled: true, locale: "nn" }),
    ).toBe(
      "Sekk med sement. Fyll på i blandekaret med tjue kilo sement. Det er no 40 kilo sement, 2 sekkar, i blandekaret.",
    );
  });

  it("holder live-regionen tom ved oppstart og re-annonserer identiske meldinger", () => {
    const { result } = renderHook(() => useLiveAnnouncement());
    expect(result.current.announcement).toBe("");

    act(() => result.current.announce(formatWaterFillAnnouncement(10, 30)));
    expect(result.current.announcement).toBe(
      "Du har fylt på med 10 liter vann. Det er nå 30 liter vann i blandekaret.",
    );

    const maxMsg = formatWaterFillAnnouncement(0, 60);
    act(() => result.current.announce(maxMsg));
    expect(result.current.announcement).toBe(maxMsg);

    act(() => result.current.announce(maxMsg));
    expect(result.current.announcement).toBe("");

    act(() => vi.advanceTimersByTime(REPEAT_ANNOUNCEMENT_DELAY_MS));
    expect(result.current.announcement).toBe(maxMsg);
  });

  it("tømmer gamle meldinger og lar nye meldinger få sin egen levetid", () => {
    const { result } = renderHook(() => useLiveAnnouncement());
    act(() => result.current.announce("first"));
    act(() => vi.advanceTimersByTime(ANNOUNCEMENT_LIFETIME_MS - 1));
    expect(result.current.announcement).toBe("first");
    act(() => result.current.announce("second"));
    act(() => vi.advanceTimersByTime(1));
    expect(result.current.announcement).toBe("second");
    act(() => vi.advanceTimersByTime(ANNOUNCEMENT_LIFETIME_MS - 1));
    expect(result.current.announcement).toBe("");
    act(() => result.current.announce("second"));
    expect(result.current.announcement).toBe("second");
  });
});
