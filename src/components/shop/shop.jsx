import styles from "./shop.module.css";

import { getUpdatedInputValue, setId } from "../../utils/utils";
import { Button } from "../button/button";
import { useState } from "react";

const currencySymbol = "$";

const shopItemList = setId([
  {
    title: "Versace",
    desc: "For the taste of time",
    amt: 40
  },
  {
    title: "Gucci",
    desc: "hour",
    amt: 90
  }
]);

export default function Shop() {
  const [inputValue, setInputValue] = useState("");

  function handleOnInputChange(e) {
    let updateValue = getUpdatedInputValue(e);

    const noStartWithZeroPattern = /^0([0-9])/g;
    if (updateValue.match(noStartWithZeroPattern)) {
      updateValue = updateValue.replace(noStartWithZeroPattern, "$1");
    }

    setInputValue(updateValue);
  }

  return (
    <section data-testid="shop_page">
      <div className={styles.shop_hero_page}>Top</div>
      <div>
        <div className={styles.shop_item_wrapper}>
          {shopItemList.map(({ id, title, amt }) => (
            <li key={id} className={styles.shop_item}>
              <div className={styles.shop_item_img_wrapper}>{title}</div>
              <div className={styles.shop_item_info_wrapper}>
                <p className={styles.shop_item_title}>{title}</p>
                <p className={styles.shop_item_amt}>
                  {currencySymbol}
                  {amt}
                </p>
              </div>
              <div className={styles.shop_item_action_wrapper}>
                <Button text="-"></Button>
                <input
                  type="number"
                  value={inputValue}
                  onChange={handleOnInputChange}
                />
                <Button text="+"></Button>
                <Button text="Add to Cart"></Button>
              </div>
            </li>
          ))}
        </div>
      </div>
    </section>
  );
}
