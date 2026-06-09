"use client";

import dataProviderSimpleRest from "@refinedev/simple-rest";

import { env } from "@/env";
import { axiosInstance } from "@/apis/config/axiosInstance";

/**
 * Default data provider — simple-rest against NEXT_PUBLIC_API_URL, sharing the axios
 * instance so auth + x-language headers apply. CUSTOMIZE: swap for your backend provider.
 */
export const dataProvider = dataProviderSimpleRest(
  env.NEXT_PUBLIC_API_URL,
  axiosInstance,
);
