import { createSlice, nanoid } from "@reduxjs/toolkit";

const toastSlice = createSlice({
  name: "toast",
  initialState: { items: [] },
  reducers: {
    pushToast: {
      reducer(state, { payload }) { state.items.push(payload); },
      prepare({ title, message, variant = "success" }) {
        return { payload: { id: nanoid(), title, message, variant } };
      },
    },
    removeToast(state, { payload }) {
      state.items = state.items.filter((t) => t.id !== payload);
    },
  },
});
export const { pushToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
