import { cookies } from "next/headers";
import type { CartItem } from "@/app/api/cart/route";

function parseCart(raw: string | undefined): CartItem[] {
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export default async function CartSummary() {
  const cookieStore = await cookies();
  const raw = cookieStore.get("cart")?.value;
  const cart = parseCart(raw);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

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
      <span className="font-medium">{totalItems}</span>
      {totalItems > 0 && (
        <span className="text-gray-500">(${totalPrice.toFixed(2)})</span>
      )}
    </div>
  );
}
