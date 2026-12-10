import { useEffect } from "react";

export const PRESENTATION_BASE_WIDTH = 708;
export const PRESENTATION_BASE_HEIGHT = 486;

// Skaler etter den begrensende aksen slik at både innhold og footer får plass.
export function presentationScale(width: number, height: number, fullscreen: boolean) {
  if (!fullscreen) return 1;
  return Math.max(
    1,
    Math.min(width / PRESENTATION_BASE_WIDTH, height / PRESENTATION_BASE_HEIGHT),
  );
}

// Hele komposisjonen zoomes, ikke bare typografien. Dermed beholdes proporsjonene
// fra den innbygde visningen på 708 × 486 px også på store og ultrabrede skjermer.
export function usePresentationMode() {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const fullscreen = document.fullscreenElement !== null;
      if (fullscreen) {
        root.dataset["presentation"] = "";
        root.style.setProperty(
          "--presentation-scale",
          String(presentationScale(root.clientWidth, root.clientHeight, true)),
        );
      } else {
        delete root.dataset["presentation"];
        root.style.removeProperty("--presentation-scale");
      }
    };

    update();
    window.addEventListener("resize", update);
    document.addEventListener("fullscreenchange", update);
    return () => {
      window.removeEventListener("resize", update);
      document.removeEventListener("fullscreenchange", update);
      delete root.dataset["presentation"];
      root.style.removeProperty("--presentation-scale");
    };
  }, []);
}
