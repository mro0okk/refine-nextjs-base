import { http } from "@/apis/config";
import type { IAuthTokens, ILoginCredentials, IUser } from "@/types/auth.type";

/** Generic auth API surface. CUSTOMIZE: align paths with your backend. */
export const authService = {
  login: (credentials: ILoginCredentials) =>
    http.post<{ tokens: IAuthTokens; user: IUser }>("/auth/login", credentials),
  refresh: () => http.post<IAuthTokens>("/auth/refresh"),
  logout: () => http.post<void>("/auth/logout"),
};
