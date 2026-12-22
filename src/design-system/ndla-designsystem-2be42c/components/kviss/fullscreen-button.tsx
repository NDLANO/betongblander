import { Maximize2, Minimize2, SquareArrowOutUpRight } from "lucide-react";
import { useEffect, useState, type Ref } from "react";

import { Button, type ButtonProps } from "@/design-system/ndla-designsystem-2be42c/components/ui/button";
import { useLabels } from "@/design-system/ndla-designsystem-2be42c/components/ui/labels";

export interface FullscreenButtonProps extends Omit<
  ButtonProps,
  "children" | "onClick" | "size" | "variant"
> {
  embeddedLabel?: string;
  fullscreenLabel?: string;
  exitLabel?: string;
  ref?: Ref<HTMLButtonElement>;
}

export function FullscreenButton({
  embeddedLabel,
  fullscreenLabel,
  exitLabel,
  type = "button",
  ...props
}: FullscreenButtonProps) {
  const text = useLabels();
  const [embedded, setEmbedded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const update = () => {
      setEmbedded(window.self !== window.top);
      setFullscreen(document.fullscreenElement !== null);
    };
    update();
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  // Standardtekstene følger dokumentets målform (nb/nn); egne etiketter overstyrer.
  const label = embedded
    ? (embeddedLabel ?? text.openWindow)
    : fullscreen
      ? (exitLabel ?? text.exitFullscreen)
      : (fullscreenLabel ?? text.enterFullscreen);
  const Icon = embedded ? SquareArrowOutUpRight : fullscreen ? Minimize2 : Maximize2;

  return (
    <Button
      type={type}
      variant="outline"
      size="icon"
      aria-label={label}
      title={label}
      onClick={() => {
        // Nettleseren kan ikke alltid gi en innbygd iframe fullskjerm direkte.
        // Åpne derfor samme visning i eget vindu først, med samme brukerklikk.
        if (window.self !== window.top) {
          window.open(window.location.href, "_blank", "noopener");
        } else if (!document.fullscreenElement) {
          void document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          void document.exitFullscreen?.().catch(() => {});
        }
      }}
      {...props}
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
