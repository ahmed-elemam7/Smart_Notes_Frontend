export const selectAuth = (s) => s.auth;
export const selectUser = (s) => s.auth.user;
export const selectToken = (s) => s.auth.token;
export const selectIsAuthenticated = (s) => Boolean(s.auth.token);
