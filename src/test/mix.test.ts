import { describe, expect, it } from "vitest";
import {
  AGGREGATE_KG_PER_L,
  aggregateKg,
  aggregateVolume,
  cementVolume,
  classify,
  randomStartWater,
  sackWord,
  streakWord,
  vcRatio,
} from "@/lib/mix";

describe("v/c-tall", () => {
  it("under 0,4 er for tørt", () => expect(classify(vcRatio(7, 20))).toBe("dry"));
  it("0,4 og 0,7 er ok", () => {
    expect(classify(0.4)).toBe("ok");
    expect(classify(0.7)).toBe("ok");
    expect(classify(vcRatio(11, 20))).toBe("ok");
  });
  it("over 0,7 er for vått", () => expect(classify(vcRatio(15, 20))).toBe("wet"));
});

describe("tilslag (stein og sand)", () => {
  it("er 3 gonger volumet av vatn + sement", () => {
    expect(aggregateVolume(10, 20)).toBe(3 * (10 + cementVolume(20)));
    expect(aggregateVolume(10, 20)).toBeCloseTo(49.2);
  });
  it("er 0 når karet er tomt", () => expect(aggregateVolume(0, 0)).toBe(0));
});

describe("startmengde vatn", () => {
  it("er eit heilt tal mellom 1 og 20 liter", () => {
    for (let i = 0; i < 500; i++) {
      const w = randomStartWater();
      expect(Number.isInteger(w)).toBe(true);
      expect(w).toBeGreaterThanOrEqual(1);
      expect(w).toBeLessThanOrEqual(20);
    }
  });
});

describe("tilslag i kilo", () => {
  it("er volumet gonger 1,6 kg per liter", () => {
    expect(aggregateKg(10, 20)).toBeCloseTo(aggregateVolume(10, 20) * AGGREGATE_KG_PER_L);
    expect(aggregateKg(10, 20)).toBeCloseTo(78.7, 1);
  });
  it("er 0 når karet er tomt", () => expect(aggregateKg(0, 0)).toBe(0));
});

describe("sekk eller sekker", () => {
  it("bruker flertall når det er meir enn éi sekk", () => {
    expect(sackWord(1)).toBe("sekk");
    expect(sackWord(2)).toBe("sekker");
    expect(sackWord(0)).toBe("sekker");
  });
});

describe("riktig eller riktige på rad", () => {
  it("bruker entall ved éin rett på rad", () => {
    expect(streakWord(1)).toBe("riktig");
    expect(streakWord(2)).toBe("riktige");
    expect(streakWord(0)).toBe("riktige");
  });
});
