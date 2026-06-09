import { type ClassValue, clsx } from "clsx";
import dayjs from "dayjs";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a date/timestamp for display. CUSTOMIZE: change the pattern per project. */
export function formatCreatedAt(
  value?: string | number | Date | null,
  pattern = "DD/MM/YYYY HH:mm",
): string {
  if (!value) return "";
  const d = dayjs(value);
  return d.isValid() ? d.format(pattern) : "";
}

/** Group a phone number for readability, e.g. "0901234567" -> "0901 234 567". */
export function formatPhone(phone?: string | null): string {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  return digits.replace(/(\d{4})(\d{3})(\d+)/, "$1 $2 $3").trim();
}

/** Ensure a URL has a protocol so it is safe to use in <a href>. */
export function normalizeUrl(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Currency formatting via Intl. CUSTOMIZE: defaults to VND. */
export function formatCurrency(
  amount: number,
  currency = "VND",
  locale = "vi-VN",
): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(
    amount,
  );
}
