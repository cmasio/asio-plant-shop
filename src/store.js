import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cartSlice';  // We'll create this next

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});