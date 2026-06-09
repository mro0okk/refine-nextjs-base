/**
 * i18n/config.ts — single source for locales (§F).
 * To add a language: add its code here, copy vi.json -> <code>.json (translate values,
 * keep keys), register the loader in get-dictionary.ts. The switcher reads options from here.
 */
export const locales = ["vi", "en"] as const;
export const defaultLocale = "vi" as const;

export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  vi: "Tiếng Việt",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
