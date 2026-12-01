import { describe, expect, it } from "vitest";
import { renderErrorPage } from "@/lib/error-page";
import { COPY, getCopy, localeFromUrl, resolveLocale } from "@/lib/i18n";

describe("språkvalg via nettadresse", () => {
  it("velger nynorsk for nn og nn-NO uavhengig av store/små bokstaver", () => {
    expect(resolveLocale("nn")).toBe("nn");
    expect(resolveLocale("NN")).toBe("nn");
    expect(resolveLocale("nn-NO")).toBe("nn");
    expect(localeFromUrl("https://example.org/?lang=nn")).toBe("nn");
  });

  it("faller tilbake til bokmål når lang mangler eller er ukjent", () => {
    expect(resolveLocale(undefined)).toBe("nb");
    expect(resolveLocale("nb")).toBe("nb");
    expect(resolveLocale("en")).toBe("nb");
    expect(localeFromUrl("https://example.org/")).toBe("nb");
  });

  it("har alle tekstgrupper på både bokmål og nynorsk", () => {
    expect(Object.keys(COPY.nn)).toEqual(Object.keys(COPY.nb));
    expect(getCopy("nb").header.title).toBe("Blandeøving: Treff v/c-tallet");
    expect(getCopy("nn").header.title).toBe("Blandeøving: Treff v/c-talet");
    expect(getCopy("nn").notFound.home).toBe("Gå til framsida");
  });

  it("har nøyaktig dei same undernøklane på begge målformer", () => {
    const keys = (value: unknown, prefix = ""): string[] =>
      value && typeof value === "object" && !Array.isArray(value)
        ? Object.entries(value).flatMap(([key, nested]) => keys(nested, `${prefix}${key}.`))
        : [prefix];
    expect(keys(COPY.nn).sort()).toEqual(keys(COPY.nb).sort());
  });

  it("brukar den nyanserte nynorskteksten i innledninga", () => {
    const nn = getCopy("nn");
    expect(nn.header.lead).toContain("Du kan anten fylle på med ei heil bøtte vatn (10 liter)");
    expect(nn.header.lead).toContain("Ein sementsekk inneheld 20 kg sement");
    expect(nn.header.lead).toContain("blir lagd til automatisk av programmet");
    expect(nn.header.lead).not.toContain("Ei sementsekk");
    expect(nn.result.emptyTubText).toBe("Tomt kar – start å fylle!");
  });

  it("nevner bøttemengde, litermål og sekkvekt i innledninga på begge målformer", () => {
    for (const locale of ["nb", "nn"] as const) {
      const lead = getCopy(locale).header.lead;
      expect(lead).toContain("(10 liter)");
      expect(lead).toContain("20 kg sement");
      const sentences = lead.split(/(?<=\.)\s+/).filter((sentence) => sentence.trim().length > 0);
      expect(sentences.at(-2)).toContain("Tilslag (stein og sand)");
      expect(sentences.at(-2)).toContain("automatisk av programmet");
    }
  });

  it("har skjermlesarord for litermålinga på begge målformer", () => {
    for (const locale of ["nb", "nn"] as const) {
      expect(getCopy(locale).math.liter).toBe("liter");
    }
  });

  it("gir skjermlesartekst til dei tre påfyllingsknappane på begge målformer", () => {
    const nb = getCopy("nb").fill;
    const nn = getCopy("nn").fill;
    expect(nb.bucketAria).toBe("Bøtte med vann. Fyll på i blandekaret med ti liter");
    expect(nb.measureAria).toBe("Litermål med vann. Fyll på i blandekaret med en liter");
    expect(nb.sackAria).toBe("Sekk med sement. Fyll på i blandekaret med tjue kilo sement");
    expect(nn.bucketAria).toBe("Bøtte med vatn. Fyll på i blandekaret med ti liter");
    expect(nn.measureAria).toBe("Litermål med vatn. Fyll på i blandekaret med éin liter");
    expect(nn.sackAria).toBe("Sekk med sement. Fyll på i blandekaret med tjue kilo sement");
    expect(nb.bucketLabel).toBe("Bøtte med vann");
    expect(nn.bucketLabel).toBe("Bøtte med vatn");
    expect(nb.bucketAria).not.toBe(nb.bucketLabel);
  });

  it("leser kg opp som kilo på begge målformer", () => {
    for (const locale of ["nb", "nn"] as const) {
      const copy = getCopy(locale);
      expect(copy.math.kilogram).toBe("kilo");
      expect(copy.fill.sackAria).toContain("tjue kilo sement");
      expect(copy.fill.sackAria).not.toContain("kg");
    }
    expect(getCopy("nb").header.formulaWater).toContain("kg");
  });

  it("staver tallverdiane i skjermlesartekstane til boksene ut i bokstavar", () => {
    for (const locale of ["nb", "nn"] as const) {
      const fill = getCopy(locale).fill;
      for (const aria of [fill.bucketAria, fill.measureAria, fill.sackAria]) {
        expect(aria).not.toMatch(/\d/);
      }
      expect(fill.bucketAria).toContain("ti liter");
      expect(fill.measureAria).toMatch(/(en|éin) liter/);
      expect(fill.sackAria).toContain("tjue kilo");
    }
  });

  it("nummerer overskriftene 1–3 og har ei overskrift over oversiktsboksene på begge målformer", () => {
    const nb = getCopy("nb");
    const nn = getCopy("nn");
    expect(nb.fill.heading).toBe("1. Fyll blandekaret");
    expect(nb.fill.tallyHeading).toBe("2. Hva er i karet nå?");
    expect(nb.result.heading).toBe("3. Se resultatet");
    expect(nn.fill.heading).toBe("1. Fyll blandekaret");
    expect(nn.fill.tallyHeading).toBe("2. Kva er i karet no?");
    expect(nn.result.heading).toBe("3. Sjå resultatet");
  });

  it("leser opptellinga med punktum til slutt og «riktige» på begge målformer", () => {
    expect(getCopy("nb").result.streak(0, "riktige")).toBe("Du har blandet 0 riktige på rad.");
    expect(getCopy("nn").result.streak(0, "riktige")).toBe("Du har blanda 0 riktige på rad.");
    expect(getCopy("nb").result.streak(1, "riktig")).toBe("Du har blandet 1 riktig.");
    expect(getCopy("nn").result.streak(1, "riktig")).toBe("Du har blanda 1 riktig.");
    expect(getCopy("nb").result.streak(2, "riktige")).toBe("Du har blandet 2 riktige på rad.");
    expect(getCopy("nn").result.streak(2, "riktige")).toBe("Du har blanda 2 riktige på rad.");
    expect(getCopy("nb").result.streak(3, "riktige")).toBe("Du har blandet 3 riktige på rad.");
    expect(getCopy("nn").result.streak(3, "riktige")).toBe("Du har blanda 3 riktige på rad.");
  });

  it("brukar same valgformer som i introteksten i all nynorsk tekst", () => {
    const allText = JSON.stringify(getCopy("nn"));
    for (const form of ["fylla", "blir lagt", "allerede", "blitt", "nå", "ikke"]) {
      expect(allText).not.toContain(form);
    }
    expect(allText).toContain("fylle");
    expect(allText).toContain("lagd");
    expect(allText).toContain("allereie");
    expect(allText).toContain("vorte");
  });

  it("gjenger server-feilsiden på nynorsk med lang=nn og hjemlenke med ?lang=nn", () => {
    const html = renderErrorPage("nn");
    expect(html).toContain('<html lang="nn">');
    expect(html).toContain("Sida kunne ikkje lastast");
    expect(html).toContain('href="/?lang=nn"');
  });
});
