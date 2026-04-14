import styles from "./shop.module.css";

import {
  decrementAddedItemCount,
  getId,
  getUpdatedInputValue,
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
    desc: "For the taste of time"
  },
  {
    title: "Gucci",
    addedItemCount: 0,
    amt: 90,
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

  return (
    <section data-testid="shop_page">
      <div className={styles.shop_hero_page}>Top</div>
      <div>
        <div className={styles.shop_item_wrapper}>
          {shopItem.map(({ id, title, amt, addedItemCount }, index) => (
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
                <button data-testid={`add_to_cart${index}`} onClick={() => ""}>
                  Add to Cart
                </button>
              </div>
            </li>
          ))}
        </div>
      </div>
    </section>
  );
}
