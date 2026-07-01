"use client";

import { useState } from "react";
import type { CartItem } from "@/lib/cart";
import { getCartTotals } from "@/lib/cart";
import { formatPrice } from "@/lib/product-rules";
import CartDrawer from "@/components/CartDrawer";

type CartLabels = {
  title: string;
  empty: string;
  total: string;
  checkout: string;
  checkoutMessage: string;
  remove: string;
  close: string;
  decrease: string;
  increase: string;
  openCart: string;
};

type CartWidgetProps = {
  initialItems: CartItem[];
  labels: CartLabels;
  priceLocale: string;
};

export default function CartWidget({
  initialItems,
  labels,
  priceLocale,
}: CartWidgetProps) {
  const [open, setOpen] = useState(false);
  const { totalItems, totalPrice } = getCartTotals(initialItems);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
        aria-label={labels.openCart}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-9-4h4"
          />
        </svg>
        <span className="font-medium">{totalItems}</span>
        {totalItems > 0 && (
          <span className="hidden text-gray-500 sm:inline">
            ({formatPrice(totalPrice, priceLocale)})
          </span>
        )}
      </button>

      <CartDrawer
        open={open}
        onClose={() => setOpen(false)}
        initialItems={initialItems}
        labels={labels}
        priceLocale={priceLocale}
      />
    </>
  );
}
