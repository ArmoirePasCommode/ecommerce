"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/product-rules";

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
};

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  initialItems: CartItem[];
  labels: CartLabels;
  priceLocale: string;
};

export default function CartDrawer({
  open,
  onClose,
  initialItems,
  labels,
  priceLocale,
}: CartDrawerProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  async function updateQuantity(id: string, quantity: number) {
    setPending(id);
    try {
      const response = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, quantity }),
      });
      const data = (await response.json()) as { items: CartItem[] };
      setItems(data.items);
      router.refresh();
    } finally {
      setPending(null);
    }
  }

  async function removeItem(id: string) {
    setPending(id);
    try {
      const response = await fetch("/api/cart", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = (await response.json()) as { items: CartItem[] };
      setItems(data.items);
      router.refresh();
    } finally {
      setPending(null);
    }
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
        aria-label={labels.title}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {labels.title}
            {totalItems > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({totalItems})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            aria-label={labels.close}
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">
              {labels.empty}
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 border-b border-gray-100 pb-4 last:border-0"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={onClose}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={onClose}
                      className="block truncate text-sm font-medium text-gray-900 hover:text-indigo-600"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-gray-600">
                      {formatPrice(item.price, priceLocale)}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-lg border border-gray-200">
                        <button
                          type="button"
                          disabled={pending === item.id}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                          aria-label={labels.decrease}
                        >
                          −
                        </button>
                        <span className="min-w-8 px-2 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={pending === item.id}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                          aria-label={labels.increase}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={pending === item.id}
                        onClick={() => removeItem(item.id)}
                        className="text-xs font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
                      >
                        {labels.remove}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-4">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-gray-600">{labels.total}</span>
              <span className="text-lg font-semibold text-gray-900">
                {formatPrice(totalPrice, priceLocale)}
              </span>
            </div>
            <button
              type="button"
              className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white hover:bg-gray-700 transition-colors"
              onClick={() => {
                alert(labels.checkoutMessage);
              }}
            >
              {labels.checkout}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
