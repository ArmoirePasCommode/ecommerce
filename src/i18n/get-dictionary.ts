import type { Locale } from "@/i18n/config";
import enCommon from "@/i18n/locales/en/common.json";
import enNav from "@/i18n/locales/en/nav.json";
import frCommon from "@/i18n/locales/fr/common.json";
import frNav from "@/i18n/locales/fr/nav.json";

const dictionaries = {
  en: { common: enCommon, nav: enNav },
  fr: { common: frCommon, nav: frNav },
} as const;

export type Dictionary = (typeof dictionaries)["en"];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function t(
  dictionary: Dictionary,
  category: keyof Dictionary,
  key: string
): string {
  const section = dictionary[category] as Record<string, string>;
  return section[key] ?? key;
}
