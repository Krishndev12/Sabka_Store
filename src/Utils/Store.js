import { configureStore } from "@reduxjs/toolkit";
import CartSliceReducer from "./CartSlice";
const Store = configureStore({
  reducer: {
    Cart: CartSliceReducer,
  },
});

Store.subscribe(() => {
  const cartData = Store.getState().Cart;

  localStorage.setItem("cart", JSON.stringify(cartData));
});

export default Store;
