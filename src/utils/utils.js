export const setId = (lists) => {
  return lists.map((list) => {
    list.id = crypto.randomUUID();
    return list;
  });
};

export function getUpdatedInputValue(e) {
  return e.target.value;
}