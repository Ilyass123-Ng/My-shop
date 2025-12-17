import { SET_CATEGORY, SET_MIN_PRICE } from './actions';

const initialState = {
  // full list of products (unchanged) — keep as 'items' per spec
  items: [
  {
    "id": 1,
    "name": "Laptop Pro 15",
    "category": "Informatique",
    "price": 1299.99,
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    "id": 2,
    "name": "Smartphone X",
    "category": "Téléphonie",
    "price": 899.99,
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    "id": 3,
    "name": "Casque Bluetooth",
    "category": "Accessoires",
    "price": 149.99,
    "image": "https://i.pinimg.com/736x/97/bf/e4/97bfe4d56621b6de041588b0dfb83555.jpg"
  },
  {
    "id": 4,
    "name": "Montre Connectée",
    "category": "Wearables",
    "price": 199.99,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    "id": 5,
    "name": "Clavier Mécanique",
    "category": "Périphériques",
    "price": 99.99,
    "image": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
  },
  {
    "id": 6,
    "name": "Souris Gaming",
    "category": "Périphériques",
    "price": 59.99,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  }
  ],
  filterCategory: null,
  minPrice: 0,
};

export default function productsReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CATEGORY:
      return { ...state, filterCategory: action.payload };
    case SET_MIN_PRICE:
      return { ...state, minPrice: action.payload };
    default:
      return state;
  }
}
