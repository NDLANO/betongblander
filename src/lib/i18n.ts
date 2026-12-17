import type { MixResult } from "@/lib/mix";

export type Locale = "nb" | "nn";

export function resolveLocale(raw: unknown): Locale {
  if (typeof raw !== "string") return "nb";
  const normalized = raw.trim().toLowerCase();
  if (normalized === "nn" || normalized.startsWith("nn-")) return "nn";
  return "nb";
}

export function localeFromUrl(url: string): Locale {
  try {
    return resolveLocale(new URL(url).searchParams.get("lang"));
  } catch {
    return "nb";
  }
}

export function homeHref(locale: Locale): string {
  return locale === "nn" ? "/?lang=nn" : "/";
}

export interface AppCopy {
  math: {
    divide: string;
    equals: string;
    kilogram: string;
    liter: string;
    waterCementRatio: string;
  };
  rootMeta: {
    title: string;
    description: string;
  };
  indexMeta: {
    title: string;
    description: string;
    ogDescription: string;
  };
  header: {
    title: string;
    lead: string;
    formulaWater: string;
    formulaCement: string;
  };
  fill: {
    heading: string;
    tallyHeading: string;
    startHintBefore: string;
    startHintAmount: (liters: number) => string;
    startHintAfter: string;
    bucketLabel: string;
    bucketDelta: string;
    bucketAria: string;
    measureLabel: string;
    measureDelta: string;
    measureAria: string;
    sackLabel: string;
    sackDelta: string;
    sackAria: string;
    waterInTub: (water: number) => string;
    cementInTub: (cement: number, sacks: number, sackLabel: string) => string;
    ingredientsAriaLabel: string;
    waterLabel: string;
    cementLabel: string;
    aggregateLabel: string;
    mixButton: string;
    retryButton: string;
    emptyTubButton: string;
  };
  result: {
    heading: string;
    tubAriaLabel: string;
    emptyTubText: string;
    mixingStatus: string;
    screenReaderExplanation: string;
    feedback: Record<MixResult, { title: string; text: string; variant: "success" | "warning" }>;
    streak: (count: number, word: string) => string;
  };
  announcement: {
    waterFilled: (added: number, total: number) => string;
    waterFull: (total: number) => string;
    cementFilled: (added: number, total: number, sacks: number, sackLabel: string) => string;
    cementFull: (total: number, sacks: number, sackLabel: string) => string;
    tubEmptied: (water: number) => string;
  };
  view: {
    newTab: string;
    fullscreen: string;
    exitFullscreen: string;
  };
  about: {
    buttonAria: string;
    heading: string;
    text: string;
    code: string;
    close: string;
  };
  notFound: {
    heading: string;
    description: string;
    home: string;
  };
  error: {
    title: string;
    description: string;
    retry: string;
    home: string;
  };
}

export const COPY: Record<Locale, AppCopy> = {
  nb: {
    math: {
      divide: "delt på",
      equals: "er lik",
      waterCementRatio: "v delt på c",
      kilogram: "kilo",
      liter: "liter",
    },
    rootMeta: {
      title: "Blandeøving",
      description: "Øv på v/c-tall",
    },
    indexMeta: {
      title: "Blandeøving – treff v/c-tallet",
      description:
        "Bland vann og sement i blandekaret og prøv å treffe et v/c-tall mellom 0,4 og 0,7.",
      ogDescription: "Bland vann og sement og se om betongen blir tørr, ok eller rennende.",
    },
    header: {
      title: "Blandeøving: Treff v/c-tallet",
      lead: "Fyll på med vann og sement i blandekaret og prøv å lage rett blanding! Du kan enten fylle på med ei hel bøtte vann (10 liter) eller med et litermål med vann. En sementsekk inneholder 20 kg sement. Tilslag (stein og sand) legges til automatisk av programmet. Det er allerede tilsatt litt vann.",
      formulaWater: "vann (kg)",
      formulaCement: "sement (kg)",
    },
    fill: {
      heading: "1. Fyll blandekaret",
      tallyHeading: "2. Hva er i karet nå?",
      startHintBefore: "Karet inneholder ",
      startHintAmount: (liters) => `${liters} liter vann`,
      startHintAfter: " fra før.",
      bucketLabel: "Bøtte med vann",
      bucketDelta: "+10 liter",
      bucketAria: "Bøtte med vann. Fyll på i blandekaret med ti liter",
      measureLabel: "Litermål med vann",
      measureDelta: "+1 liter",
      measureAria: "Litermål med vann. Fyll på i blandekaret med en liter",
      sackLabel: "Sekk med sement",
      sackDelta: "+20 kg",
      sackAria: "Sekk med sement. Fyll på i blandekaret med tjue kilo sement",
      waterInTub: (water) => `Det er nå ${water} liter vann i blandekaret.`,
      cementInTub: (cement, sacks, sackLabel) =>
        `Det er nå ${cement} kilo sement, ${sacks} ${sackLabel}, i blandekaret.`,
      ingredientsAriaLabel: "Ingredienser",
      waterLabel: "Vann",
      cementLabel: "Sement",
      aggregateLabel: "Tilslag (stein og sand)",
      mixButton: "Bland!",
      retryButton: "Prøv igjen",
      emptyTubButton: "Tøm karet",
    },
    result: {
      heading: "3. Se resultatet",
      tubAriaLabel: "Blandekar",
      emptyTubText: "Tomt kar – start å fylle!",
      mixingStatus: "Blander …",
      screenReaderExplanation:
        "Betong med v/c-tall under 0,4 har svært høy styrke, men er krevende å støpe. Betong med v/c-tall over 0,7 har lav styrke og dårlig holdbarhet, men er lett å støpe.",
      feedback: {
        dry: {
          title: "Blandingsforholdet du har foreslått, er ikke optimalt",
          text: "For lite vann: Ikke all sementen blir utnyttet siden den ikke har nok vann å reagere med.",
          variant: "warning",
        },
        ok: {
          title: "Blandingsforholdet du har foreslått, er ok",
          text: "Godt jobba! v/c-tallet ligger mellom 0,4 og 0,7.",
          variant: "success",
        },
        wet: {
          title: "Blandingsforholdet du har foreslått, er ikke optimalt",
          text: "Redusert betongkvalitet, men betongen blir lettere å jobbe med fordi den blir mer flytende.",
          variant: "warning",
        },
      },
      streak: (count, word) =>
        count === 1
          ? `Du har blandet ${count} ${word}.`
          : `Du har blandet ${count} ${word} på rad.`,
    },
    announcement: {
      waterFilled: (added, total) =>
        `Du har fylt på med ${added} liter vann. Det er nå ${total} liter vann i blandekaret.`,
      waterFull: (total) =>
        `Blandekaret har allerede maks mengde vann. Det er nå ${total} liter vann i blandekaret.`,
      cementFilled: (added, total, sacks, sackLabel) =>
        `Du har fylt på med ${added} kilo sement. Det er nå ${total} kilo sement, ${sacks} ${sackLabel}, i blandekaret.`,
      cementFull: (total, sacks, sackLabel) =>
        `Blandekaret har allerede maks mengde sement. Det er nå ${total} kilo sement, ${sacks} ${sackLabel}, i blandekaret.`,
      tubEmptied: (water) => `Karet er tømt. Det er nå ${water} liter vann i blandekaret.`,
    },
    view: {
      newTab: "Åpne i ny fane",
      fullscreen: "Åpne i fullskjerm",
      exitFullscreen: "Gå ut av fullskjerm",
    },
    about: {
      buttonAria: "Vis informasjon om opphavsrett",
      heading: "Opphavsrett",
      text: "Tekst og design: CC BY-SA 4.0 Johannes Nag.",
      code: "Kildekode: GPL-3.0.",
      close: "Lukk",
    },
    notFound: {
      heading: "Siden ble ikke funnet",
      description: "Siden du leter etter finnes ikke eller har blitt flyttet.",
      home: "Gå til forsiden",
    },
    error: {
      title: "Siden kunne ikke lastes",
      description: "Noe gikk galt hos oss. Du kan prøve på nytt eller gå til forsiden.",
      retry: "Prøv igjen",
      home: "Gå til forsiden",
    },
  },
  nn: {
    math: {
      divide: "delt på",
      equals: "er lik",
      waterCementRatio: "v delt på c",
      kilogram: "kilo",
      liter: "liter",
    },
    rootMeta: {
      title: "Blandeøving",
      description: "Øv på v/c-tal",
    },
    indexMeta: {
      title: "Blandeøving – treff v/c-talet",
      description:
        "Bland vatn og sement i blandekaret og prøv å treffe eit v/c-tal mellom 0,4 og 0,7.",
      ogDescription: "Bland vatn og sement og sjå om betongen blir tørr, ok eller rennande.",
    },
    header: {
      title: "Blandeøving: Treff v/c-talet",
      lead: "Fyll på med vatn og sement i blandekaret og prøv å lage rett blanding! Du kan anten fylle på med ei heil bøtte vatn (10 liter) eller med eit litermål med vatn. Ein sementsekk inneheld 20 kg sement. Tilslag (stein og sand) blir lagt til automatisk av programmet. Det er allereie tilsett litt vatn.",
      formulaWater: "vatn (kg)",
      formulaCement: "sement (kg)",
    },
    fill: {
      heading: "1. Fyll blandekaret",
      tallyHeading: "2. Kva er i karet no?",
      startHintBefore: "Karet inneheld ",
      startHintAmount: (liters) => `${liters} liter vatn`,
      startHintAfter: " frå før.",
      bucketLabel: "Bøtte med vatn",
      bucketDelta: "+10 liter",
      bucketAria: "Bøtte med vatn. Fyll på i blandekaret med ti liter",
      measureLabel: "Litermål med vatn",
      measureDelta: "+1 liter",
      measureAria: "Litermål med vatn. Fyll på i blandekaret med éin liter",
      sackLabel: "Sekk med sement",
      sackDelta: "+20 kg",
      sackAria: "Sekk med sement. Fyll på i blandekaret med tjue kilo sement",
      waterInTub: (water) => `Det er no ${water} liter vatn i blandekaret.`,
      cementInTub: (cement, sacks, sackLabel) =>
        `Det er no ${cement} kilo sement, ${sacks} ${sackLabel}, i blandekaret.`,
      ingredientsAriaLabel: "Ingrediensar",
      waterLabel: "Vatn",
      cementLabel: "Sement",
      aggregateLabel: "Tilslag (stein og sand)",
      mixButton: "Bland!",
      retryButton: "Prøv igjen",
      emptyTubButton: "Tøm karet",
    },
    result: {
      heading: "3. Sjå resultatet",
      tubAriaLabel: "Blandekar",
      emptyTubText: "Tomt kar – start å fylle!",
      mixingStatus: "Blandar …",
      screenReaderExplanation:
        "Betong med v/c-tal under 0,4 har svært høg styrke, men er krevjande å støype. Betong med v/c-tal over 0,7 har låg styrke og dårleg haldbarheit, men er lett å støype.",
      feedback: {
        dry: {
          title: "Blandingsforholdet du har foreslått, er ikkje optimalt",
          text: "For lite vatn: Ikkje all sementen blir utnytta sidan han ikkje har nok vatn å reagere med.",
          variant: "warning",
        },
        ok: {
          title: "Blandingsforholdet du har foreslått, er ok",
          text: "Godt jobba! v/c-talet ligg mellom 0,4 og 0,7.",
          variant: "success",
        },
        wet: {
          title: "Blandingsforholdet du har foreslått, er ikkje optimalt",
          text: "Redusert betongkvalitet, men betongen blir lettare å jobbe med fordi han blir meir flytande.",
          variant: "warning",
        },
      },
      streak: (count, word) =>
        count === 1 ? `Du har blanda ${count} ${word}.` : `Du har blanda ${count} ${word} på rad.`,
    },
    announcement: {
      waterFilled: (added, total) =>
        `Du har fylt på med ${added} liter vatn. Det er no ${total} liter vatn i blandekaret.`,
      waterFull: (total) =>
        `Blandekaret har allereie maks mengd vatn. Det er no ${total} liter vatn i blandekaret.`,
      cementFilled: (added, total, sacks, sackLabel) =>
        `Du har fylt på med ${added} kilo sement. Det er no ${total} kilo sement, ${sacks} ${sackLabel}, i blandekaret.`,
      cementFull: (total, sacks, sackLabel) =>
        `Blandekaret har allereie maks mengd sement. Det er no ${total} kilo sement, ${sacks} ${sackLabel}, i blandekaret.`,
      tubEmptied: (water) => `Karet er tømt. Det er no ${water} liter vatn i blandekaret.`,
    },
    view: {
      newTab: "Opne i ny fane",
      fullscreen: "Opne i fullskjerm",
      exitFullscreen: "Gå ut av fullskjerm",
    },
    about: {
      buttonAria: "Vis informasjon om opphavsrett",
      heading: "Opphavsrett",
      text: "Tekst og design: CC BY-SA 4.0 Johannes Nag.",
      code: "Kildekode: GPL-3.0.",
      close: "Lukk",
    },
    notFound: {
      heading: "Sida blei ikkje funnen",
      description: "Sida du leitar etter finst ikkje eller har vorte flytta.",
      home: "Gå til framsida",
    },
    error: {
      title: "Sida kunne ikkje lastast",
      description: "Noko gjekk gale hos oss. Du kan prøve på nytt eller gå til framsida.",
      retry: "Prøv igjen",
      home: "Gå til framsida",
    },
  },
};

export function getCopy(locale: Locale): AppCopy {
  return COPY[locale];
}
