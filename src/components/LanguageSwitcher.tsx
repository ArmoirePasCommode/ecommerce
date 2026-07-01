"use client";

import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";

type LanguageSwitcherProps = {
  currentLocale: Locale;
};

export default function LanguageSwitcher({
  currentLocale,
}: LanguageSwitcherProps) {
  const router = useRouter();

  function setLocale(locale: Locale) {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="flex items-center gap-1 text-xs font-medium" role="group" aria-label="Language switcher">
      <button
        type="button"
        onClick={() => setLocale("fr")}
        className={`rounded px-2 py-1 transition-colors ${
          currentLocale === "fr"
            ? "bg-gray-900 text-white"
            : "text-gray-500 hover:text-gray-900"
        }`}
        aria-pressed={currentLocale === "fr"}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded px-2 py-1 transition-colors ${
          currentLocale === "en"
            ? "bg-gray-900 text-white"
            : "text-gray-500 hover:text-gray-900"
        }`}
        aria-pressed={currentLocale === "en"}
      >
        EN
      </button>
    </div>
  );
}
