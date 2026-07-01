import { useDispatch, useSelector } from "react-redux";
import { selectUser, selectToken, selectIsAuthenticated } from "../store/authSelectors.js";
import { logout as logoutAction } from "../store/authSlice.js";

export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const logout = () => {
    dispatch(logoutAction());
  };

  return { user, token, isAuthenticated, logout };
};
