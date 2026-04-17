import { useEffect, useRef, useState } from "react";
import {
  addItemToCart,
  decrementAddedItemCount,
  incrementAddedItemCount,
  toggleIsAddedItemCount,
  updatedInputValue
} from "../../utils/utils";
import styles from "./ShopItem.module.css";

import { Minus, Plus } from "lucide-react";

const currencySymbol = "$";

export function ShopItem({
  id,
  title,
  price,
  addedItemCount,
  image,
  isItemAddedToCart,
  isAddedItemCountClick,
  handleModifyAddedItemCount,
  index
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // comment this useEffect to pass all test, because it is not mocked yet
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const focusInputRef = (input) => {
    if (input) input.focus();
  };

  return (
    <li
      ref={ref}
      data-shop-item-id={id}
      className={`${styles.shop_item} ${styles[isVisible && "shop_item_visible"]}`}
    >
      <div className={styles.shop_item_img_wrapper}>
        <img className={styles.shop_item_img} src={image} alt={title} />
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
            handleModifyAddedItemCount(e, addItemToCart, "isItemAddedToCart");
          }}
        >
          {isItemAddedToCart ? "Remove from" : "Add to"} Cart
        </button>
      </div>
    </li>
  );
}
