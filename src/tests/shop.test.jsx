import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

import routes from "../routes";
import App from "../App";

describe("Validate modifying added item count using input", () => {
  it("Accept only number", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = getByTestId("display_add_item_0");
    await userEvent.type(input, "g4g");

    expect(input.value).toBe("4");
  });

  it("No preceding 0 in add item count onPaste", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = getByTestId("display_add_item_0");
    await input.focus();
    await userEvent.paste("009");

    expect(input.value).toBe("9");
  });

  it("No preceding 0 in add item count onType", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = getByTestId("display_add_item_0");
    await userEvent.type(input, "009");

    expect(input.value).toBe("9");
  });
});
