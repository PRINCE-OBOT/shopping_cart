import styles from "./shop.module.css";

import {
  decrementAddedItem,
  getId,
  getUpdatedInputValue,
  incrementAddedItem,
  setId,
  updatedInputValue,
  updateItemWithId
} from "../../utils/utils";
import { Button } from "../button/button";
import { useState } from "react";

const currencySymbol = "$";

const shopItemList = setId([
  {
    title: "Versace",
    addedItem: 0,
    amt: 40,
    desc: "For the taste of time"
  },
  {
    title: "Gucci",
    addedItem: 0,
    amt: 90,
    desc: "hour"
  }
]);



export default function Shop() {
  const [shopItem, setShopItem] = useState(shopItemList);

  function handleModifyAddedItem(e) {
    // After updating the input value, `updatedInputValue` will return a callback `modifyAddedItem`
    // that will return the updated value to the shop item list
    const modifyAddedItem = updatedInputValue(e);
    setShopItem(updateItemWithId(getId(e), shopItem, modifyAddedItem));
  }

  function handleDecrementAddedItem(e) {
    setShopItem(updateItemWithId(getId(e), shopItem, decrementAddedItem));
  }

  function handleIncrementAddedItem(e) {
    setShopItem(updateItemWithId(getId(e), shopItem, incrementAddedItem));
  }

  return (
    <section data-testid="shop_page">
      <div className={styles.shop_hero_page}>Top</div>
      <div>
        <div className={styles.shop_item_wrapper}>
          {shopItem.map(({ id, title, amt, addedItem }) => (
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
                <button onClick={handleDecrementAddedItem}>-</button>
                <input
                  type="number"
                  value={addedItem}
                  data-display-added-item
                  onChange={handleModifyAddedItem}
                />
                <button onClick={handleIncrementAddedItem}>+</button>
                <button onClick={() => ""}>Add to Cart</button>
              </div>
            </li>
          ))}
        </div>
      </div>
    </section>
  );
}
