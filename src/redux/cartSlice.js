
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: []
  },
  reducers: {
    addToCart: (state, action) => {
      const product = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (product) {
        product.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    changeQuantity: (state, action) => {
      const { id, amount } = action.payload;
      const product = state.items.find((item) => item.id === id);

      if (product) {
        product.quantity += amount;

        if (product.quantity <= 0) {
          state.items = state.items.filter((item) => item.id !== id);
        }
      }
    },

    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { addToCart, changeQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
