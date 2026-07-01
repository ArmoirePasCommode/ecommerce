import type { Locale } from "@/i18n/config";
import enCart from "@/i18n/locales/en/cart.json";
import enCommon from "@/i18n/locales/en/common.json";
import enNav from "@/i18n/locales/en/nav.json";
import frCart from "@/i18n/locales/fr/cart.json";
import frCommon from "@/i18n/locales/fr/common.json";
import frNav from "@/i18n/locales/fr/nav.json";

const dictionaries = {
  en: { common: enCommon, nav: enNav, cart: enCart },
  fr: { common: frCommon, nav: frNav, cart: frCart },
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
