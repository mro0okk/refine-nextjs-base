/** Generic constants (no domain/auth enums — locale config lives in @/i18n/config). */
export const COOKIE_KEYS = {
  auth: "auth",
  user: "user",
  lang: "lang",
  palette: "palette",
  sidebarState: "sidebar_state",
} as const;

export const STORAGE_KEYS = {
  palette: "palette",
} as const;
