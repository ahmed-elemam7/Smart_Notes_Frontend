import axiosInstance from "./axiosInstance.js";

export const loginRequest = (data) =>
  axiosInstance.post("/auth/login", data).then((r) => r.data);

export const registerRequest = (data) =>
  axiosInstance.post("/auth/register", data).then((r) => r.data);

export const meRequest = () =>
  axiosInstance.get("/auth/me").then((r) => r.data);

export const updateProfileRequest = (data) =>
  axiosInstance.put("/auth/me", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }).then((r) => r.data);
