import type { AxiosRequestConfig } from "axios";

import { ApiError } from "@/types/auth.type";
import { axiosInstance } from "./axiosInstance";

async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const res = await axiosInstance.request<T>(config);
    return res.data;
  } catch (err) {
    const e = err as {
      response?: { status?: number; data?: { message?: string; errors?: Record<string, string[]> } };
      message?: string;
    };
    throw new ApiError(
      e.response?.data?.message ?? e.message ?? "Request failed",
      e.response?.status,
      e.response?.data?.errors,
    );
  }
}

export const http = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "GET", url }),
  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "POST", url, data }),
  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "PUT", url, data }),
  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "PATCH", url, data }),
  del: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>({ ...config, method: "DELETE", url }),
};
