import styles from "./shop.module.css";

import { Minus, House, Plus, LoaderCircle } from "lucide-react";

import { useEffect, useState } from "react";
import {
  addItemToCart,
  addOtherProperty,
  decrementAddedItemCount,
  fetchData,
  getId,
  incrementAddedItemCount,
  toggleIsAddedItemCount,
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

  function handleIsDisplayAddedItemCountClick() {
    setIsDisplayAddedItemCountClick((prev) => !prev);
  }

  const focusInputRef = (input) => {
    if (input) input.focus();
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
                {
                  id,
                  title,
                  price,
                  addedItemCount,
                  image,
                  isItemAddedToCart,
                  isAddedItemCountClick
                },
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
                    <p className={styles.shop_item_price}>
                      {currencySymbol}
                      {price}
                    </p>
                  </div>
                  <div className={styles.shop_item_action_wrapper}>
                    <div className={styles.inc_and_dec_wrapper}>
                      <button
                        data-testid={`decrement_add_item_${index}`}
                        onClick={(e) =>
                          handleModifyAddedItemCount(e, decrementAddedItemCount)
                        }
                      >
                        <Minus stroke="black" />
                      </button>
                      {isAddedItemCountClick ? (
                        <input
                          type="text"
                          className={styles.inp_added_item_count}
                          value={addedItemCount}
                          data-display-added-item
                          ref={focusInputRef}
                          data-testid={`input_add_item_${index}`}
                          onChange={(e) => {
                            // After updating the input value, `updatedInputValue` will return a callback `modifyAddedItem`
                            // that will return the updated value to the shop item list
                            const modifyAddedItemCount = updatedInputValue(e);
                            handleModifyAddedItemCount(e, modifyAddedItemCount);
                          }}
                          onBlur={(e) => {
                            handleModifyAddedItemCount(
                              e,
                              toggleIsAddedItemCount,
                              "isAddedItemCountClick"
                            );
                          }}
                        />
                      ) : (
                        <p
                          className={styles.display_added_item_count}
                          data-testid={`display_add_item_${index}`}
                          onClick={(e) => {
                            handleModifyAddedItemCount(
                              e,
                              toggleIsAddedItemCount,
                              "isAddedItemCountClick"
                            );
                          }}
                        >
                          {addedItemCount}
                        </p>
                      )}

                      <button
                        data-testid={`increment_add_item_${index}`}
                        onClick={(e) =>
                          handleModifyAddedItemCount(e, incrementAddedItemCount)
                        }
                      >
                        <Plus stroke="black" />
                      </button>
                    </div>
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
            <div className={styles.loading_shop_item_wrapper}>

              <svg
                width="48"
                height="48"
                viewBox="0 0 50 50"
                xmlns="http://www.w3.org/2000/svg"
                class="loading-address-data hide"
                data-loading-address-data="icon"
              >
                <circle
                  cx="25"
                  cy="25"
                  r="20"
                  fill="none"
                  stroke="var(--pri-accent"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="90 60"
                  class="circle"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 25 25"
                    to="360 25 25"
                    dur="500ms"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
              Loading Shop item...
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
