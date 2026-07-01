import { Suspense } from "react";
import Link from "next/link";
import CartSummary from "@/components/CartSummary";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { auth, signOut } from "@/auth";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary, t } from "@/i18n/get-dictionary";

function CartSummaryFallback() {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-700">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-9-4h4"
        />
      </svg>
      <span className="font-medium">0</span>
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
}

export function HeaderFallback() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="h-8 w-36 animate-pulse rounded bg-gray-100" />
          <div className="flex items-center gap-4">
            <div className="h-6 w-16 animate-pulse rounded bg-gray-100" />
            <CartSummaryFallback />
          </div>
        </div>
      </div>
    </header>
  );
}

export default async function Header() {
  const session = await auth();
  const locale = await getLocale();
  const dictionary = getDictionary(locale);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-dancing-script)]"
            >
              {t(dictionary, "common", "siteName")}
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher currentLocale={locale} />
            <nav className="hidden sm:flex gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t(dictionary, "nav", "home")}
              </Link>
              {session?.user?.role === "admin" && (
                <Link
                  href="/admin"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {t(dictionary, "nav", "admin")}
                </Link>
              )}
            </nav>

            {session?.user ? (
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold"
                  title={session.user.name ?? ""}
                >
                  {getInitials(session.user.name ?? "U")}
                </div>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  <button
                    type="submit"
                    className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {t(dictionary, "nav", "logout")}
                  </button>
                </form>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
              >
                {t(dictionary, "nav", "login")}
              </Link>
            )}

            <Suspense fallback={<CartSummaryFallback />}>
              <CartSummary />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}
