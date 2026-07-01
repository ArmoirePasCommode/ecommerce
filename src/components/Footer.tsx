import { getLocale } from "@/i18n/get-locale";
import { getDictionary, t } from "@/i18n/get-dictionary";

export function FooterFallback() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="mx-auto h-4 w-64 animate-pulse rounded bg-gray-100" />
      </div>
    </footer>
  );
}

export default async function Footer() {
  const locale = await getLocale();
  const dictionary = getDictionary(locale);

  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {t(dictionary, "common", "siteName")}.{" "}
          {t(dictionary, "common", "footerRights")}
        </p>
      </div>
    </footer>
  );
}
