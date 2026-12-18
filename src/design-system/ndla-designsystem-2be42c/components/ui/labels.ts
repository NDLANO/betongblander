import { useSyncExternalStore } from "react";

/** Målformene NDLA krever. Bokmål er standard når dokumentet ikke sier noe annet. */
export type Maalform = "nb" | "nn";

// Like nøkler i begge målformer håndheves av typen og av en test.
// TODO(nn-språkvask): nynorsktekstene skal språkvaskes av et menneske.
export const labels = {
  nb: {
    openWindow: "Åpne i eget vindu",
    enterFullscreen: "Åpne i fullskjerm",
    exitFullscreen: "Gå ut av fullskjerm",
    closeDialog: "Lukk dialog",
  },
  nn: {
    openWindow: "Opne i eige vindauge",
    enterFullscreen: "Opne i fullskjerm",
    exitFullscreen: "Gå ut av fullskjerm",
    closeDialog: "Lukk dialog",
  },
} satisfies Record<Maalform, Record<string, string>>;

export type LabelKey = keyof (typeof labels)["nb"];

function readMaalform(): Maalform {
  return document.documentElement.lang.toLowerCase().startsWith("nn") ? "nn" : "nb";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

/** Følger `lang` på dokumentet, slik at standardtekster bytter målform sammen med appen. */
export function useMaalform(): Maalform {
  return useSyncExternalStore(subscribe, readMaalform, () => "nb");
}

export function useLabels(): Record<LabelKey, string> {
  return labels[useMaalform()];
}
