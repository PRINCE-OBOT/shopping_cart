import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

import routes from "../routes";
import App from "../App";

describe("Header Navigation", () => {
  it("Hero page should display as root page", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"]
    });

    render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const heroPage = screen.getByTestId("hero_page");

    expect(heroPage).toBeInTheDocument();
  });

  it("Display Hero page when logo is clicked", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });

    render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const logo = screen.getByTestId("logo");

    await userEvent.click(logo);

    const heroPage = screen.getByTestId("hero_page");
    expect(heroPage).toBeInTheDocument();
  });

  it("Display Shop Page when shop is clicked", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"]
    });

    render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const shopBtn = screen.getByRole("link", { name: "Shop" });

    await userEvent.click(shopBtn);

    const shopPage = screen.getByTestId("shop_page");
    expect(shopPage).toBeInTheDocument();
  });

  it("Display Cart Page when cart is clicked", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"]
    });

    render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const cart = screen.getByRole("link", { name: "Cart" });

    await userEvent.click(cart);

    const cartPage = screen.getByTestId("cart_page");
    expect(cartPage).toBeInTheDocument();
  });
});
