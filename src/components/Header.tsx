import Link from "next/link";
import CartSummary from "@/components/CartSummary";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-dancing-script)]"
          >
            My Supa Store
          </Link>
          <div className="flex items-center gap-6">
            <nav className="flex gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/admin"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Admin
              </Link>
            </nav>
            <CartSummary />
          </div>
        </div>
      </div>
    </header>
  );
}
