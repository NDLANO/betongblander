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

  it("annonserer to sementsekker ved 40 kg sement sammen med gjeldende summer", () => {
    expect(formatIngredientAnnouncement(40, 40)).toBe(
      "Vann: 40 liter, tilsvarer 40 kilogram. Sement: 2 sekker, tilsvarer 40 kilogram. Tilslag, stein og sand: 180 kilogram.",
    );
    expect(formatIngredientAnnouncement(40, 40, "nn")).toBe(
      "Vatn: 40 liter, tilsvarar 40 kilogram. Sement: 2 sekkar, tilsvarar 40 kilogram. Tilslag, stein og sand: 180 kilogram.",
    );
  });

  it("oppdaterer annonseringen etter ett sementpåfyll uten at fokus flyttes", () => {
    const { result, rerender } = renderHook(
      ({ water, cement }) => useIngredientAnnouncement(water, cement),
      { initialProps: { water: 20, cement: 0 } },
    );

    act(() => vi.advanceTimersByTime(INGREDIENT_ANNOUNCEMENT_DELAY_MS));
    rerender({ water: 20, cement: 20 });
    act(() => vi.advanceTimersByTime(INGREDIENT_ANNOUNCEMENT_DELAY_MS));

    expect(result.current).toBe(
      "Vann: 20 liter, tilsvarer 20 kilogram. Sement: 1 sekk, tilsvarer 20 kilogram. Tilslag, stein og sand: 90 kilogram.",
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
    expect(result.current).not.toContain("Sement: 0 sekker");
  });
});
