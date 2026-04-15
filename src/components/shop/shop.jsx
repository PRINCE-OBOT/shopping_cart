import styles from "./shop.module.css";

import {
  addItemToCart,
  decrementAddedItemCount,
  getId,
  incrementAddedItemCount,
  setId,
  updatedInputValue,
  updateItem
} from "../../utils/utils";
import { Button } from "../button/button";
import { useState } from "react";

const currencySymbol = "$";

const shopItemList = setId([
  {
    title: "Versace",
    addedItemCount: 0,
    amt: 40,
    isItemAddedToCart: false,
    desc: "For the taste of time"
  },
  {
    title: "Gucci",
    addedItemCount: 0,
    amt: 90,
    isItemAddedToCart: false,
    desc: "hour"
  }
]);

export default function Shop() {
  const [shopItem, setShopItem] = useState(shopItemList);

  function handleModifyAddedItemCount(e) {
    // After updating the input value, `updatedInputValue` will return a callback `modifyAddedItem`
    // that will return the updated value to the shop item list
    const modifyAddedItemCount = updatedInputValue(e);
    setShopItem(updateItem(getId(e), shopItem, modifyAddedItemCount));
  }

  function handleDecrementAddedItemCount(e) {
    setShopItem(updateItem(getId(e), shopItem, decrementAddedItemCount));
  }

  function handleIncrementAddedItemCount(e) {
    setShopItem(updateItem(getId(e), shopItem, incrementAddedItemCount));
  }

  function handleAddToCart(e) {
    setShopItem(
      updateItem(getId(e), shopItem, addItemToCart, "isItemAddedToCart")
    );
  }

  return (
    <section data-testid="shop_page">
      <div className={styles.shop_hero_page}>
        <h2 className={styles.summer}>Summer</h2>
        <h2 className={styles.collection}>The year collection</h2>
      </div>
      <div>
        <div className={styles.shop_item_wrapper}>
          {shopItem.map(
            ({ id, title, amt, addedItemCount, isItemAddedToCart }, index) => (
              <li key={id} data-shop-item-id={id} className={styles.shop_item}>
                <div className={styles.shop_item_img_wrapper}>{title}</div>
                <div className={styles.shop_item_info_wrapper}>
                  <p className={styles.shop_item_title}>{title}</p>
                  <p className={styles.shop_item_amt}>
                    {currencySymbol}
                    {amt}
                  </p>
                </div>
                <div className={styles.shop_item_action_wrapper}>
                  <button
                    data-testid={`decrement_add_item_${index}`}
                    onClick={handleDecrementAddedItemCount}
                  >
                    -
                  </button>
                  <input
                    type="text"
                    value={addedItemCount}
                    data-display-added-item
                    data-testid={`display_add_item_${index}`}
                    onChange={handleModifyAddedItemCount}
                  />
                  <button
                    data-testid={`increment_add_item_${index}`}
                    onClick={handleIncrementAddedItemCount}
                  >
                    +
                  </button>
                  <button
                    data-testid={`add_to_cart_${index}`}
                    onClick={handleAddToCart}
                  >
                    {isItemAddedToCart ? "Remove from" : "Add to"} Cart
                  </button>
                </div>
              </li>
            )
          )}
        </div>
      </div>
    </section>
  );
}
