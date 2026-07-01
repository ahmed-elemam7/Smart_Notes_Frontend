import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.js";
import notesReducer from "./notesSlice.js";
import toastReducer from "./toastSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    notes: notesReducer,
    toast: toastReducer,
  },
});
