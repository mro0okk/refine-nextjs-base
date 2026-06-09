import "server-only";

import type { Locale } from "@/i18n/config";
import type { IDictionary } from "@/types/dictionary.type";

/**
 * Server-only dictionary loader (§F). Each loader's return type is checked against
 * IDictionary, so a locale JSON missing a key fails typecheck. To add a language:
 * add `<code>: () => import("@/i18n/locales/<code>.json").then((m) => m.default)`.
 */
const dictionaries: Record<Locale, () => Promise<IDictionary>> = {
  vi: () => import("@/i18n/locales/vi.json").then((m) => m.default),
  en: () => import("@/i18n/locales/en.json").then((m) => m.default),
};

export const getDictionary = (locale: Locale): Promise<IDictionary> =>
  (dictionaries[locale] ?? dictionaries.vi)();
