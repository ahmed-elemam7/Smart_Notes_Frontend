import { createSlice } from "@reduxjs/toolkit";
import { TOKEN_KEY, USER_KEY } from "../utils/constants.js";

const persistedUser = (() => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
})();

const initialState = {
  user: persistedUser,
  token: localStorage.getItem(TOKEN_KEY),
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, { payload }) {
      state.user = payload.user;
      state.token = payload.token;
      state.error = null;
      if (payload.token) localStorage.setItem(TOKEN_KEY, payload.token);
      if (payload.user) localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
    },
    updateUser(state, { payload }) {
      state.user = { ...(state.user || {}), ...payload };
      localStorage.setItem(USER_KEY, JSON.stringify(state.user));
    },
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    },
    setAuthStatus(state, { payload }) {
      state.status = payload;
    },
    setAuthError(state, { payload }) {
      state.error = payload;
    },
  },
});

export const { setCredentials, updateUser, logout, setAuthStatus, setAuthError } =
  authSlice.actions;
export default authSlice.reducer;
