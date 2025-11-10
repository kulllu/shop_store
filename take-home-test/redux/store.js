import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import salesReducer from "./salesSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    sales: salesReducer,
  },
});
