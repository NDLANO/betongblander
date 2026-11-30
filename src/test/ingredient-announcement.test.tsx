import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  INGREDIENT_ANNOUNCEMENT_DELAY_MS,
  formatIngredientAnnouncement,
  useIngredientAnnouncement,
} from "@/lib/use-ingredient-announcement";

describe("opplesing av ingredienssummer", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("leser 40 liter vann, 40 kg sement og 180 kg tilslag", () => {
    expect(formatIngredientAnnouncement(40, 40)).toBe(
      "Vann: 40 liter, tilsvarer 40 kilogram. Sement: 40 kilogram. Tilslag, stein og sand: 180 kilogram.",
    );
  });

  it("hopper over mellomverdier og annonserer bare siste summer etter raske trykk", () => {
    const { result, rerender } = renderHook(
      ({ water, cement }) => useIngredientAnnouncement(water, cement),
      { initialProps: { water: 20, cement: 0 } },
    );

    rerender({ water: 30, cement: 20 });
    rerender({ water: 40, cement: 40 });

    act(() => vi.advanceTimersByTime(INGREDIENT_ANNOUNCEMENT_DELAY_MS - 1));
    expect(result.current).toBe("");

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(formatIngredientAnnouncement(40, 40));
    expect(result.current).not.toContain("20 liter");
    expect(result.current).not.toContain("Sement: 0 kilogram");
  });
});
