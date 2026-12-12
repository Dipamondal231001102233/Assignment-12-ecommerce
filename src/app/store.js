import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/orderSlice";

import loggerMiddleware from "../middleware/loggerMiddleware";

const persistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  const state = store.getState();

  localStorage.setItem("cart", JSON.stringify(state.cart.items));

  return result;
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loggerMiddleware,
      persistenceMiddleware
    ),
});