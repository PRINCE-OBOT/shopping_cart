import shopItemImg from "../assets/imgs/hero_page_image.jpg";

import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../routes";
import App from "../App";

import { addOtherProperty } from "../utils/utils";

const productData = [
  {
    title: "Wonderful",
    price: 45,
    image: shopItemImg
  },
  {
    title: "Great",
    price: 34,
    image: shopItemImg
  }
];

beforeEach(async () => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => addOtherProperty(productData)
    })
  );

  const router = createMemoryRouter(routes, {
    initialEntries: ["/shop"]
  });
  render(
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  );

  const displayAddItem = await screen.findByTestId("display_add_item_0");
  await userEvent.click(displayAddItem);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Validate modifying added item count using input", () => {
  it("Accept only number", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await userEvent.type(inputAddItemCount, "g4g");

    expect(inputAddItemCount.value).toBe("4");
  });

  it.skip("Ignore punctuation characters e.g ,", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    // How to simulate character at the start of the input value?
    // Currently whether the cursor is moved to the start of the input
    // when userEvent types, it still start from the end of the input value
    // thus not properly simulating the value type start from the beginning
    await userEvent.type(inputAddItemCount, "4");
    await userEvent.keyboard("{Home}");
    await userEvent.type(inputAddItemCount, ",");

    expect(inputAddItemCount.value).toBe(NaN);
  });

  it("No preceding 0 in add item count onPaste", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await inputAddItemCount.focus();
    await userEvent.paste("009");

    expect(inputAddItemCount.value).toBe("9");
  });

  it("No preceding 0 in add item count onType", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await userEvent.type(inputAddItemCount, "009");

    expect(inputAddItemCount.value).toBe("9");
  });

  it("Removing the last digit should return 0", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await userEvent.type(inputAddItemCount, "9");
    await userEvent.keyboard("{Backspace}");

    expect(inputAddItemCount.value).toBe("0")
  });
});

describe("Decrement added item count", () => {
  it("Should decrement", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await userEvent.type(inputAddItemCount, "4");
    const btnDecrement = await screen.findByTestId("decrement_add_item_0");
    await userEvent.click(btnDecrement);
    const displayAddItemCount = await screen.findByTestId("display_add_item_0");

    expect(displayAddItemCount.textContent).toBe("3");
  });

  it("Should not be less than 0", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    const btnDecrement = await screen.findByTestId("decrement_add_item_0");
    await userEvent.click(btnDecrement);

    expect(inputAddItemCount.value).toBe("0");
  });
});

describe("Increment added item count", () => {
  it("Should increment", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await userEvent.type(inputAddItemCount, "4");
    const btnIncrement = await screen.findByTestId("increment_add_item_0");
    await userEvent.click(btnIncrement);
    const displayAddItemCount = await screen.findByTestId("display_add_item_0");

    expect(displayAddItemCount.textContent).toBe("5");
  });
});

describe("Add item to cart", () => {
  it("Toggle add item to cart", async () => {
    const addToCart = await screen.findByTestId("add_to_cart_0");
    await userEvent.click(addToCart);

    expect(addToCart.textContent).toBe("Remove from Cart");
  });

  it("Toggle remove item from cart", async () => {
    const addToCart = await screen.findByTestId("add_to_cart_0");
    await userEvent.click(addToCart);
    await userEvent.click(addToCart);

    expect(addToCart.textContent).toBe("Add to Cart");
  });
});

describe("Toggle addItemCount element", () => {
  it("Toggle inputAddItemCount to show", async () => {
    const inputAddItem = await screen.findByTestId("input_add_item_0");

    expect(inputAddItem).toBeInTheDocument();
  });

  it("Toggle displayAddItemCount to show", async () => {
    const inputAddItemCount = await screen.findByTestId("input_add_item_0");
    await fireEvent.blur(inputAddItemCount);
    const displayAddItemCount = await screen.findByTestId("display_add_item_0");

    expect(displayAddItemCount).toBeInTheDocument();
  });
});
