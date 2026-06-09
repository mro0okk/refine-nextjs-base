import "server-only";

import type { AuthProvider } from "@refinedev/core";
import { cookies } from "next/headers";

/**
 * Server auth provider (§E) — used for SSR redirects. redirectTo points at /login
 * (middleware adds the locale prefix).
 */
export const authProviderServer: Pick<AuthProvider, "check"> = {
  check: async () => {
    const cookieStore = await cookies();
    const isAuthed = cookieStore.get("auth")?.value === "true";
    if (isAuthed) return { authenticated: true };
    return { authenticated: false, redirectTo: "/login", logout: true };
  },
};
