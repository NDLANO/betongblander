import { describe, expect, it } from "vitest";
import { syncStaticDocument } from "@/lib/static-document";

function makeDocument() {
  const doc = document.implementation.createHTMLDocument("Blandeøving – treff v/c-tallet");
  doc.documentElement.lang = "nb";
  doc.head.innerHTML = `
    <meta name="description" content="" />
    <meta property="og:title" content="" />
    <meta property="og:description" content="" />
  `;
  return doc;
}

describe("syncStaticDocument", () => {
  it("setter nynorsk språk og metadata for statisk bygg", () => {
    const doc = makeDocument();
    syncStaticDocument("nn", doc);

    expect(doc.documentElement.lang).toBe("nn");
    expect(doc.title).toBe("Blandeøving – treff v/c-talet");
    expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toContain(
      "vatn",
    );
    expect(doc.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(
      "Blandeøving – treff v/c-talet",
    );
  });

  it("setter bokmål språk og metadata for statisk bygg", () => {
    const doc = makeDocument();
    syncStaticDocument("nb", doc);

    expect(doc.documentElement.lang).toBe("nb");
    expect(doc.title).toBe("Blandeøving – treff v/c-tallet");
    expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toContain(
      "vann",
    );
  });
});
