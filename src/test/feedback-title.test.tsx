import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// The visible sentence: drop the sr-only reading words MathText inserts.
function visibleText(node: Element) {
  const clone = node.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(".sr-only").forEach((el) => el.remove());
  return clone.textContent ?? "";
}

async function feedbackTitle(entry: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [entry] }),
  });
  await router.load();
  const { container } = render(<RouterProvider router={router} />);

  fireEvent.click(await screen.findByRole("button", { name: /Sekk med sement/ }));
  fireEvent.click(screen.getByRole("button", { name: "Bland!" }));
  await screen.findByRole("button", { name: "Prøv igjen" }, { timeout: 3000 });

  const title = container.querySelector(".feedback__title");
  expect(title).not.toBeNull();
  return visibleText(title as Element);
}

describe("punktum etter v/c-tallet i tilbakemeldinga", () => {
  it("bokmål: tittelen starter med Blandingsforholdet og slutter med punktum etter v/c-tallet", async () => {
    const title = await feedbackTitle("/");
    expect(title).toMatch(
      /^Blandingsforholdet du har foreslått, er (ok|ikke optimalt) \(v\/c = \d,\d{2}\)\.$/,
    );
  });

  it("nynorsk: tittelen starter med Blandingsforholdet og slutter med punktum etter v/c-talet", async () => {
    const title = await feedbackTitle("/?lang=nn");
    expect(title).toMatch(
      /^Blandingsforholdet du har føreslått, er (ok|ikkje optimalt) \(v\/c = \d,\d{2}\)\.$/,
    );
  });
});
