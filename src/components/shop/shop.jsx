import styles from "./shop.module.css";

import {  LoaderCircle } from "lucide-react";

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
import { useOutletContext } from "react-router";
import { ShopItem } from "../ShopItem/ShopItem";



export default function Shop() {
  const { shopItem, setShopItem } = useOutletContext();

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

  function onDisplayItemCountClick() {
    setIsDisplayAddedItemCountClick((prev) => !prev);
  }

  return (
    <section data-testid="shop_page">
      <div className={styles.shop_hero_page}>
        <h2 className={styles.summer}>Summer</h2>
        <h2 className={styles.collection}>The year collection</h2>
      </div>
      <div>
        <h1 className={styles.shop_item_heading}>Shop Item</h1>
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
                <ShopItem
                  id={id}
                  title={title}
                  price={price}
                  addedItemCount={addedItemCount}
                  image={image}
                  isItemAddedToCart={isItemAddedToCart}
                  isAddedItemCountClick={isAddedItemCountClick}
                  handleModifyAddedItemCount={handleModifyAddedItemCount}
                  index={index}
                />
              )
            )
          ) : (
            <div className={styles.loading_shop_item_wrapper}>
              <svg
                width="48"
                height="48"
                viewBox="0 0 50 50"
                xmlns="http://www.w3.org/2000/svg"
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
