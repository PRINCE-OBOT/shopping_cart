export const setId = (lists) => {
  return lists.map((list) => {
    list.id = crypto.randomUUID();
    return list;
  });
};

export function getUpdatedInputValue(e) {
  return e.target.value;
}

export const getId = (e, attr = "data-shop-item-id") => {
  const target = e.target;
  const elemWithShotItemId = target.closest(`[${attr}]`);
  if (!elemWithShotItemId) return;
  return elemWithShotItemId.getAttribute(attr);
};

export function decrementAddedItemCount(addedItemCount) {
  return addedItemCount === 0 ? addedItemCount : addedItemCount - 1;
}

export function incrementAddedItemCount(addedItemCount) {
  return addedItemCount + 1;
}

export function updateItem(id, items, cb) {
  return items.map((item) => {
    if (item.id === id) {
      return { ...item, addedItemCount: cb(item.addedItemCount) };
    }
    return item;
  });
}

export function updatedInputValue(e) {
  let updatedValue = getUpdatedInputValue(e);

  return function modifyAddedItemCount() {
    const noStartWithZeroPattern = /^0([1-9])/g;
    if (updatedValue.match(noStartWithZeroPattern)) {
      updatedValue = updatedValue.replace(noStartWithZeroPattern, "$1");
    }

    return updatedValue === "" ? 0 : parseInt(updatedValue);
  };
}

