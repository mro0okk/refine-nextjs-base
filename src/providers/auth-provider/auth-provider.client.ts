"use client";

import type { AuthProvider } from "@refinedev/core";
import Cookies from "js-cookie";

import { getAccessToken, setAccessToken } from "@/lib/auth-token";
import type { IUser } from "@/types/auth.type";

const AUTH_COOKIE = { path: "/", sameSite: "lax" as const };

/**
 * Client auth provider (§E). Ships as a MOCK so the demo login -> dashboard flow works.
 * CUSTOMIZE: replace the login body with a real API call; persist the refresh token via
 * POST /api/auth/session (httpOnly cookie) and keep the access token in memory only.
 */
export const authProviderClient: AuthProvider = {
  login: async ({ email, password }) => {
    if (!email || !password) {
      return {
        success: false,
        error: { name: "LoginError", message: "auth.loginError" },
      };
    }

    // --- mock; swap for: const data = await http.post("/auth/login", { email, password }) ---
    const user: IUser = {
      id: "1",
      name: String(email).split("@")[0],
      email: String(email),
    };
    setAccessToken("mock-access-token");
    Cookies.set("auth", "true", AUTH_COOKIE);
    Cookies.set("user", JSON.stringify(user), AUTH_COOKIE);
    // await fetch("/api/auth/session", { method: "POST", body: JSON.stringify({ refreshToken }) });

    return { success: true, redirectTo: "/dashboard" };
  },

  logout: async () => {
    setAccessToken(null);
    Cookies.remove("auth", { path: "/" });
    Cookies.remove("user", { path: "/" });
    await fetch("/api/auth/session", { method: "DELETE" }).catch(() => {});
    return { success: true, redirectTo: "/login" };
  },

  check: async () => {
    const isAuthed = Cookies.get("auth") === "true";
    if (isAuthed) return { authenticated: true };
    return { authenticated: false, redirectTo: "/login", logout: true };
  },

  getIdentity: async (): Promise<IUser | null> => {
    const raw = Cookies.get("user");
    if (!raw) return null;
    try {
      return JSON.parse(raw) as IUser;
    } catch {
      return null;
    }
  },

  onError: async (error) => {
    if (error?.statusCode === 401 || error?.response?.status === 401) {
      setAccessToken(null);
      return { logout: true, redirectTo: "/login", error };
    }
    return {};
  },

  getPermissions: async () => {
    const raw = Cookies.get("user");
    if (!raw) return null;
    try {
      return (JSON.parse(raw) as IUser).role ?? null;
    } catch {
      return null;
    }
  },
};
