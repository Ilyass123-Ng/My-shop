// Action types
export const SET_CATEGORY = 'SET_CATEGORY';
export const SET_MIN_PRICE = 'SET_MIN_PRICE';

// Action creators
export function setCategory(category) {
  return {
    type: SET_CATEGORY,
    payload: category,
  };
}

export function setMinPrice(minPrice) {
  return {
    type: SET_MIN_PRICE,
    payload: minPrice,
  };
}
