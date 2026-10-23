import { describe, expect, it } from "vitest";
import { classify, randomStartWater, vcRatio } from "@/lib/mix";

describe("v/c-tall", () => {
  it("under 0,4 er for tørt", () => expect(classify(vcRatio(7, 20))).toBe("dry"));
  it("0,4 og 0,7 er ok", () => {
    expect(classify(0.4)).toBe("ok");
    expect(classify(0.7)).toBe("ok");
    expect(classify(vcRatio(11, 20))).toBe("ok");
  });
  it("over 0,7 er for vått", () => expect(classify(vcRatio(15, 20))).toBe("wet"));
});

describe("startvann i karet", () => {
  it("er alltid et heltall mellom 1 og 20 liter", () => {
    for (let i = 0; i < 500; i++) {
      const w = randomStartWater();
      expect(Number.isInteger(w)).toBe(true);
      expect(w).toBeGreaterThanOrEqual(1);
      expect(w).toBeLessThanOrEqual(20);
    }
  });
  it("kan bli både minst og mest", () => {
    expect(randomStartWater(() => 0)).toBe(1);
    expect(randomStartWater(() => 0.999999)).toBe(20);
  });
});
