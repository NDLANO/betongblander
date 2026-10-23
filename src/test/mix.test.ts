import { describe, expect, it } from "vitest";
import { aggregateVolume, cementVolume, classify, randomStartWater, vcRatio } from "@/lib/mix";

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
