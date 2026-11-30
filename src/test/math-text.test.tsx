import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MathText } from "@/lib/math-text";
import { getCopy, type Locale } from "@/lib/i18n";

function spokenOf(text: string, locale: Locale) {
  const { container } = render(<MathText math={getCopy(locale).math}>{text}</MathText>);
  container.querySelectorAll("[aria-hidden='true']").forEach((node) => node.remove());
  return container.textContent ?? "";
}

function visibleOf(text: string, locale: Locale) {
  const { container } = render(<MathText math={getCopy(locale).math}>{text}</MathText>);
  container.querySelectorAll(".sr-only").forEach((node) => node.remove());
  return container.textContent ?? "";
}

describe("opplesing av v/c-tall", () => {
  it("leser v/c-tallet som vc-tallet på bokmål", () => {
    expect(spokenOf("Blandeøving: Treff v/c-tallet", "nb")).toBe("Blandeøving: Treff vc-tallet");
  });

  it("leser v/c-tall som vc-tall på bokmål", () => {
    expect(spokenOf("Betong med v/c-tall under 0,4", "nb")).toBe("Betong med vc-tall under 0,4");
  });

  it("leser v/c-talet som vc-talet på nynorsk", () => {
    expect(spokenOf("Blandeøving: Treff v/c-talet", "nn")).toBe("Blandeøving: Treff vc-talet");
  });

  it("held den synlege teksten uendra", () => {
    for (const locale of ["nb", "nn"] as const) {
      expect(visibleOf("Blandeøving: Treff v/c-tallet", locale)).toBe(
        "Blandeøving: Treff v/c-tallet",
      );
      expect(visibleOf("Betong med v/c-tall under 0,4", locale)).toBe(
        "Betong med v/c-tall under 0,4",
      );
    }
  });

  it("leser dei faktiske tekstane med v/c-tall utan skråstrek", () => {
    expect(spokenOf(getCopy("nb").header.title, "nb")).toBe("Blandeøving: Treff vc-tallet");
    expect(spokenOf(getCopy("nn").header.title, "nn")).toBe("Blandeøving: Treff vc-talet");
    const explanationNb = spokenOf(getCopy("nb").result.screenReaderExplanation, "nb");
    expect(explanationNb).toContain("Betong med vc-tall under 0,4");
    expect(explanationNb).toContain("Betong med vc-tall over 0,7");
    expect(explanationNb).not.toContain("v/c");
    const explanationNn = spokenOf(getCopy("nn").result.screenReaderExplanation, "nn");
    expect(explanationNn).toContain("Betong med vc-tal under 0,4");
    expect(explanationNn).not.toContain("v/c");
  });

  it("leser framleis eige v/c-teikn som v delt på c", () => {
    expect(spokenOf("v/c = 0,35", "nb")).toBe("v delt på c er lik 0,35");
    expect(spokenOf("v/c = 0,35", "nn")).toBe("v delt på c er lik 0,35");
  });
});
