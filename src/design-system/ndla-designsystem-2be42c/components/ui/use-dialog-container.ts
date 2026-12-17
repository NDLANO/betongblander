import { useEffect, useState } from "react";

/** Keep portals inside the fullscreen element; an explicit container wins. */
export function useDialogContainer(container?: HTMLElement | null) {
  const [fullscreen, setFullscreen] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const update = () =>
      setFullscreen(
        document.fullscreenElement instanceof HTMLElement ? document.fullscreenElement : null,
      );
    update();
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  return container ?? fullscreen;
}
