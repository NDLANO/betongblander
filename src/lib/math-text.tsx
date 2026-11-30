import type { AppCopy } from "@/lib/i18n";

// Keep symbols visible, but expose ordinary words in the reading order.
// "v/c-tall" and "v/c-tallet" keep the slash on screen, but the screen reader
// gets the same word with the slash removed ("vc-tall"), because the hyphenated
// compound is read as one word and the slash would otherwise be spelled out.
const MATH_PARTS = /(v\/c-[a-zæøå]+|v\/c|\/|=|kg|KG|\bL\b)/g;

export function MathText({ children, math }: { children: string; math: AppCopy["math"] }) {
  return children.split(MATH_PARTS).map((part, index) => {
    const spoken = /^v\/c-[a-zæøå]+$/.test(part)
      ? part.replace("/", "")
      : part === "v/c"
        ? math.waterCementRatio
        : part === "/"
          ? math.divide
          : part === "="
            ? math.equals
            : part === "kg" || part === "KG"
              ? math.kilogram
              : part === "L"
                ? math.liter
                : undefined;
    if (!spoken) return part;
    return (
      <span key={index}>
        <span aria-hidden="true">{part}</span>
        <span className="sr-only">{spoken}</span>
      </span>
    );
  });
}
