import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./todoslice";
import productReducer from "./Sliceproduct";

export const makeStore = () => {
  return configureStore({
    reducer: {
      todo: todoReducer,
      products: productReducer,
    },
  });
};