import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MixTrainer } from "@/components/MixTrainer";

const selfDescriptor = Object.getOwnPropertyDescriptor(window, "self");

afterEach(() => {
  if (selfDescriptor) Object.defineProperty(window, "self", selfDescriptor);
  vi.restoreAllMocks();
});

describe("visningsknapp", () => {
  it.each([
    ["nb", "Åpne i ny fane"],
    ["nn", "Opne i ny fane"],
  ] as const)("åpner samme adresse fra iframe på %s", (locale, label) => {
    Object.defineProperty(window, "self", { configurable: true, value: {} });
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    window.history.replaceState(null, "", `/?lang=${locale}`);
    render(<MixTrainer locale={locale} />);
    fireEvent.click(screen.getByRole("button", { name: label }));
    expect(open).toHaveBeenCalledWith(window.location.href, "_blank", "noopener");
    expect(new URL(window.location.href).searchParams.get("lang")).toBe(locale);
    expect(screen.getAllByRole("button").at(-1)).toHaveAccessibleName(
      "Vis informasjon om opphavsrett",
    );
  });

  it("tilbyr fullskjerm utenfor iframe som i Bananfluer", () => {
    Object.defineProperty(document, "fullscreenElement", { configurable: true, value: null });
    const requestFullscreen = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(document.documentElement, "requestFullscreen", {
      configurable: true,
      value: requestFullscreen,
    });
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<MixTrainer locale="nb" />);
    fireEvent.click(screen.getByRole("button", { name: "Åpne i fullskjerm" }));
    expect(requestFullscreen).toHaveBeenCalledOnce();
    expect(open).not.toHaveBeenCalled();
  });
});
