import { describe, expect, it } from "vitest";
import {
  AGGREGATE_KG_PER_L,
  aggregateKg,
  aggregateVolume,
  classify,
  randomStartWater,
  sackWord,
  sandKg,
  stoneKg,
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
  it("gir 900 kg sand for 400 kg sement i grunnoppskriften", () => {
    expect(sandKg(400)).toBe(900);
  });
  it("gir 900 kg stein for 400 kg sement i grunnoppskriften", () => {
    expect(stoneKg(400)).toBe(900);
  });
  it("gir 1800 kg tilslag og v/c 0,5 med 400 kg sement og 200 liter vann", () => {
    expect(aggregateKg(400)).toBe(1800);
    expect(vcRatio(200, 400)).toBe(0.5);
  });
  it("skalerer til 45 kg sand og 45 kg stein per sekk på 20 kg", () => {
    expect(sandKg(20)).toBe(45);
    expect(stoneKg(20)).toBe(45);
    expect(aggregateKg(20)).toBe(90);
  });
  it("gir ikke tilslag før sement tilsettes", () => {
    expect(sandKg(0)).toBe(0);
    expect(stoneKg(0)).toBe(0);
    expect(aggregateVolume(0)).toBe(0);
  });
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
    expect(aggregateVolume(20)).toBe(56.25);
    expect(aggregateKg(20)).toBeCloseTo(aggregateVolume(20) * AGGREGATE_KG_PER_L);
  });
  it("er 0 når karet er tomt", () => expect(aggregateKg(0)).toBe(0));
});

describe("sekk eller sekker", () => {
  it("bruker flertall når det er meir enn éi sekk", () => {
    expect(sackWord(1)).toBe("sekk");
    expect(sackWord(2)).toBe("sekker");
    expect(sackWord(0)).toBe("sekker");
    expect(sackWord(1, "nn")).toBe("sekk");
    expect(sackWord(2, "nn")).toBe("sekkar");
    expect(sackWord(0, "nn")).toBe("sekkar");
  });
});

describe("riktig eller riktige på rad", () => {
  it("bruker entall ved éin rett på rad", () => {
    expect(streakWord(1)).toBe("riktig");
    expect(streakWord(2)).toBe("riktige");
    expect(streakWord(0)).toBe("riktige");
    expect(streakWord(1, "nn")).toBe("riktig");
    expect(streakWord(2, "nn")).toBe("riktige");
    expect(streakWord(0, "nn")).toBe("riktige");
  });
});
