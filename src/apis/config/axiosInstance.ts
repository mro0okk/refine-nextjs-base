import axios from "axios";
import Cookies from "js-cookie";

import { env } from "@/env";
import { defaultLocale } from "@/i18n/config";
import { getAccessToken, setAccessToken } from "@/lib/auth-token";

/**
 * Singleton axios instance. Because it is created at import time it can't read React state,
 * so the locale comes from the `lang` cookie that middleware writes per URL (§E).
 */
function getCurrentLocale(): string {
  if (typeof document !== "undefined") {
    return Cookies.get("lang") || defaultLocale;
  }
  return defaultLocale;
}

export const axiosInstance = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
});

axiosInstance.interceptors.request.use((config) => {
  config.headers.set("x-language", getCurrentLocale());
  const token = getAccessToken();
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error?.response?.status === 401) {
      // CUSTOMIZE: add a refresh-token retry here. Default clears the in-memory token;
      // the auth provider's onError/check then redirects to /login.
      setAccessToken(null);
    }
    return Promise.reject(error);
  },
);
