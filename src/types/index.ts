import type { Locale } from "@/i18n/config";

export * from "@/types/auth.type";
export * from "@/types/dictionary.type";
export * from "@/types/upload.type";

/** Locale alias decoupled from any auth enum (§F). */
export type ILocale = Locale;

export interface IPaginated<T> {
  data: T[];
  total: number;
}
