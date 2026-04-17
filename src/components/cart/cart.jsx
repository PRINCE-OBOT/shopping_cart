import { Empty } from "../Empty/Empty";
import { ShopItem } from "../ShopItem/ShopItem";
import styles from "./Cart.module.css";

import { useOutletContext } from "react-router";

export default function Cart() {
  const { shopItem, handleModifyAddedItemCount } = useOutletContext();

  const shopItemInCart = shopItem.filter((item) => item.isItemAddedToCart);

  return (
    <section data-testid="cart_page">
      <h1 className={styles.cart_heading}>YOUR CART</h1>
      <div className={styles.cart_item_wrapper} data-testid="cart_item_wrapper">
        {shopItemInCart.length ? (
          shopItemInCart.map(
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
                key={id}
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
          <Empty text="cart" />
        )}
      </div>
    </section>
  );
}
