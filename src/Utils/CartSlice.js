import { createSlice } from "@reduxjs/toolkit";

const getCartFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (error) {
    return [];
  }
};
const CartSlice = createSlice({
  name: "myCart",
  initialState: getCartFromStorage(),
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.find((item) => {
        return item.id === action.payload.id;
      });

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },
    removeItem: (state, action) => {
      return state.filter((item, index) => {
        return item.id !== action.payload.id;
      });
    },
    increaseQuantity: (state, action) => {
      const existingItem = state.find((item, index) => {
        return item.id === action.payload.id;
      });

      if (existingItem) {
        existingItem.quantity++;
      }
    },
    decreaseQuantity: (state, action) => {
      const existingItem = state.find((item, index) => {
        return item.id === action.payload.id;
      });

      if (existingItem) {
        if (existingItem.quantity == 1) {
          return state.filter((item, index) => {
            return item.id !== action.payload.id;
          });
        } else {
          existingItem.quantity--;
        }
      }
    },
  },
});

export default CartSlice.reducer;
export const { addItem, removeItem, increaseQuantity, decreaseQuantity } =
  CartSlice.actions;
