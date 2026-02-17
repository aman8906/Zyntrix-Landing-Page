// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import servicesReducer from "./servicesSlice";
import { contentReducer } from "./contentSlice";

export const store = configureStore({
  reducer: {
    services: servicesReducer,
    content: contentReducer,
  },
});
