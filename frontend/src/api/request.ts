import axios, { AxiosError, type AxiosResponse } from "axios";

import type { ApiEnvelope } from "../types";

const API_TIMEOUT = 15000;
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export class ApiError extends Error {
  public readonly code?: string;
  public readonly status?: number;

  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

const getToken = () => {
  try {
    const raw = localStorage.getItem("collectweb_auth");
    if (!raw) return "";
    const parsed = JSON.parse(raw) as { token?: string };
    return parsed.token ?? "";
  } catch {
    return "";
  }
};

const request = axios.create({
  baseURL: BASE_URL,
  timeout: API_TIMEOUT,
  withCredentials: false,
});

request.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

request.interceptors.response.use(
  (response: AxiosResponse<ApiEnvelope<unknown>>) => {
    if (response.data && response.data.success === false) {
      throw new ApiError(response.data.message || "Request failed", response.data.errorCode, response.status);
    }
    return response;
  },
  (error: AxiosError<ApiEnvelope<unknown>>) => {
    if (error.code === "ECONNABORTED") {
      throw new ApiError("Request timeout, please retry later.", "TIMEOUT", 408);
    }

    if (!error.response) {
      throw new ApiError("Network error, please check backend service.", "NETWORK_ERROR");
    }

    const { data, status } = error.response;
    if (status === 401) {
      localStorage.removeItem("collectweb_auth");
      window.dispatchEvent(new Event("collectweb:unauthorized"));
    }
    throw new ApiError(data?.message || "Request failed.", data?.errorCode, status);
  },
);

export default request;
