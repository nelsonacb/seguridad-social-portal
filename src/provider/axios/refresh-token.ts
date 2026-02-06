import type { AxiosResponse } from "axios";
import { axiosInstance } from ".";

export const shouldRefreshToken = (response: AxiosResponse) => {
  const errors = response?.data?.errors;
  if (!errors) return false;

  const currentRefreshToken = localStorage.getItem("refresh_token");
  if (!currentRefreshToken) return false;

  const hasAuthenticationError = errors.some((error: any) => {
    return error.extensions?.code === "UNAUTHENTICATED";
  });
  if (!hasAuthenticationError) return false;

  return true;
};

export const refresh_tokens = async () => {
  const currentRefreshToken = localStorage.getItem("refresh_token");
  if (!currentRefreshToken) return null;

  try {
    const { data, status } = await axiosInstance.get("/auth/refresh");
    const errors = data?.errors;
    if (!errors) return false;

    if (status == 200) {
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);

      return data;
    }
  } catch (error) {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    return null;
  }
};
