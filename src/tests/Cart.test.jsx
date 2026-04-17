import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryRouter, data, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../routes";
import App from "../App";
import { useOutletContext } from "react-router";
import { addOtherProductProperty, productData } from "../utils/utils";

vi.mock("react-router", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useOutletContext: vi.fn()
  };
});

function customRender() {
  const router = createMemoryRouter(routes, {
    initialEntries: ["/cart"]
  });

  render(
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Shop item in cart", () => {
  it("Cart should contain 2 shop item", async () => {
    useOutletContext.mockReturnValue({
      shopItem: addOtherProductProperty(productData).map((data) => {
        return { ...data, isItemAddedToCart: true };
      })
    });

    customRender();

    const cartItemWrapper = screen.getByTestId("cart_item_wrapper");

    expect(cartItemWrapper.children.length).toBe(2);
  });

  it("Should display empty cart when cart is empty", async () => {
    useOutletContext.mockReturnValue({
      shopItem: addOtherProductProperty([])
    });

    customRender();

    const emptyCart = screen.getByText("Your cart is empty");
    expect(emptyCart).toBeInTheDocument();
  });
});
