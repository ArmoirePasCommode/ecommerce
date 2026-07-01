export type Locale = "fr" | "en";

export const defaultLocale: Locale = "en";
export const locales: Locale[] = ["en", "fr"];

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "fr";
}

export function parseAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const lower = header.toLowerCase();
  if (lower.includes("fr")) return "fr";
  return "en";
}
