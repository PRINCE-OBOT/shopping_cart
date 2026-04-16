import shopItemImg from "../assets/imgs/hero_page_image.jpg";

import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../routes";
import App from "../App";

import { addOtherProperty, setId } from "../utils/utils";

const productData = [
  {
    title: "Wonderful",
    price: 45,
    image: shopItemImg    ,
  },    
  {
    title: "Great",
    price: 34,
    image: shopItemImg,
  }
];

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => addOtherProperty(productData)
    })
  );
});

afterEach(()=>{
  vi.restoreAllMocks()
})

describe("Validate modifying added item count using input", () => {
  it("Accept only number", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    await userEvent.type(input, "g4g");

    expect(input.value).toBe("4");
  });
  
  it.skip("Ignore punctuation characters", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    // How to simulate character at the start of the input value?
    // Currently whether the cursor is moved to the start of the input
    // when userEvent types it still start from the end of the input value
    await userEvent.type(input, "4");
    await userEvent.keyboard('{Home}')
    await userEvent.type(input, ",");
    
    expect(input.value).toBe(NaN);
  });

  it("No preceding 0 in add item count onPaste", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    await input.focus();
    await userEvent.paste("009");

    expect(input.value).toBe("9");
  });

  it("No preceding 0 in add item count onType", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    await userEvent.type(input, "009");

    expect(input.value).toBe("9");
  });
});

describe("Decrement added item count", () => {
  it("Should not be less than 0", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    const btnDecrement = await findByTestId("decrement_add_item_0");
    await userEvent.click(btnDecrement);

    expect(input.value).toBe("0");
  });

  it("Should decrement", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    await userEvent.type(input, "4");
    const btnDecrement = await findByTestId("decrement_add_item_0");
    await userEvent.click(btnDecrement);

    expect(input.value).toBe("3");
  });
});

describe("Increment added item count", () => {
  it("Should increment", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const input = await findByTestId("display_add_item_0");
    await userEvent.type(input, "4");
    const btnDecrement = await findByTestId("increment_add_item_0");
    await userEvent.click(btnDecrement);

    expect(input.value).toBe("5");
  });
});

describe("Add item to cart", () => {
  it("Toggle add item to cart", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const addToCart = await findByTestId("add_to_cart_0");
    await userEvent.click(addToCart);

    expect(addToCart.textContent).toBe("Remove from Cart");
  });

  it("Toggle remove item from cart", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop"]
    });
    const { findByTestId } = render(
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    );

    const addToCart = await findByTestId("add_to_cart_0");
    await userEvent.click(addToCart);
    await userEvent.click(addToCart);

    expect(addToCart.textContent).toBe("Add to Cart");
  });
});
