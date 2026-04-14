import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";

import routes from "../routes";
import App from "../App";
import { getId } from "../utils/utils";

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

describe("Decrement added item count", () => {
  it("Should not be less than 0", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = getByTestId("display_add_item_0");
    const btnDecrement = getByTestId("decrement_add_item_0");
    await userEvent.click(btnDecrement);

    expect(input.value).toBe("0");
  });

  it("Should decrement", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = getByTestId("display_add_item_0");
    await userEvent.type(input, "4");
    const btnDecrement = getByTestId("decrement_add_item_0");
    await userEvent.click(btnDecrement);

    expect(input.value).toBe("3");
  });
});

describe("Increment added item count", () => {
  it("Should increment", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = getByTestId("display_add_item_0");
    await userEvent.type(input, "4");
    const btnDecrement = getByTestId("increment_add_item_0");
    await userEvent.click(btnDecrement);

    expect(input.value).toBe("5");
  });
});

describe("Add item to cart", () => {
  it("Toggle add item to cart", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const addToCart = getByTestId("add_to_cart_0");
    await userEvent.click(addToCart);

    expect(addToCart.textContent).toBe("Remove from Cart");
  });
  
  it("Toggle remove item from cart", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { getByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const addToCart = getByTestId("add_to_cart_0");
    await userEvent.click(addToCart);
    await userEvent.click(addToCart);

    expect(addToCart.textContent).toBe("Add to Cart");
  });
});
