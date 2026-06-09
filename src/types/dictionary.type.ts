import type vi from "@/i18n/locales/vi.json";

/**
 * IDictionary is inferred from the vi.json master (§F). Every other locale's JSON is
 * type-checked against this shape in get-dictionary.ts, so a missing key breaks the build.
 */
export type IDictionary = typeof vi;
