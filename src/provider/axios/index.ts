import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

import { refresh_tokens, shouldRefreshToken } from "./refresh-token";
import { API_GATEWAY_INGRESS, API_KEY } from "../../utils";
export const axiosInstance = axios.create({
  baseURL: API_GATEWAY_INGRESS + "/ui/v1",
  headers: {
    "Content-Type": "application/json",
    "API-KEY": API_KEY,
    "X-Tenant-Id": "provider",
  },
  withCredentials: false,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const access_token = localStorage.getItem("access_token");
    if (access_token && config?.headers) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  async (response) => {
    convertAxiosToFetchResponse(response);

    const data = response?.data;
    const errors = data?.errors;
    const originalRequest = response.config as AxiosRequestConfig & {
      _retry: boolean;
    };

    if (errors) {
      if (shouldRefreshToken(response) && !originalRequest?._retry) {
        const tokens = await refresh_tokens();
        if (!tokens) throw errors;

        originalRequest._retry = true;
        return axiosInstance(originalRequest);
      }

      SetResponseOk(response, false);
      throw errors;
    }


    return response;
  },
  (error) => {
    if (error.code == "ERR_NETWORK") {
    } else if (error.response) {
      if (error.response.status == 403) {
        console.log("Error 403");
      }
    }
    SetResponseOk(error, false);
    return Promise.reject(error);
  }
);

const convertAxiosToFetchResponse = (response: AxiosResponse) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  response.headers["forEach"] = function (callback: any) {
    for (const header in this) {
      if (this.hasOwnProperty(header)) {
        callback(this[header], header, this);
      }
    }
  };
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  response["text"] = async function () {
    return JSON.stringify(this.data);
  };
  SetResponseOk(response, true);
};

const SetResponseOk = (response: AxiosResponse, ok: boolean) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  response["ok"] = ok;
};
