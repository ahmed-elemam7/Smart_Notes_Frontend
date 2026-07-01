import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filters: {
    search: "",
    category: "all",
    status: "all",
    page: 1,
  },
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    setSearch(state, { payload }) {
      state.filters.search = payload;
      state.filters.page = 1;
    },
    setCategory(state, { payload }) {
      state.filters.category = payload;
      state.filters.page = 1;
    },
    setStatus(state, { payload }) {
      state.filters.status = payload;
      state.filters.page = 1;
    },
    setPage(state, { payload }) {
      state.filters.page = payload;
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

export const { setSearch, setCategory, setStatus, setPage, resetFilters } =
  notesSlice.actions;
export default notesSlice.reducer;
