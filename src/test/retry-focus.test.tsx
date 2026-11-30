import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("fokus etter tømming av karet", () => {
  it("flytter fokus til første overskrift når brukeren velger Prøv igjen", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await router.load();
    render(<RouterProvider router={router} />);

    const sackButton = await screen.findByRole("button", { name: /Sekk med sement/ });
    fireEvent.click(sackButton);
    fireEvent.click(screen.getByRole("button", { name: "Bland!" }));

    const retryButton = await screen.findByRole(
      "button",
      { name: "Prøv igjen" },
      { timeout: 3000 },
    );
    fireEvent.click(retryButton);

    expect(screen.getByRole("heading", { level: 2, name: "1. Fyll blandekaret" })).toHaveFocus();
  });

  it("flytter fokus til første overskrift når brukeren velger Tøm karet", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await router.load();
    render(<RouterProvider router={router} />);

    const sackButton = await screen.findByRole("button", { name: /Sekk med sement/ });
    fireEvent.click(sackButton);

    fireEvent.click(screen.getByRole("button", { name: "Tøm karet" }));

    expect(screen.getByRole("heading", { level: 2, name: "1. Fyll blandekaret" })).toHaveFocus();
  });
});
