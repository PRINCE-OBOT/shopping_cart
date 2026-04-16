import styles from "./shop.module.css";

import { useEffect, useState } from "react";
import {
  addItemToCart,
  addOtherProperty,
  decrementAddedItemCount,
  fetchData,
  getId,
  incrementAddedItemCount,
  updatedInputValue,
  updateItem
} from "../../utils/utils";

const currencySymbol = "$";


export default function Shop() {
  const [shopItem, setShopItem] = useState([]);

  useEffect(() => {
    fetchData("https://fakestoreapi.com/products?limit=3")
      .then((productData) => {
        setShopItem(addOtherProperty(productData));
      })
      .catch((error) => {
        console.error("Error fetching product data:", error);
      });
  }, []);

  const handleModifyAddedItemCount = (
    e,
    modifierCallback,
    key = "addedItemCount"
  ) => {
    setShopItem(updateItem(getId(e), shopItem, modifierCallback, key));
  };

  return (
    <section data-testid="shop_page">
      <div className={styles.shop_hero_page}>
        <h2 className={styles.summer}>Summer</h2>
        <h2 className={styles.collection}>The year collection</h2>
      </div>
      <div>
        <div className={styles.shop_item_wrapper}>
          {shopItem.length ? (
            shopItem.map(
              (
                { id, title, price, addedItemCount, image, isItemAddedToCart },
                index
              ) => (
                <li
                  key={id}
                  data-shop-item-id={id}
                  className={styles.shop_item}
                >
                  <div className={styles.shop_item_img_wrapper}>
                    <img
                      className={styles.shop_item_img}
                      src={image}
                      alt={title}
                    />
                  </div>
                  <div className={styles.shop_item_info_wrapper}>
                    <p className={styles.shop_item_title}>{title}</p>
                    <p className={styles.shop_item_amt}>
                      {currencySymbol}
                      {price}
                    </p>
                  </div>
                  <div className={styles.shop_item_action_wrapper}>
                    <button
                      data-testid={`decrement_add_item_${index}`}
                      onClick={(e) =>
                        handleModifyAddedItemCount(e, decrementAddedItemCount)
                      }
                    >
                      -
                    </button>
                    <input
                      type="text"
                      className={styles.display_added_item_input}
                      value={addedItemCount}
                      data-display-added-item
                      data-testid={`display_add_item_${index}`}
                      onChange={(e) => {
                        // After updating the input value, `updatedInputValue` will return a callback `modifyAddedItem`
                        // that will return the updated value to the shop item list
                        const modifyAddedItemCount = updatedInputValue(e);
                        handleModifyAddedItemCount(e, modifyAddedItemCount);
                      }}
                    />
                    <button
                      data-testid={`increment_add_item_${index}`}
                      onClick={(e) =>
                        handleModifyAddedItemCount(e, incrementAddedItemCount)
                      }
                    >
                      +
                    </button>
                    <button
                    className={styles.add_to_cart_btn}
                      data-testid={`add_to_cart_${index}`}
                      onClick={(e) => {
                        handleModifyAddedItemCount(
                          e,
                          addItemToCart,
                          "isItemAddedToCart"
                        );
                      }}
                    >
                      {isItemAddedToCart ? "Remove from" : "Add to"} Cart
                    </button>
                  </div>
                </li>
              )
            )
          ) : (
            <div>Loading</div>
          )}
        </div>
      </div>
    </section>
  );
}
