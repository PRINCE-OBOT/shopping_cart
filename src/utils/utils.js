import shopItemImg from "../assets/imgs/hero_page_image.jpg";

export const setId = (lists) => {
  return lists.map((list) => {
    list.id = crypto.randomUUID();
    return list;
  });
};

export const productData = [
  {
    title: "Wonderful",
    price: 45,
    image: shopItemImg
  },
  {
    title: "Great",
    price: 34,
    image: shopItemImg
  }
];

export const addOtherProductProperty = (products) => {
  return products.map((data) => {
    return {
      ...data,
      id: crypto.randomUUID(),
      addedItemCount: 1,
      isAddedItemCountClick: false,
      isItemAddedToCart: false
    };
  });
};

export function getUpdatedInputValue(e) {
  return e.target.value;
}

export const getId = (e, attr = "data-shop-item-id") => {
  const target = e.target;
  const elemWithShopItemId = target.closest(`[${attr}]`);
  if (!elemWithShopItemId) return;
  return elemWithShopItemId.getAttribute(attr);
};

export function decrementAddedItemCount(addedItemCount) {
  return addedItemCount === 1 ? addedItemCount : addedItemCount - 1;
}

export function toggleIsAddedItemCount(isAddedItemCountClick) {
  return !isAddedItemCountClick;
}

export function incrementAddedItemCount(addedItemCount) {
  return addedItemCount + 1;
}

export function addItemToCart(isItemAddedToCart) {
  return isItemAddedToCart ? false : true;
}

export function updateItem(id, items, cb, key = "addedItemCount") {
  return items.map((item) => {
    if (item.id === id) {
      return { ...item, [key]: cb(item[key]) };
    }
    return item;
  });
}

export function updatedInputValue(e) {
  let updatedValue = getUpdatedInputValue(e).trim("");

  return function modifyAddedItemCount(addedItemCount) {
    if (updatedValue === "") return 1;
    if (updatedValue.match(/^0+$/)) return addedItemCount;

    const noStartWithZeroPattern = /^0+([1-9])/g;
    if (updatedValue.match(noStartWithZeroPattern)) {
      updatedValue = updatedValue.replace(noStartWithZeroPattern, "$1");
    }

    const parseUpdatedValue = parseInt(updatedValue);

    if (Number.isNaN(parseUpdatedValue)) return addedItemCount;
    return parseUpdatedValue;
  };
}

export const fetchData = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: Status ${response.status}`);
  }

  return response.json();
};
