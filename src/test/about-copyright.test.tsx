import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MixTrainer } from "@/components/MixTrainer";
import { getCopy } from "@/lib/i18n";

describe("opphavsrettsknapp", () => {
  it("ligur helt sist i rekka av knappar", () => {
    render(<MixTrainer locale="nb" />);
    const about = screen.getByRole("button", { name: "Vis informasjon om opphavsrett" });
    expect(screen.getAllByRole("button").at(-1)).toBe(about);
  });

  it("viser opphavsrettinformasjon nar knappen blir klikka", async () => {
    render(<MixTrainer locale="nb" />);
    fireEvent.click(screen.getByRole("button", { name: "Vis informasjon om opphavsrett" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog.textContent).toContain("Tekst og design: CC BY-SA 4.0 Johannes Nag.");
    expect(dialog.textContent).toContain("Kildekode: GPL-3.0.");
  });

  it("har same opphavsretttekst på begge målformer", () => {
    for (const locale of ["nb", "nn"] as const) {
      const about = getCopy(locale).about;
      expect(about.text).toBe("Tekst og design: CC BY-SA 4.0 Johannes Nag.");
      expect(about.code).toBe("Kildekode: GPL-3.0.");
      expect(about.close).toBe("Lukk");
    }
  });

  it("lukker dialogen og returnerer fokus til opphavsrettsknappen", async () => {
    render(<MixTrainer locale="nb" />);
    const trigger = screen.getByRole("button", { name: "Vis informasjon om opphavsrett" });
    fireEvent.click(trigger);
    await screen.findByRole("dialog");
    fireEvent.click(screen.getByRole("button", { name: "Lukk" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
